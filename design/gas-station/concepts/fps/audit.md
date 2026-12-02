# Frame audit: where the work goes (read-only, nothing changed)

Route: `design/gas-station/sketches/place/`. three.js is r170 (vendored). All paths below are under that folder.

How this was done. The page was run in Chromium (software drawing, iPhone 14 profile, density 3) with every WebGL draw, clear, blit, program link and upload counted by wrapping the GL calls for one frame. Scratch scripts live outside the repo. Nothing here is a time on an iPhone. Marks used below:

- **MEASURED** = counted or timed in this session.
- **ESTIMATE** = my reasoning about an Apple GPU; no phone number behind it.
- Playwright's iPhone 14 window is 390 x 664 points, so the canvas was 1170 x 1992 (2.33 M pixels). His phone at 1179 x 2556 is 3.01 M pixels, 1.29 times as many. Every per-pixel cost below scales by that.

## 0. Short answer

- One frame is **three passes by day, four or five by night**: sun shadow map, the scene into a 4x multisampled target, the printer (full screen) onto the canvas. Night adds a canopy-lamp shadow map and sometimes a third.
- Nothing recompiles, re-uploads or allocates meaningfully per frame (MEASURED: 0 program links, 0 texture uploads, 0 buffer uploads across four frames, day and night, still and turning).
- The frame is almost entirely **per-pixel work at 3x density**. In the arrival view **about half the pixels are sky and mountains** (MEASURED 49 to 54 %), drawn by a procedural shader in the printer, and **about 45 % are bare ground** (MEASURED 43 to 45 %), drawn by the heaviest material. Buildings, canopy, pumps, tower are only 3 to 8 % of pixels.
- Standing still and turning cost the same pixel work (MEASURED: the sky/ground split barely changes with heading; shadow maps do not depend on heading).

## 1. Every render pass, in order (MEASURED unless marked)

Counts from wrapped GL calls, one frame, still view. Triangles include instances.

### Day (`#place-day`)

| # | Pass | Target | Size (pixels) | Format | Samples | Depth | Clear | Draws | Triangles |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Sun shadow map | three's own target | 2048 x 2048 (4.19 M, 1.4x the screen) | RGBA8, depth packed in colour, plus a depth buffer | 1 | yes | colour+depth+stencil, every frame | 73 | 103,210 |
| 2 | Scene into tones | `rt` (core/printer.js:90) | 1170 x 1992 here; 1179 x 2556 on phone | RGBA8, nearest filter | **4** | **24-bit depth texture** (`rt.depthTexture`) | colour+depth+stencil | 103 | 136,662 |
| 2b | Resolve | blitFramebuffer, 1 call | full size, NEAREST | colour **and depth** in one blit (mask 0x4100) | 4 to 1 | | | | |
| 3 | Printer | default canvas | full size | canvas is RGBA8, **alpha on, depth buffer on, `preserveDrawingBuffer: true`**, `antialias: false` (core/stage.js:5) | 1 | allocated, never needed | colour+depth+stencil | 1 | 2 |

Totals: 177 draw calls, 239,874 triangles (matches `R.info`). 14 shader programs in the scene, 126 materials, 764 meshes (669 visible), 21 instanced meshes, 51 meshes with frustum culling switched off.

### Night (`#place-night`)

Same as day plus:

| Pass | Size | Draws | Triangles | Redrawn |
|---|---|---|---|---|
| Moon shadow map (the same `sun` light, intensity 1.25) | 2048 x 2048 | 71 | 103,186 | every frame |
| Canopy lamp shadow map (spot, 1024) | 1024 x 1024 | 59 | 101,450 | **every frame** |
| Drive light shadow map (spot, 1024, `autoUpdate = false`) | 1024 x 1024 | 59 | about 101,000 | **once every 20 frames** (`?shup=`, elements/streetlights.js:68, 94-95): a frame with +61 draws; seen as 305 calls against 244 |

