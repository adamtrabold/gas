# The project site

A small viewing site for the gas station project, generated from this repo and published with GitHub Pages.
It looks and works like the synths-to-go site. It is for the prototypes and for how the place works
(owner record, section 37), and for option pages the owner chooses between. The address itself opens straight onto the station:

- **the station** (`/`) — the same page as `try/`, with one small **workshop** link in its top left corner. The build adds
  that link when it copies the page (the station's own `index.html` is untouched). The root copy is served with
  `<base href="try/">`, so its files load from `try/` and are not copied twice. `try/` still works as before.
- **workshop** (`workshop/`) — the old viewer. It opens on the hand-kept note from `site/now.md` (the latest changes and
  the one question), then plain links to the rest: **elements** (`elements.md`, then `lights.md`; where the
  station has a view of one element such as `try/#view-pump`, it is embedded under the heading, see "Elements in 3D"),
  **how it works** (`concepts/05-left-on.md`, `controls.md`, `00-shared.md`, `sound.md`, `architecture.md`), the
  **sound test**, and the open option pages: interior plans, the sign and streetlights (streetlights stays until the
  owner answers it). Answered option pages (distance, building, tower, near and far, the night, the grain) and the
  controls test page are not published; they stay in the repo. Option pictures are in `workshop/options/`.
- **old links** — `/#workshop`, `/#elements`, `/#how-sound` and the rest of the old viewer's addresses are passed on to
  `workshop/` with the `#` kept; `walk/` goes to `try/`.

Everything else stays in the repo and is not published: stills, notes, scores and judgments, the owner
record, jobs, history, earlier concepts, and everything under `inspo/`. The only pictures published are the ones the
option pages use, and the prototype's own paper textures. Unknown addresses in the workshop land on its first screen.

## Commands

- **Build:** `python3 site/build.py` writes `site/dist/` (git-ignored). Needs Python 3 with `markdown`
  (`pip install markdown`).
- **Look at it locally:** `python3 -m http.server -d site/dist 8000`, then open http://localhost:8000/.
- **Publish:** `bash site/publish.sh` rebuilds and force-pushes `site/dist/` to the `gh-pages` branch, which
  GitHub Pages serves at https://adamtrabold.github.io/gas/.

## What is where

- `build.py` renders the records above to HTML, copies the prototypes (the station is `index.html` plus the modules in
  `core/` and `elements/`; the two test pages are one file each) with the three.js import path fixed
  (behaviour untouched; the build stops if one starts loading files it doesn't know about), and writes the station at `index.html` and the viewer at `workshop/index.html`. The nav words are the `WORDS` table at its top.
- `app.html` is the viewer: styles and script, with the data dropped in by the build.
- `now.md` is the one hand-kept file: a few lines on what changed last and the one thing being asked. It is shown
  as it is.

## Option pages

Each `options.md` is written in ordinary markdown, and its pictures are ordinary markdown images with relative paths
(`![the north plan](plan-a.svg)`) beside it. The build copies each picture it references into `dist/options/<name>/`
(only from inside that page's own `concepts/` folder, and only png, svg or jpg), rewrites the address to that relative
path so it works from a sub-path on GitHub Pages, and shows it the full width of the column with the markdown's alt text.
Tapping a picture opens the file itself in the browser, so it can be pinch-zoomed. A picture that can't be copied (another
folder, a missing file, a web address) shows its words only. To add or rename a page, edit `OPTION_PAGES` in `build.py`;
the nav word is `WORDS["options"]`.

**Nothing from `design/gas-station/inspo/` is ever copied or linked.** The build fails if any path in `dist/` contains
"inspo" or if an unexpected image turns up in the output.

## Elements in 3D

Nothing to do in `site/`. When the prototype gains a view, write its hash (for example `#view-pump`) in
`design/gas-station/concepts/look-notes.md`. The build picks up every `#view-name` in that file and embeds it
under the element whose heading contains that name ("1. Pump (two of them)" for `view-pump`; hyphens match
spaces). For a name that doesn't match a heading, add a line to `ELEMENT_VIEWS` in `build.py`. A hash the
prototype's own source doesn't mention is skipped, so nothing shows before it works. On the page only the view
most in sight is loaded, and it is unloaded when scrolled away; touches scroll the page until the button under
it is tapped.

The prototype is published at `try/` (it was `walk/`; old links are passed on, name after the `#` included).

Markdown in the repo is the source; the site shows it as HTML. Don't edit records for the site's sake.
