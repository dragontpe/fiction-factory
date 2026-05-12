# Handoff

> Last updated: 2026-05-12 14:08

## What Was Done

- **v0.1 shipped end-to-end.** Tauri v2 + React 19 + TS + SQLite + pdf-lib. `.app` installed at `/Applications/Fiction Factory.app`. DMG at `src-tauri/target/release/bundle/dmg/`.
- **Twelve wheels implemented** — 6 large (Acts of Villainy, Contact with Villainy, Simple Conflicts, Complicating Circumstances, Further Complications, Solution) + 6 small (Setting, Motive, Hostile Minor Characters, Intended Escape, Blind Trails, General Incidentals).
- **Content transcribed** from Fugate & Fugate, *Secrets of the World's Best-Selling Writer* (1980) — Appendix I (Fluid Theory), Appendix II (Page of Actors and Victims), Appendix VII (Departures from Normal). Setting + General Incidentals were filled with period entries in Gardner's voice (not in the appendices). All wheel data lives in `src/data/wheels.ts`.
- **Two early bugs fixed mid-session:** (1) Plot card was overlaying the wheels — moved card to right sidebar with toggle. (2) Card was filling before spin completed — split state into `targets` (animation) vs `results` (revealed), reveal happens at the 2.8s timeout.
- **Skeuomorphic aesthetic** — walnut desk, lamp glow, aged cardboard wheels (SVG radial gradient + turbulence filter), brass-fastener centers, Special Elite + IM Fell English SC fonts, paper plot card with slight rotation.
- **Persistence + export** — SQLite via `tauri-plugin-sql` for saved plots (title/notes/favorite); A5 PDF brief via `pdf-lib`.
- **Git** initialized with one commit; **Obsidian wiki article** at `~/wiki/wiki/Fiction Factory.md` + `000-INDEX.md` updated.

## In Progress

- Nothing pending. Working tree clean. App is fully functional for Frank's personal use.

## Next Steps

1. **Sound design** — typewriter clicks per wheel detent + paper-shuffle on save. Sample source: `~/typingpool/` TappyType corpus (already extracted from Mac resource fork).
2. **Custom wheel editing UI** — let user add/edit/remove entries per wheel. Data already in SQLite-friendly shape; just need a "Rewire the Factory" view.
3. **Fluid Theory drill-down mode** — Fugate Appendix I has 3-level hierarchy (e.g., Acts of Villainy → Steals → 18 sub-types of what gets stolen). Optional advanced UI: a second wheel appears with sub-options after the first lands.
4. **Genre packs** — Hill's Plot Genie tables on archive.org for Western/Romance/Sci-Fi. Wheel structure already supports it.
5. **Radial-text orientation** — text currently rotates with angular position (wheel-of-fortune style). Authentic Gardner wheels read radially outward like spokes. One-line CSS change in `Wheel.tsx`.

## Context

- **The "9.8M permutations" claim is fabricated** — assumes 56⁴ but Gardner had twelve wheels not four. Drop from any future copy.
- **Edgar Wallace origin is fake** — Stephen King invention in *On Writing*. Use only Gardner's name.
- **Gardner barely used the wheels himself** — Fugate p.135 says "no evidence of stories plotted with them." They were a thinking exercise. The Fluid Theory was his real working tool. Lean into Gardner's own ambivalence rather than over-promising.
- **State split that matters:** `targets` drives wheel rotation, `results` drives card reveal. Don't merge them or the bug returns.
- **Layout assumes ≥1100px wide.** Card sidebar = 360px (320px below 1180px viewport). Below 1100, wheel rows wrap and it gets cramped.

## Open Questions

- Should this stay private/personal forever, or go on itch.io after polish? Frank said personal for now.
- Want sound on by default, or behind a toggle?
- Drill-down (Fluid Theory) — replace wheel mode, or alternate "Advanced" tab?

## Files of note

- `src/data/wheels.ts` — all wheel content, ~500 lines
- `src/components/Wheel.tsx` — SVG cardboard wheel + spin animation
- `src/App.tsx` — `targets` vs `results` state split (see lines around `spinWheel`)
- `src-tauri/migrations/0001_init.sql` — plots schema
- `src/lib/pdf.ts` — A5 brief export
- `~/wiki/wiki/Fiction Factory.md` — Obsidian project article
