import { useEffect, useState } from "react";
import { LARGE_WHEELS, SMALL_WHEELS, WHEELS, randomEntry } from "./data/wheels";
import { Wheel } from "./components/Wheel";
import { PlotCard } from "./components/PlotCard";
import { Library } from "./components/Library";
import { savePlot, updatePlot, type SavedPlot } from "./lib/db";
import { exportPlotPdf } from "./lib/pdf";

const SPIN_DURATION_MS = 2800;

export default function App() {
  // `targets` is what each wheel animates toward — set immediately on spin.
  const [targets, setTargets] = useState<Record<string, number>>({});
  // `results` is the *revealed* result — set only when the spin animation completes.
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

  const spinWheel = (wheelId: string) => {
    if (spinning[wheelId] || locked[wheelId]) return;
    const wheel = WHEELS.find((w) => w.id === wheelId);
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
    for (const w of WHEELS) {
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
        await updatePlot(editingId, title, notes, results);
      } else {
        const id = await savePlot(title, notes, results);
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
      await exportPlotPdf(title || "Untitled Plot", notes, results);
    } catch (e) {
      console.error(e);
      alert("Failed to export: " + e);
    }
  };

  const handleOpen = (plot: SavedPlot) => {
    setTargets(plot.results);
    setResults(plot.results);
    setTitle(plot.title);
    setNotes(plot.notes);
    setEditingId(plot.id);
    setLocked({});
    setShowLibrary(false);
  };

  // Keyboard shortcut: spacebar to spin all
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
  }, [locked]);

  return (
    <div className={`app ${cardOpen ? "card-open" : "card-closed"}`}>
      <header className="app-header">
        <div className="app-title">
          <span className="title-fiction">FICTION</span>
          <span className="title-factory">FACTORY</span>
        </div>
        <div className="app-actions">
          <button onClick={spinAll} className="lever-button" title="Spin all unlocked wheels (Space)">
            <span className="lever-icon">⚙</span> Spin All
          </button>
          <button onClick={clearAll} className="ghost-button">
            New Plot
          </button>
          <button onClick={() => setShowLibrary((v) => !v)} className="ghost-button">
            Filing Cabinet
          </button>
          <button onClick={() => setCardOpen((v) => !v)} className="ghost-button">
            {cardOpen ? "Hide Card →" : "← Show Card"}
          </button>
        </div>
      </header>

      <main className="desk">
        <div className="wheel-row wheel-row-large">
          {LARGE_WHEELS.map((w) => (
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
          {SMALL_WHEELS.map((w) => (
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
            <Library refreshKey={refreshKey} onOpen={handleOpen} />
          </div>
        </div>
      )}
    </div>
  );
}
