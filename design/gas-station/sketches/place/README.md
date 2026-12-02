# The place — the walked prototype

The gas station as a place you walk round, drawn in fine grain. The owner judges it on his iPhone. It is plain ES modules: no bundler, no build step, one dependency (the vendored three.js in `../ink-is-shadow/vendor/`).

It was one 900-line file. It is now split so that several people can each build one element at the same time. The split changed no picture (see "Proving nothing changed").

## Run it

```
cd design/gas-station/sketches
python3 -m http.server 8000
```

Open `http://localhost:8000/design/gas-station/sketches/place/` after `python3 -m http.server 8000` **from the repository root** (the panel of dials is a tool at `tools/controls/`, outside `sketches/`; three.js is shared from `sketches/ink-is-shadow/`). The project site copies this folder as it is (`python3 site/build.py`, from the repo root).

## What is where

```
place/
  index.html        markup and one boot line. Nothing else.
  core/             the machine. Don't edit while elements are being built (see "Rules").
    main.js           the boot: build the place, start drawing
    routes.js         what the address asks for: views, hours, looks, the viewer, #fps
    plan.js           the few measurements more than one module needs
    stage.js          renderer, scene, camera, your eye
    look.js           THE LOOK, first half: the one material everything is made of
    materials.js      the stuffs several elements share (plaster, steel, wood, tin, glass, rubber)
    printer.js        THE LOOK, second half: the last pass. Tone becomes grain here. Size and density
    lights.js         the hour, the sun and moon, the sky's light
    controls.js       the settled controls. His numbers are the one block `CTL`
    kit.js            the helpers and stock materials elements are built with: `k`
    tuning.js         the panel of dials: gathers every part's `controls(k)` and hands them to tools/controls/
    build.js          builds every element, then puts away what the open view doesn't show
    frame.js          one frame
    viewer.js         the object viewer (#view-…)
    fps.js            the frame-rate readout (#fps)
    probes.js         window.* hooks the measuring scripts call
    three.js          the one line that says where three.js is
  elements/         ONE FILE PER ELEMENT, named after elements.md
    index.js          the registry: one line per element
    desert.js road.js building.js canopy.js slab.js pump.js sky.js
    scrub.js boulders.js poles.js fence.js                          the environment
    sign.js oil-rack.js air-post.js bench.js phone-box.js
    front-room.js aisle.js ground-marks.js                          earlier hand, only behind #team
    lamp-marks.js fence-old.js                                      leftovers of earlier looks, only behind #team
  paper/            each material's paper (to be replaced by his scans, file for file)
  strokes.js        the earlier looks' stroke sheet
  *.js, *.py        measuring scripts (see the end)
```

## Seeing things

| Address | What |
|---|---|
| `#place` (or nothing) | The whole place, from across the road |
| `#together`, `#pump`, `#slab` | The three studies |
| add `-day` or `-night` | The hour: `#place-night` |
| `#view-pump`, `#view-slab`, `#view-canopy` | **One element alone**, on plain paper, to turn and zoom. Add `-night` |
| add `-fps` | The frame-rate readout: `#place-night-fps` |
| add `-debug` | The controls readout |
| `#together-dots-day`, `#together-dots-night`, `#together-dots-night-light`, `#team…` | The earlier looks, for comparison only |
| `?still` | One still frame, nothing moving (what the scripts photograph) |

The words after `#` join with dashes in any order. `concepts/look-notes.md` lists every route. A new element gets its own `#view-name` by declaring `view` (below); write the hash in `look-notes.md` and the site embeds it under the element's heading.

## The element contract

An element is one file in `elements/` that exports one plain object. It imports nothing: everything it needs arrives as `k` (the kit).

```js
export default {
  name: 'lamp-post',          // the file's name, and the element's name in elements.md
  shownIn: ['together', 'place'],   // which of the four views it is part of: 'place', 'together', 'slab', 'pump'. None: only behind #team
  build(k) { … },             // REQUIRED. Add your meshes and lights to k.scene (the helpers do it for you)

  // all optional:
  layer: 'lamp-post',         // the name it is shown and hidden by (?hide=lamp-post). Default: its name
  solid: k => [[x, n, r]],    // what can't be walked through: circles [x, n, radius], rectangles [x0, x1, n0, n1]. Asked only in views it is shown in
  view: { study, hide, orbit },   // how it appears alone in the object viewer, as #view-<name> (see below)
  controls(k) { … },          // dials for the panel (see "Controls"): what in it can be changed live
  frame(k, you) { … },        // anything it needs every frame. you: { x, n, eye, heading, pitch, inside } (where you are and look)
  materials: { name: { … } }, // a kind of stuff that is this element's own (see "Materials")
  sky: `glsl`,                // only sky.js: the sky and far land for the last pass
};
```

