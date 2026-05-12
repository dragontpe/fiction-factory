ALTER TABLE plots ADD COLUMN genre TEXT NOT NULL DEFAULT 'mystery';
CREATE INDEX IF NOT EXISTS idx_plots_genre ON plots(genre);