Night totals: 244 calls and 341,320 triangles on a normal frame, 305 on the refresh frame. Scene pass 111 to 113 draws. Glow quads (core/glow.js) add a few blended draws.

### The lights, all of them, with the questions asked

Listed from the live scene (MEASURED). Lights under a hidden parent are not sent to the shader by three at all.

- **Lights at intensity 0 that are hidden** (`visible=false`): the canopy lamp by day, the front-room tube (a point light with `castShadow = true`, which would be six shadow faces), cooler, mouth, aisle lights, your lamp and your feet lamp (`youLamp.castShadow = true`, 1024; core/lights.js:27). three skips hidden lights entirely, so **none of these draws a shadow map or runs in the pixel shader** (MEASURED: no shadow pass for them by day or night). The code already does this on purpose (canopy.js:54, 80; front-room.js:22).
- **Lights at intensity 0 that are still visible** (these cost): at night the **tower bolt spot** (elements/radio-tower.js:102): intensity 0 until a bolt, `castShadow = true`, `autoUpdate = false`, its 1024 map exists. It does not redraw, but **its shadow lookup and its spot-light sum run in every lit pixel at night**. Likewise the failing yard light when it is off (intensity 0 while "cool", streetlights.js frame) keeps running as a light.
- Night shader has **5 spot lights** (3 with shadow lookups: canopy, tower, drive light) **+ the moon** (directional, shadow) **+ hemisphere**. Day has the sun and hemisphere only (NUM spot = 0).
- `window.cost()` (core/probes.js:34) counts `shadowLights` only for lights with intensity above 0; three does not, so it can under-report.

### Anything else per frame

- **Canvas**: not antialiased (good); `preserveDrawingBuffer: true` and `depth: true`, `alpha: true` are all defaults or set, none needed for the picture. `preserveDrawingBuffer` is there for `inkAt`/`hits`/screenshots (core/probes.js:19, 28, 32). It makes the browser copy the finished picture each frame instead of handing it over (ESTIMATE 1 to 2 ms at 3x).
- **Copies/resolves**: exactly one `blitFramebuffer` per frame (colour+depth, multisample to single). Reads: 0. Uploads: 0.
- **Overdraw** (MEASURED with a counting draw in the real draw order, day arrival): 1.32 fragments per covered pixel, 1.27 on ground pixels. Modest.
- three sorts opaque draws by **material id first, then depth** (not front to back), so the draw order is the creation order of the stock materials in core/kit.js:13 (which the code relies on for flat things in one plane). The ground (`Wg`) is the second material made, so most things draw after it.

## 2. Draws, triangles, objects

- 103 scene draws and 137 k scene triangles by day; 73 shadow draws and 103 k triangles per shadow map. About 85 k of every shadow map's 103 k triangles are **instanced brush, boulders, fence, poles and the tower** (`50400 x 280` = the brush, 280 instances of 180 triangles; elements/scrub.js:36, middle.js:31, poles.js:15, fence.js:12, radio-tower.js:47). They are marked `frustumCulled = false`, so **they draw in every map and in every view, including behind you and, at night, into the canopy lamp's 11 m cone** (MEASURED: the 1024 canopy map takes 101 k triangles to light a few metres of forecourt).
- The ground is one 28,800-triangle plane (elements/desert.js:23), in the scene pass only.
- Vertex work is small for the hardware (about 240 k triangles a frame by day, 340 k by night). It is not where a recent iPhone loses 20 ms (ESTIMATE).
- Materials: 126, but they share a few shader programs (the same `onBeforeCompile` text), so the program count is 14 by day, 17 by night. No recompile happens in the loop.
- Turning (MEASURED): scene draws drop from 103 to as low as 45 when looking away from the station (culling works for ordinary meshes); **the shadow passes stay exactly 73 / 59+71 draws whatever way you face.**

## 3. The shaders

### 3a. The printer (core/printer.js:24-71, the last pass)

Highp throughout. `main()` at line 41. Per pixel:

