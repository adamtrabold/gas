# How it's built — the site, the station, and how a thing gets drawn

Written by the builder, from the code as it stands after the station was split into modules. It names real files. Where something is rough or not built, it says so. Paths are from the repo's root unless they start with `core/` or `elements/`, which are inside `design/gas-station/sketches/place/`.

**The short answer to "am I using shaders?"** Yes. Everything you see in the station goes through two of them. The first decides how dark each point of a surface is. The second prints that darkness as grain on paper. The project site itself (the pages of text) uses none.

## 1. The whole thing at a glance

There are three kinds of thing in the repo.

- **The records**: plain text files in `design/gas-station/`. `elements.md` (what the place is made of), `lights.md`, `sound.md`, the concept and the controls in `concepts/`, your own words in `owner.md`. They are the source. Nothing on the site is typed twice.
- **The prototypes**: pages you open and use, in `design/gas-station/sketches/`.
  - `place/` is **the station**: the place in 3D. It is the only one that draws a 3D world with the look.
  - `controls-test/` is the page where you settled the gestures on stand-in shapes. One file.
  - `sound-test/` is ten generated stand-in sounds to listen to. One file. It is not connected to the station.
- **The site**: `site/`. A small script, `site/build.py`, reads the records and copies the prototypes into `site/dist/`. `site/publish.sh` pushes that folder to GitHub, which serves it.

<div class="diagram"><svg viewBox="0 0 360 354" role="img" aria-label="From the records in the repo to the published site" style="width:100%;max-width:520px;height:auto;display:block;margin:14px 0;font-family:inherit"><rect x="8" y="8" width="344" height="77" rx="4" fill="var(--cell,#eee)" stroke="currentColor" stroke-width="1.2"/><text x="18" y="27" font-size="13" font-weight="600" fill="currentColor">The records (markdown, in the repo)</text><text x="18" y="44" font-size="11.5" fill="currentColor">elements.md · lights.md · sound.md</text><text x="18" y="59" font-size="11.5" fill="currentColor">concepts/05-left-on.md · controls.md · 00-shared.md</text><text x="18" y="74" font-size="11.5" fill="currentColor">architecture.md (this page) · site/now.md</text><path d="M180.0 87 V101 M175.0 96 L180.0 102 L185.0 96" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="8" y="105" width="344" height="62" rx="4" fill="var(--cell,#eee)" stroke="currentColor" stroke-width="1.2"/><text x="18" y="124" font-size="13" font-weight="600" fill="currentColor">site/build.py</text><text x="18" y="141" font-size="11.5" fill="currentColor">turns the records into pages</text><text x="18" y="156" font-size="11.5" fill="currentColor">copies the prototypes in, untouched</text><path d="M180.0 169 V183 M175.0 178 L180.0 184 L185.0 178" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="8" y="187" width="344" height="77" rx="4" fill="var(--cell,#eee)" stroke="currentColor" stroke-width="1.2"/><text x="18" y="206" font-size="13" font-weight="600" fill="currentColor">site/dist/ (one index.html + the prototypes)</text><text x="18" y="223" font-size="11.5" fill="currentColor">try: the station · controls test · sound test</text><text x="18" y="238" font-size="11.5" fill="currentColor">elements: the lists, with 3D views of single elements</text><text x="18" y="253" font-size="11.5" fill="currentColor">how it works: these documents, as tabs</text><path d="M180.0 266 V280 M175.0 275 L180.0 281 L185.0 275" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="8" y="284" width="344" height="62" rx="4" fill="var(--cell,#eee)" stroke="currentColor" stroke-width="1.2"/><text x="18" y="303" font-size="13" font-weight="600" fill="currentColor">site/publish.sh</text><text x="18" y="320" font-size="11.5" fill="currentColor">pushes site/dist/ to the gh-pages branch</text><text x="18" y="335" font-size="11.5" fill="currentColor">GitHub Pages serves it at adamtrabold.github.io/gas</text></svg></div>

*The records are turned into pages by one script; the prototypes are copied in as they are; one more script publishes.*

