import { MYSTERY_WHEELS } from "./wheels-mystery";
import { SCIFI_WHEELS } from "./wheels-scifi";
import { PULP_WHEELS } from "./wheels-pulp";

export type Wheel = {
  id: string;
  name: string;
  subtitle: string;
  size: "large" | "small";
  entries: string[];
};

export type GenreId = "mystery" | "scifi" | "pulp";

export type Genre = {
  id: GenreId;
  name: string;
  tagline: string;
  source: string;
  wheels: Wheel[];
};

export const GENRES: Record<GenreId, Genre> = {
  mystery: {
    id: "mystery",
    name: "Mystery",
    tagline: "Erle Stanley Gardner's Plot Wheels",
    source: "Fugate & Fugate (1980)",
    wheels: MYSTERY_WHEELS,
  },
  scifi: {
    id: "scifi",
    name: "Science Fiction",
    tagline: "Pulp & New Wave, 1950–1979",
    source: "Astounding · Galaxy · F&SF",
    wheels: SCIFI_WHEELS,
  },
  pulp: {
    id: "pulp",
    name: "Pulp Adventure",
    tagline: "Two-Fisted Adventure, 1920–1949",
    source: "Adventure · Argosy · Doc Savage",
    wheels: PULP_WHEELS,
  },
};

export const GENRE_LIST: Genre[] = Object.values(GENRES);

export function getGenre(id: GenreId): Genre {
  return GENRES[id];
}

export function randomEntry(wheel: Wheel): number {
  return Math.floor(Math.random() * wheel.entries.length);
}