- **Always:** 2 reads (tone texture `t`, depth `td`).
- **Surfaces** (ground, walls, things): 1 more read (`ect` curve, via `printN`, line 52 area). The contour (`edge()`, 4 calls x 6 depth reads, line 39) and the halo are **off in the grain look** (`lineOn = 0`, `halo = 0`), so not run.
- **Sky and mountains** (about half the screen): `skyT(dir)` (elements/distance.js:220), then `skyU` (core/look.js:126) for the grain, then `printN`. `skyT` is a procedural sky with **no texture reads and a great many hash noises** (`sin`-based `vn`/`hsh`): 7 dish tests in a loop, a brush line, three mountain profiles (`prof` = 3 noises each, called again inside `face` twice), `cshade`/`cfield` (3 noises each) for cloud shade on each range, then `cloudT` (3 noises, 6 if in shade) and, at night, stars and the moon. Counting by eye: **about 70 `sin`-hashes and 20 noise blends per sky pixel**, plus `skyU` (3 octave reads of the blue noise + 1 table read, each octave rotated with `cos`/`sin`) = **about 7 reads and a few thousand ALU operations per sky pixel** (ESTIMATE of count; the loop and branch structure is read from the source).
- **Ground beyond 80 m** also runs `skyT` (line 59 area: called whenever `dist > 80`, even where its weight is 0), so the horizon band pays it too.
- Loops: `skyT` dish loop (7), `edge` (6, off), `halo` (4, off). Branching: per-pixel divergent (sky vs surface). A second `inv * vec4` matrix multiply for lit pixels.
- Software-drawing proxy (MEASURED, relative only, not Apple): printer only = 167 ms of a 744 ms frame (22 %). Looking straight up (all sky) the printer takes 296 ms; looking straight down (all ground) 53 ms: **a sky pixel costs about 5.5 times a ground pixel in the printer**.

### 3b. The scene material (core/look.js:200-329, one shader for every inked thing)

`MeshLambertMaterial` patched in `onBeforeCompile`. About 77 KB of GLSL by day, 83 KB at night. Per lit pixel in the grain look (`grainU > .5`; the branch ends with `return` at line ~294):

