import { useState } from "react";
import type { Wheel } from "../data/wheels";

type Props = {
  wheels: Wheel[];
  results: Record<string, number>;
  spinning: Record<string, boolean>;
  title: string;
  notes: string;
  onTitleChange: (s: string) => void;
  onNotesChange: (s: string) => void;
  onSave: () => void;
  onExportPdf: () => void;
  saving: boolean;
};

export function PlotCard({
  wheels,
  results,
  spinning,
  title,
  notes,
  onTitleChange,
  onNotesChange,
  onSave,
  onExportPdf,
  saving,
}: Props) {
  const [showAll, setShowAll] = useState(false);
  const filledCount = wheels.filter((w) => results[w.id] !== undefined).length;
  const allFilled = filledCount === wheels.length;

  return (
    <div className="plot-card">
      <div className="plot-card-header">
        <input
          className="plot-card-title"
          placeholder="Untitled Plot"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
        />
        <div className="plot-card-meta">
          {filledCount}/{wheels.length}
        </div>
      </div>
      <div className="plot-card-body">
        {wheels.map((w) => {
          const idx = results[w.id];
          const isSpinning = !!spinning[w.id];
          if (idx === undefined && !isSpinning && !showAll) return null;
          return (
            <div key={w.id} className={`plot-card-row ${idx === undefined ? "empty" : ""}`}>
              <div className="plot-card-row-label">{w.name}</div>
              <div className="plot-card-row-value">
                {isSpinning ? (
                  <span className="muted">…</span>
                ) : idx !== undefined ? (
                  w.entries[idx]
                ) : (
                  <span className="muted">—</span>
                )}
              </div>
            </div>
          );
        })}
        {filledCount === 0 && (
          <div className="plot-card-empty-message">
            <em>Spin a wheel to begin.</em>
          </div>
        )}
      </div>
      <textarea
        className="plot-card-notes"
        placeholder="Notes — what does this become?"
        value={notes}
        onChange={(e) => onNotesChange(e.target.value)}
        rows={3}
      />
      <div className="plot-card-actions">
        <button onClick={() => setShowAll((v) => !v)} className="ghost-button">
          {showAll ? "Hide blanks" : "Show all"}
        </button>
        <button onClick={onExportPdf} disabled={!allFilled} className="ghost-button">
          PDF
        </button>
        <button onClick={onSave} disabled={saving || filledCount === 0} className="primary-button">
          {saving ? "Saving…" : "Save"}
        </button>
      </div>
    </div>
  );
}