- **Lights it owns** are made in `build` and added to the scene like anything else. Tell the look about a fixed lamp with `k.lamp(light, reachInMetres)`: that is what lets you throw a shadow from it. Switch a light off with `light.visible = false`, not only intensity 0 (an invisible light costs nothing). A phone can afford two or three lights that cast shadows in all.
- **The glow of electricity** (owner.md 60, 61: "noir glow"; "The glow is related to the electricity in general"). Any electric thing that is hot (a bulb, a spark, neon) asks for one: `const g = k.glow([x, n, u], radiusInMetres, strength)`, strength 0 to 1 (1: bare paper at the middle). Change it any time with `g.set(s)`, for a flicker or a blink; at 0 it costs nothing. `core/glow.js` does the rest: a soft disc of light in the air, square to you, at the source. It can only make things lighter (MAX blending), so what is behind keeps its own grain, thinning toward paper as you near the source. It shows over the sky too (one line in the printer, compiled in only once a glow exists). It lights nothing: pair it with a real light (above) for what the light does. Night only (by day nothing is built). One dial for all of them: `?glow=` (1; 0 for none). Each glow is two draw calls while it is on. Keep radii honest: about 1 to 2 m for a bulb, more for a spark. Example: `elements/radio-tower.js` (the beacon, the sparks), `elements/streetlights.js`.
- **`view`**: `study` is the view whose light, hour and company it borrows (`'together'`, say). `hide` lists layers to put away so it stands alone. `orbit` is where the camera goes round: `[x, up, -n, distance, nearest, farthest, starting angle round, starting angle above]`, the angles in radians.
- **Coordinates**: metres. `x` east, `n` north, `u` up. The sign is at 0, 0; the building's front is at n = 16. `k.v(x, n, u)` makes a three.js vector (three's own z is `-n`).

### A worked example to copy

`elements/lamp-post.js`:

```js
// ELEMENT 9 (part), THE LAMP POST (elements.md 9). A stand-in to show the contract: a rusted steel pole with a dome shade, at the east end of the slab.
export default {
  name: 'lamp-post',
  shownIn: ['together', 'place'],
  solid: () => [[9, 10, .3]],
  view: { study: 'together', hide: ['pumps', 'slab', 'shell', 'canopy'], orbit: [9, 2.2, -10, 10, 4, 22, .5, .1] },
  build(k) {
    const { rod, inkMat } = k;
    const post = inkMat('steel', { tone: .55, vert: true, round: [.4, 4], rust: 1 });   // round: [metres round it, metres along it]
    rod(.05, .07, 4, 9, 10, 0, post);                                                  // radius at the top, at the foot, height; then x, n, u of its foot
    rod(.04, .24, .14, 9, 10, 4, inkMat('steel', { tone: .7, round: [1.4, .2] }));     // the shade: a short rod that widens downward
  },
};
```

Then two lines in `elements/index.js`: `import lampPost from './lamp-post.js';` and `lampPost` at the end of the list. Open `#view-lamp-post` to see it alone and `#place` to see it in the place.

### The kit: what `k` holds

