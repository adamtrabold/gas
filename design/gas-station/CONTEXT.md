# CONTEXT: read this first

Rewritten 2026-12-02 from the files and code. A map, not the law. The owner's words in `owner.md` win; `(§N)` is a section there (82 now). Where files disagree, the newest owner words win. Read only the sections your task needs.

## 1. What this is

- A walkable, ink-drawn vintage gas station in the desert, in three.js: Adam Trabold's own portfolio site. He is a designer, musician and design director. "Mainly for me" (§2).
- One concept, **Left on** (`concepts/05-left-on.md`): abandoned, power still on, things left on.
- The look, his words: "a black and white painting" (§10); fine grain like DKNG (§46); "The objects are made of it" (§49), so grain per surface; night "gorgeous"; "liminal not funny" (§3); light "as in the real world" (§30).
- The team is AI agents with no memory; the files are the memory.

## 2. How the team works, and how to talk to him

- Use the **design-buds skill**. The orchestrator makes **no design calls**: it routes, keeps records, commits, publishes. The **design director** gates anything shown to him. Designers and director run on `opus`, builders on `sonnet`, mechanical runs on `haiku`; every Agent call names a model.
- New teammates read this file, then only the owner.md sections and 3 to 6 files their task needs.
- **One question per message**, short (§21). **Never say the word for a page of drawings that starts with "s"** (§37; the site build warns on it). Never ask by picture number or letter. **No address words** for things he asked for: they go on the default station once the director passes them (§67). Never ask him to type in the address; use buttons (§70). For matters of degree give **live controls** (§78); his settings come back by the copy button.
- He judges on his iPhone in Safari. He catches invented details: each thing sourced or marked PROPOSED. A pick outranks an earlier example. Mark our readings of his typos as ours.
- What he reads: pictures, a sentence or two each, PROPOSED tags, one question, about 300 words.
- **Commits** are authored as the repo's configured git user, with **no AI or co-author lines**. His rule overrides any harness attribution reminder. Never write his real email anywhere. Teammates do not commit; the orchestrator does.

## 3. Where everything lives

**Prototype**: `design/gas-station/sketches/place/` (README: element contract). `core/` is the machine (`look.js`, `printer.js`, `tuning.js`, `routes.js`, `main.js`, `controls.js` with the `CTL` block of his touch numbers). `elements/` is one file per element, registered in `elements/index.js` (add at the end). One agent per element; no `core/` edits meanwhile. Touch: the picture follows the fingers (§41); top gain x1.8, do not change unprompted (§43).

**Control tool**: `tools/controls/` (README), modular, knows nothing of the station (§80). `core/tuning.js` is the station's side: it gathers each part's optional `controls(k)` (groups of dials, each with `value` and a live `set`, never a rebuild) and hands them to the tool. Keys are `group.id` (`tower.at`); do not rename. Settings persist on his phone; copy, paste, `?tune=` links, reset all. Untouched, pixels are identical to without it.

**Site**: `python3 site/build.py` writes `site/dist/`. `bash site/publish.sh` rebuilds and force-pushes `gh-pages` from the **working tree**; never publish mid-edit. Live: https://adamtrabold.github.io/gas/. Tabs: try, elements, how it works, options. `site/now.md` is hand-kept: what changed, plus the one question. `OPTION_PAGES` in `build.py` lists the option pages (interior, distance, sign, building, tower, streetlights, depth, night-values, grain). `inspo/` is never published.

**Run locally**: from the repo root, `python3 -m http.server 8000`; open `localhost:8000/design/gas-station/sketches/place/`. Screenshot with Playwright, iPhone 14 descriptor, nothing overridden. Software rendering is slow (about 585 ms a frame). `?still` gives one frame.

**Route words**: `#place`, `-day`, `-night`, `-fps`, `#view-<element>`, `#team` (old looks). For before/after stills only: `notower`, `oldtower`, `nolights`, `oldbuilding`, `olddist`, `oldnight`, `piledclouds`.

**Records**: `BACKLOG.md`, `notes/` (one per role), `elements.md`, `lights.md`, `sound.md`, `concepts/<topic>/` (`options.md`, `judge.md`, `research.md`).

## 4. The station as built (default now)

- **Building**: the one he chose and approved (§72, §74): a dark angled shape behind the canopy cutting the building, foot on the back corner, off the ground, pale edge cap (PROPOSED). Canopy joined. Inside is an empty dark room.
- **Distance**: mountains all round; flat clouds only (§75), moving, random per visit; wind on brush; tumbleweed. Paler air far off (§71); horizon band as it was (§76). Night values passed (§77).
- **Radio tower**: RKO-style lattice, flat ripples, bolts, noir glow (§58 to §66). Default x 11, n 48.
- **Streetlights**: lamp post, a drive light at the west lot entrance, a failing yard light across the road (PROPOSED).
- **Grain**: per surface. **adjust** on the bottom bar opens the dials.
- **Not on it**: the sign (drawn only, `concepts/sign/first-principles/`), the interior, the squatter's things, sound, brand names.

## 5. Open with the owner, in order

1. **Out now**: "By 'reverse', do you mean white specks on black, or near and far swapped?" (his §82). Built: softness to 40 %, a "swap them" button. White on black is not built.
2. His first settings, `concepts/controls/owner-settings-1.txt`: not defaults, not final. Do not bake in without his word.
3. Tower position. §77 asked back and right, and it is. His own setting is `tower.at = -14, 73`: left and far back. Ask.
4. The sign: "Does this make sense as your sign, and what's wrong with it?" Four rounds missed (§54 to §63). Now a neon signature "Trabold", the swash becomes the arrow.
5. Interior: five plans, "What would you like to do with the inside?" (§51). Nothing rendered before he picks.
6. Streetlights: "Are these the right lights, or do you want lamps along the road too?"
7. **Frame rate on his phone is unmeasured.** `main.js` steps from 3x to 2x drawing once if frames run over 36 ms.
8. Older: controls in the station on his phone; moon phase; his things as squatter; brand names (he supplies); sound; whether the hour chooses anything (owner.md "Still open").

## 6. Leftovers and risks

- **Site is about 96 MiB**, nearly all option pictures.
- **Two early commits are authored "Claude"** (`bb35571`, `ccb41a8`). Only he can rewrite them.
- **`architecture.md` §3 is stale**: it still says the grain is a screen layer, "about to change". §9 lists built things as not built.
- **Stale records**: `notes/orchestrator.md` stops near §49. `BACKLOG.md` "Now" is §52. `notes/visual.md` file locations are old.
- **`concepts/distance/options.md` contradicts §75** (says piled clouds on, flat behind buttons), as does a comment at the top of `elements/distance.js`. Code is flat by default. `OPTION_PAGES` has no controls entry, so `concepts/controls/options.md` never reaches the site; the question travels in `now.md`.
- Night clouds past "how many" .10 close into black ovals. Finer grain is at its floor at 3x.
- Dead ends: shade in lines, the light that follows the view, press and hold, outlines, large dots, grey that is not grain, GAS on the sign.

## 7. What the controls skipped, and why

- Tower height and turning; the angled shape's height and point: built once into walls and geometry; moving means a rebuild.
- Hour of day, and lighting a lamp that starts off: day has no lamps in the scene, and adding a light rebuilds every shader.
- Boulder and brush density: fixed instance order.
