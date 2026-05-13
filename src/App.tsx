import { useEffect, useMemo, useState } from "react";
import { GENRE_LIST, getGenre, randomEntry, type GenreId } from "./data/wheels";
import { Wheel } from "./components/Wheel";
import { PlotCard } from "./components/PlotCard";
import { Library } from "./components/Library";
import { savePlot, updatePlot, type SavedPlot } from "./lib/db";
import { exportPlotPdf } from "./lib/pdf";

const SPIN_DURATION_MS = 2800;
const GENRE_STORAGE_KEY = "fiction-factory.genre";

function loadGenre(): GenreId {
  try {
    const stored = localStorage.getItem(GENRE_STORAGE_KEY);
    if (
      stored === "mystery" ||
      stored === "scifi" ||
      stored === "pulp" ||
      stored === "western"
    ) return stored;
  } catch {}
  return "mystery";
}

export default function App() {
  const [genreId, setGenreId] = useState<GenreId>(loadGenre);
  const genre = useMemo(() => getGenre(genreId), [genreId]);
  const wheels = genre.wheels;
  const largeWheels = useMemo(() => wheels.filter((w) => w.size === "large"), [wheels]);
  const smallWheels = useMemo(() => wheels.filter((w) => w.size === "small"), [wheels]);

  const [targets, setTargets] = useState<Record<string, number>>({});
  const [results, setResults] = useState<Record<string, number>>({});
  const [spinning, setSpinning] = useState<Record<string, boolean>>({});
  const [locked, setLocked] = useState<Record<string, boolean>>({});
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [showLibrary, setShowLibrary] = useState(false);
  const [cardOpen, setCardOpen] = useState(true);

  useEffect(() => {
    try {
      localStorage.setItem(GENRE_STORAGE_KEY, genreId);
    } catch {}
  }, [genreId]);

  const switchGenre = (newGenre: GenreId) => {
    if (newGenre === genreId) return;
    if (Object.keys(results).length > 0 || Object.keys(targets).length > 0) {
      if (!confirm("Switching genre clears the current plot. Continue?")) return;
    }
    setGenreId(newGenre);
    setTargets({});
    setResults({});
    setLocked({});
    setSpinning({});
    setTitle("");
    setNotes("");
    setEditingId(null);
  };

  const spinWheel = (wheelId: string) => {
    if (spinning[wheelId] || locked[wheelId]) return;
    const wheel = wheels.find((w) => w.id === wheelId);
    if (!wheel) return;
    const newIndex = randomEntry(wheel);
    setSpinning((s) => ({ ...s, [wheelId]: true }));
    setTargets((r) => ({ ...r, [wheelId]: newIndex }));
    setTimeout(() => {
      setSpinning((s) => ({ ...s, [wheelId]: false }));
      setResults((r) => ({ ...r, [wheelId]: newIndex }));
    }, SPIN_DURATION_MS);
  };

  const spinAll = () => {
    const newTargets: Record<string, number> = {};
    const spins: Record<string, boolean> = {};
    for (const w of wheels) {
      if (locked[w.id]) continue;
      newTargets[w.id] = randomEntry(w);
      spins[w.id] = true;
    }
    setTargets((r) => ({ ...r, ...newTargets }));
    setSpinning((s) => ({ ...s, ...spins }));
    setTimeout(() => {
      const clear: Record<string, boolean> = {};
      for (const id of Object.keys(spins)) clear[id] = false;
      setSpinning((s) => ({ ...s, ...clear }));
      setResults((r) => ({ ...r, ...newTargets }));
    }, SPIN_DURATION_MS);
  };

  const toggleLock = (wheelId: string) => {
    setLocked((l) => ({ ...l, [wheelId]: !l[wheelId] }));
  };

  const clearAll = () => {
    setTargets({});
    setResults({});
    setLocked({});
    setTitle("");
    setNotes("");
    setEditingId(null);
  };

  const handleSave = async () => {
    if (Object.keys(results).length === 0) return;
    setSaving(true);
    try {
      if (editingId !== null) {
        await updatePlot(editingId, title, notes, results, genreId);
      } else {
        const id = await savePlot(title, notes, results, genreId);
        setEditingId(id);
      }
      setRefreshKey((k) => k + 1);
    } catch (e) {
      console.error(e);
      alert("Failed to save: " + e);
    } finally {
      setSaving(false);
    }
  };

  const handleExport = async () => {
    try {
      await exportPlotPdf(title || "Untitled Plot", notes, results, genre);
    } catch (e) {
      console.error(e);
      alert("Failed to export: " + e);
    }
  };

  const handleOpen = (plot: SavedPlot) => {
    if (plot.genre !== genreId) {
      setGenreId(plot.genre as GenreId);
    }
    setTargets(plot.results);
    setResults(plot.results);
    setTitle(plot.title);
    setNotes(plot.notes);
    setEditingId(plot.id);
    setLocked({});
    setShowLibrary(false);
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.code === "Space" && !(e.target as HTMLElement)?.matches("input, textarea")) {
        e.preventDefault();
        spinAll();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locked, wheels]);

  return (
    <div className={`app theme-${genreId} ${cardOpen ? "card-open" : "card-closed"}`}>
      <header className="app-header">
        <div className="app-title">
          {(() => {
            const suffix =
              genreId === "scifi" ? "/68" :
              genreId === "pulp" ? "/35" :
              genreId === "western" ? "/85" : "";
            return (
              <>
                <span className="title-fiction">FICTION</span>
                <span className="title-factory">FACTORY{suffix}</span>
              </>
            );
          })()}
        </div>
        <div className="genre-tabs">
          {GENRE_LIST.map((g) => (
            <button
              key={g.id}
              className={`genre-tab ${g.id === genreId ? "active" : ""}`}
              onClick={() => switchGenre(g.id)}
              title={g.tagline}
            >
              {g.name}
            </button>
          ))}
        </div>
        <div className="app-actions">
          <button onClick={spinAll} className="lever-button" title="Spin all unlocked wheels (Space)">
            <span className="lever-icon">⚙</span> Spin All
          </button>
          <button onClick={clearAll} className="ghost-button">New Plot</button>
          <button onClick={() => setShowLibrary((v) => !v)} className="ghost-button">Filing Cabinet</button>
          <button onClick={() => setCardOpen((v) => !v)} className="ghost-button">
            {cardOpen ? "Hide Card →" : "← Show Card"}
          </button>
        </div>
      </header>

      <main className="desk">
        <div className="wheel-row wheel-row-large">
          {largeWheels.map((w) => (
            <Wheel
              key={w.id}
              wheel={w}
              spinTarget={targets[w.id] ?? null}
              revealedIndex={results[w.id] ?? null}
              isSpinning={!!spinning[w.id]}
              locked={!!locked[w.id]}
              onSpin={() => spinWheel(w.id)}
              onToggleLock={() => toggleLock(w.id)}
            />
          ))}
        </div>
        <div className="wheel-row wheel-row-small">
          {smallWheels.map((w) => (
            <Wheel
              key={w.id}
              wheel={w}
              spinTarget={targets[w.id] ?? null}
              revealedIndex={results[w.id] ?? null}
              isSpinning={!!spinning[w.id]}
              locked={!!locked[w.id]}
              onSpin={() => spinWheel(w.id)}
              onToggleLock={() => toggleLock(w.id)}
            />
          ))}
        </div>
      </main>

      <aside className="card-sidebar">
        <PlotCard
          wheels={wheels}
          results={results}
          spinning={spinning}
          title={title}
          notes={notes}
          onTitleChange={setTitle}
          onNotesChange={setNotes}
          onSave={handleSave}
          onExportPdf={handleExport}
          saving={saving}
        />
      </aside>

      {showLibrary && (
        <div className="library-overlay" onClick={() => setShowLibrary(false)}>
          <div className="library-panel" onClick={(e) => e.stopPropagation()}>
            <Library
              refreshKey={refreshKey}
              currentGenre={genreId}
              onOpen={handleOpen}
            />
          </div>
        </div>
      )}
    </div>
  );
}
