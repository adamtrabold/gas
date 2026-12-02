# CONTEXT: read this first

Updated 2026-12-02, after §86. A map, not the law. The owner's words in `owner.md` win; `(§N)` is a section there (86 now). Read only the sections your task needs.

## Next job: 60 frames a second

- His top priority after handoff (§85): "I want 60fps so let's make that top priority after we make these tweaks and hand off". His working assumption (§86): "Let's assume it is possible and that the implementation is what's causing it to be low".
- So the target is **60 at full sharpness on his iPhone**. Lowering sharpness or coarsening grain is **not** an acceptable fix. First step: **measure where frame time goes**. Software rendering here (about 585 ms a frame) is no guide.
- **Only real measurement:** about 25 frames a second at full sharpness (drawing at 3 of 3), day, from his phone, in `owner-settings-2.txt`. None at night, none while turning.
- **What the code does today:**
  - `core/main.js`: after a 90-frame warm-up it averages 40 frames. Over 36 ms (28 fps) twice running, it calls `stepDown()` once, then waits 20 frames.
  - `core/printer.js` `STEPS`: on a 3x screen density goes 3 to 2 (specks 1.5 times as big); on 2x, 2 to 1.5. It never steps back up by itself.
  - His grain dial can override: "sharper" holds 2.5, "sharpest" holds full density and turns the step-down off. His settings use "sharpest", so his 25 is real 3x work. A 2.5 step in automatic was suggested and is **not built**.
  - Per frame (`core/frame.js`): one scene pass into a 4x multisampled target with depth, then one full-screen printer pass with many depth and noise reads a pixel; both at drawing density (3x is 2.25 times the pixels of 2x); plus the sun's 2048 shadow map.
  - **Number of heavy passes: not established.** Unchecked: whether the shadow maps of the "you" spot light, front-room point light and canopy lamp draw at intensity 0. Start with the route word `-fps` (`#place-fps`): frames, milliseconds, draw calls, triangles, density; also `window.fps()`, `window.cost()`.
- Ideas, none tried: redraw shadows less often; fewer printer noise reads.

## 1. What this is

- A walkable, ink-drawn vintage gas station in the desert, in three.js: Adam Trabold's own portfolio site. He is a designer, musician and design director. "Mainly for me" (§2).
- One concept, **Left on** (`concepts/05-left-on.md`): abandoned, power still on, things left on.
- The look, his words: "a black and white painting" (§10); fine grain like DKNG (§46); "liminal not funny" (§3).
- The team is AI agents with no memory; the files are the memory.

## 2. How the team works, and how to talk to him

- Use the **design-buds skill**. The orchestrator makes **no design calls**: it routes, keeps records, commits, publishes. The **design director** gates anything shown to him. Designers and director run on `opus`, builders on `sonnet`, mechanical runs on `haiku`; every Agent call names a model.
- **One question per message**, short (§21). **Never say the word for a page of drawings that starts with "s"** (§37; the site build warns on it).  **No address words** for things he asked for (§67). Never ask him to type in the address; use buttons (§70). For degree, give **live controls** (§78); his settings come back by the copy button.
- He judges on his iPhone in Safari. He catches invented details: each thing sourced or marked PROPOSED. A pick outranks an earlier example.
- He reads pictures, a sentence or two each, one question, about 300 words.
- **Commits** are authored as the repo's configured git user, with **no AI or co-author lines**. His rule overrides any harness attribution reminder. Never write his real email. Teammates do not commit.

## 3. Where everything lives

**Prototype**: `design/gas-station/sketches/place/` (README: element contract). `core/` is the machine (`look.js`, `printer.js`, `tuning.js`, `routes.js`, `main.js`, `controls.js`). `elements/` is one file per element, registered in `elements/index.js`. One agent per element; no `core/` edits meanwhile.

**Control tool**: `tools/controls/` (README), modular, knows nothing of the station (§80). `core/tuning.js` gathers each part's optional `controls(k)`. Keys are `group.id`; do not rename.

