# The distance: team notes (not for the owner)

## Clouds built, not thresholded (judge.md "Clouds", third look; owner.md 62)

**Why the method changed.** All three failures cut clouds out of noise fields and hoped good shapes fell out: lozenges and discs, then shards, then small ovals with a dark rim. Thresholded noise can't promise a silhouette. So now the clouds are built, behind the same word (`#place-day-clouds`, `#place-night-clouds`). The default routes are unchanged (place-day and place-night checked pixel-identical before and after).

**How it works** (`DIMC` and `cloudPlan` in `elements/distance.js`; only file touched):
- **Generator (JS, at load, seeded).** Twelve dome templates. Each is a big middle dome, smaller low domes to each side, one or two stacked on top, usually a crown, then shoulder domes and a fringe of small ones along the upper edges: 16 domes in all. Each template is checked: width to height between 1.5 and 2.6, and three levels. A template that fails is rebuilt.
- **Banks.** The sky is split into 30 places of 12°. Each place holds two lives of one bank (bearing, distance 5.4 to 11.4 cloud-heights, half-width 5° to 9°, template, mirror).
- **Arrival check, in the generator.** It needs three banks or more in the frame. The largest must be at least 12.5° (the frame is 43°). No bank may be cut by the frame's edges, and no in-frame bank may sit over another (their flat bases stacked into stripes). If a plan fails, it is drawn again from the next value. Over 201 seeds, all pass. Each has three banks, the largest 12.5° to 18°. The arrival bearing is -4° (heading counts toward the west), which the last try got wrong.
- **Shader.** A ray against real spheres, cut flat at the cloud base (height 1). Each dome is squashed to 0.28 of its depth along the line to you. Its outline from here is unchanged, but its foot (the base you see from below) becomes a thin flat band, never a lens. If the ray meets the base plane inside a dome's foot, that is the base. Otherwise the nearest dome face above it. A pixel tests only the banks of its own place and two either side (10 banks), each first against one bounding sphere.
- **Three steps, nested by the bank's outline.** A point is lit if a short step toward the light, as you see it, leaves the bank. The sun or moon sets the side, and the sky lights every top a little. A point is in shade if two of three short steps down and away from the light leave the bank, or if it is the flat base. Everything else is the body. The step edges are the bank's own bumpy outline moved inward, so they are arcs. The shade is tested first, so the base runs the whole flat bottom.
  - Day tones: lit 0, body .12 (still lighter than the sky behind), shade .38 to .41, base .42 to .45.
  - Night tones: lit .64, body .73, shade and base .83, about the low sky's own tone, so the base never prints as a black plank.
- **Drift and life.** Banks move on the brush's wind (`GAS_WIND`) at 0.005 cloud-heights a second, about 2° a minute at the usual distance. Each life lasts 300 s. A bank grows whole from nothing (its crown a little behind), holds, and shrinks whole away. A place's two lives are half a life apart and hand over, so nothing pops. Domes breathe ±5% on a slow triangle wave. At load the first life is in its middle and the second has not begun, so the arrival frame is the checked plan.
- **Night.** Fewer: two or three of the frame's banks show at night.
- Cloud shade on the ranges is off behind the word (`cshade` returns 0). It read the old noise field.

### After the director's sixth look (crowns, sameness, edge marks)

- **Rows of lobes.** Each template is now rows of lobes: a base row, then two or three narrower rows above (one more for a broad bank), each shifted toward a random lean. The top row is the crown, two or three lobes; sometimes there are two crowns. Lobes are unequal (0.75 to 1.25 of the row size). Base-row lobes get smaller toward the ends and are pulled in, so nothing stands off. There are 18 domes a bank. A generator check kills any template whose crown is a single ball: the crown (the outline above 80 % of the height) must be at least 2.2 times as wide as deep and carry two bumps or more.
- **Other checks.** Every lobe must sit well inside another. The outline must have no gap and fall away steadily from its top (a running-minimum check, since the old step check let gradual knobs through).
- **Variety.** Four tall templates (aspect 1.3 to 1.95) and eight broad or middling ones (up to 2.9). There is exactly one tall pile a frame, and no two in a frame share a template.
- **Shade, in three steps.** The pile's own underside and lee side (unchanged from the sixth look) is the shade. Inside the lit part, each lobe has a paper cap and a thin lower-lee crescent in the body tone (.15), so the lobes read as cauliflower. Tried and dropped: per-lobe dark shading, which read as a heap of balls; and a union-only body, which melted the lobes into one mass.
- **Edge marks:** none in the re-shoot (up-day s3 and s9 are clean).
- **Night ink:** top 98.7 %, middle 90.8 to 91.2 %, ground 73.7 %, all 84.3 %. The night tones are unchanged, but the new shapes mean `arrive-night-s1` is a different cloud from the one the director liked.
- **Cost:** about 3 noise reads' worth without cloud. Inside a cloud about 4 passes over 18 domes, roughly 20 to 25 noise reads' worth.

