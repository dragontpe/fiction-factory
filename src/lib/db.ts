import Database from "@tauri-apps/plugin-sql";
import type { GenreId } from "../data/wheels";

let dbPromise: Promise<Database> | null = null;

export function getDb(): Promise<Database> {
  if (!dbPromise) {
    dbPromise = Database.load("sqlite:fiction-factory.db");
  }
  return dbPromise;
}

export type PlotRow = {
  id: number;
  title: string;
  notes: string;
  results_json: string;
  favorite: number;
  genre: string;
  created_at: string;
};

export type SavedPlot = {
  id: number;
  title: string;
  notes: string;
  results: Record<string, number>;
  favorite: boolean;
  genre: GenreId;
  createdAt: string;
};

function rowToPlot(row: PlotRow): SavedPlot {
  return {
    id: row.id,
    title: row.title,
    notes: row.notes,
    results: JSON.parse(row.results_json),
    favorite: row.favorite === 1,
    genre: (row.genre as GenreId) || "mystery",
    createdAt: row.created_at,
  };
}

export async function savePlot(
  title: string,
  notes: string,
  results: Record<string, number>,
  genre: GenreId
): Promise<number> {
  const db = await getDb();
  const result = await db.execute(
    "INSERT INTO plots (title, notes, results_json, genre) VALUES ($1, $2, $3, $4)",
    [title, notes, JSON.stringify(results), genre]
  );
  return result.lastInsertId ?? 0;
}

export async function updatePlot(
  id: number,
  title: string,
  notes: string,
  results: Record<string, number>,
  genre: GenreId
): Promise<void> {
  const db = await getDb();
  await db.execute(
    "UPDATE plots SET title = $1, notes = $2, results_json = $3, genre = $4 WHERE id = $5",
    [title, notes, JSON.stringify(results), genre, id]
  );
}

export async function toggleFavorite(id: number, favorite: boolean): Promise<void> {
  const db = await getDb();
  await db.execute("UPDATE plots SET favorite = $1 WHERE id = $2", [favorite ? 1 : 0, id]);
}

export async function deletePlot(id: number): Promise<void> {
  const db = await getDb();
  await db.execute("DELETE FROM plots WHERE id = $1", [id]);
}

export async function listPlots(): Promise<SavedPlot[]> {
  const db = await getDb();
  const rows = await db.select<PlotRow[]>(
    "SELECT * FROM plots ORDER BY favorite DESC, created_at DESC"
  );
  return rows.map(rowToPlot);
}