The site has three parts: **try** (the prototypes, under a short hand-written note, `site/now.md`), **elements** (the element list and the lights list, with a 3D view under each element that has one), and **how it works** (the concept, the controls, the shared place, the sound list and this page, as tabs). Its look and its three parts are in `site/app.html`.

Three things are true of all of it:

- **No build step for the prototypes.** They are plain files a browser opens. `build.py` only copies them and fixes one line (where three.js is).
- **One outside library**: three.js, a copy kept in `sketches/ink-is-shadow/vendor/`. It does the 3D arithmetic and talks to the phone's graphics chip.
- **No pictures are published** except the station's own paper textures.

## 2. How the station is put together

It used to be one file of 900 lines. It is now a folder, `sketches/place/`, in two halves.

- **`core/`** is the machine: the look, the lights, the controls, the routes. Sixteen files.
- **`elements/`** is the place: **one file for each thing**. Twenty-one today.

`sketches/place/README.md` is the working guide for someone building an element. This section is the map.

### The core, file by file

| File | What it is responsible for |
|---|---|
| `core/main.js` | Starting up: build the place, then draw |
| `core/routes.js` | Reading the address: which view, day or night, which look, the viewer, `fps` |
| `core/plan.js` | The few measurements several files need (the building's footprint, the world's edge) |
| `core/stage.js` | The renderer, the scene, the camera, where your eye is |
| `core/look.js` | **Shader 1**: the one material everything is made of |
| `core/materials.js` | The stuffs things are made of that several elements share: plaster, steel, wood, tin, glass, rubber |
| `core/printer.js` | **Shader 2**: the last pass, where tone becomes grain. Also the picture's size and density |
| `core/lights.js` | The hour; where the sun and moon are; the sun, the moon and the sky's light |
| `core/controls.js` | Moving and looking. Your numbers are one block in it, `CTL` |
| `core/kit.js` | The helpers elements are built with (a box, a post, lettering) and the stock materials |
| `core/build.js` | Builds every element, then puts away the ones the open view doesn't show |
| `core/frame.js` | What happens every frame |
| `core/viewer.js` | The single-element 3D view used on the elements page |
| `core/fps.js` | The frame-rate readout |
| `core/probes.js` | Measuring hooks for the team's test scripts. Does nothing unless called |
| `core/three.js` | One line: where three.js is |

### The elements and the registry

`elements/index.js` is **the registry**: a list with one line per element. Adding a thing to the place is: write its file, add its line.

In your views and in the grain look today: `desert.js` (the ground), `road.js`, `building.js` (a blank box, not redrawn yet), `canopy.js`, `slab.js`, `pump.js`, `sky.js`, `scrub.js`, `boulders.js`, `poles.js`, `fence.js`.

Still in an earlier look and only shown behind `#team`: `sign.js`, `front-room.js`, `aisle.js`, `oil-rack.js`, `air-post.js`, `bench.js`, `phone-box.js`, `ground-marks.js`, and two leftovers (`lamp-marks.js`, `fence-old.js`).

### How an address becomes a view

The words after the `#` are split at the dashes. `core/routes.js` reads them once, when the page loads. Changing the `#` reloads the page.

- A **view** word: `place` (the default), `together`, `pump`, `slab`. Each view has a fixed place to stand, a fixed hour and season, and a list of which elements are in it.
- An **hour** word: `day` or `night`.
- `view` plus an element's name (`#view-pump`) opens that element alone in the viewer.
- `fps`, `debug`: readouts. `dots`, `team`, `lines`, `stipple`: the earlier looks, kept only so you can compare.

Each element says which views it is in (`shownIn`). `core/build.js` builds everything, every time, and then hides what the open view doesn't include. So `#pump` is the whole place with all but the pump put away.

### How the page starts

1. `index.html` is the markup (the foot links, the hint line) and one line that loads `core/main.js`.
2. The files load each other. The routes are read. The materials and the printer are made.
3. `core/build.js` runs each element's `build`, in the registry's order, then adds the sun and sky lights, then hides what isn't in this view.
4. The paper textures finish loading.
5. Drawing starts: every frame while you walk; only when touched in the viewer; once for a still.

## 3. How an object is rendered

Follow one thing, a pump, from shape to screen.