### After the director's fifth look (the icon read)

- **Templates rebuilt** (12 per visit, 10 domes each). Each has a big dome set off the middle, a second tier, and a crown well above. Each end steps down through two or three smaller, lower domes into the base, a different number on each side. The generator checks every template:
  - the outline falls away from the top on both sides, so no knob at an end;
  - the left-right difference averages over 12 % of the height, so it is never symmetric;
  - both ends taper below 45 % of the height;
  - there are three tiers or more;
  - it is 1.3 to 2.3 times as wide as tall.
- **Tall bank.** At least four templates are tall (1.7 to 1 or narrower). The frame's large bank always takes one, and so does the life that follows it. No two lives in the frame share a template.
- **Shade.** It is now each dome's underside: the part outside a smaller, raised copy of the dome, set toward the light. Its edge is a run of arcs inside the outline. The flat base takes the same tone, so there is no strip below the cloud. Day shade is .46, body .1, lit paper. Night tones are unchanged.
- **No lone bank.** A life is 300 s of a 600 s cycle, and the handover (shrink, then the next grows) takes 60 s. The frame's three intervals hand over 100 s apart. The generator checks a whole cycle every 4 s: the frame always holds at least two fully grown banks. Drift is 0.001 cloud-heights a second.
- **All 201 seeds pass:** three banks, a tall one in the frame, no lone bank, no cut, no overlap.
- **Night ink:** top 98.7 %, middle 91.3 to 91.8 %, ground 73.7 %.
- **Cost:** inside a cloud, one lit-body pass replaces the three shade steps. That is about 3 passes over 10 domes, roughly 12 to 15 noise reads' worth. Without cloud it is about 3, as before.
- **Still weak:** the big banks look alike across visits (one leaning pile with a crown). Small banks near the horizon are partly hidden by the ranges. One shaded bite on the left side of a bank in `up-day-s3`.

### After the director's fourth look (fixes 1 to 3, and range shade)

