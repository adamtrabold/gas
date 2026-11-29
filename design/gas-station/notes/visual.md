# Notes — product designer (visual)

Last updated: after "grain, and the environment's first turn" (seventh visual designer). Committed by the orchestrator as it stood mid-turn; the wrap-up after that (an experiment removed, the viewer's plain background, these notes) is in the working tree. The owner has seen none of it.

Read first: `owner.md` 44 to 46 (they changed the look), `inspo/26`–`30` and `inspo/dkng-mezzo/` (his grain reference), `concepts/look-judge-2.md` (real light wins), `lights.md`, `concepts/controls.md`. `concepts/look-notes.md` is the short version of this file.

## Where things stand

- **The look is now grain** (`owner.md` 46: "Look at how like dkng studios does their grain… this is how ill be redrawing it"). Flat, hard-edged shapes. Every tone is fine two-value grain. No dots, no screens, no outlines. It is the one day and the one night in the foot links.
- **The link opens on the whole place** (`#place`): you stand across the road, 21 m south of the sign, by day or at night.
- **Light is real on everything** (the director's ruling). A thing's matter is fixed; its tone follows the sun, the moon and the lamps.
- **The environment's first turn is in:** road, fence, poles and wires, boulders, scrub, far range, mesas, distant brush, sky, clouds, stars, moon.
- **Not drawn in the new hand:** the station front (walls, door, windows, garage door: next turn) and the sign (after that). The building is the blank shell, and the sign is hidden in every public view. The arrival picture therefore has no sign in it.
- The earlier looks are kept only for comparison, behind `-dots` (see "Routes").
- The settled controls are untouched.
- `concepts/05-left-on.md`'s looks half is still out of date.

## Why grain, and what was dropped

He said of the two nights: "I like dark dots but they're a little too gritty. Light dots less so but they moire bad. So find a middle ground" (44). Then, with phone screenshots: "inconsistent distracting edges" (45), and "The moon dots are way too large this should look subtle and nice" with the DKNG reference (46).

What his screenshots showed, checked here:

- **The ruled screen beats.** A regular lattice on a ground seen at a low angle is squeezed to rows 2 to 3 pixels apart, which beat against the pixel grid. It also showed rings where the screen changes scale with distance.
- **His phone was drawing at 2.97 where its screen is 3.** The old rule capped the drawing at 3.4 million points; his iPhone is 1320 px wide (a 440-point screen), just over. A drawing stretched by 1 % makes any fine regular pattern beat. Measured on the light-dots ground: the strongest repeating component is about twice as strong at 2.97 as at 3 (table below). Fixed for every look: see "Density".
- **The packed stipple is gritty** because its dots are dropped at random, which leaves clumps and gaps at the size of the dots.
- **The edges came and went by design and by accident.** The line was broken on purpose where a form is lit, its width was set in metres (so it was a blob up close), it was paper in the dark and ink in the light, and a fold between two faces was only found when one face was seen nearly edge on. So one edge of a window had a heavy line and the next had none.

I built an even, jittered dot screen as a middle ground and removed it again when 46 arrived: grain is the answer to the same question, and it is his.

## How the grain is made

Two passes, as before.

1. **Each surface hands on a tone**, 0 (paper) to 1 (black), not marks. In the material shader this is the block that starts `if(grainU>.5){`. It returns early, so none of the dot, screen or line code runs.
2. **The last pass prints every tone as grain** ("THE PRINTER", `grainInk`). A tone is compared with a pattern; over it is ink, under it is paper. Tones under 1.2 % print clean paper and over 98.8 % solid black.

**The pattern** is a blue noise, 128 points square, made once when the page loads (white noise with its slow part taken out, then ranked, four times over). Every level of grey is an even scatter: no clumps, no rows, nothing that repeats within sight. It is read between its points, which rounds the specks into the short worm shapes of his mezzotint reference. Reading it that way crowds its values toward the middle, so the tone is squeezed the same way first (`gcomp` .62); otherwise a 65 % tone printed nearly black.

**Sizes.** One point of the pattern is 2 device pixels on a 3× phone (two thirds of a point; about 230 to the inch on his iPhone), 1.5 on a 2× screen, 1 on a 1× screen. The old dots were 7.5 pixels apart. The edge of a speck is about a tenth of its width soft (`gsoft` .05).

**Anchoring: the grain is fixed to the paper, not to the world.** This is my call and the director should rule on it; the coordinator's brief asked for grain that holds still on the world.

- Why: a grain this fine cannot be seen to stick to a surface. What you can see is whether it holds still. A world-anchored grain near pixel size is re-sampled every time the view moves by a fraction of a pixel, and that is the shimmer. A paper-fixed grain cannot shimmer or beat, at any distance or angle, and costs one texture read.
- What it means: stand still and not one speck moves. Move and the shapes and tones slide under a still grain, as an image moves under the tooth of the paper it is printed on.
- **What is fixed to the world is everything coarser than the grain:** shadows, the turn of a form, and matter (below). Those are tones before they are printed, so they sit on their surfaces.
- Risk: on a phone, in a fast turn, a still grain could read as a dirty screen. At 2 pixels on his screen I don't expect it. Only his iPhone can say.
- If the director wants it on the world: the tone would be compared with a pattern laid on each surface in the material pass, at a size chosen from the distance (as the old dots were), and faded to plain tone where it gets finer than about 3 pixels. That fade is what the "mottle" below already does.

## Tone: what it is made from

**By day.** three.js adds up the real lights: the sun (with its shadow map), the sky's own light, and nothing else. `t = (1 − L / gex)^ggam`, `gex` 1, `ggam` 2. A white surface in sun is paper. Shade on a white wall or the slab is about 40 to 45 %. The sky's light is 1.1 (was .75) so shade is not black.

**At night.** The same sum from the moon and the canopy lamp, through the curve the last designer made: `nDark(L) = (1 − L / .8)^2.2`, then `tone = .05 + .85 × nDark`. The lamp's pool is paper; a wall facing the moon is light; open moonlit dirt about 65 to 70 %, the slab lighter (it is paler stuff); the moon's shade about 90 %.

**Shadows** are the shadow maps read four times a point: a clean edge a few centimetres soft. Flat darker shapes, as in his reference. **Your shadow** is still the worked-out figure (head, shoulders, body, arms, legs), from the sun by day, the moon at night, and from the lamp under the canopy.

**Things now take real light.** The line that lit a thing at .8 whichever way it faced is switched off in grain, and things receive shadows. So a pump has a light side and a dark side that follow the sun and the moon, and it is shaded under the canopy as the wall is. **The switch back** is `?gr=0` or `-dots` in the hash, which brings back all of "drawn once" with the dots.

**Matter** (fixed to the thing, never reads the light) is added to the tone before printing:

| Material | What it adds |
|---|---|
| Any | Mottle: the stuff's own coarser grain at 3 cm and 11 cm, let go before a patch of it is under about 2 pixels (so it never sparkles). Strong on blacktop, light on dirt, plaster and concrete, almost none on steel |
| Any | Its paper: the scan in `paper/` shifts the tone a little in the mid tones, and still tints the paper under the ink in real grey (his "paper on each part"). When he scans his own papers they go in here unchanged |
| Concrete slab | Joints and cracks as fine dark lines; stains and the oil by the island as patches of tone; the broken edge; sand against the kerb and wall as cleaner paper |
| Steel | Rust as flat patches with a hard edge, climbing from the base; stains |
| Fascia | The two faded stripes as broken bands of tone; peeling as patches |
| Wood, tin, rubber, glass | Grain along the length; ribs; cracks; slanting streaks |
| Blacktop | The road's lines, cracks, patches and sand (see below) |

Dials (query): `gex`, `ggam`, `gmot` (all matter's mottle), `gpap` (how much the paper shifts the tone), `gsoft`, `gcomp`, `gpx` (pixels per point of the pattern), `bnsig`, `sky`, `moon`, and the night's `nt0`, `ntg`, `nlum`, `ngam`.

## Edges: what replaced the line

**There is no drawn outline** (`lineOn` 0, `halo` 0 in grain). An edge is where two tones meet: a flat shape against another. That is his reference, and it is the same rule on every edge, at every distance, day and night.

Where it is weak: two faces of the same tone side by side have no edge between them (a sunlit wall against sunlit ground; the building's corner when both walls are in moon shade). The station front's drawing, next turn, has to give those their own tone or their own matter.

Flat black "paint" is still sharp and untouched by grain: lettering, plates, the bell hose, fence posts, wires, scrub.

## Sky, far land, moon, stars

None of these has a surface, so they are worked out in the last pass from the direction each pixel looks (`skyT`). They cost no geometry and go with you like the sun, so the world's join cannot show in them.

- **Below eye level, where the ground mesh has ended:** the desert floor's tone carries on.
- **Distant brush:** a broken dark line, under half a degree high, along the foot of everything.
- **Mesas:** flat tops and steep sides, up to about 3 degrees, from noise round the compass. Two are placed: a long one that stands behind the station as you arrive (to 6 degrees) and a butte to its right. By day a dark band of cliff under the rim and a paler skirt; at night one dark shape.
- **A far range** behind, to about 5 degrees, palest by day.
- **Day sky:** paper at the horizon to about 30 % overhead. **Clouds:** flat paper shapes from a noise on a plane overhead, so they flatten toward the horizon; a 20 % tone on one side.
- **Night sky:** 76 % at the horizon to 95 % overhead. Never a flat black.
- **The moon:** a paper disc, 13 degrees wide as before (30 % of a phone's width), its seas a light tone with one darker step, a little darker at the limb. Round it the sky pales over about its own radius: a glow made of grain. No dotted rings. Still 24 degrees up at this test's fixed hour.
- **Stars:** points of paper about 1 to 2.5 points across, a few larger, none near the moon or the horizon. They don't turn, don't have tails and don't wait for you: those are the concept's, not built.

## The environment (elements 6 and 7)

What is in, all layer `env` or procedural. Slots in `elements.md` 6 and 7 are filled.

- **Road:** the existing band (6.4 m, centre 6.6 m south of the sign), now a dark tone with coarse mottle. Edge lines and a dashed centre line, worn; cracks and patches within about 100 m; sand in from both edges. A gravel shoulder each side in the dirt.
- **Fence:** on the station's side of the road (2.3 m south of the sign line), posts every 4.3 m, three wires, a gap from 24 m west to 20 m east of the sign.
- **Poles:** on the far side of the road from the station (13.6 m south), every 43 m, 8.6 m tall, a crossarm, two sagging wires. One wire in to the building's west corner. Side and wire are PROPOSED in the list.
- **Boulders:** nine, faceted, at the edges of the lot (`BOULDERS`). Solid. Placing PROPOSED.
- **Scrub:** the earlier brush-drawn black tufts, about 80 round the lot and 22 in the slab's joints. Lost at about 45 m.
- **Ground:** dirt is now a little darker than white (tone .62), so it carries a faint grain in sun and sits under the slab at night. Drifts are fainter (.8, was .45).

What is not in: the station front and sign in the new hand; scrub and boulders as designed shapes (the tufts are from the first look); scrub shadows (the tufts are asked to cast and don't appear to); fence sagging, a pole leaning, a wire down (PROPOSED); dusk; clouds at night (the list leans to none); poles and fence as obstacles.

### The world's edge, changed. For systems and the director.

**The world is now 258 m square and joins edge to edge.** Walk off the east side and you come in at the west, same place along it, same heading (`EDGE` 129, in `march` and `trackMarch`). It was: at 130 m from the sign you are put at the opposite point.

Why: the old move turns the world half round you. With nothing on the ground that was invisible. A road is a line: after the old move it is on your other side, or 13 m from where it was. Sliding the world is the only move a road survives.

What it keeps: any way out brings you back; down the road comes back up the road; behind the station comes round to the front; the sun, sky and far land don't move.

What makes it seamless:
- Everything along the road repeats every 258 m: 6 poles, 60 fence posts, 21 centre dashes, and the fence's gap.
- The lot and everything on it is lost by 110 m from you (fading from 80 m into whatever is behind it), so the station is never seen from an edge.
- Open ground goes plain between 90 m and 125 m from you, and matter that doesn't repeat (drifts, cracks, patches, the paper) fades out between 85 m and 105 m from the sign.
- The grain is on the paper, so it cannot jump.

Checked: walking over each of the four edges puts you at the other side with heading kept (`from 127.5, −6.6 heading east → −127.9, −6.6`, and the other three). **Not checked: that nothing pops.** I did not take a pair of frames either side of a join.

## Density

The drawing is only ever made at the screen's own density or a clean step down: 3 → 2 on a 3× phone, 2 → 1.5 on a 2× screen (`STEPS`). The point cap is 5.2 million (was 3.4), so his iPhone draws at a true 3. If frames run over 36 ms it steps down once. Before, it shrank by 15 % at a time, which stretches the picture by an odd amount: fatal to a regular screen and unkind to grain.

## Routes

| Hash | What |
|---|---|
| none, `#place` | The whole place from across the road. Add `-day` or `-night` |
| `#together`, `#pump`, `#slab` | The three studies, in grain, with the far land and sky behind them |
| `#view-pump`, `#view-slab`, `#view-canopy` | The object viewer, in grain, on plain paper (no sky). Add `-night` |
| `…-dots…` | The dots he saw: `#together-dots-day`; `#together-dots-night` is "night, dark dots"; `#together-dots-night-light` (or `-reversed`) is "night, light dots". The environment is not drawn for these; use `together` |
| `stipple-…-dots`, `#team-…`, `#team-lines-…` | The older hands, as before |
| add `-debug` | The controls readout |

Foot links: `the place · together · pump · slab` and `day · night`.

Scripts: `window.stat()` now also gives `grain`, `moonHead`, `moonEl`; `window.cost()` gives draw calls, triangles and shadow-casting lights for one frame.

## Measured

Emulated iPhone 14 (Playwright descriptor), software renderer, no GPU. Small frames at true density unless said.

**Is there a repeating pattern?** A 256-pixel square of night ground from his "station from the ground" stand. First number: the strongest single repeating component against the typical one (a lattice gives thousands; noise gives tens to a few hundred). Second: the share of the picture's variation in slow bands, which is what reads as rings.

| | Strongest repeat | Slow bands |
|---|---|---|
| Grain, density 3 | 126 | 3.9 % |
| Grain, density 2 | 60 | 2.2 % |
| Grain, stretched from 2.97 | 271 | 5.3 % |
| Grain, stretched from 2.55 (the old step down; no longer happens) | 555 | 6.0 % |
| Light dots, density 3 | 3,945 | 7.2 % |
| Light dots, stretched from 2.97 (his phone, before) | 8,653 | 10.4 % |
| Dark dots, density 3 | 1,006 | 15.4 % |

**Does it hold as you move?** `walk5.js`'s reading on moonlit slab from 1.6 m: ink at 3,600 fixed points of the ground, before and after a move.

| | Grain | Dark dots |
|---|---|---|
| Standing still, drawn twice | 0 changed | 0 changed |
| 7 cm forward | change 0.263, 28 % flipped | 0.042, 0.5 % |
| Half a metre forward | 0.263, 27 % flipped | 0.203, 17 % |
| Ink in the patch at the three stands | 55.5, 55.7, 56.1 % | 67.8, 68.3, 71.9 % |

Read it plainly: **point for point the grain does not ride on the ground**, from the first step, because it is on the paper. That number is the cost of the choice above. What does hold is the tone (within 0.6 of a percent; the dots drifted 4) and, when you stop, everything. Whether the eye reads a still grain over a moving picture as calm or as crawling is the one thing these numbers cannot say.

**Cost of a frame.**

| | Draw calls | Triangles | Lights throwing shadows | Time here |
|---|---|---|---|---|
| Grain, the place, day | 167 | 78,000 | 1 (sun) | 2.4 s |
| Grain, the place, night | 215 | 100,000 | 2 (moon, canopy lamp) | 2.4 s |
| Grain, together, day | 125 | 51,000 | 1 | 3.8 s |
| Dots, together, day | 125 | 51,000 | 1 | 5.3 s |
| Dots, together, night | 163 | 60,000 | 2 | 5.0 s |

Draw calls include the shadow maps. The times are small frames in software and only their ratios mean anything: **a grain frame costs about 70 % of a dots frame**, because the dot loops are gone. The environment added about 40 draw calls by day (9 boulders, 2 for poles, 2 for wires, 2 for fence, 4 for scrub, each again in the shadow map where it casts). Sky, far land, moon and stars add none.

What I think a phone can take: 170 to 215 calls and 100,000 triangles is light for a recent iPhone. The risk is fill: 3.5 million points, 4× antialiasing, two shadow maps, and the last pass. If it is slow, in order: drop antialiasing to 2 (`?msaa=2`), then the lamp's shadow map to 512, then merge the pumps' many small parts (most of the calls). **Frame rate is still not measured on any phone.**

## What isn't good yet

- **The sunlit ground is nearly empty paper** from the arrival point: the bottom third of the day frame is blank but for two tufts. It needs the drifts stronger, or tyre tracks and stones (PROPOSED, not on the list), or lower light.
- **Clouds are weak.** Paper shapes on a pale sky barely read; only their shaded side shows. They want a slightly deeper sky behind them or flat bottoms.
- **Scrub is the old brush tufts,** pure black, with no shadows. It is the one thing in the frame not in the new hand.
- **Moonlit ground at about half tone is the busiest the grain gets.** It may be the new "gritty". If so: take it lighter or darker than half, or make the pattern finer (`gpx`).
- **Under the lamp, shadows are soft-edged** where the sun's are crisp.
- **The moon's seas are blobs.** Placeholder shapes.
- **On a 1× desktop screen the grain is one pixel and looks coarse.** It is tuned for phones.
- **Poles and fence can be walked through.**
- The building is a blank box with black holes. Plates and number windows at night are still switched by view. Lettering is set type. LLANO is a stand-in.
- The road's far end meets the far range with no change of tone at about 125 m where the ground goes plain; I did not look for a visible line there.

## Not proven

- Anything on his iPhone: that the grain reads as tone and not as texture; that it is calm when he turns and pinches; that there is no beating at all; frame rate; heat.
- That his phone now draws at 3. The sum says so; `#place-debug` or `window.stat().drawnAt` would show it.
- That nothing pops at the world's edge.
- The controls in the place view on a touch screen (they are unchanged; boulders were added to what is solid).
- The viewer on the elements page: it loads and draws in grain; not turned by hand.

## Open questions

- **Director:** grain on the paper or on the world (above). The world's edge as a square that joins itself. Poles on the far side and fence on the station's side: is that the list's "far side"? No outlines at all: right, or does the Kirby line come back somewhere on purpose?
- **Systems:** the square world replaces "130 m, opposite point" in `00-shared.md`; named places and anything that measured from the sign should be checked against it. The fence's gap is the only way onto the lot from the road without walking through a fence, once fences are solid.
- **Owner:** one at a time; the queue is in `look-notes.md`.

## Next

1. The director's look at the stills, and the ruling on where the grain sits.
2. The one question to the owner (in `look-notes.md`).
3. The station front in grain: walls, door, windows, garage door, and tones that separate its faces.
4. Scrub and boulders as designed shapes; the bare foreground; clouds.
5. The sign.

## For the builder who splits the file

- The grain look is three pieces: the early-return block in `inkMat`'s fragment shader (`if(grainU>.5){`), the last pass's `grainInk` and `skyT`, and the blue-noise block before `const ps`. The flag is `GR`.
- Everything about dots, screens, lines, the halo and the contour is only reached with `GR` off. It can move to its own module or go, once he has said he doesn't want to compare.
- The environment is one block marked "THE ENVIRONMENT, first turn". The road's and shoulder's drawing is in the grain block under `mk==3` and `mk==0`.
- A `//` comment added in the middle of one of this file's very long lines swallows the rest of the line. It cost me two faults this turn.
