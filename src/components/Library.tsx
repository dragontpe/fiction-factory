import { useEffect, useState } from "react";
import { type SavedPlot, listPlots, toggleFavorite, deletePlot } from "../lib/db";
import type { GenreId } from "../data/wheels";
import { getGenre } from "../data/wheels";

type Props = {
  refreshKey: number;
  currentGenre: GenreId;
  onOpen: (plot: SavedPlot) => void;
};

export function Library({ refreshKey, currentGenre, onOpen }: Props) {
  const [plots, setPlots] = useState<SavedPlot[]>([]);
  const [filter, setFilter] = useState("");
  const [genreFilter, setGenreFilter] = useState<GenreId | "all">(currentGenre);

  useEffect(() => {
    listPlots().then(setPlots).catch(console.error);
  }, [refreshKey]);

  const filtered = plots.filter((p) => {
    if (genreFilter !== "all" && p.genre !== genreFilter) return false;
    if (!filter) return true;
    const q = filter.toLowerCase();
    return p.title.toLowerCase().includes(q) || p.notes.toLowerCase().includes(q);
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
        <div className="library-controls">
          <select
            className="library-search"
            value={genreFilter}
            onChange={(e) => setGenreFilter(e.target.value as GenreId | "all")}
          >
            <option value="all">All genres</option>
            <option value="mystery">Mystery</option>
            <option value="scifi">Sci-Fi</option>
            <option value="pulp">Pulp</option>
            <option value="western">Western</option>
          </select>
          <input
            className="library-search"
            placeholder="Search…"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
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
                <span className="library-genre-tag">{getGenre(p.genre).name}</span>
                <span> · {new Date(p.createdAt).toLocaleDateString()}</span>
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