| | |
|---|---|
| `T`, `scene`, `v(x, n, u)` | three.js, the scene, a point |
| `box(w, d, h, x, n, u, material, parent)` | a box: wide (x), deep (n), high, standing on `u`. Casts and takes shadows |
| `rod(rTop, rFoot, h, x, n, u, material, parent)` | a post |
| `plane(w, h, x, n, u, material, parent, turn)` | a flat upright card (paint) |
| `label(text, w, h, font)` | a material with lettering on it, for a `plane` |
| `inkMat(kind, options)` | **the** material: a surface of some stuff, in the look. Options: `tone` (how pale the stuff is, 1 white), `rust`, `stain`, `vert` (grain runs up), `round: [metres round, metres along]` for curved things, `seed: [a, b]` to shift its wear, `fine` |
| `Wm Wt Wd Wp Wk Wa`, `K`, `LIT` | stock materials: plaster, steel (two tones), a steel post, wood, plaster with no skylight; flat black paint; flat white |
| `wire(instancedMesh, a, b, sag, i0, n)` | a sagging wire in n pieces |
| `lamp(light, reach)` | tell the look about a fixed lamp |
| `glow(at, radius, strength)` | the glow of electricity round a hot source (below). Returns `{ set(strength) }` |
| `layer(name)` | tag what you have added so far with another layer name (rarely needed) |
| `rng(seed)` | a random stream of your own, the same on every load. Never `Math.random()`: stills must repeat |
| `parts` | things one element hands another by name: `parts.ground`, `parts.far`, `parts.inner` |
| `num('name', default)`, `Q`, `HASH` | a dial from the address (`?name=2`) |
| `NIGHT DAY SUN MOON`, `GR`, `TEAM`, `VIEW`, `PLACE`, `VIEWER` … | the hour and the view that is open |
| `BX0 BX1 FN BN BH WT` … | the building's plan (`core/plan.js`) |

`thing`, `mark`, `dr`, `sheetR`, `paintTex`, `THING`, `SU` are for the earlier looks' code; new elements shouldn't need them.

### Materials

The look is one material with many stuffs. A stuff is a number, a paper and a few lines of GLSL saying what its **matter** is (mottle, joints, cracks, stripes: fixed to the thing, never the light). Shared stuffs are in `core/materials.js`, where the variables a piece of GLSL may use are listed. A stuff that belongs to one element is declared in that element's file, so two people never edit the same shader: see `road.js` (blacktop: the road's lines and cracks), `slab.js` (concrete), `canopy.js` (fascia), `desert.js` (dirt). Leave `mk` out of a new one and it is numbered for you.

## Controls: the panel of dials

The word **adjust** on the bottom bar opens a strip of dials over the lower third of the screen (owner.md 78 to 81). The tool that draws it lives at `tools/controls/` at the repository root (README there). It knows nothing of the station. `core/tuning.js` is the station's side: it collects the dials each part declares and hands them to the tool.

**Declaring dials.** An element (or a core module) may export `controls(k)`. It returns groups of dials bound to its own values:

```js
controls(k) {
  const st = this.st; if (!st) return [];          // nothing built (another view, notower): no dials
  return [{ group: 'tower', label: 'tower', order: 1, note: '', dials: [
    { id: 'rings', label: 'how wide the rings spread', min: 4, max: 30, step: .5, value: st.ring, format: v => v + ' m', set: v => { st.ring = v; } },
  ] }];
},
```

- `value` is today's number, read from the thing. `set(v)` changes the thing at once: a uniform, a position, a light's intensity. Never something that rebuilds a shader or the geometry.
- Kinds: `slider` (the default: `min max step format`), `pad` (a point on a plan: `x y step draw`), `toggle`, `choice`, `counter` (a whole number stepped by a button, e.g. a new pattern), `buttons` (actions: `buttons: [{ label, run(api) }]`; `api.get(key)` and `api.set(key, v)` reach any dial), `text` (a line of plain words between dials: `text: '…'`; not a value).
- Groups with the same id are joined, so several elements can add to `lamps`. `order` sorts them. The four he asked for by name come first (tower 1, grain 2, horizon glow 3, clouds 4), the rest after (10 and up).
- Labels are plain words. Each dial's key is `group.id` (`tower.at`, `grain.near-size`). Keys are what the copied text and the `?tune=` link carry, so don't rename one lightly.
- If a dial's starting number is rounded or worked out (an angle, a 1 − tone), make `set` put back the exact original when it is given the starting value. Reset has to give the approved picture, pixel for pixel.

**What it costs.** Declaring dials costs nothing per frame. With nothing changed no `set` runs, and the station draws the same pixels as without the panel (checked: day and night stills). The panel draws only while open.

