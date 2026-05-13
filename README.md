# Fiction Factory

Erle Stanley Gardner's plot wheels — for four genres.

**[⬇ Download for macOS](https://github.com/dragontpe/fiction-factory/releases/latest)** — Apple Silicon

---

## What it is

In the 1920s the pulp lawyer Erle Stanley Gardner cut twelve cardboard plot wheels from manila file folders, spun them, and used the combinations to break plot anxiety while pumping out a million words a year. The originals are held at the Harry Ransom Center, UT Austin. They were documented in Fugate & Fugate's 1980 biography but had never been digitised before now.

Fiction Factory recreates Gardner's twelve wheels for **four genre packs**, each with its own twelve-wheel set, its own twelve-act story spine, and its own visual aesthetic. Spin individual wheels or hit Space to spin them all. The plot card assembles a story brief from the results.

## The four genres

| Genre | Era | Source canon | Aesthetic |
|---|---|---|---|
| **Mystery** | 1920s–1940s | Erle Stanley Gardner (Fugate, 1980) | Walnut + brass + aged cardboard. A detective's office at midnight. |
| **Science Fiction** | 1950s–1970s | Asimov · Bradbury · Le Guin · Tiptree · Dick · Clarke | Black + phosphor green + scanlines. A CRT terminal in 1971. |
| **Pulp Adventure** | 1920s–1940s | Doc Savage · Argosy · Adventure · Burroughs · Howard · Mundy | Oxblood + ochre + cream. A magazine cover, painted-illustration era. |
| **Western** | 1900s–1950s | Wister · Zane Grey · Max Brand · Haycox · L'Amour | Sun-bleached tan + dust red + dark brown. A wanted poster at dusk. |

Switch genres via the tabs in the header — wheel sets, palette, typography, and the title masthead all change.

## How it works

Each genre has **twelve wheels**, paralleling Gardner's original twelve:

- **Six large wheels** = the story spine. Inciting event → hero enters → first trouble → middle complication → dark moment → resolution. The spine follows Lester Dent's *Master Plot Formula* (1936) — the documented sibling to Gardner's mystery wheels.
- **Six small wheels** = texture. Setting, hero type, antagonist, prize/stakes, ally, and a twist.

Each wheel has ~25–40 short functional entries that compose with any combination of the others — so spinning all twelve produces a usable story skeleton, not a soup of contradictions.

## Features

- **Click any wheel** to spin it (2.8 s deceleration, lands on a result)
- **Spacebar** (or *Spin All*) to spin every unlocked wheel at once
- **Lock** any wheel from re-spins via the small toggle in its corner
- **Plot Card** in the right sidebar assembles results into a printable brief
- **Save plots** to the local SQLite filing cabinet — title, notes, favourite, search
- **PDF export** of the brief as a typed A5 plot sheet
- **Four genre packs** included, each with its own theme and wheel set
- **Per-genre filing** — your filing cabinet remembers which genre each plot belongs to

## Keyboard shortcuts

| Key | Action |
|---|---|
| **Space** | Spin all unlocked wheels |

Click a wheel to spin only that one. Hover and click the ○ in the corner to lock it.

## Sources

Wheel content is transcribed from or modelled on:

- **Mystery**: Fugate, Francis L. & Roberta B. *Secrets of the World's Best-Selling Writer: The Storytelling Techniques of Erle Stanley Gardner.* William Morrow & Co., 1980. Appendix I (The Fluid or Unstatic Theory of Plots), Appendix II (Page of Actors and Victims), Appendix VII (Departures from Normal Theory).
- **Science Fiction**: short-fiction canon of *Astounding/Analog*, *Galaxy*, *F&SF*, *New Worlds* (1950–1979).
- **Pulp Adventure**: *Adventure*, *Argosy*, *Doc Savage*, *The Shadow*, and Lester Dent's *Master Plot Formula* (1936).
- **Western**: *Western Story Magazine*, *Dime Western*, *Wild West Weekly*, *Lariat*, and the codified Wister/Zane Grey story structure.

The Gardner wheels themselves are held at the Harry Ransom Center, University of Texas at Austin, in the Erle Stanley Gardner papers.

## Building from source

Requires [Rust](https://rustup.rs/) and Node.js.

```bash
git clone https://github.com/dragontpe/fiction-factory.git
cd fiction-factory
npm install
npm run tauri dev         # development
npm run tauri build       # release bundle
```

Release artifacts land in `src-tauri/target/release/bundle/`.

## Tech stack

- [Tauri v2](https://tauri.app/) — desktop shell
- [React 19](https://react.dev/) + TypeScript — UI
- [tauri-plugin-sql](https://github.com/tauri-apps/plugins-workspace) — SQLite persistence
- [pdf-lib](https://pdf-lib.js.org/) — A5 plot-brief export
- Google Fonts: IM Fell English SC, Special Elite, VT323, Limelight, Cinzel, Rye, Stardos Stencil

## License

MIT
