# Handoff

> Last updated: 2026-05-13 (post v0.1.0 public release)

## What Was Done

- **v0.1.0 shipped publicly** to GitHub: https://github.com/dragontpe/fiction-factory
  - Release with Apple Silicon DMG: https://github.com/dragontpe/fiction-factory/releases/tag/v0.1.0
  - Public-facing README at repo root
- **Four genre packs in one app**, each with its own twelve wheels + theme:
  - **Mystery** — Gardner, content from Fugate 1980 (Appendices I, II, VII). Walnut + brass + cardboard. Header: `FICTION FACTORY`.
  - **Science Fiction** — 50s–70s canon. Black + phosphor green CRT, scanlines, VT323 font. Header: `FICTION FACTORY/68`.
  - **Pulp Adventure** — Doc Savage / Argosy. Oxblood + ochre + cream, Limelight masthead. Header: `FICTION FACTORY/35`.
  - **Western** — Zane Grey / Haycox. Sun-bleached tan + rust + dark brown, Rye/Stardos Stencil display. Header: `FICTION FACTORY/85`.
- **Architecture**: each genre is `src/data/wheels-{id}.ts`, registered in `src/data/wheels.ts` `GENRES` map. Add a fifth by writing a new wheels file, importing it, adding to `GenreId` union and `GENRES` record. Theme is a `.theme-{id}` CSS class — Wheel/PlotCard/etc consume CSS variables (`--disc-grad-0`, `--accent`, `--display-font`, etc.) so no component code needs to change per genre.
- **State split that matters**: `targets` drives wheel rotation (set immediately on spin), `results` drives the plot card reveal (set only after the 2.8s animation completes). Don't merge them or the "card fills before spin lands" bug returns.
- **DB**: SQLite via tauri-plugin-sql, `plots` table with a `genre` column added by migration v2. Library filters by genre; switching genres clears in-flight plot state.

## In Progress

- Nothing pending. Working tree clean, v0.1.0 tagged and released.

## Next Steps (prioritised)

1. **Sound design** — typewriter clicks per wheel detent + paper-shuffle on save. Each theme can have its own sample set (typewriter for Mystery, electronic chirps for Sci-Fi, gunshot reload for Western, etc.). Sample sources: `~/typingpool/` TappyType corpus.
2. **Custom wheel editing UI** — let user add/edit/remove entries per wheel. Data already in SQLite-friendly shape; just need a "Rewire the Factory" view.
3. **Fluid Theory drill-down** (Mystery only) — Fugate Appendix I has a 3-level hierarchy (e.g., Acts of Villainy → Steals → 18 sub-types). Optional advanced UI: a second wheel appears with sub-options after the first lands.
4. **A fifth genre** — Romance? Horror? Hardboiled Noir as distinct from Cozy Mystery? Cookbook is in place for fast adds.
5. **Universal binary** — currently aarch64-only. `npm run tauri build -- --target universal-apple-darwin` for Intel + Apple Silicon if there's demand.
6. **Notarisation** — currently Gatekeeper-warns on first open. Codesign + notarise via Apple Developer for a smoother install.

## Context

- The "9.8M permutations" Gardner number on writer blogs is **fabricated** — assumes 56⁴ but Gardner had twelve wheels, not four. Don't reproduce.
- The Edgar Wallace origin story is also **fake** (Stephen King, *On Writing*, 2000) — no patent, no contemporary record.
- Lester Dent's *Master Plot Formula* (1936, public domain, free online) is the documented sibling to Gardner's wheels — used as the structural spine for the Sci-Fi, Pulp, and Western large wheels.
- **Wheel design discipline** (learned the hard way on Sci-Fi v1 → v2): each entry must occupy ONE short functional slot (3–10 words), never the whole plot. Premise-level entries collide. Cultural-Echo-style meta wheels don't work — replace with functional ones like Stakes/Twist.
- Layout assumes ≥1100px wide window (sidebar collapses to 320px below 1180px; wheels reflow but it gets cramped).

## Open Questions

- Should this stay free forever or become a small commercial download (Slushpile-style $X one-time)? Currently MIT + free download.
- Any interest in iOS port? Tauri 2 mobile is real.
- A "Random Genre" toggle that rolls genre + wheels together?

## Files of note

- `src/data/wheels.ts` — genre registry + types
- `src/data/wheels-{mystery,scifi,pulp,western}.ts` — ~25–40 entries per wheel × 12
- `src/components/Wheel.tsx` — SVG wheel + spin animation; all colors from CSS vars
- `src/App.tsx` — `targets` vs `results` state split (around `spinWheel`)
- `src/styles.css` — themes defined as `.theme-{id}` blocks at the top, per-element overrides below
- `src-tauri/migrations/0001_init.sql` + `0002_genres.sql`
- `~/wiki/wiki/Fiction Factory.md` — Obsidian project article (update for v0.1.0 next session)