**Settings.** Kept on his phone (localStorage `gas-station-dials`). They are carried through day and night and the views, because those are reloads of the same page. **copy** puts a short text on the clipboard: the changed values, a `?tune=` link, the drawing density (`drawn at 3x`; core/main.js drops to 2x when frames run long), and where he stood (place, view, hour, the visit's cloud pattern) with a link that opens exactly that. **paste** reads such a text back. **reset all**, or **reset this** for one group, puts back today's picture. Opening a `?tune=…` link sets those values (they then become his phone's own).

## The dials

- **His controls:** the block `CTL` at the top of `core/controls.js`. That block and nowhere else.
- **The look, from the address** (`?name=value`): `gpx` (pixels a point of grain), `gsoft`, `gcomp`, `gex`, `ggam`, `gmot` (mottle), `gpap` (paper), `bnsig`, `sky`, `moon`, `moonsize`, `moonel`, `cloud`; night: `nt0`, `ntg`, `nlum`, `ngam`; the canopy lamp: `lampi`, `lampreach`, `lampcone`.
- **Drawing cost:** `msaa` (4), `dpr`, `res`, `maxpx`.
- **Where you stand:** `x`, `n`, `head`, `pitch`, `h` (eye height), `fov`; `hour`, `decl`; `hide=layer,layer`; `body=0` (no shadow of yours).
- Every dial is a `num('name', default)` in the code: search for `num(` to find them all. `notes/visual.md` says what each look dial does.

## The frame-rate readout

Add `fps` to any address: `#fps`, `#place-night-fps`. Top right corner, twice a second: frames a second and milliseconds a frame (and the worst single frame), draw calls and triangles, and the density it is drawing at (it steps down from 3 to 2 once if frames run over 36 ms). The foot links keep it on. Off by default; not shown in the object viewer or in stills. `window.fps()` returns the same numbers.

## Rules

1. **One element, one file.** Build yours in `elements/<name>.js` and add your line at the END of `elements/index.js`. Don't edit another element's file or reorder the registry.
2. **Don't edit `core/` while others are building elements.** If the kit lacks something, ask its owner:
   - `look.js`, `printer.js`, `materials.js` (the look): whoever holds the look, one person at a time. Today the visual designer doing the grain fixes.
   - `controls.js` (and `CTL`): the systems designer. The owner settled these by hand.
   - everything else in `core/`, `index.html`, `site/build.py`: the builder.
3. **No drawn outlines.** An edge is two tones meeting.
4. **Tone comes from the look, not from textures with shading baked in.** Give a surface its stuff and its `tone`; the light does the rest. Flat black or white paint (`K`, `LIT`, `label`) is for lettering and thin things only.
5. **Real light.** A thing's light and dark sides come from the sun, the moon and the lamps. A light is a real light in the scene.
6. **Nothing random at load.** Use `k.rng(seed)`. A still must be the same every time, or nobody can prove a change changed nothing.
7. **Keep the page loading.** The site publishes from the working tree.

## Proving nothing changed

```
node frames.js /tmp/before          # 19 stills at true iPhone density, about 5 minutes
…change the structure…
node frames.js /tmp/after
python3 frames-diff.py /tmp/before /tmp/after     # pixel for pixel
```

Drawing here is repeatable: two runs of the same code give identical frames. Run this around any change that should not change a picture.

Other scripts: `controls-check.js` (the controls, with real multi-touch), `walk5.js` and `walk4.js` (does the ink hold as you move), `look.js` with a `*-shots.js` list (stills). They load `index.html` over http and call `window.*` hooks, all of which are still there: `window.stat()`, `window.cost()`, `window.shot()` and the ink readers in `core/probes.js`; `window.state()`, `window.put()`, `window.under()` and `window.solid()` (what is solid in this view) in `core/controls.js`.

## Kept on purpose, and odd

The split moved code; it did not tidy behaviour. These are as they were:

- The road's gravel shoulder is drawn in the desert's dirt (`desert.js`), and the sand by the island in the slab's concrete, at fixed places. Move the road or the island and the numbers in that GLSL move too.
- The scrub in the slab's joints is made by `scrub.js` and shown with the slab.
- Behind `#team` what is solid has old quirks, kept: the bench and the building stay solid in `#team-pump` where they are put away (`solidWhenHidden`), and in `#team-slab` the canopy's posts and the sign's pole are drawn but not solid. New elements don't need `solidWhenHidden`.
- The canopy lamp is made in `canopy.js`, the lights inside in `front-room.js` and `aisle.js`. The sun, the moon and the sky's light are nobody's element: `core/lights.js`.
- The far mesas of the earlier looks (by day), the scrub and the earlier fence draw from one random stream (`k.dr`), in that order. So the scrub stands in different places by day and by night.
- Everything about dots, lines, the contour and `#team` is the earlier looks. It can go once the owner no longer wants to compare.