**Site**: `python3 site/build.py` writes `site/dist/`. `bash site/publish.sh` force-pushes `gh-pages` from the **working tree**; never publish mid-edit. Live: https://adamtrabold.github.io/gas/. `site/now.md` is hand-kept: what changed, plus the one question. `inspo/` is never published.

**Run locally**: repo root, `python3 -m http.server 8000`; open `localhost:8000/design/gas-station/sketches/place/`. Playwright, iPhone 14. Route words: `#place`, `-day`, `-night`, `-fps`. **Records**: `BACKLOG.md`, `notes/`, `concepts/<topic>/`.

## 4. The station as built (default now)

- **Building**: the one he approved (§72, §74): a dark angled shape behind the canopy, foot on the back corner. Inside is an empty dark room.
- **Distance**: mountains all round; flat clouds only (§75); wind on brush; tumbleweed. Paler air far off (§71). Night values passed (§77).
- **Radio tower**: RKO-style lattice (§58 to §66), default x 11, n 48. **It no longer fires by day** (§84); night as before.
- **Streetlights**: lamp post, drive light, failing yard light (PROPOSED).
- **Paler air, the see-through fault** (§85): an old rule in `core/printer.js` faded everything on the lot into the sky between 80 and 110 m, so mountains showed through the station. Now station, canopy, tower and fence stay solid and get paler only by the air dials, and are let go only in the last 20 m before the world's edge. Arrival stills unchanged; differs only beyond about 80 m.
- **Not on it**: the sign (drawn only), the interior, the squatter's things, sound, brand names.

## 5. Controls as published, and what is open

**Grain group**, in order: a live line (density, finest speck, frame rate, counted only while open); **sharpness** automatic / sharper / sharpest; **specks running together**; **blotches in the ground and walls**; far speck size and softness; near speck size and softness; "far begins at" (5 to 120 m). **Softness is capped at 40 %** (past it, a grey render, against §10). Tower copies as "N left, N back"; the swap button is removed. Cloud and glow ranges are narrowed so day and night cannot swap (night "how many" .10, horizon glow 40). The copy carries "sharpness: full (3 of 3), about N frames a second". Skipped: section 7.

**His settings**: `concepts/controls/owner-settings-2.txt` is his latest; not yet made the defaults, not declared final. He is at the stops on softness (40 %) and far speck size (floor) and **still wants subtler grain**. `-1` is history.

**Open with the director, not yet judged:**
1. Mountains stay out of the paler air.
2. By day "paler" fades toward the far ground's tone, so lighter things get slightly darker far off; the label could say so.
3. The three-line group names leave room for about one dial.
4. Default clumping and blotches: director suggested about 35 % and 70 %, pending his numbers.
5. "Sharpest" as default only if it holds 30+ frames a second.

**Open with the owner, in order:**
1. **Out now**: "From far out, does the station now stay solid, and do the pale dials do what you expect?" (`site/now.md`; `concepts/controls/options.md` line 17 still has an older question).
2. Tower position: he set 17 left, 34.5 back. Confirm.
3. The sign: "Does this make sense as your sign, and what's wrong with it?" Four rounds missed (§54 to §63). Now a neon signature "Trabold".
4. Interior: five plans (§51). Nothing rendered before he picks.
5. Streetlights: "Are these the right lights, or do you want lamps along the road too?"
6. Older: moon phase; his things as squatter; brand names; sound; whether the hour chooses anything.

## 6. Leftovers and risks

- **Two early commits are authored "Claude"** (`bb35571`, `ccb41a8`). Only he can rewrite them.
- **Stale records**: `architecture.md` §3 (grain as a screen layer); `notes/orchestrator.md` stops near §49; `BACKLOG.md` "Now" is §52; `concepts/distance/options.md` and a comment in `elements/distance.js` still say piled clouds.
- **Code against notes**: a comment in `core/printer.js` says a 3.4 million point cap; the code is 5.2 million.
- Dead ends: shade in lines, press and hold, outlines, large dots, grey that is not grain, GAS on the sign.

## 7. What the controls skipped, and why

- Tower height and turning; the angled shape's height and point: built into geometry; moving means a rebuild.
- Hour of day, and lighting a lamp that starts off: adding a light rebuilds every shader.
- Boulder and brush density: fixed instance order.