- **No plank.** Each template's outermost dome on both sides is lifted clear of the base, so the base stops inside the outer fifth of the span and the outline curves up from it. This is checked per template, a failing one is rebuilt, and twelve pass within about 2,200 tries on every seed. Piles are 1.5 to 2.2 times as wide as tall, three or more levels, always with a crown. Each has 10 domes (was 16). The small fringe domes went, because they printed as flecks.
- **No stacking, ever.** The sky is cut into intervals of bearing. Each is one bank's width plus as far as that bank can drift in its life. Two lives take turns in an interval (each lives 200 s of a 400 s cycle, never both at once). So no two banks overlap, at load or later. The generator checks that every life stays inside its interval, drift included. The shader looks up the intervals per 12° sector (at most 3).
- **Thinner base.** Domes are flattened to 0.14 of their depth (was 0.28), and the shade steps are shorter. The base reads as the shadow side of its own domes, not a layer.
- **The frame.** It is laid out first: three banks (rarely four, dropped first if they don't fit), the largest 12.5° to 16° and nearer, so it sits higher. All 201 seeds pass, with no cut and no overlap.
- **Drift** is slower: 0.0015 cloud-heights a second, under a degree a minute.
- **Range shade is back on behind the word.** It reads the banks: the pile's shadow, stretched away from the sun by its height. In the arrival frame it hardly lands (0.01 % of pixels on seed 3, none on seed 9), because the banks are beyond the near range. Looking elsewhere it shows more.
- **Night** is unchanged: top 98.7 %, middle 91.6 to 91.8 %, ground 73.7 % on all five seeds.
- **Cost:** about 3 noise reads' worth a sky pixel without cloud (6 bank tests now, not 10). Inside a cloud about 18 to 20 (10 domes, up to 5 passes). Not measured on his phone.
- **New stills:** `clouds2-later-day-s3.png` and `-s13.png`, 3 minutes after arrival. In s3 one life is handing over, so the frame shows a single bank for a while.
- **Still weak:** fewer bumps than the RKO card. Banks still sit in one row (the "parade"), though the sizes and heights now differ more. A small hooked notch remains on the left bank of s5.

**Night ink, arrival** (sky top / sky middle / ground; regions 0–20 %, 20–40 %, 68–100 % of the frame):

| Seed | Top | Middle | Ground |
|---|---|---|---|
| flat default | 98.7 % | 91.6 % | 73.7 % |
| 3 | 98.7 % | 91.6 % | 73.7 % |
| 1 | 98.7 % | 91.7 % | 73.7 % |
| 5 | 98.7 % | 92.0 % | 73.7 % |
| 9 | 98.7 % | 91.0 % | 73.7 % |
| 13 | 98.7 % | 91.7 % | 73.7 % |

**Cost per sky pixel:**
- Outside 1.7° to 33° of height: nothing beyond one compare.
- In that band with no cloud: one `atan` and 10 bank tests (a `fract`, two `smoothstep`s, a `normalize` and a bounding sphere each). That is about 3 value-noise reads' worth, with no noise reads and no trig per bank.
- Inside a cloud: up to about 6 passes over one bank's 16 domes (finding the hit, three shade steps, one lit step). That is a square root per dome, roughly 25 to 30 noise reads' worth, on the 5 to 15 % of the frame that is cloud. No geometry and no draw calls are added.
- Software renderer, emulated iPhone 14, arrival by day: 4.1 s a frame flat against 4.8 s constructed, about +15 % for the whole frame. That is relative only. The frame rate on his phone is not measured.

**Stills** (`concepts/distance/`, true iPhone 14 density, `surf-shots.js`):
- `clouds2-arrive-day-s{3,1,5,9,13}.png` and `clouds2-arrive-night-s{…}.png`.
- `clouds2-up-day-s{3,9}.png` (`head=-70&pitch=26`) and `clouds2-up-night-s{3,9}.png` (`pitch=22`).
- `clouds2-compare-day.png`: the flat default on the left, seed 3 on the right.

**Still weak:**
- Next to the RKO card these are clean illustrated piles, not its soft, many-bumped volume. The fringe domes barely read at phone size.
- The dark base runs a little past the domes at the ends of some banks (seeds 9 and 13 most).
- Live, after load, banks in neighbouring places can drift over one another, and their bases then stack into thin stripes for a while. Only the arrival frame is checked for this.
- Looking up, banks are cut by the frame's edges as you turn, as they must be.
- At night the steps are close together: quiet, but less dimension than by day.

## Near layer rebuilt (judge.md "Clouds")

**The problem:** the near layer came out as smooth lozenges, airbrushed, and as discs at night.

**How the near layer is built now:**
- **Heaps in cells.** Each near cloud is a heap in its own cell of the sky: four billows in a row, of different sizes, so it is never longer than about twice its width.
- **Billowed edges.** A ridged noise pushes each edge in and out.
- **Base and top.** There is a flat base plane and a top plane 18 % higher.
- **Three flat tone steps,** set by which way each part faces the light. Nothing is airbrushed.
- **Fewer near heaps at night,** and only a step off the dark sky.

**How the far banks changed:**
- Their shading is now three flat steps too, and they have two planes instead of three.
- They stay low in the sky. Overhead belongs to the near layer.

**Spot-check, looking up (seeds 1, 5, 9, 13, 21):**
- No lozenges or discs by day or at night.
- One near heap in seed 9 reads as overlapping round billows.
- Low banks are in every seed.
- From the arrival, the near heaps at the top of the frame are drawn out sideways by perspective.

**Night ink, arrival frame** (approved night → now):

| Area | Approved | Now |
|---|---|---|
| Sky top | 98.7 % | 94.8 % |
| Sky middle | 91.5 % | 91.2 % |
| Ground | 74.1 % | 74.1 % |

These numbers are from the pass that dimmed the near heaps at night. The final night still was taken after two more small changes and was not re-measured.

**Cost per sky pixel:**
- About 10 value-noise reads with no cloud, and up to about 13 inside one.
- Overhead (more than about 30° up) about 4, because the far banks are skipped there.
- The flat clouds took 3 to 6. The last version took up to 24.

## Clouds with dimension (owner.md 62)

**What he said:** "The clouds should have dimension to them."

**How the clouds are drawn now** (`elements/distance.js`, `clayer`/`cloudT`):
- **Two layers:**
  - Near layer at plane height .3: sparser, offset in the noise, in front.
  - Far layer at .5.
  - On the one wind, the near layer drifts faster across the sky, so it moves past the far one. Lower also means larger.
- **Three planes per layer:** the base and two above it, at +13 % and +26 % height. The threshold rises .045 per plane, so the upper parts are smaller.
  - Along the ray, the first plane hit wins. The base is flat and seen from below; the sides and tops show above and beyond it.
- **Light:** how lit a point is comes from a soft measure of whether the field falls away toward the real sun or moon (`smoothstep`). Each billow turns from lit to shade in grain.
- **Day tones:**
  - Base .2 lit to .48 shaded (plus up to .08 deep inside).
  - Sides .07 to .34.
  - Tops 0 (paper) to .22.
- **Night tones:** .58–.84, brightest near the moon.
- **Cover:**
  - Cover is thinner low down (the far band of small clouds read as speckle).
  - At night the threshold is .045 higher, so there is less cloud than by day.
- **Night ink, arrival frame** (before → after):

  | Area | Before | After |
  |---|---|---|
  | Sky top | 98.7 % | 98.3 % |
  | Sky middle | 91.5 % | 88.9 % |
  | Ground | 74.1 % | 74.1 % |
  | Whole frame | 84.3 % | 83.9 % |

**Cost:**
- Per sky pixel above about 2° of height: up to 6 cloud-field reads where there is no cloud, and 4 to 8 where there is one. A field read is 3 value-noise reads.
- That is +12 to 18 noise reads a sky pixel over the flat clouds (which used 1 to 2 field reads).
- Nothing is marched beyond the three fixed planes. No draw calls or geometry are added.
- Mountains and ground are unchanged.

**Not done:**
- Cloud shadow drifting over the lot. It needs the material pass in `core/look.js` (a cloud-field read and a wind-time uniform in every surface's shader). Core files are being edited by other designers right now, so it is noted as next.
- In some seeds a near cloud still reads as a long smooth lozenge.

**Stills:**
- Before and after, the same sky looking up: `dist-clouds-before.png` and `dist-clouds-after.png`.
- Re-shot: `dist-final-day`, `-night`, `-clouds`, `-clouds-night`.

## Now: mountains all round is the default (owner.md 52, 53)

He picked "mountains all around with randomized clouds moving throughout the day and night". He then added wind in the brush and "maybe an occasional tumbleweed".

**Routes:**
- Every grain route now shows the mountains, clouds, wind and middle ground.
- `#…-olddist` (or `?olddist`) brings back the old far land, with the mesas from `elements/sky.js`. The foot links keep the word.
- The words `dista`, `distb` and `distc` are retired.

**Dials:**
- `?cseed=N` fixes the clouds. A still uses seed 3.
- `?ctime=S` sets the moment for clouds and sway in a still. Default 0.
- `?wind=0` stills the brush; `?wind=2` doubles its movement.
- `?tumble=0` switches the tumbleweed off. `?tumble=2` puts one 6 m in front of you in a still.
- `?middle=0` leaves out the middle ground.

**Stills** (true iPhone 14 density, `surf-shots.js`), all `dist-final-*`:
- `-day`, `-night`: the arrival.
- `-road`: `x=0&n=-10.6&head=-82&pitch=0`.
- `-clouds`: `head=-70&pitch=26`.
- `-clouds-night`: `head=-70&pitch=22`.
- `-tumbleweed`: `tumble=2&pitch=-8`.

**Files:**
- `elements/distance.js`: ranges, dishes, clouds, cloud shade, and the wind's direction, published as `globalThis.GAS_WIND`.
- `elements/scrub.js`: sway, and the day/night fix.
- `elements/tumbleweed.js` (new).
- `elements/middle.js` (new).
- `core/printer.js`: `sunV` (the real sun) and `tm` (seconds) uniforms.
- `core/routes.js`: the foot links keep `olddist`.
- `elements/index.js`: two lines added.

**Clouds:**
- One field on a plane overhead, three layers of noise. It drifts with one wind; the middle layer slides a little faster, so shapes change as they go.
- The seed is random per live visit; this is the one deliberate random at load.
- Cover is 0.55 to 0.61, and a little thinner at night.
- The side toward the sun or moon is lit and the far side a tone darker. At night lit clouds are .6 and their shaded side .74, and they are brightest near the moon.
- They hide the stars, and the moon when they cross it.
- They cut off below 2° of height, behind the ranges.
- Cloud shade on the ranges, by day and night: a ray from each range point to the light, at 3, 6 and 10 cloud heights out. This is the choice for "soft moving shade if cheap". There is none on the lot: that would mean the material pass in `core/look.js`. It is next if he wants it.

**Fixes:**
- **Sun direction:** the ranges' faces now take the real sun (`sunV`) from any view, and the moon at night. Their normals turn with the bearing; before, it was fixed toward the south.
- **Steps at night:** near .975 shaded to .885 lit, middle .915 to .865, far .83, against a .76 low sky. Better, but still close.

**Wind:**
- In the vertex stage, in `scrub.js`.
- Gust bands move downwind at about 5 m/s, each tuft flutters on its own, and tips bend more.
- The way the clouds drift is the wind's way: one weather.
- There is no cactus in the scene yet. The tufts are the brush.
- The tufts are flat black paint: no grain, and no shadow. The shadow fault predates this.

**Tumbleweed:**
- The first one comes 30 to 120 s after load, then one every 60 to 180 s.
- It travels 140 m along the wind and passes you 5 to 30 m off to one side, at 2.5 to 4.5 m/s, rolling and hopping. Paths through the lot are refused.
- Its shadow comes from a hidden round body in the look's own material. Black-paint meshes cast no shadow in this look; I didn't find why. Worth a builder's look, since it is also why the scrub has no shadows.

**Middle ground (first pass):**
- 24 boulder piles of 2 to 5 rocks, and 280 low dark brush clumps, from about 40 m out. None on the lot, the road or the arrival.
- Each is drawn at its nearest copy across the 258 m wrap, and sinks into the ground between 95 and 120 m from you.
- Shadows only within the sun's shadow reach (about 50 m).
- The clumps read more as low mounds than brush.

**Cost (emulated iPhone 14, one frame):**
- **Draw calls:** arrival by day 171 → 175, at night 219 → 225. +3 while a tumbleweed is out.
- **Triangles:** about +30k (instanced rocks and clumps, and their shadow).
- **Per pixel, sky:** +3 noise reads for the cloud field, +3 where a cloud is, for its lit side.
- **Per pixel, ranges:** +3 for cloud shade.
- **Sway:** negligible, in the vertex stage.
- **JS:** the middle ground rewrites 370 instance matrices whenever you move 25 cm.
- Frame rate on his phone is still unmeasured.

## Before the pick: the three studies

The detail that was cut from `options.md`. The prototype is `sketches/place/`, the code is `elements/distance.js`, and the full handover is at the top of `notes/visual.md`.

### Routes (retired)

- Nothing out there: `#place-day-dista`, `#place-night-dista`
- Mountains all the way round: `#place-day-distb`, `#place-night-distb`
- One big mountain: `#place-day-distc`, `#place-night-distc`

The study word works with any route and the foot links keep it. Without the word, every route is pixel-identical to before.

## Stills

Stills are in this folder: `dist-{a,b,c}-day.png`, `-night.png` (from the arrival), and `-road.png` (looking east down the road, `x=0&n=-10.6&head=-82&pitch=0`). They are taken at true iPhone 14 density with `surf-shots.js`.

## What each is, in full

- **A, nothing out there:**
  - The horizon is dead level.
  - By day, a far range less than half a degree high floats on a heat-shimmer band, about a fifth of a degree, that prints as nearly bare paper. This is a real inferior mirage.
  - At night there is no shimmer: the ground has cooled, so the range sits on the line.
  - Clouds are fewer and drawn out east to west.
  - One steady light about 1.4 points across sits just above the horizon, left of the canopy, with a faint glow. It shows only at night. It is light with no lamp, by the director's rule for the other thing.
- **B, mountains all the way round:**
  - Three ranges with ridged tops: near (darkest), middle and far (palest).
  - The near and middle ranges are lit by the sun by day and the moon at night.
  - The shade's edge runs down and across from each crest, so it follows the ridges. The director's fix 1 removed the vertical cuts.
  - Seven dish antennas stand on the valley floor, three left of the canopy and four right of the building. Their source: "alien", New Mexico, and the late-night radio in the records.
- **C, one big mountain:**
  - About 16° high, centred behind the station.
  - Its flanks are lit by the real sun or moon, and its rock is in patches of dark (from Ruscha's mountain picture).
  - Elsewhere only a low pale range.
  - By day there is one still lens cloud of three plates and no other clouds.
  - At night the cloud is only a dim, soft paleness. Fix 2: the lit disc read as a saucer.

## Costs and open points

- The sun by day is worked out from the arrival view's fixed hour. It is only right in `#place`.
- The middle ground (boulders and brush between the lot and the horizon) is in none of them.
- The far land goes with you, like the sun. You can never walk toward it.
- The moon is behind you in every arrival view.
- B at night: the steps between ranges only just read.
- C by day: the lit flank has no hard edge against the sky.
- Frame rate is not measured.