- **Sun/moon shadow: 16 reads.** The patched `getShadow` (core/look.js:134-138) for a light with radius of 8 or more, in the grain look, takes `blS` four times, and each `blS` is a four-tap bilinear compare done by hand (`texture2DCompare`, with the depth packed in RGBA8: no hardware compare, no hardware bilinear). The sun's radius is 50 (core/lights.js:22), so it is always this path. Lookups outside the ±56 m shadow box return early (so the far ground is spared).
- **Spot light shadows (night): 4 reads each** (radius under 8), for lit pixels inside each lamp's cone only (the `directLight.visible` test short-circuits the rest).
- **Paper textures: 2 reads** (`texture2D(grain, ...)` at two scales, line ~283). All 8 paper textures are 256 x 256 mipmapped with **anisotropy 8** (core/look.js:197), so grazing ground pays trilinear plus up to 8-way anisotropic on both reads.
- **Surface grain `sgU`: 4 reads** (3 octaves of blue noise + 1 table), each octave rotated with `cos`/`sin`. On the ground beyond 15 m the grain is taken from `skyU` as well (`wd` blend, line 290), 4 to 8 more reads.
- **Noise hashes:** drift of darker ground (4 `dn2`), mottle (2 `dn2`, always computed), the dirt's own pebbles and patches (about 4 `dn2` + 3 hashes), each `dn2` four `sin`-hashes. About 40 `sin` per ground pixel, plus `fwidth`/`dFdx` throughout.
- **Per pixel total, ground by day (ESTIMATE):** about 25 to 30 texture reads and roughly 1,000 to 1,500 ALU operations.
- **Dead weight in the program:** the whole earlier dots/lines/screens look (`fam`, `spots`, `screenDots`, `stipple`, `shadeAt`, `youD`, 7 loops) is in the same shader and skipped by a uniform `if(grainU>.5)...return`. It never runs, but **it is compiled into the program**, which on a tile GPU can raise register use and lower how many pixels run at once (ESTIMATE; unconfirmed).
- **`discard`** (the slab's ragged edge, line 275, 6 occurrences in the program) is in the **same** program as everything else, so **every inked surface is compiled as a shader that may discard**. On Apple GPUs that stops the hardware from fully skipping hidden pixels before shading them. The measured overdraw is only 1.3x, so the possible gain is bounded by that (ESTIMATE).
- Software proxy (MEASURED, relative): scene pass 479 ms, looking down (all ground) 405 ms, looking up (all sky) 20 ms. With receive-shadow off 405; anisotropy 1: 385; multisampling off: 390 (all of these are CPU numbers, indicative of ALU and read counts only).

## 4. CPU work per frame in JavaScript

- `frame.js step()`: timed 2.3 to 3.8 ms here with software GL (this includes the cost of issuing 177 to 244 draws; it will be lower on a phone's CPU but not zero). MEASURED split: element `frame()` calls total under 0.02 ms. So essentially all JS time is `renderer.render` (matrix updates for about 1,100 objects with `matrixAutoUpdate` on, culling, sorting, 33 to 41 program switches, 550 to 650 uniform calls, uniform checks for about 150 uniforms on each of 103 draws).
- Allocations per frame: `frame.js:21-31` makes about 8 `Vector3`, one array with 4 entries, `slice`/`forEach` closures: tiny. `middle.js:33-38` allocates only when you have moved 0.25 m and rewrites 438 + 272 instance matrices (a few KB buffer upload while walking, none standing). `radio-tower.js` allocates a lot per bolt but only at night during a bolt (3.6 s).
- Things toggled each frame: `aisle.visible`, `building.backPlug.visible`, sign bulbs scale, lamp intensities (streetlights, canopy by lamp state), `quad.onBeforeRender` sets one uniform. `youLamp`/`feet` intensity is set every frame but they are hidden on this route. None of these changes the light count, so the lights state does not change and no program is re-fetched (MEASURED: links 0).
- `main.js` runs one `requestAnimationFrame`; `fps.js` does nothing unless the route has `fps`; the panel's own frame counter (`tuning.js:59`) only runs while the grain group is open.
- Page overlays: the hint bar, `#stroke` (a full-screen div at `scaleX(0)`) sit on top of the canvas; small compositor cost, not measured.

## 5. Night against day, and turning

- Night adds (MEASURED): a second and third shadow map pass (canopy 1024, drive light 1024 every 20th frame), 5 spot lights in every lit pixel (3 with shadow lookups), glow quads, stars and moon in the sky function, and a larger shader (83 KB). Draw calls 244 against 177, triangles 341 k against 240 k. Pixel mix unchanged (sky 46 to 54 %).
- The moon is a directional light with the same 2048 map and the same 16-read lookup as the sun.
- Turning adds nothing (MEASURED): same passes, same shadow cost; ordinary meshes cull away. The one thing that moves with turning is the hit on the sky/ground pixel mix (looking up: more sky, which is the expensive printer path).
- What I did not measure: anything on a real GPU, Safari's own compositing, thermal throttling, the pinch/walk case.

## 6. Ranked suspects (all shares are ESTIMATES on an iPhone, at 3x)

His number is about 40 ms a frame (25 fps) by day. The bottom-up counts above add up to somewhat less than 40 ms on a recent phone, so some of the gap is probably memory traffic rather than arithmetic. Treat the shares as guesses with a wide margin (each could be half or double).

| Rank | Suspect | Share of frame | Why |
|---|---|---|---|
| 1 | **Sky and mountains computed by hash noise for half the screen, every frame** (printer, `skyT` + `skyU`) | 15 to 30 % | 1.5 M pixels at 3x, each a few thousand operations with about 70 `sin` hashes; the result barely changes between frames (the camera is the same while standing still; only the clouds creep) |
| 2 | **4x multisampled target with a depth *texture*, resolved by one blit, then read back by the printer, plus a canvas that is preserved** | 10 to 25 % | At 3 M pixels, 4 samples of colour and depth is about 96 MB per frame if it leaves the tile, plus resolve, plus the printer's reads, plus the preserved-canvas copy; depth resolve is not native on Apple GPUs. This is a memory-traffic cost the pixel counts do not show |
| 3 | **Ground and wall material: 16 hand-made shadow reads, two anisotropic paper reads, 4 to 8 grain reads, about 40 hash noises** per pixel on 45 % of the screen | 15 to 25 % | See 3b |
| 4 | **Shadow maps redrawn every frame though nothing in them moves** | day 5 to 10 %, night 12 to 20 % | 4.2 M-pixel map (1.4 times the screen) of 103 k triangles by day; night adds a 1 M-pixel map of 101 k triangles, plus a refresh every 20th frame. Turning does not change them. Most of the triangles are instanced brush and fence that are never in the lamp's reach |
| 5 | **One shader that may discard, and carries the whole earlier look as dead code** | 0 to 15 % | Possible loss of hidden-pixel skipping and lower occupancy; bounded by 1.3x overdraw |
| 6 | **Night only: unused or tiny lights still evaluated in every lit pixel** (tower spot at intensity 0 with its shadow lookup; drive/yard lights) | night 3 to 8 % | Each shadowed spot is 4 reads for pixels in its cone; the cone test is cheap but not free |
| 7 | **JavaScript**: matrix updates for 1,100 objects, 103 to 111 draws, about 550 uniform calls | 2 to 4 ms of CPU, runs alongside the GPU | Not the limit at 25 fps; becomes part of the budget at 60 (16.7 ms total) |
| 8 | Anisotropy 8 on paper textures | 2 to 5 % (part of 3) | Only on grazing ground |

## 7. Fixes that keep the picture exactly as it is, and ones that do not

Identical means the same pixels with nothing touched, to be proved with before/after stills, day and night, as the repo rule says.

1. **Do not redraw a shadow map when nothing in it changed.** The sun's map depends only on the sun's position (fixed for the hour), the 2 m grid its target is snapped to (core/frame.js:20) and the tumbleweed. Redraw only when the target snaps to a new cell, the tumbleweed is on, or the hour/dials change. Same for the canopy lamp. Standing still and turning would then pay no shadow pass at all. **Identical.** Needs the tumbleweed/bolt/dial cases handled; per-light `shadow.autoUpdate` already exists in the code (streetlights.js:73).
2. **Stop drawing far-away casters into maps that cannot see them.** Give the instanced brush/fence/poles/tower real bounding spheres (or a per-light cull) so the 11 m canopy map and the 1024 map skip them. **Identical** where nothing was reaching the map anyway (must be checked at the map's edges).
3. **Take the unused lights out.** Set the tower bolt spot `visible = false` while its intensity is 0 (as the canopy lamp already does), same for the yard light while it is off. **Identical.** (Changing the light count changes the program key: a one-time recompile when a bolt first fires, which the code must absorb; or keep it and only skip the shadow lookup.)
4. **Split the slab's `discard` out** of the shared shader (a define, so the slab uses its own program). **Identical.** Check the Apple behaviour on the phone first (test below).
5. **Compile the earlier looks out of the grain program** (`#ifdef` around the dots/lines/screens code, which is never reached when `grainU` is 1). **Identical** (the dead branch is never taken), unless the register change shifts a float rounding; prove with stills.
6. **Preserve the canvas only when it is needed:** `preserveDrawingBuffer: true` only for `?still` and the probes; `alpha: false`; `depth: false` on the canvas. **Identical on screen**, the drawing buffer is no longer readable after the frame (the probes and screenshots would need the flag).
7. **Make the sky cheaper without changing its value:** evaluate the same terms fewer times (`prof` is evaluated for the same azimuth up to four times per pixel; `cfield` repeated; the 7-dish loop can be skipped outside the azimuth bands where a dish stands). Computing a shared term once is **identical to a float error**; the dish skip is exactly identical.
8. **Cache the sky.** While the camera has not turned and the clouds have not stepped, the sky tone per pixel is the same; draw it into its own target and reuse it. Identical for a still frame; with the clouds drifting every frame the cloud movement per frame is a fraction of a pixel, so refreshing it every few frames is **not strictly identical** (and the director must see it). Turning would invalidate it every frame, so this helps standing still, not turning.
9. **Hardware shadow compare** (a depth texture and a compare sampler, which the three.js version here does not use): 16 reads become 4. **Not identical** (a different filter and a new map format); near-identical edges; needs the director.
10. **Do not do:** lowering the multisampling to 0 or 2 changes every edge pixel (the printer prints edge tones as grain), so it is **not identical** and belongs with the director; lowering density or anisotropy likewise changes pixels (anisotropy to 1 softens the paper grain on the ground at a slant).

## 8. What an on-phone test could confirm by switching one thing off

Each of these is one switch; compare milliseconds a frame (the fps route's number) with the switch on and off. Some already exist as address parameters; the button can set them live.

| Switch | Confirms | Notes |
|---|---|---|
| Paint the sky flat (skip `skyT`/`skyU`, `grOn` off in the printer for `d >= .99999`) | Suspect 1 | Picture changes, only for the test. Uniform, no recompile |
| Multisampling off (`?msaa=0`, already exists, core/printer.js:90) | Suspect 2 | Needs a reload or a target rebuild; edges get hard |
| Draw at half the pixels (`?res=.5` or the sharpness switch) while frame time is read | Separates pixel work from CPU/vertex work: if the time barely drops, the limit is not the pixels | Already half-built by the dial |
| Skip the scene pass (reuse last frame's target) / skip the printer pass | Splits scene against printer exactly | One `if` in the loop |
| Shadow redraw off (`sun.shadow.autoUpdate = false`, canopy as well) | Suspect 4 | Shadows freeze: fine for a still view |
| Receive-shadow off on every mesh | Cost of the 16-read lookup (suspect 3, part) | Picture loses shade |
| Anisotropy to 1 on the paper textures | Suspect 8 | Live: set the texture parameter |
| Hide the ground mesh | Ground material cost (suspect 3) | Picture loses ground |
| `?glow=0`, tower off (`?notower`), lights off (`?nolights`) | Night extras | Already exist as address words |
| Canvas options (preserve, alpha, depth) | Suspect 2, the canvas part | Context attributes: **cannot be switched live**, needs a reload with a flag |
| Shader without discard, shader without the earlier-look code | Suspects 5 and the dead code | **Cannot be a switch**: needs a build with the define |
| Standing view against turning view against looking up/down | The sky/ground mix | Looking up should be the slowest if suspect 1 is right |

## 9. Surprising findings

- **About half the screen is sky and mountains, and they are not geometry**: they exist only in the printer, each pixel working out mountains, dishes, clouds and stars from scratch every frame. The buildings, which look like the whole picture, are 3 to 8 % of the pixels.
- **The 1024 canopy lamp map draws about 101,000 triangles** (the brush field, fence, poles and tower, all with culling off) to light an 11 m cone.
- **Every inked surface compiles as "may discard"** because of the slab's edge.
- **A spot light at intensity 0 is skipped only if it is also hidden**; the tower's bolt light is not hidden when idle, so it runs in every lit pixel at night. The existing `cost()` counter hides this (it counts only intensity above 0).
- **A shadow refresh hitch** every 20th frame at night (+61 draws, a 1 M-pixel pass): at 60 frames a second that is three small spikes a second.
- No per-frame recompile, upload or leak anywhere; the JavaScript is not the problem.
