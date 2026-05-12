# Fiction Factory

Erle Stanley Gardner's twelve plot wheels, as a Tauri desktop app.

## What this is

A faithful digital recreation of the twelve cardboard plot wheels Gardner cut
from manila file folders sometime in the late 1920s — six large (~8") and six
small (~4"), each with a brass-fastener arrow at the center.

Spin them. Get a plot.

## The twelve wheels

**Large (story spine):**

1. Acts of Villainy as Story Base
2. Contact with Act of Villainy
3. Simple Conflicts Against Villain
4. Complicating Circumstances
5. Further Complications
6. Solution

**Small (texture):**

1. Setting
2. Motive
3. Hostile Minor Characters
4. Intended Escape
5. Blind Trails
6. General Incidentals

## How it works

- Click any wheel to spin it.
- Press **Space** (or click "Spin All") to spin every unlocked wheel.
- Hover a wheel and click the ○ to **lock** it — locked wheels don't re-spin.
- The Plot Card below assembles the results into a printable brief.
- Save plots to the filing cabinet, or export as PDF.

## Sources

Wheel content is transcribed from:

- Fugate, Francis L. & Roberta B. Fugate. *Secrets of the World's Best-Selling
  Writer: The Storytelling Techniques of Erle Stanley Gardner.* William Morrow
  & Co., 1980. Appendix I (Fluid or Unstatic Theory of Plots), Appendix II
  (Page of Actors and Victims), Appendix VII (Departures from Normal Theory).

The wheels themselves are held at the Harry Ransom Center, University of
Texas at Austin, in the Erle Stanley Gardner papers.

## Stack

Tauri v2 + React 19 + TypeScript + Vite + SQLite (via `tauri-plugin-sql`) +
pdf-lib for export.

## Develop

```bash
npm install
npm run tauri dev
```

## Build

```bash
npm run tauri build
```

Produces `src-tauri/target/release/bundle/macos/Fiction Factory.app`.

## Keyboard shortcuts

- **Space** — spin all unlocked wheels
