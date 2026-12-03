# Notes — product designer (visual)

## Dials on the station (owner.md 78–81: "controls… right there against the ui"; horizon glow and clouds; "a modular tool"; "everything controllable")

- **State:** a strip of dials over the bottom 36 % of the screen, opened by **adjust** on the bar (dark ground, Courier, the bar's own colours; theme from `index.html` `body .ctl-root`). One group shows at a time, the names along its top: tower, grain, horizon glow, clouds first, then tower firing, lamps, building, wind, mountains, paler air, moon / day light. Changed dials and groups carry a dot. A tick on each track marks today's value. Page for him: `concepts/controls/options.md`; reasoning: `research.md`; stills `controls-closed/-tower/-grain.png`. Nothing committed.
- **Grain answer: by distance.** Near and far speck size and softness, plus where far begins. The tone is never a dial, so the grain can't break the approved order. The grain row (`finegrain`, `softgrain`) is gone; "finer" is size 72 %, "softer" softness 20 %.
- **Look decisions:** the strip is a bottom drawer, so the upper two thirds (the tower, the band, the sky) stay clear. The bar's words hide while it is open. Plain labels ("how high it climbs", "brightness at night").
- **Open:** the frame rate on his phone with a dial moving; whether 36 % is too tall (`--ctl-height`).

## Subtler grain, a row on the bar (after owner.md 77: "I think the grain could be subtler generally")

- **State:** new row `grain: as now · finer · softer · both` (words '', `finegrain`, `softgrain`, `finegrain-softgrain`) in `index.html` `#opts` and `core/routes.js`. "As now" is the default and pixel-identical (5 stands checked). Code: `core/look.js` (`GFINE GSOFT`, dials `gfk` .72, `gsa` .8), `core/printer.js` (`printN`, `size()`). Nothing committed by me. Page for him: `concepts/grain/options.md`; measures and sources: `research.md`.
- **Found:** loud = full-contrast specks (94 % of pixels pure ink or paper; DKNG on his phone has a tenth of our contrast) and clumps at 8–16 px (as much as white noise, ~1.7x an ideal blue noise; the octave blend in `sgZ`). Not speck size; a softer threshold edge (`gsoft`) barely helps.
- **Finer:** speck 1.25 → .9 px, clumps -10 to -35 %, contrast unchanged, moves 15–30 % more (fizz risk). **Softer:** speck at 55 % contrast, the rest smooth: contrast -45 %, clumps -25 to -45 %, moves half as much; mid-tones go light grey and the tone's own blotches show more. Ink per plane within 0.6 points for both.
- **After the director (judge.md):** softer reworked to 80 % contrast (near two values, still a faint grey cast at night, said on the page); fourth button `both`; page cut, no pick until the director looks again. Clump fix at its cause not done (why: research.md). **Next:** director's look; then his answer.
- Stills were made from a copy of the tree with `elements/radio-tower.js` as committed (another designer mid-edit).

## The tower moved further back and to the right (after owner.md 77: "I want the tower to be a but further back from the station and over to the right a bit")

- **State:** on the default station at x 11, n 48 (was x 2, n 36): 9 m right, 12 m back, 24 m behind the back wall, east of the building's east end. `oldtower` puts it back at x 2, n 36, for before/after stills only (no button). Code: only `elements/radio-tower.js` (`OLDT`, `TX`, `TN`); everything that is the tower's is placed from TX, TN (feet, lattice, hut, feed, hoops, starburst, lamp, glows, rings, sparks, solid, viewer orbit). The spot light still aims at x 1, n 10 and the power wire leaves the back wall at x 4.6 at most; with `oldtower` both are as before. Nothing committed.
- **Round 1 (x 3.5, n 48), sent back by the director:** I kept the legs clear of the angled roof, so it moved about 25 px right on screen: "not delivered". His fix: stand it over the middle of the black wedge, feet behind it, lattice rising out of it into the sky; keep the burst and rings inside the frame.
- **Round 2:** tried x 10, 11.5, 13 at n 48 (day; rings at 1.4 and 1.8 s; bolt). The right edge of the frame decides it: at 11.5 and 13 the late rings run off the right edge. x 11 stands over the wedge, a little left of its middle, and the rings, starburst and bolt all stay inside the frame, though the late faint rings and the longest bolt come within a few px of the edge.
- **What it lands on:** no footing or the hut touches anything. Inside the base, between the legs: two low middle-ground brush clumps (about 1 m, at x 9.4 n 49.8 and x 10.4 n 45.2) and three scrub tufts (x 12.5 n 47.4, x 8.8 n 48.4, x 7.2 n 48.4). Clearing them means moving scrub.js / middle.js, which I didn't touch; brush under a lattice reads as desert, so I left it. Boulders 9 m+ off.
- **Short of it:** a little left of the wedge's exact middle (the frame edge). At night from the arrival the lower lattice is faint (further into the air). From the east lot the hut is now off the right edge of that frame.
- **Stills:** `concepts/tower/moved-<arrival-day|arrival-night|arrival-night-emission|lot-night>-<new|old>.png` (scratch script, not kept). Page lines in `concepts/tower/options.md`.
- **Next:** the director's look at `moved-arrival-day` and `-night-emission`; then his phone; then drop `oldtower`.

## Night values (after owner.md 76: "values… wonky in the night view… The glow behind the mountains is too bright, as are the clouds")

- **State:** built as the station's default night. `oldnight` gives exactly the night before (pixel-identical, six stands, no button). The horizon row (`hz1`, `hz2`, `hz2-dn`) and its code are removed from `index.html`, `core/routes.js`, `core/look.js`, `elements/distance.js`. Nothing committed by me. Page for him: `concepts/night-values/options.md`; ladder, sources, numbers, dials: `research.md`; stills `nv-<view>-<new|old>.png` by `nv-shots.js`, measured by `nv-measure.py`.
- **Ladder:** only lamps, glows, bolts and what they light near paper; moonlit faces 55–65 % ink; moonlit ground 65–80; the sky's pale parts (band, clouds' lit sides) 80–92; the rest dark.
- **Changed:** a soft ceiling on the moon's light (`core/look.js` `MOONF`, dials `mk0` `mkc`): the moonlit wall from the lot 34 → 63 % ink, ground unchanged. Band foot .60 → .68 (same shape): just over the ridge 85 → 91 %. Flat clouds at night .6/.74 → .72/.80, near the moon toward .5: 68–76 → 81–87 %. Air at night .62 → .66. Day untouched (checked, nothing out of order).
- **Short of it:** the ridge against the band is softer (90.6 vs 95.6); near ranges still clear. The near ground is now the biggest light plane. Moonlit wall may read dull.
- **Next:** the director's look; then his phone.

## The chosen building, built into the station (after owner.md 72: "1"; director: pass with named fixes, judge.md "Built into the station")

