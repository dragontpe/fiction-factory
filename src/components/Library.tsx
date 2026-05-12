import { useEffect, useState } from "react";
import { type SavedPlot, listPlots, toggleFavorite, deletePlot } from "../lib/db";

type Props = {
  refreshKey: number;
  onOpen: (plot: SavedPlot) => void;
};

export function Library({ refreshKey, onOpen }: Props) {
  const [plots, setPlots] = useState<SavedPlot[]>([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    listPlots().then(setPlots).catch(console.error);
  }, [refreshKey]);

  const filtered = plots.filter((p) => {
    if (!filter) return true;
    const q = filter.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.notes.toLowerCase().includes(q)
    );
  });

  const handleFavorite = async (p: SavedPlot, e: React.MouseEvent) => {
    e.stopPropagation();
    await toggleFavorite(p.id, !p.favorite);
    listPlots().then(setPlots);
  };

  const handleDelete = async (p: SavedPlot, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm(`Delete "${p.title || "Untitled"}"?`)) return;
    await deletePlot(p.id);
    listPlots().then(setPlots);
  };

  return (
    <div className="library">
      <div className="library-header">
        <h2>Filed Plots</h2>
        <input
          className="library-search"
          placeholder="Search…"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>
      <div className="library-list">
        {filtered.length === 0 && (
          <div className="library-empty">
            <em>The filing cabinet is empty.</em>
          </div>
        )}
        {filtered.map((p) => (
          <div key={p.id} className="library-item" onClick={() => onOpen(p)}>
            <div className="library-item-main">
              <div className="library-item-title">
                {p.favorite && <span className="fav-star">★</span>}
                {p.title || "Untitled"}
              </div>
              <div className="library-item-date">
                {new Date(p.createdAt).toLocaleDateString()}
              </div>
            </div>
            <div className="library-item-actions">
              <button
                className="icon-button"
                onClick={(e) => handleFavorite(p, e)}
                title={p.favorite ? "Unfavorite" : "Favorite"}
              >
                {p.favorite ? "★" : "☆"}
              </button>
              <button
                className="icon-button"
                onClick={(e) => handleDelete(p, e)}
                title="Delete"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
