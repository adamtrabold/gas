# The distance: team notes (not for the owner)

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