- **State:** the default station has the b-2 building (`elements/building.js`, `canopy.js`), canopy and pumps at the office end. `oldbuilding` brings back the box before; pixel-identical to the station before (arrival day and night, checked after the fixes too). Nothing committed by me. `elements.md` 3 and 4, PROPOSED until the director passes it.
- **Director's fixes, done:** (1) the triangle is dark painted metal (steel tone .4, dial `?bladetone=`) with a pale edge cap (`?captone=`, PROPOSED) that the moon catches; the director's pale finish was withdrawn in his second look. Point moved to x 11.2, n 20.4, 9.2 m so it clears the canopy from the arrival; the foot unchanged (halfway down the back corner). The corner edge itself cannot show from the arrival: the front of the building hides the back corner. (2) drive light: same pole, arm and aim turned to the pumps (cd 130, reach 24, cone 34; `oldbuilding` as before). (3) glass whole, door glazed; no broken pane. (4) round ringed posts kept. Glow line in radio-tower.js now reads `k.parts.canopyLamp` / `k.parts.pumpGlobe` (the frame-time hacks are gone).
- **Touched core:** plan.js (`OLDB`, `RX0`, `IX IN PUMPS LDX LDN`), kit.js, routes.js (studies follow the island; foot links keep `oldbuilding`), controls.js (room's west limit).
- **Night from the arrival:** reads, faintly: the moonlit cap draws the rising edge to the point and the face is a shade off the sky; checked on the default band and `hz2-dn`. Day: a black wedge, as b-2. The day lot is very pale (the existing look).
- **Stills:** `concepts/building/built-*.png` (`built-shots.js`).
- **Next:** the director's look at the arrival pair; then delete `buildOld` and the `oldbuilding` branches.

## The horizon and grain density (after owner.md 73), a temporary row on the bar

- **State:** a new bar row, `horizon: as now · thin · thin & dim · + dense ground` (words '', `hz1`, `hz2`, `hz2-dn`), in `index.html` `#opts` and `core/routes.js`. "As now" stays the default. Files: `elements/distance.js` (`HZ`, the band levels; the band can measure from the far ridge, `gR`), `core/look.js` (`DEPTH.dens`, the density on flat ground by view angle at night). Nothing committed by me.
- **Found:** the band was too tall more than too light. A darker band alone loses the ridge (the dark end of the print curve), and a thin band measured from the horizon hides behind the mountains, so the band now hugs the ridge.
- **Density:** keyed on the surface normal and the eye only, nothing an element declares. At night, ground you look down onto is denser and ground lying flat toward the lot is sparser. From the road: feet 73 → 80 %, lot 62 → 54 %. It flips less as you walk. Day is pixel-identical.
- **Ink:** night is never lighter. "+ dense ground" is +1.7 points overall. Tables are in `concepts/depth/research.md`; the page for him is `options.md`, round 1 kept as `round-1.md`.
- **Trap hit again:** a `//` comment in the middle of a long line in `routes.js` swallowed the rest of the line and broke the page for one run (it was in the orchestrator's WIP commit 98cb547). Fixed with a block comment. Check the published copy.
- **My pick:** thin & dim with the denser ground. **Next:** his answer; then make the choice the default and remove the row.

## Building, round five: take one moved back (concepts/building/options.md)

- **His words:** §68 "instead of the canopy have it scooted back looking like it's cutting through the building"; §69 "back further visually cutting the building. The foot should connect to the back corner of the building instead of the ground." Canopy stays (both posts back).
- **Drawn (after the director's fixes):** `b-2` right edge runs down the back right corner and stops halfway down the wall, off the ground, with its edge inside the building dashed (end and arrival views). This is the pick. `b-1` stops on top of the corner: a sail on the roof, the quiet option. The ground version was dropped (he said not the ground). Same base and views as round four, by `b3d.js`. Detail and faults in `concepts/building/research.md`, top. Round four kept as `round-4.md`.
- **Open with him:** "Which one, or should it stop higher or lower on the corner?" Nothing committed.

## Near and far (after owner.md 66; picked, owner.md 71: "2 on grain beautiful")

- **State:** the air (was `depth2`) is now the station's default. `#…-depth0` (or `?depth0`) gives the look before it, for comparison only; the builder is carrying `depth0` in the foot links. The grain-size code (`depth1`, `depth3`) and the `depth2` word are removed. Nothing committed by me.
- **Checked:** the new default is pixel-identical to the old `#…-depth2`, and `depth0` to the old default. Day and night, arrival and the lot stand (`?x=13&n=11&head=28&pitch=7`), `?still`: 8 of 8 identical.
- **What it is:** a pale night band at the horizon (a lit backdrop), the ranges stepped darker toward you, and surfaces pulled toward the air's tone with distance (at night from 15 m; by day only past 65 m, so the tower keeps its day drawing). The tower reads at night as a pale lattice. Night is slightly darker (arrival 83.7 → 84.8 % whole frame). Code: `core/look.js` (`DEPTH.air`), `core/printer.js` (`AIRG`), `elements/distance.js` (`SKYG`). Dials are in `concepts/depth/research.md`.
- **Short of it:** low clouds lose contrast in the band. Lit things at 30–40 m are a little greyer. From the arrival the near ground and the lot are still close in tone. Frame rate on his phone is not measured.
- **Next:** perhaps a small near/middle step (the lot against the near ground), if he asks for more.

## Clouds, fourth try: built, not thresholded (behind `#…-clouds`; judge.md third look)

- **State:** the default is still the flat clouds, pixel-identical (place-day and place-night checked). The new clouds are behind the word `clouds` only. Only `elements/distance.js` was touched. Nothing is committed.
- **What:** a seeded generator builds piles of round domes on a flat base (12 checked templates of 16 domes; banks in 30 places round the sky). The sky shader casts a ray at those spheres, which are squashed in depth so the foot is a thin flat band. Three flat steps are nested by the bank's own outline: lit if a step toward the light leaves the bank, shade if steps down and away do, otherwise the body. Banks drift on the brush's wind and grow and shrink whole over a 300 s life. Full detail: `concepts/distance/research.md`, top.
- **Bad cases killed in the generator:** the arrival frame always has three banks, the largest at least 12.5° of 43°, nothing cut, nothing overlapping. A failing plan is redrawn. All of 201 seeds pass.
- **Trap:** the camera's heading counts toward the west, so the arrival bearing is -4°, not +4°. Getting this wrong is why frame-edge checks "failed".
- **Night ink, arrival, all five seeds:** top 98.7 %, middle 91.0 to 92.0 %, ground 73.7 %. The flat default reads 98.7 / 91.6 / 73.7 on the same regions.
- **Cost:** about 3 noise reads' worth a sky pixel without cloud, about 25 to 30 inside one. In software the whole frame takes about 15 % longer. Not measured on his phone.
- **Still weak:** less volume than the RKO card. The base overhangs slightly at bank ends. Banks can overlap live after load. Night steps are close together.
- **After the fourth look:** template ends are lifted, so no base runs past its domes. Banks keep to their own intervals of the sky and two lives take turns, so they never overlap, even after drifting. The fringe flecks are gone and the base is thinner. Range shade is back on but barely lands in the arrival frame. Night is untouched. Detail in research.md.
- **After the fifth look:** tall, lopsided templates with tapered ends (no knobs, never symmetric), checked in the generator. A tall bank is always in the frame. Shade is each dome's underside, inside the outline, with no strip. Handovers are staggered so the frame never holds one lone bank. Night is unchanged. Detail in research.md.
- **After the sixth look:** crowns and piles are built from rows of unequal lobes (the generator kills a single-ball crown). Banks vary in lean, crown count, broad or tall, with one tall pile a frame. Shade is the pile's underside plus a crescent per lobe. Night tones are unchanged. Detail in research.md.
- **Next:** the director's look at `clouds2-*`. Then perhaps cloud shade on the ranges and lot from the same spheres.

## Clouds with dimension, third try, behind `#…-clouds` (judge.md, latest)

**State:** the default is the flat clouds again (as published, commit 85d4950). Checked identical against the published night still. The dimensional clouds are only behind the word `clouds`; the foot links keep it (one additive bit in `core/routes.js`).

**Cause of the shards and straight cuts:**
1. The earlier tries read the field on several planes at different heights. Near the horizon those planes sample points tens of field units apart, so each plane laid an unrelated pattern over the last.
2. Stepping a finite difference of the field cut straight edges across it.
3. Plain value noise has grid-aligned ridges, which threshold into straight edges.
4. True perspective squashed banks near the horizon into streaks.

**Now (`DIMC` in `elements/distance.js`):**
- One plane only. The softened perspective (distance^.6) keeps banks heaped low in the sky.
- A slow warp breaks the grid.
- The bank is one big octave plus a small weight of round domes, checked across all nine neighbours so none is cut. The domes scallop the edge only.
- The tone steps nest inside each bank: a flat base where the bank ends just farther along the bearing, paper tops where it ends just nearer and toward the sun, a light body, deeper inside. Inside a bank the steps follow the smooth bank, so there is no field of ovals.
- Clear overhead and thin right at the horizon. Fewer at night.

**Night ink, arrival** (flat → dimensional): top 98.7 → 98.7 %, middle 91.5 → 92.3 %, ground 74.1 → 74.1 %.

**Five seeds, arrival** (3, 1, 5, 9, 13):
- Day: one to three rounded banks each, lit tops, darker flat bases.
- Seed 1 has a big bank with a little cluster of loose ovals at its right end. One frame-edge sliver shows in seeds 5 and 9.
- Seed 13 is a long flat-topped bank with a fairly straight right end.
- Night: dim grey banks low down, sky dark.

**Looking up** (`head=-70`, `pitch=26`):
- Mostly clear sky, banks low.
- Seed 13 shows a big bank with a straight vertical edge (day) and a grey mass (night).
- Seed 1 at night shows a crescent-ish piece near the left edge.

**Cost per sky pixel:** about 4 value-noise reads for the gate, then up to 4 more plus 18 hash reads (the domes) inside a cloud.

**Stills** (`concepts/distance/`):
- `clouds-arrive-day.png`, `clouds-arrive-night.png`, `clouds-up-day.png`, `clouds-up-night.png`.
- Before/after pairs: `clouds-arrive-day-flat.png` and `clouds-up-day-flat.png` against their dimensional versions.

## Near clouds rebuilt (judge.md "Clouds")

- **Near layer:** capped heaps of four billows with ridged edges, a flat base and three flat tone steps. No lozenge or disc can come out of any seed. Fewer at night, and dim.
- **Far banks:** stepped shading, two planes, kept low.
- **Cost:** about 10 noise reads per sky pixel (was up to 24), about 4 overhead.
- **Not yet re-measured:** night sky ink in the final night still.
- **Spot-check and detail:** in `concepts/distance/research.md`.
- **Only file touched:** `elements/distance.js`.

## Clouds with dimension (after owner.md 62)

**What he said:** "The clouds should have dimension to them."

**What changed:**
- **Two layers.** Near ones are lower, larger and drift faster, so they move past the far ones.
- **Three stacked planes per layer.** Each cloud has a flat base, billows above, and a soft lit-to-shade turn toward the real sun or moon, all in grain.
- **Night stays dark.** Arrival sky middle 91.5 → 88.9 % ink, top 98.7 → 98.3 %, ground unchanged.

**Cost:** +12 to 18 noise reads per sky pixel, no geometry. Detail is in `concepts/distance/research.md`.

**Next:** cloud shadow over the lot is not done. It needs `core/look.js` while others are in core.

**Trap hit again:** a `//` comment swallowed a `}` on a long GLSL line. Fixed.

## Fixes after the director's "The default" (judge.md)

- **Boulders** (`boulders.js`, `middle.js`): now lumpy round bodies with smoothed facets, tone .42 with stains, no self-shadow. By day they are grained, never bare paper; at night a dark rounded shape.
- **Tumbleweed shadow:** the hidden caster is now a shell of small knots as big as the ball, and the ball sits a little into the dirt. The shadow touches under it and is broken, not a hole.
- **Bug:** two `//` comments swallowed the statements after them on the same long line (the known trap). Fixed.
- **State:** both are back ON by default (`?middle=0`, `?tumble=0` switch them off). Page lines and stills are restored and re-shot.
- **Brush clumps:** still read as low mounds. Left; real brush shapes are next.

## Latest turn: mountains all round made the default, with clouds, wind, a tumbleweed and a middle ground (after owner.md 52, 53)

He picked "mountains all around with randomized clouds moving throughout the day and night", then asked for wind in the brush and "maybe an occasional tumbleweed". All of it is built and is now the default on every grain route. The old far land is kept behind `-olddist`. `concepts/distance/research.md` has the full detail: dials, cost, files and what isn't good. The page for him is `concepts/distance/options.md`. Nothing is committed or published by me.

**Changes:**
- **`elements/distance.js`:** now one study only, active unless `olddist`. It holds the clouds (random per live visit, drifting, lit by the real sun or moon, shading the ranges) and publishes the wind as `globalThis.GAS_WIND`.
- **`core/printer.js`:** new `sunV` and `tm` uniforms. The ranges now take the real sun from any view.
- **`elements/scrub.js`:** gusty sway in the vertex stage. The day/night scrub-position bug is fixed (night skips the mesas' 60 draws).
- **New:** `elements/tumbleweed.js` and `elements/middle.js`.
- **`elements/index.js`:** two lines added. I stayed out of `radio-tower.js` and its registry line.
- **`core/routes.js`:** the foot links keep `olddist`.

**Checked:**
- `-olddist`, before the scrub sway was added, matched the old arrival stills pixel for pixel. It no longer does, because the scrub now bends in the wind.
- `together`, `pump`, `slab`, `view-pump`, `team` and `-screen` all load.
- The finals were looked at at true size.

**Not good yet:**
- At night the range steps are still close in tone.
- In some seeds a cloud overhead reads as a flat ellipse.
- The brush clumps read as mounds.
- Black-paint things (scrub, the tumbleweed's own tangle) cast no shadow in this look. The tumbleweed's shadow comes from a hidden body.
- Cloud shade does not fall on the lot.
- Frame rate on his phone is still unmeasured.

**Next:**
- His answer to: "Are the mountains and clouds right, or what would you change?"
- Then cloud shade on the lot (in `look.js`), real brush shapes for the middle ground, and cactus if he wants it.

---

## Radio tower (after owner.md 53, 58, 60, 61, 65; a separate visual designer, own file)

Built in `elements/radio-tower.js`, only behind the word `tower` (`#place-night-tower`, `#view-radio-tower-night`). Public routes are pixel-identical: checked on a frozen copy, with the tower unregistered and the glow line out. For him: `concepts/tower/options.md`. Detail, sources, cost and open items: `concepts/tower/research.md`. Stills: `concepts/tower/tower-*.png`, plus two six-frame strips (arrival and close). Nothing committed by me.

- **Tower (owner.md 65 after 58):** self-supporting and four-legged after RKO. Splayed feet on ribbed insulators and footings, steep taper, X panels, deck at 18 m, insulator stack, slim upper tower to 29.5 m. Three empty hoops face the road (PROPOSED; letters are a question for him). A fixed starburst of 16 zigzag rods sits round a blinking globe lamp. About a third of the members are rusted and a few braces are missing. The guyed mast and the paint bands are gone. By day the starburst and hoops are what mark it.
- **Emission (58 + 60 + the RKO card as one thing):**
  - The rods light and spark; at a bolt, bolts radiate from them.
  - A spark writhes down through the hoops.
  - Flat world rings open level by level from the middle hoop, up and down, easing out to about 30 m (huge and faint, as on the card). They wobble, thicken and thin, warp, break and thin away.
  - Lightning lives in the young rings: arcs between levels, crawlers round a ring, forks off a rim.
  - Rings are one mesh and sparks are one mesh, rewritten per frame only while it goes. The spark shapes come from a stream seeded by the moment, so stills repeat.
  - `?every=` defaults to 75.
- **Glow (61):** `core/glow.js`, shared, with its contract in the README. A billboard disc in the world, MAX-blended into the tones, so it only lightens and keeps what is behind in its own grain. A second draw marks alpha 0 only where sky shows behind it; one printer line (`#ifdef GLOW`, compiled in only once a glow exists) lets it lighten the sky. No bloom pass. Night ink away from sources is identical (four regions measured). Used by the tower (hub, sparks, bolt) and, behind `tower`, by the canopy lamp and pump globe. `streetlights.js` uses it too.
- **Lessons:**
  - A marker in green or alpha .193, or a depth band, was hit by MSAA edge pixels (mixed sky and surface).
  - Even a false-branch line changed 7 pixels through compiler float noise. Hence alpha 0 plus `#ifdef`.
  - A glow disc that writes depth over the sky would leave a dark rim; MAX plus the mark avoids it.
- **Cost:** day +24 calls, night quiet +38 (glows are two draws each), ripples +42, bolt +41 plus one shadow render per happening, and one spot light per lit pixel at night.
- **After the director's "Rebuilt":** rings are capped at about 13 m (the station's width as you arrive) and fade by 2.3 s; the lightning lives in rings under 8 m. The viewer's day is fixed at the source: the plain ground takes `farday` in `core/printer.js`, and the dirt keeps its day matter in the viewer (`core/kit.js`). This changes every viewer route by day and nothing else.
- **Open:** whether the quiet night needs more of the tower; whether the hoops get letters; frame rate on his phone. The viewer is not in `look-notes.md` until he approves.

---

## Streetlights (after owner.md 59; a separate visual designer, own file)

He asked: "Also need streetlights appropriately placed with appropriate lighting effects". Built in `elements/streetlights.js`, only behind the word `lights` (`#place-night-lights`, `#place-day-lights`, `#view-streetlights-night`). Without the word it builds nothing; public routes checked pixel-identical (registry line removed vs present: place day/night, together-night, view-pump-night, place-night-tower, a stand on the slab). For him: `concepts/streetlights/options.md`. Detail, sources, cost: `concepts/streetlights/research.md`. Stills: `concepts/streetlights/sl-*.png`. Nothing committed by me.

- **Placing, from the period:** the highway was never lit (99 % of rural two-lane road unlit as late as 1970), so no row of lamps on the road. Three lamps, PROPOSED: **A** the lamp post he said yes to (east end of the slab, gooseneck + enamel dome, weak, 16 cd); **B** a drive light at the road edge at the lot entrance (7.7 W, 2.8 S), west of the canopy, in the arrival frame against the sky (8 m wooden pole, pipe arm, radial-wave reflector, 45 cd, cone 46°, reach 12 m), so a driver sees where to turn in; **C** the utility's mercury dusk-to-dawn lamp on the power pole across the road that feeds the station (80 cd), **failing**: flickers out, dark while it cools, warms up slowly (real restrike 3–5 min, compressed to ~1 min; random per visit via the wind seed, a still holds it on, `?yard=`). Mercury does not "cycle" (that is sodium); dropping out and slowly restriking is what it really does.
- **Effects:** real spot lights, inverse-square, penumbra; told to the look with `k.lamp`, so your shadow comes from the nearest (under B it is long and clear). Bulbs are bare paper; reflector insides are white enamel glowing (emissive), outsides dark enamel. The glow is the shared `core/glow.js` helper (radius/strength per lamp in the `LAMPS` table); `?glow=0` for without. No cone in the air.
- **Night stays dark** (after the director's changes): arrival ink with/without the word: sky 93.8/93.6 %, near ground 73.7/73.7, road 90.8/90.6, wall 70.2/70.2; only the pools move (slab front left 64.4 → 53.1, slab east 67.0 → 58.3). Whole frame 84.3 → 83.9. Under the drive light: 60 % ink.
- **Cost:** one new shadow caster (B, 1024², PCF), its map drawn once and then every 20 frames (`?shup=`); A and C cast no maps. Lights never toggle `visible` at night, so no shader rebuilds. Fixtures baked into 8 meshes. Calls: night 225 → 242 (236 with `glow=0`), day 175 → 184. By day no light is added.
- **After the director (judge.md):** B moved into the arrival frame and tightened; question now "Are these the right lights, or do you want lamps along the road too?"; fixture day close-up shot in the world (the viewer's day is the old blinding one).
- **Open:** frame rate on his phone; whether the failing light reads as failing; the tumbleweed's shadow in B's pool lags up to 20 frames; fixture sources are from dealer listings and search summaries, no catalogue read.

---

## Earlier: the distance, three studies (after owner.md 50)

**Director's fixes, done (`concepts/distance/judge.md`).**
1. **Mountains all the way round:** the shade edge follows the ridges. The azimuth used for the slope is shifted with depth below the crest (`face(... h, rim ...)`), so the edges run down and across, not straight down. `dist-b-day` and `dist-b-road` are re-shot.
2. **One big mountain:** at night the lens cloud is only a dim, soft paleness. `dist-c-night` is re-shot. Day is unchanged.
3. **`options.md`** is cut to about 250 words, with images, no file names or hashes, and the question "Which of these feels most like the place, or what would you take from each?" The routes and the detail that was cut are in `concepts/distance/research.md`.

He said: "I want to think about the environment more now - specifically the distance." That asks us to think, so this turn gives him three options to react to and settles nothing. Nothing is committed or published by me. Every public route is pixel-identical when no study word is in the hash. I checked `place-day` and `place-night` against `surf-arrive-*` and both are identical. The foot links are unchanged.

**The three** (`concepts/distance/options.md` is written for him; stills are in `concepts/distance/`, `dist-{a,b,c}-{day,night,road}.png`):
- **A, nothing out there** (`#…-dista`). The horizon is dead level. A thin far range floats on a white shimmer band by day (a real mirage) and sits on the line at night. Long flat clouds. Its far thing: one steady point of light on the horizon at night, left of the canopy, with nothing there by day.
- **B, mountains all the way round** (`#…-distb`). Three ranges ring the place; each further one is a step paler, by day and at night. Faces are lit by the sun or moon. The ranges clear the station's roof, which also fixes the director's weakest step (lit wall against low sky). Its far thing: a row of seven dish antennas on the valley floor (three left of the canopy, four right of the building), all tilted the same way.
- **C, one big mountain** (`#…-distc`). One mountain about 16° high behind the station; its flanks are lit by the real sun or moon and its rock is in dark patches. Elsewhere only a low pale range. Its far thing: one still lens cloud, three plates, over the top, and no other clouds.
- **My pick: B.** It keeps everything he said yes to (mountains, brush, clouds). It gives the steps of tone his DKNG night window has, and it puts a value behind the white wall. Its far thing is quiet. A is the most liminal but drops his mountains to a sliver. C is the most like a picture, but its cloud reads as a saucer at night, and that risks "funny".
- **The one question:** which feels most like the place: nothing out there, mountains all the way round, or one big mountain?

**How it is built:**
- **`elements/distance.js` (new).** It declares `skyOver` (a whole replacement `skyT`) only when `dista`/`distb`/`distc` is in the hash, which it reads from `location.hash` because elements import nothing. Otherwise it declares nothing and builds nothing.
- **What it shares with `sky.js`.** The sky above the land (day gradient, night, moon, stars) is copied unchanged into its `upper()`. Only the cloud amount and shape differ.
- **The sun by day** (C's and B's face lighting) is worked out in JS from the place view's fixed hour (15.4, declination 4, latitude 35), because the printer has no sun uniform. It is only right for `#place`. At night the faces use the real `moonD`.
- **`core/printer.js`, one line.** `SKY` prefers an element's `skyOver` when set.
- **`elements/index.js`.** `distance` is added at the end.
- **`core/routes.js`, one additive bit in the foot-link prefix.** It keeps the `dist?` word, as `screen` is kept.
- **Azimuth in the arrival frame.** The arrival frame's centre looks at az ≈ −0.08 (az = atan(east, north)), about 1,700 px a radian. The visible horizon is only x 0–150 (az −0.42 to −0.34) left of the canopy and x 975–1170 (az 0.15 to 0.26) right of the building. Anything lower than about h 0.057 (the roof) shows only in those slivers.

**What isn't good / open:**
- **B at night.** The three steps (.975/.915/.84 against a .76 low sky) only just read. The near range's light/shade split makes hard vertical cuts where its slope turns (`dist-b-road`).
- **C.** The lit flank still shows faint vertical streaks from the crag detail. At night the lens reads as a saucer.
- **A.** The shimmer band and the far sliver are subtle at true size. The night light is 1.4 points across with a faint glow. Only his phone will show whether it can be found.
- **Middle ground (boulders and brush between about 45 m and the horizon) is not done in any study.** Real objects out there would need to repeat across the 258 m wrap (place each at its nearest copy to you every frame), or stay inside the lot box the printer fades (|x| < 34, n from −3.3 to 56).
- **Everything in the far land goes with you.** That is good for the wrap, but it means you can never walk toward a mountain.
- **Not checked:** other views (`together`, `pump`) with a study word. The sun there is wrong for C and B because of the fixed hour. Frame rate: B's dish loop and three profiles add perhaps 30 noise reads a pixel in the sky. Measure on his phone if he picks it.

**Next, once he picks:** fold the chosen one into `elements/sky.js` behind the default, remove the other two, then do the middle ground for it.

---

## Sign (after owner.md 50: three options, not built)

**Round four (after owner.md 57): one sign, four ways.** He rejected round three and pointed at round two's plastic box with TRABOLD in neon below (read as "Added to over the decades"; not confirmed). Why three rounds missed is written at the top of `concepts/sign/research.md`: ideas about signs instead of a believable found object, inventing past his pictures, and thin diagram drawing. `options.md` now shows four stacks (about 200 words, question "Is this closer, and which one?"). Round three moved to `round-3.md`. The drawings are `stack-1..4.png` plus `stack-1-day.png`, made by `stack.js` (object drawing: extrusion, standoffs, blockout, bolts, conduit, rust, plastic box with lamps) and rendered with `node shoot.js stack`. The four: on a leaning pipe (round two built properly); on a tapered post with an angled panel (script Adam); on a steel trestle (ADAM hanging, mostly dead); on a stone planter (Desert Hills). After the director: each now has a day drawing (`stack-N-day.png`, shown first) and a night one; each is cropped tight to the sign; at night the glow is a noir bloom (owner §60–61, "noir glow", "related to the electricity"), with heavier letters, returns catching the glow, and less grain on the dark mid-tones. Next: his pick, then a builder note.

**Round three (after owner.md 54): five riffs with chance in them (the director cut "a flasher that has lost its order").** He said "not sure yet… keep pushing the creativity and bring some of the randomness principles even but also trying Adam Trabold". `concepts/sign/options.md` now has five riffs (the same question). Round two moved to `round-2.md`. Each riff is `riff3-1..5.png/.svg`, made by `riff3.js` and rendered with `node shoot.js riff3`: one lit drawing plus a strip of four states. The six: never whole the same way twice (letters dark by nightly draw), static in the bulbs (tied to the tower's bolts), turns in the wind (arrow points at the door only when still), painted letters under lamps (lamps fail night by night), the real moon (real phase, random shooting star). Full name everywhere, in two voices (script Adam with block TRABOLD, bulbs with neon, small neon with huge paint). What the letters can spell when some go out was checked and dropped as a gag (`research.md`). Next: his pick or mix; then a day drawing and a builder note.

**Round two (after owner.md 52–53): five riffs, night only.** He found round one not unique or creative enough and sent four miniature models. `concepts/sign/options.md` now has five riffs for him (about 290 words, one question: "Which of these is closest, or what would you take from each?"). Round one moved to `round-1.md`. Traceability, lettering, animation order, base, the director's changes and period notes are at the end of `research.md`. The drawings are `riff-1..5.svg/.png`, made by `riff.js` and rendered with `node shoot.js riff`, looked at at phone width. The five: a swept wing (square-footed capitals stepping down it, its end the arrow); added to over the decades (fat capitals on tiles, a starburst); a neon moon with a shooting-star arrow (script on an angled panel); the pump globe made huge on a trestle (script); a marquee of bulbs on a stone wall (big script) with an arcing arrow. All PROPOSED. After the director: the lettering is varied (script tube pieces `SCRIPT`, display capitals `SLAB`, all drawn by hand, no fonts); the rocket is dropped. After §53 (a real pirate radio tower out back, another designer's element): I dropped the radio-mast sign so there aren't two towers. No pick this round: he is drawing his own. Next: merge his drawing with what he takes from these, then a day drawing and a builder note (`builder-note.md` was written for round one and still holds for any pole-mounted sign).


He asked to think about the neon sign next. Three options to react to before anything is built, in `concepts/sign/`: `options.md` (what each is, where each part comes from, period facts with sources, my pick, the one question), day and night elevations `sign-a|b|c-day|night.svg` and `.png` (rendered at iPhone 14 width, looked at), `builder-note.md` (how the picked one becomes `elements/sign.js` with its neon as real light, and where it stands), and `draw.js` / `shoot.js` (regenerate: `node draw.js`, then `NODE_PATH=/opt/node-tools/node_modules node shoot.js`).
- **Name in boxes down a pole:** the list's sign drawn (element 5): one pole, seven letter boxes, a bulb arrow bolted on beside and hooked in at the foot, notched tail added (director), stone base PROPOSED. **My pick**: truest to the article's story, reads best at night, cheapest.
- **Slanted panel on legs:** a wide angled panel on two posts and a raked strut (Desert Hills), the name across it, a bulb arrow passing behind it (1963 patent), the blank board (PROPOSED) under it.
- **One big arrow:** the whole sign is one bulb-bordered hooked arrow with the name painted down its shaft, leaning on a mast and a strut. Boldest shape; less true to the article; bulbs compete with the name at night.
- Director's check (`concepts/sign/judge.md`) done: options.md cut to what he reads; detail, facts and sources moved to `concepts/sign/research.md` (facts 2–4 from search summaries, check before a close-up); plain names everywhere; night arrows keep head and tail lit (dead bulbs on shafts only); stone base tagged PROPOSED. Re-rendered and looked at at phone width.
- Name is **TRABOLD** on all three, as element 5 records it (the brief said ADAM unless element 5 says otherwise; it does).
- Drawings are concept pictures in a grain filter, not the station's look. The look decisions for the build: tubes as white geometry the printer leaves bare; the glow is the box face lit (emissive halo in the face's own stuff) plus one weak no-shadow light; the arrow is the one shadow-casting light.
- Open: his pick (the question is at the end of `options.md`); facts 2–4 there came from search summaries (two trade sites blocked), recheck before a close-up; nothing in `elements.md` 5 "Drawing needs" filled yet, waiting for his pick.

## Latest turn: the grain on the surfaces (eighth visual designer, after owner.md 49)

He saw the grain station on his iPhone: "Day has too much blinding highlights. Night is gorgeous. Grain is right but it should be per surface not on top. I'm not interacting with something on paper. The objects are made of it… This is maybe too coarse still also." This turn answers that. It overrules the call below ("Anchoring: the grain is fixed to the paper"), which is now history. Nothing is committed by me; nothing is published.

**What changed (all the default now):**
1. **The grain is on each surface, in the world.** A speck is laid on the surface's own map in metres (`gM`, the same map its rust and stains use), so it stays on that place of the thing as you turn, walk and track.
2. **Finer.** A speck is meant to be about 1.25 phone pixels (was 2 pixels, read between points, which made the 3 × 10 pixel worms the director measured). The road and open dirt keep a coarser grain (× 1.4) because their stuff wants it.
3. **Day without the blinding highlights, with its values kept apart** (second pass, below): each big surface has its own value, the sky is a gradient, the dirt has patches and pebbles of its own by day, and only the very brightest faces go to bare paper. The clouds are the brightest shapes in the sky, by choice.
4. **The old screen-fixed grain is kept for comparison:** add `screen` to any route (`#place-day-screen`, `#place-night-screen`, or `?screen`). It is pixel for pixel what he saw (checked with `frames-diff.py` against frames taken before the change: identical). The foot links keep the word.
5. **No overlay texture.** Not needed (see "Overlay", below).

### How surface grain works (the hard part)

Two passes, as before: the material hands on a tone; the printer prints it. What is new is that the material also hands on **this point's grain**: a threshold, 0 to 1, in the blue channel of the picture (`gn` in `core/look.js`). The printer prints `ink = tone > threshold` (softened by `gsoft`). So the printer is still the one place tone becomes ink, but the pattern it compares against now belongs to the surface.

- **The pattern:** the same blue noise as before (128 points square, made once at load; `BNZ` in `core/look.js`).
- **Held to a size on the screen, at every distance, with no step:** the grain at a point is three octaves of that noise added together, each twice the size of the last, each weighted by how near its size is to the size a speck should be there (a smooth window, cos² over one and a half octaves either side). Walk in and a finer octave grows in as a coarser one fades: the specks you were looking at stay put and new ones come between them. There is no distance at which anything jumps. The size a speck should be is worked out from the distance and the angle (`m = distance × radians-a-pixel`; foreshortening `1/cos`), not from screen derivatives, so **turning in place changes nothing about the grain at all**, and there is no 2 × 2-pixel noise in the choice.
- **Tone held exactly:** octaves are added as numbers spread round zero, normalised, and put back to an even 0–1 spread by a table built at load by doing the same sum in JS on many samples (`bnZt`). So a tone prints the same share of ink at every distance and mid-way between octaves. Then one more table (`ect`) bends the tone by the curve the screen grain actually printed (its `gcomp` squeeze), so **night prints the same amount of ink as before**: measured on the arrival frame, wall 62.0 → 62.4 % ink, open ground 66.3 → 67.1 %, sky 88.7 → 86.6 %, canopy 90.9 → 89.2 %.
- **No lattice:** each octave is turned by the golden angle from the last. Unturned, the octaves' grids lined up and a criss-cross lattice showed in the moon's glow (found in a still, fixed, checked).
- **Steep angles** (the ground looked along): a speck is never allowed under `gvmin` (.55) pixels across the foreshortened way, so it stretches a little along the ground rather than sparkling. Past `gan0`–`gan1` (1/cos 3 to 9: open ground from about 5 m to 15 m from your feet) and past `gd0`–`gd1` (45 to 75 m) the grain goes over smoothly to:
- **The directions' grain**, for the far ground, the sky and the far land, which have no surface (`skyZ`): the same octave stack laid on the directions round you (compass and height near the horizon, a flat map looking up). It turns with the world when you turn (stars and moon too) and, being at the horizon, hardly needs to travel when you walk. The material and the printer compute it identically, so the ground runs into the sky with no seam. The compass reading jumps behind you, to the south; a second reading takes over across that line, checked (`surf-seam-check` looks straight at it: nothing). Looking straight up, a flat map takes over above 50–65° of height.
- **Edges and wear are unchanged:** no outlines; shadows, form, matter and paper as before.

### Second pass, after the director's look-judge-4 (two blockers, both fixed)

**1. The stripe in the night sky looking south: fixed.** Cause found: where the compass reading comes round (behind you, to the south) a second reading takes over across a band; on one side of that band the "second reading" was the same numbers as the first, and joining a reading with a copy of itself prints lighter. Two changes: the second reading is laid elsewhere on the noise (unrelated to the first), and every crossing of two grains (the compass band, the flat map overhead, surface to directions) is now joined in even-spread space with an exact formula (the sum of two even spreads has a trapezium shape; `sgMix` puts it back), so a tone prints the same ink through any crossing. Proof (`surf-profile.py`, column ink across `surf-seam-check`, 30-px bands): rows 200–600 **97.9–98.4 %** (spread 0.5), rows 600–1000 **91.8–92.9** (1.1), rows 1000–1300 **86.0–88.1** (2.1, sd 0.6; the old screen grain in the same place spreads 3.0). Before the fix: 77.6–88.0. Overhead at night (`surf-overhead-night`, row profile, 100-px bands): 98.6–99.1. Overhead by day (`surf-overhead-day`, where the sky is a mid tone, so a crossing would show): rows 0–1600 **59.8–60.0**; below that it falls to 54 because that is where the sky's gradient starts. Night ink unchanged by this: arrival wall 62.2 %, ground 66.9, sky 86.5, canopy 89.0 (before this pass 62.4 / 67.1 / 86.6 / 89.2; the old screen grain 62.0 / 66.3 / 88.7 / 90.9).

**Moon edge: it had changed this turn, and is fixed.** With the finer grain the disc's slightly darker limb printed as loose specks, so the outline broke up (worse than the screen grain's). The disc is now clean paper to its edge, with no darker limb (skyA.w on; `-screen` keeps the old). Its outline is a hard edge against the glow. Where a sea reaches the limb the edge is still softer, as before (the seas are placeholders).

**2. Day as one grey static field: fixed by values, not by bare paper.** The tone floor that put everything at 20–28 % ink is gone (`dfloor` .02). The day curve is steeper (`dex` 1.1, its own gamma `dgam` 2.6): lit faces go light and sparse, and shade stays deep. The sky is a gradient: open near the horizon, closing overhead. The open ground by day has a value of its own, a step darker than the lit walls and slab (`DIRTDAY` .45 in `elements/desert.js`). It also has its own matter at a size you can see: patches of darker ground about a metre across, and pebbles a few centimetres across, each a clump of grain fixed to its place on the dirt. The matter is day only, so night stays as he saw it. Far desert floor `farday` .22.

Measured ink per surface in the arrival frame (`surf-daytones.py` on `surf-arrive-day`; boxes placed by eye on that stand):

| Surface | Planned | Measured | Before this pass | Screen grain (what he saw) |
|---|---|---|---|---|
| Sky overhead (top of frame) | 35 | 36.3 | 22.7 | 7.2 |
| Sky, middle | 22 | 24.6 | 16.5 | 3.0 |
| Sky, low over the station | 10 | 11.0 | 10.5 | 2.3 |
| Sunlit wall | 5–10 | 9.1 (15.9 where a post and pump stand in the box) | 21.1 | 7.9 |
| Slab in sun | 12 | 16.9 (its joints, cracks and stains are most of it) | 21.6 | 15.7 |
| Open ground, near / middle | 25 | 24.0 / 23.1, in patches | 24.2 / 24.6, even | 2.4 |
| Far ground beyond the lot | 18 | 21.3 | 23.3 | 3.0 |
| Wall in canopy shade | 50 | 44.7 (59 in the pumps frame) | 66.7 | 48.4 |
| Road | 65 | 61.8 | 80.9 | 65.6 |

The steps between neighbours: sky low 11 against the far ground 21 and the range behind the building. Lit wall 9 against the ground 23 and the shade 45. Slab 17 against the ground 23 and the road 62. The building now stands out light against a darker ground and band of far land (`surf-arrive-day`). The weakest step is the lit wall against the low sky (9 against 11). There the building is separated by the far land between them, not by the sky. In the pumps frame (`surf-pumps-day`): wall in shade 59 %, under the canopy 75 %, slab in sun 12 %.

Day dials now: `dfloor` .02, `dex` 1.1, `dgam` 2.6, `dhi0`/`dhi1` 1.5/2 (only the very brightest go to bare paper), `farday` .22. Sky in `elements/sky.js` (the day line, behind `skyA.w`). Dirt in `elements/desert.js` (`DIRTDAY`, and the patches and pebbles).

New scripts: `surf-profile.py` (an ink profile across or down a still, to prove a crossing keeps its tone) and `surf-daytones.py` (ink per surface in the arrival frame).

Still unproven: all of the "Only his iPhone" list below. Also, whether the patches on the dirt read as ground or as a stain pattern in motion. And the day sky looked straight up is one flat 60 % field.

### Dials (query)

`gpx` (pixels a speck, 1.25 at 3×, 1.1 at 2×, 1 at 1×), `gco` (the coarse stuffs' factor, 1.4), `gvmin` (.55), `gan0`/`gan1` (3/9), `gd0`/`gd1` (45/75 m), `gsoft` (.05), `gcomp` (.62, the old curve kept through `ect`). Day (after look-judge-4): `dfloor` (.02), `dex` (1.1), `dgam` (2.6), `dhi0`/`dhi1` (1.5/2), `farday` (.22). The sky's day tone is in `elements/sky.js`, behind `skyA.w`. A material may set its own `grainK`. With `screen` all of these are ignored and the old dials (`gpx` 2, old day) apply.

### Measured (emulated iPhone 14, true density, software renderer)

**Does a world point keep its grain?** `surf-hold.js`: 4,000 fixed points per band of open ground (from the arrival, looking down 12°) and on the station's front wall from 5 m; ink at each point read over a 3 × 3 pixel patch exactly where the point lands, before and after a move. "Alike" is the correlation of the two readings over all points: 1 = every point kept its grain, 0 = new grain at every point.

| | still | 3 cm forward | 3 cm sideways | turn 0.3° | 0.5 m forward | walking, frame to frame |
|---|---|---|---|---|---|---|
| Surface grain, wall 5 m, night | 1.00 | .92 | .92 | .95 | .86 | .92 |
| Surface grain, ground 3–5 m, night | 1.00 | .63 | .93 | .57 | .58 | .66 |
| Surface grain, ground 9–16 m, night | 1.00 | .83 | .64 | .89 | .61 | .82 |
| Screen grain, wall 5 m, night | 1.00 | .65 | .55 | .55 | .50 | .64 |
| Screen grain, ground 3–5 m, night | 1.00 | −.04 | .07 | .12 | .07 | −.04 |
| Screen grain, ground 5–9 m, night | 1.00 | .50 | .11 | .20 | .12 | .47 |

Read plainly: on a wall the grain now rides with the thing (.92–.95, against .50–.65 for the screen grain, whose score there comes only from the wall's own coarser matter, which was always on the wall). On the ground it holds less well in this measure (.57–.93), and the turn shows why: a turn changes nothing in the grain's sums, so the loss there is all from re-sampling a speck that is about one pixel tall on foreshortened ground at a new fraction of a pixel. That is the floor of any grain this fine; it is not crawl, but whether the eye reads it as a living tooth or as fizz on the ground is for his phone. (The screen grain's far-ground "forward" scores look good only because far ground barely moves on the screen, and its day ground was blank paper, so its day rows mean nothing; they are in `surf-hold.js`'s output, not here.)

**Shimmer while moving:** the "walking" column is a 1.8 m/s walk, 3 cm a frame: mean change of ink at a point frame to frame 5–10 % (surface) against 17–24 % (screen) on the ground near you; 5.3 % on the wall.

**Night kept:** ink shares above, and `surf-pair-night-before` / `-after` from the same stand.

**Day:** see the per-surface table in "Second pass". (First pass: bare paper 65 % → 5 % of the frame, but every surface came out at 20–28 % ink, which the director rightly rejected.) `surf-pair-day-before` / `-after`.

**Cost:** draw calls and triangles unchanged (171 by day, 219 at night at the arrival; `#fps`/`window.cost()`); the change is all per pixel: the material does 3 noise reads + 1 table read per pixel (6 + 1 where it goes over to the directions' grain, a band of the frame), the printer 1 table read for surfaces (the screen grain's 1 noise read is gone there) and 3–6 for the sky. Time a frame, software renderer (`window.bench`, only ratios mean anything): place by day 3.92 s against 3.88 s with `screen` (+1 %); place at night 4.21 s against 4.21 s; together at night 7.43 s against 7.78 s. So no measurable cost here, where geometry and shadows dominate; on a phone GPU at 3.5 million pixels the extra 4–7 texture reads a pixel are what to watch. If it is slow: `gd0`/`gd1` and `gan0`/`gan1` narrow the band that pays for two grains; `msaa=2` first, as before.

### Overlay (his "more subtle overlay texture if necessary")

Not added. With grain on every surface and on the sky, there is nowhere a still screen texture would add tone that isn't already carried; and anything fixed to the screen brings back exactly the "paper on top" he rejected. If his phone shows the surfaces read as too clean in motion, the switch to try first is a faint paper tint in real grey already in the printer (`grey`), not a grain.

### What isn't good

- **Ground near you, at night:** the busiest part of the frame (moonlit dirt near 67 % ink, coarse grain). It is quieter than the screen grain but still the loudest thing there. The director's fix 3 (take night's open ground well away from half tone) is not done: it is a tone change, and "Night is gorgeous" said leave it.
- **The far ground looked along** slides a little as you walk (it is on the directions there, past about 15 m). Measured nothing about it.
- **The breathing between octaves** (finer specks coming in as you near a thing) is smooth in the sums; whether the eye catches the in-between as a soft texture change is not known.
- **Sunlit slab by day** is still the palest large thing (a pale stuff in full sun). It now carries a light grain; if he still finds it bright, `dfloor` up.
- Round things with a seam in their map (posts) show the grain's seam the same way their rust does.
- The building is still the blank box; the sign still hidden. Not touched.

### Only his iPhone can show

Whether the grain reads as made of the thing as he turns, pinches and tracks; whether the ground near him fizzes; whether 1.25 pixels reads as tone like DKNG or still as grain; frame rate (per-pixel work went up); heat.

### Evidence stills (`concepts/stills/`, all at true density)

`surf-arrive-day`, `surf-arrive-night`, `surf-pumps-day`, `surf-canopy-night`, `surf-moon`, `surf-ground-along`, `surf-seam-check` (looking south, at the compass seam), `surf-overhead-night`, `surf-overhead-day` (looking up, at the crossing to the flat map), and the pairs from one stand (the arrival): `surf-pair-day-before`/`-after`, `surf-pair-night-before`/`-after` (before = `#…-screen`).

### Files touched

`core/look.js` (surface grain, day curve), `core/printer.js` (prints against the surface's grain; sky grain), `elements/sky.js` (day sky gradient, the moon's clean disc, both behind `skyA.w`), `elements/desert.js` (the dirt's day value, patches and pebbles), `core/routes.js` (one line: the foot links keep `screen`; builder's file, the smallest change that keeps the comparison usable), new scripts `surf-shots.js`, `surf-hold.js`, `surf-profile.py`, `surf-daytones.py`.

---

Earlier, after "grain, and the environment's first turn" (seventh visual designer). Committed by the orchestrator as it stood mid-turn; the wrap-up after that (an experiment removed, the viewer's plain background, these notes) is in the working tree. The owner has seen none of it.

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

## Building (round four after owner.md 64; earlier rounds after 52, 55, 56)

- **Where:** `concepts/building/`. Now: `a-1..3.svg/.png`, drawn by `a3d.js` (three.js in headless Chromium as a hidden-line tool: a fill pass plus a depth/ID pass; edges are drawn as SVG, solid where seen and white-dashed behind the black A). The base is still `base.svg` (`tri.js`). Earlier rounds: `round-1..3.md`, with `riffs.js` (the kit), `quiet.js` and `tri.js`. `research.md` has a section per round, newest on top.
- **His line (§64):** he likes roof point one. He wants the point carried past the building so the triangle's right edge "resolved on the other side", the triangle cutting into the building with "some of the building behind the angled part", and the angle "kind of an a shape". The base was accepted by silence.
- **The three:** 1 Roof point, carried down: one solid plate from the canopy's front edge up to 7.2 m and down to a foot past the building. 2 Open A-frame: two steel legs meeting at 7.8 m over the right end, with the canopy's edge band running into both legs (no separate cross-bar, which read as his initial A, a monogram); the building passes through. 3 Solid A through the corner: a solid triangle, 7.4 m, slicing diagonally through the office corner. In 1 and 2 the right canopy post goes.
- **My pick: 2, the open A-frame.** It's the most literally an A, the building is seen through it, it crosses the corner, and its right leg lands on the far side. Risk: closest to a showpiece (LAX). 1 is the plainest continuation of what he liked.
- **Method note for the next designer:** the hidden-line pass is in `a3d.js` and is reusable for any massing question. Change `PERSP` for the arrival camera. Plates must be planar (three points for a triangle). An earlier five-point plate came out distorted.
- **Next:** his answer to "Is this the direction, and which is closest?". Then a plan, a ceiling cut and the canopy junction for the chosen one.

## Sign, from first principles (after owner.md §63)

- **His line (§63):** "Signs are becoming nonsensical go fr first principles". Four rounds missed. A fresh designer started again; the reasoning, sources and checklist are in `concepts/sign/first-principles/reasoning.md`. Round four's page moved to `concepts/sign/round-4.md`; `concepts/sign/options.md` is now the first-principles page.
- **My reading of the misses:** too many parts with no reason between them (starburst, blank box, tiles, old box, bolted arrow), an arrow pointing at nothing, typeface letters instead of drawn ones, and concepts (chance, decades of additions) put above the object. Not one composition a sign shop would have drawn.
- **The reasoning in short:** read from a moving car, so one message; designed and built at once in steel, paint and tube, so every part has a job; the arrow points at the driveway; his sign sells nothing, so the name is the whole sign; in all his photos the name is in script; a name alone in script is a signature.
- **The design:** "Trabold" as a neon signature on a black porcelain splayed cabinet, ADAM in small capitals tucked under the T's arm (after "THE" in The Palms); the signature's closing swash leaves the cabinet and becomes a bulb arrow pointing down at the drive. On top, the station's brand box, face removed, lamps still on (his "plastic box and Trabold in neon below", with a reason). 12 in pipe, 24 ft 7 in overall, 11 ft 7 in clear, braced arrow, pier footing, curb island. Randomness only in light: bulbs chase toward the drive; ADAM's tube stutters, Trabold holds. Variant: Trabold alone.
- **Drawings:** `first-principles/sign.js` (SVG) and `shoot.js` (PNG, iPhone 14 width): `sign-day.png` (front, side, dims, person, pump), `sign-night.png`, `sign-night-stutter.png`, `variant-day.png`, `variant-night.png`. Tube drawn as centrelines over painted letterforms (no font files); night glow filters sit outside the letter transforms and use whole-canvas filter regions (object-box regions clipped the glow into visible rectangles).
- **Not sure:** whether the splayed cabinet is Googie enough for him (next lever: a stronger silhouette or more height, not more parts); whether he reads the blank box as wanted; the script's r and a-b join are the weakest letters. He will redraw the lettering himself.
- **Lettering redrawn after the director's check (judge.md, From first principles):** it was monoline and read as a stock font. Now `first-principles/lettering.js` paints a brush script (width from stroke direction, downstrokes about 3.5x the hairlines, drop shade) with one tube on its centre: six units, doubled-back returns painted out, l-to-d join paint only, electrodes at unit ends, two tubes on the swash. r has a clear shoulder; the a exits straight up into b; b-o-l-d evenly spaced; ADAM slanted and clear of the T. Crops: `lettering-day.png`, `lettering-night.png`.
- **Next:** the director looks at the lettering once more; then his answer to "Does this make sense as your sign, and what's wrong with it?".

## 2026-12-02: dials, the director's six fixes (judge.md "Dials on the station"), then owner.md 82

- **Fixes, all six:** (1) group names wrap onto two lines (tool: `.ctl-tabs` wraps by default, `--ctl-tab-size`/`--ctl-tab-gap`; station: 11 px names, 4 px apart). (2) Grain: far first, then a line "Near: the ground within 25 m of you… pinch forward to see it" above the near dials (tool: new `group.text`, station kind `text`). (3) Ranges by worst pair corner, `?still&cseed=45000`, patterns 1–2, "how many" at its most: clouds at night max .30 → .10 (brightest cloud ink .67, lit pool .60, sky .85 vs land .75), by day max .60 → .28 (darkest cloud .63–.65 vs mountains' shade .68), horizon glow brightness max .60 → .40 (at any height the band near the ridge stays ≥ .77 ink vs moonlit land .75; 60/34° gave .63, the stormy dusk). (4) Tower plan 90 px: building, dashed canopy, road edge with a grey band, "station" left of the box, "road this way" above the road; y range 13–73 → −6–85. Button rows put their label on the same line (tool). Strip height `max(36vh, 304px)`: unchanged at 844 tall, but on a 664 px Safari viewport it is 46 % of the screen so the nudges and "rings / a bolt" show on open. Open: is that too much picture lost? (5) Six labels as the director wrote them; "how far sunlight spreads" became "how much sun it takes to turn white"; "sunlit things: how white" moves the wrong way (right = greyer), so its value reads "whiter, n % grey" / "greyer, …". (6) options.md: 274 words, one question.
- **Owner.md 82 ("even subtler… finer and fade options? Or reverse?"):** finer is at its end: size .72 is a 0.9 px speck, the floor; his far .70 sits below it, so the dial already stopped before he did. Said in a line in the panel, not widened. Fade = softness, both ranges .5 → 1 (bare tone); past 30 % the value reads "n %, grey" and the line says it is no longer black and white. Reverse = "near and far: swap them" (sizes and softnesses trade places). A negative (white specks on black) was not offered: it flips every approved value. Tower range extended because he was at its back edge (73). All 21 of his values load unchanged.
- **Verified:** untouched and after reset all, day and night, 0 differing pixels against HEAD (worktree). Stills in concepts/controls/: controls-tower (night), controls-grain (day, far 160 %), controls-clouds-night/-day (worst corners), grain-his-now-night, grain-his-subtlest-night (softness 100 %), grain-his-now-60-100-night (side by side).
- **Not checked:** real iPhone Safari, frame rate, copy/paste round trip, how fade moves when walking.
- **After the director's second look (same day):** the one question on options.md is now "By 'reverse', do you mean white specks on black, or near and far swapped?" (§44's reverse was white specks on black; swap button kept, white-on-black not built). At night "how many" stops at .10 (past it the gaps close into black ovals; day keeps .25). Softness stops at 40 % near and far (pasted values above clamp to .40; line: "Softness stops at 40 %. Past about 30 % the specks start to fade toward grey."). The copied text says "drawn at 3x"/"2x"; the "finer than one pixel" line shows only at 3x (checked at ?dpr=2: hidden). Strip back to 36vh, so the nudges sit below the fold. Still 0 differing pixels day and night untouched and after reset all; his 21 values load. grain-his-subtlest-night.png is now softness 40 %; grain-his-now-40-night.png is his view now beside it (the 60/100 composite was removed).
- **Owner.md 83 (grain looks big; tower numbers; reverse withdrawn):** he is drawing at 2x (his screenshot matches a forced 2x on every measure, not 3x; table in concepts/grain/research.md). New grain dials: "specks running together" (the coarser size in sgZ, `gK.x`), "blotches in the ground and walls" (`mo`, `gK.y`), "sharpness" automatic / always sharp (`holdSharp` in core/printer.js), and a live line saying the density and its floor. Tower copies as "25 left, 25 back" (tool: per-control `write`/`read`); "-14, 73" still loads. Swap button removed; a pasted `grain.swap` is skipped. One question on options.md is now about sharp + no clumps. Stills: grain-his-view-now-2x, -quietest-2x (panel open with the line), -quietest-sharp-3x. 0 differing pixels untouched and after reset all.
- **Third look:** grain group now opens with the sharpness line (plain words, live frame rate averaged over 2 s, counted only while open) and "sharpness: automatic · sharper (2.5, specks 1.2x) · sharpest", then clumps, blotches, far, near, far begins at. Copied text carries "sharpness: full (3 of 3), about N frames a second". Defaults unchanged; 0 differing pixels; his 21 load.
- **Owner.md 84–85 (pale "translucent"; no firing by day):** the see-through look was the printer fading everything standing on the lot into the sky behind it from 80 to 110 m (made so the lot is gone before the world's edge). Now standing things stay solid and pale only by the paler-air dials; they are let go only in the last 20 m before the edge (core/printer.js). Default arrival stills unchanged (0 px); changes only beyond 80 m from the station. His "fully pale by 300 m" means the station at 125 m is only 7 % of the way to "how pale", so his dials still change little there; that is his setting, not a fault. Calls left to the director (concepts/controls/research.md): mountains stay out of the air; by day "pale" means toward the far-ground tone (could be relabelled). Tower: nothing fires by day (no auto firing, panel buttons gone); the tower-firing group is hidden by day, and the tower group says "It only fires at night." Stills: pale-his-view-before/after.png.

## 2026-12-03: globes (owner.md 90)

- **Built:** `sketches/place/elements/globes.js` (+ two lines in `elements/index.js`: import and list entry). Caged frosted globes from his photos 41 to 43; panel group **globes**: where (none, building corners, canopy, posts), how big, how high, how many are lit (night). Default **none** (pixel-identical day and night, also after switching back).
- **Light:** off by day; at night one burns, one is dead (bulbs die singly; a lit pair reads "open"); moths in the burning globe's bowl (PROPOSED). No new three.js light (60 fps): globe drawn as light plus a glow quad; no spill on the pylon or wall. Named as the one gap.
- **My pick:** building corners (most directly from the photos; gives the building its west end at night). Write-up and cost table: `concepts/globes/options.md`, `research.md`; stills `globes-*.png`.
- **Open:** director's look; default place; whether to pay for real spill (one point light, no shadow, phone-measured first); copies beyond the world's edge (core edit); solid posts only when chosen at load.