> **About to change.** This section describes the code as it stands: the grain is one layer fixed to the screen, made in step 4. You have since asked for the grain to live on each surface in the world. That work is starting in `core/look.js` and `core/printer.js`. Steps 1 to 3 and 5 stay as described. Step 4, the table "On the world, or on the paper?" and the grain comparison in section 8 will need rewriting when it lands.

<div class="diagram"><svg viewBox="0 0 360 481" role="img" aria-label="How a thing becomes a picture: model, material, tone picture, printer, screen" style="width:100%;max-width:520px;height:auto;display:block;margin:14px 0;font-family:inherit"><rect x="8" y="8" width="344" height="62" rx="4" fill="var(--cell,#eee)" stroke="currentColor" stroke-width="1.2"/><text x="18" y="27" font-size="13" font-weight="600" fill="currentColor">1. A model: shape only</text><text x="18" y="44" font-size="11.5" fill="currentColor">triangles, placed in metres. made in code today</text><text x="18" y="59" font-size="11.5" fill="currentColor">elements/*.js</text><path d="M180.0 72 V86 M175.0 81 L180.0 87 L185.0 81" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="8" y="90" width="344" height="92" rx="4" fill="var(--cell,#eee)" stroke="currentColor" stroke-width="1.2"/><text x="18" y="109" font-size="13" font-weight="600" fill="currentColor">2. Its material says how dark each point is</text><text x="18" y="126" font-size="11.5" fill="currentColor">light arriving (sun, sky, moon, lamp, shadows)</text><text x="18" y="141" font-size="11.5" fill="currentColor">+ the thing&#x27;s own matter (rust, cracks, paper)</text><text x="18" y="156" font-size="11.5" fill="currentColor">= one TONE, 0 paper to 1 black. no marks yet</text><text x="18" y="171" font-size="11.5" fill="currentColor">shader 1 · core/look.js</text><path d="M180.0 184 V198 M175.0 193 L180.0 199 L185.0 193" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="8" y="202" width="344" height="77" rx="4" fill="var(--cell,#eee)" stroke="currentColor" stroke-width="1.2"/><text x="18" y="221" font-size="13" font-weight="600" fill="currentColor">3. An unseen picture of tones</text><text x="18" y="238" font-size="11.5" fill="currentColor">the whole view, drawn off screen at phone density</text><text x="18" y="253" font-size="11.5" fill="currentColor">plus how far away every pixel is</text><text x="18" y="268" font-size="11.5" fill="currentColor">core/frame.js</text><path d="M180.0 281 V295 M175.0 290 L180.0 296 L185.0 290" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="8" y="299" width="344" height="92" rx="4" fill="var(--cell,#eee)" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 3"/><text x="18" y="318" font-size="13" font-weight="600" fill="currentColor">4. The printer turns tone into grain</text><text x="18" y="335" font-size="11.5" fill="currentColor">each pixel: is the tone over the paper&#x27;s grain</text><text x="18" y="350" font-size="11.5" fill="currentColor">pattern here? ink. under it? paper</text><text x="18" y="365" font-size="11.5" fill="currentColor">also draws the sky, far land, moon, stars</text><text x="18" y="380" font-size="11.5" fill="currentColor">shader 2 · core/printer.js</text><path d="M180.0 393 V407 M175.0 402 L180.0 408 L185.0 402" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="8" y="411" width="344" height="62" rx="4" fill="var(--cell,#eee)" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 3"/><text x="18" y="430" font-size="13" font-weight="600" fill="currentColor">5. Your screen</text><text x="18" y="447" font-size="11.5" fill="currentColor">two values only: paper colour and ink colour</text><text x="18" y="462" font-size="11.5" fill="currentColor">1 pixel drawn for 1 pixel of the phone (3x)</text></svg></div>

*Solid outlines are things fixed to the world. Dashed outlines are things fixed to the screen, like the tooth of a sheet of paper.*

### Step 1. The model is only a shape

A model is triangles with positions in metres. Today every model is **made in code** out of simple solids: boxes, cylinders, tubes bent along a curve, a ball cut into facets for a boulder. The pump's body is a cylinder squashed into a rounded box (`elements/pump.js`). No model file is loaded from anywhere. There is no Blender import yet (section 8).

A model has no colour and no drawing on it. It only says what it is made of: "this part is steel, this pale, this rusty".

### Step 2. The material works out a tone

Every surface in the place uses the same material, `inkMat`, in `core/look.js`. This is **shader 1**. A shader is a small program the graphics chip runs once for every pixel a surface covers. This one answers a single question: **how dark is this point?** It answers with one number, the tone, from 0 (bare paper) to 1 (black).

The tone has two parts, and they are kept apart on purpose.

- **Light.** three.js adds up the real lights that reach this point: the sun or the moon, the sky, a lamp. Each light that casts shadows first takes its own hidden picture of the scene from where it stands (a **shadow map**); a point the light cannot see in that picture is in shadow. By day, a white surface in full sun comes out as paper and shade on white is about 40 to 45 percent. At night the same sum goes through a darker curve.
- **Matter.** What the thing is made of, which never changes with the light: the mottle of the stuff, rust climbing from the base, stains, joints and cracks in the slab, the road's painted lines, the faded stripes on the canopy's edge, and the scan of its paper from `paper/`. These are worked out from where the point is on the thing, so they stay put on it.

The light also includes **your shadow**. You have no body in the scene. The shader works out where a figure standing at your feet (head, shoulders, body, arms, legs) would block the sun, the moon or the canopy lamp.

Each stuff has its own few lines inside this shader. Stuffs that belong to one element live in that element's file: the road's lines and cracks are in `elements/road.js`, the slab's joints in `elements/slab.js`.

**Not everything goes through the light.** Lettering, the pump's plates and globe faces, the number window, fence posts and wires, the bell hose's black, and the scrub are flat **paint**: pure black or white pictures that ignore light and are printed sharp. So at night a plate reads as clearly as by day. That is a known shortcut, not a decision.

### Step 3. An unseen picture of tones

The whole view is drawn, but not to the screen. It goes into a hidden picture the same size as your phone's screen in real pixels (`core/frame.js`, into a "render target"). Each pixel of it holds the tone, a little about the paper, and how far away that point is. Nothing in it is grain yet. If you could look at it, it would be a smooth grey photograph of the place.

### Step 4. The printer makes it two values

`core/printer.js` is **shader 2**. It runs once per pixel of the screen and does the printing.

- It holds one small pattern, 128 points square, repeated across the whole screen: the **grain**. It is a "blue noise": an even scatter with no clumps, rows or repeats you can see. It is made once, by arithmetic, when the page loads. It is not a scan.
- For each pixel it compares the tone with the pattern at that spot. Tone over the pattern: ink. Under: paper. A 30 percent tone therefore comes out as 30 percent of the grains inked.
- Tones under about 1 percent print as clean paper and over 99 percent as solid black.
- One point of the pattern is 2 phone pixels on your iPhone.
- **The sky, the far mesas, the moon and the stars are drawn here too.** They have no models. For a pixel where nothing was drawn, the printer works out a tone from the direction that pixel looks (the piece of shader for this lives in `elements/sky.js`), then prints it as grain like everything else.
- Past about 80 to 110 m the lot fades into the far land's tone, so the place can repeat at the world's edge without your seeing it.

The paper colour and the ink colour are two fixed numbers in this file. The picture has no other colours.

### Step 5. The screen

The picture is drawn at your phone's own density: 3 real pixels for each point of the screen on your iPhone, so about 3.8 million pixels a frame. It is never stretched by a few percent, because that alone makes fine patterns shimmer (that was the 2.97 fault). If frames get slow, it steps down once, cleanly, from 3 to 2.

### On the world, or on the paper?

| Fixed to the world (moves with things) | Fixed to the screen (holds still, like paper) |
|---|---|
| Shapes | The grain pattern |
| Light and every shadow | The sky, far land, moon and stars (they turn with you but never get nearer) |
| Rust, stains, cracks, joints, road lines | The paper and ink colours |
| Each stuff's paper scan | |

When you stand still, nothing moves. When you move, the tones slide under a still grain. That is today's code. You have asked for the grain to sit on the surfaces instead, which moves the first row of the right-hand column to the left. Not built yet.

### Why the look can change without the models changing

A model only says shape and stuff. Shader 1 only says tone. All of the "hand" (grain, its size, how soft, how a 40 percent tone prints) is in shader 2. So the look was changed from dots to grain without touching one model, and it can change again the same way. The other direction holds too: a new model, from anywhere, gets the look for free as long as it says what it is made of.

The earlier looks (dots, lines, a brushed outline) are still in both shaders, switched off. They can be deleted once you no longer want to compare.

## 4. How an object works

An element file hands the core one small bundle. This is the whole contract.

| It provides | What for |
|---|---|
| `name` | Its name, the same as the file and the element list |
| `build` | Makes its shapes and its lights and puts them in the scene |
| `shownIn` | Which of the four views it is part of |
| `solid` | What you can't walk through: circles and rectangles on the ground |
| `view` | How it looks alone in the 3D viewer: what to hide, where the camera circles |
| `frame` | Anything it must do every frame (most have none) |
| `materials` | A stuff that is its own, with the shader lines for its matter |

- **Solid for walking** is a floor plan, not the model. The pump is a circle 0.75 m across its middle; the building is a rectangle; a boulder is a circle. The controls ask every element in the open view for its shapes and won't let you step into one. Poles and the fence declare none, so you can walk through them today.
- **Lights it owns** are made in its `build`. The canopy lamp is made by `elements/canopy.js`. A light that is off is removed from the scene's list entirely, because a light that is merely dimmed to zero still costs a shadow map.
- **Alone in the viewer**: `#view-pump` builds the whole place as usual, hides everything except the element (and what its `view` says to keep), swaps the sky for plain paper, and lets a finger turn the camera round it. The site's elements page embeds exactly that address in a frame under the element's heading, and only loads the one most in sight.
- **What changes with the hour**: only the light. `night` swaps the sun for the moon, turns the sky's light almost off, switches the night curve on in shader 1 and the night sky on in shader 2, and lights the canopy lamp. The models and their matter are the same objects at both hours.
- **"Abandoned, power on" in code** is, today, three things. Wear is numbers on a material: how far rust has climbed, stained or not, how faded the paint, and a "seed" that moves the wear so two pumps don't match. Broken things are built broken: of the canopy's three lamps one has no bulb, one is a stub of flex, one works. And power is the one lamp that comes on at night. Nothing can be switched by you yet, and nothing flickers.

## 5. Light and time

**The lights that exist in your views:**

| Light | What it is in code | Casts shadows |
|---|---|---|
| The sun (day) | One far-off light, direction worked out from hour, season and latitude 35° north | Yes |
| The moon (night) | The same light, reused, pointing from where the moon is | Yes |
| The sky | A soft light from above, strong by day, almost off at night | No |
| The middle canopy lamp (night, in `together` and `place`) | A real downward lamp, reaching 11 m | Yes |

Behind `#team` there are also the earlier lights indoors (a tube, a cooler, the aisle's lamps) and a lamp of your own, which you struck. The lamp post, the sign's neon and bulbs, the wall lamps and the lit windows in `lights.md` are **not built**.

**The hour is fixed per view.** `place` by day is 3:24 in the afternoon in spring; `together` is 1:30; `slab` and `pump` are 10:30 in winter light. There is no running clock in your views. `night` is always the moment the full moon is 24 degrees up in the south-east.

**What is real:** the sun's and moon's directions (real astronomy for the latitude), their shadows, the lamp's pool and falloff, the way a surface turned from the light is darker.

**What is faked:** your shadow (worked out, not cast by a body). The moon you see (a disc painted by the printer in the direction the moonlight comes from; always full; made large on purpose). Stars and clouds (patterns, not objects; they don't move). The lit bulb (a white ball of paint). Paint in general, which ignores light.

**The phone's budget.** By day one light casts shadows; at night two. From the arrival point the place is about 170 draw calls by day and 220 at night, shadow passes included, and 80,000 to 100,000 triangles. That should be light for a recent iPhone. Each extra shadow-casting lamp costs another full pass over the scene, so the plan is two or three such lamps in sight at most. **No frame rate has been measured on a real phone.**

## 6. Moving and looking

All of it is `core/controls.js`. It is the code from the controls test page that you approved by hand.

- **`CTL`** is one block of twelve numbers at the top of that file: how fast a flick multiplies, how long a move carries on, how far a full-width swipe turns you. They are changed there and nowhere else.
- **On an iPhone** the page reads the raw list of fingers on the glass at every touch event, and works the gesture out from scratch each time: one finger turns, two fingers parting or closing move you toward what is between them, two fingers sideways slide you, a tap goes there. It blocks Safari's own pinch-zoom, double-tap zoom and long-press menu for the whole page.
- A pinch or a tap needs to know **what is under your finger**. The page fires a line from your eye through that point of the screen and finds the first thing it hits (or the ground).
- **Tilt** needs your permission on an iPhone, so it waits behind the word "tilt".
- **The world's edge**: the world is 258 m square and joins itself. Walk off one side and you come in at the other.
- **The viewer's controls are separate and simpler** (`core/viewer.js`): one finger across turns the thing, two fingers pinch closer or tip it, and up-and-down swipes are left to the page so it still scrolls. It draws only when touched.
- The door, the room and the aisle still work in the controls, but the inside is only shown behind `#team`.

## 7. Performance

What costs, in order of likely weight on a phone:

1. **Pixels.** Both shaders run per pixel, and your iPhone has about 3.8 million of them. The hidden picture is also smoothed at its edges by drawing each pixel's edges four times over ("4× antialiasing"). This is the largest cost and the first thing to cut (`?msaa=2`).
2. **Shadow maps.** Each shadow-casting light redraws the scene from its own position every frame: the sun or moon into a 2048-pixel square, the canopy lamp into a 1024.
3. **Draw calls.** Each separate piece is one instruction to the graphics chip. The pumps are many small pieces and make up most of them. Poles, fence posts and scrub are already drawn in batches.
4. **The grain itself is cheap**: one look-up per pixel.

**The frame-rate readout.** Add `fps` to any address: `#fps`, `#place-night-fps`. A small readout appears top right: frames a second, milliseconds a frame and the worst single frame, draw calls and triangles, and the density it is drawing at (if it says 2× on your phone, it has stepped down). The foot links keep it on while you switch views. It is off by default and is not shown in the single-element viewer.

## 8. How your own work slots in

### Your Blender models

**What exists:** nothing loads a model file. Every shape is written in code.

**What would have to be built** (a few days of builder work, not a redesign):

- A loader. The usual file is **glTF** (`.glb`), which Blender exports. three.js has a loader for it, but it is a separate file that is not in the repo yet; it would be added beside three.js.
- A helper so an element can say "my shape is `pump.glb`" in place of the code that makes boxes. The rest of the element (solid, view, lights) stays as it is.
- Loading a file takes a moment, so the page's start-up has to wait for models as it already waits for papers.

**The conventions a model would need to follow:**

- **Metres**, real size. Blender's X as east, Y as north, Z as up, exported with glTF's standard "+Y up" setting, lands the right way round.
- **Name each Blender material after a stuff**: `steel`, `plaster`, `concrete`, `wood`, `tin`, `glass`, `rubber`, or a new one. The code throws away Blender's own colours and shading and gives each part the look's material for that stuff. Tone, rust and stain are numbers set per part.
- **No baked shading, no painted shadows, no outlines.** The light does that.
- Flat surfaces need no UV unwrap: marks are placed by where the point is in the world. Curved parts (a pump's rounded body) want a simple unwrap that runs evenly round the form.
- Keep it light: a pump today is about 18,000 triangles, which is already generous.
- The floor plan for walking is still a circle or rectangle typed into the element file.

### Your papers

This works today, **file for file**. `sketches/place/paper/` holds one picture per stuff: `steel.png`, `plaster.png`, `concrete.png`, `dirt.png`, `blacktop.png`, `wood.png`, `tin.png`, `rubber.png`. Each is a 256-pixel square in greys that repeats like a tile. Replace a file with your scan under the same name and that stuff wears your paper everywhere. Your scan should tile without a seam and be mid-grey on average.

What the paper does today is modest: it nudges the tone a little in the mid tones and tints the paper under the ink. It is tooth, not drawing.

### Your drawn textures (a face, a label, a sign)

**Partly there.** The pump's plates, globe and number window are small pictures the code draws for itself and sticks on as flat paint. Swapping one for a picture file of yours is a small addition, not built. A drawing that should take light and shade (a brick wall, say) is different: it has to arrive as **tone** (greys meaning "this dark"), fed into shader 1 as matter. That path is not built either, and it is the one worth designing with you.

### Grain: baked into your textures, or made by the printer?

This is the real choice, so plainly:

| | Grain made by the printer, on the screen (today) | Grain baked into each texture, on the world |
|---|---|---|
| Size on screen | The same everywhere, near and far | Big up close, mush far away |
| Shimmer and moiré | None: it never moves against the pixels | Likely where a surface is far off or seen at a low angle |
| Shadows | A shadow is a tone, so it is printed in the same grain as everything | A shadow falling across needs grain of its own, in a second hand |
| Sky and distance | The same grain | Would still need the printer |
| Whose grain it is | A computed pattern. Even, anonymous | Yours, with your hand in it |
| When you move | Tones slide under still grain | Grain rides on the thing |

There is a third way, which is what you have now asked for: grain worked out by the shader **on each surface**, sized by how far away the surface is, so it rides on the thing but never turns to mush or shimmers. It is harder to make than either column and is not built. Whichever way it goes, a middle road stays open: **your textures carry tone and character (washes, blotches, edges), and the printer turns the result into grain. And the printer's pattern can itself be your scan**: one tile of your own grain in place of the computed one. Swapping that tile is a small change. It has not been tried.

### Your sounds

Sound is not in the station yet. It exists only on the sound test page, `sketches/sound-test/`. That page already has the slots: put a recording in a folder called `sounds` beside it, named after its slot (`crickets.m4a`, `door-latch.m4a`), and it plays yours in place of the generated one. `sketches/sound-test/README.md` lists every slot name. The site copies that folder with the page.

## 9. What is not built yet

- The station's front and the sign, in the grain look. The building is a blank box; the sign is hidden.
- The lamp post, wall lamps, lit windows, the sign's lights. Anything flickering. Anything you can switch.
- The inside (front room, aisle) in the grain look.
- The small things on the lot, in the grain look.
- A running clock, dusk, the moon's phase, moving stars.
- Sound in the station.
- Loading models from files. Drawn textures that take light.
- Grain that lives on each surface in the world (asked for; starting now). Today it is a layer on the screen.
- Poles and fence as obstacles. A check that nothing pops at the world's edge.
- Any measurement on a real phone: frame rate, heat, whether the grain is calm.

## Glossary

- **three.js**: the one library used. It handles 3D arithmetic and speaks to the graphics chip.
- **Scene**: the list of everything in the 3D world: shapes and lights.
- **Mesh / model / geometry**: a shape made of triangles.
- **Material**: what a surface is made of, as far as drawing goes. Here there is one, with many stuffs.
- **Shader**: a small program the graphics chip runs for every pixel. Here: one for tone, one for printing.
- **Uniform**: a number handed to a shader from outside (how pale, how rusty, where the sun is).
- **Texture**: a picture used by a shader. Here: the paper scans and the grain pattern.
- **Shadow map**: a hidden picture taken from a light's position, used to tell what that light can't reach.
- **Render pass**: one complete drawing of the view. A frame here is a shadow pass per shadow light, the tone pass, then the print pass.
- **Render target**: a hidden picture a pass draws into in place of the screen.
- **Draw call**: one instruction to the chip to draw one piece. Fewer is faster.
- **Device pixel ratio (density)**: real pixels per point of the screen. Your iPhone's is 3.
- **Antialiasing (MSAA)**: smoothing a shape's edge by sampling it several times.
- **Frame rate (fps)**: pictures drawn a second. 60 is smooth; under 30 feels slow.
- **Route / hash**: the words after the `#` in the address, which pick the view.
