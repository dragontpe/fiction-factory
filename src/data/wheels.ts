import { MYSTERY_WHEELS } from "./wheels-mystery";
import { SCIFI_WHEELS } from "./wheels-scifi";
import { PULP_WHEELS } from "./wheels-pulp";
import { WESTERN_WHEELS } from "./wheels-western";

export type Wheel = {
  id: string;
  name: string;
  subtitle: string;
  size: "large" | "small";
  entries: string[];
};

export type GenreId = "mystery" | "scifi" | "pulp" | "western";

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
  western: {
    id: "western",
    name: "Western",
    tagline: "Dime Western & Western Story, 1900–1955",
    source: "Wister · Grey · Brand · Haycox",
    wheels: WESTERN_WHEELS,
  },
};

export const GENRE_LIST: Genre[] = Object.values(GENRES);

export function getGenre(id: GenreId): Genre {
  return GENRES[id];
}

export function randomEntry(wheel: Wheel): number {
  return Math.floor(Math.random() * wheel.entries.length);
}
