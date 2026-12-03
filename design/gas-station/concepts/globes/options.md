# Globes: three places to put them (to the team)

Owner, §90: "I have a couple of items for the outside. I took some inspo pictures of some globes on an old building that I was thinking would be cool to add to this gas station"

His photos: `inspo/41`, `42`, `43` (third-party, never published; nothing identifying copied). What they show: a frosted, cream globe sitting in a small cup, held in an open metal cage (six ribs up from the cup, a ring round the middle, a wider ring above it). The globe stands on a short fitter on a dark stepped cap, on top of a square pylon with vertical flutes at the corner of a streamline building, about a metre above the roof edge (41, 43). Beside each pylon a pale flagpole, mounted on the wall and leaning out, with a ball on top and no flag (41, 43). In 42 the same caged globe stands on a black round post with a collar near the top.

Built in `sketches/place/elements/globes.js`, one line in `elements/index.js`. Chosen on the page by buttons in the panel, group **globes**, row "globes: where": **none · building corners · canopy · posts**. Live dials beside it: **how big** (25 to 90 cm across), **how high** (−1.5 m to +2.5 m), and at night **how many are lit** (none, one, both).

**Default today: none.** With none the station is the picture before, pixel for pixel, day and night (checked; also after switching a place on and back to none). So the panel can go to him now. Which place becomes the default waits for the director.

## The three

1. **Building corners** (photos 41, 43). Two fluted square pylons, one at each front corner of the building, rising about a metre over the roof edge, with a caged globe on each, plus an empty flagpole on the front wall by the west pylon, leaning out over the bays. PROPOSED: pylons on this building (the photos' building is not a gas station); one flagpole, not two (the east corner is under the canopy). The west globe stands against the sky and marks the building's end; at night it is the only thing that tells you where the building stops. The east globe sits in front of the black angled shape: pale by day, gone by night (it is the dead one).
   `globes-corners-day.png`, `globes-corners-night.png`, `globes-corners-close-day.png`, `globes-corners-close-night.png`
2. **Canopy** (PROPOSED: the photos have no canopy). The same caged globes on short fluted plinths on the canopy's two front corners. The globes from the photos, but the pylon is shrunk to a stub, so it reads as ornament on the canopy rather than as part of the building.
   `globes-canopy-day.png`, `globes-canopy-night.png`
3. **Posts** (photo 42). Two caged globes on black posts at the front edge of the lot, either side of the drive in under the canopy. PROPOSED: the pair and where they stand. From close up this is the best piece of drawing of the three (the cage, the collar, the moths show). From the arrival it reads more like a town park than a desert station.
   `globes-posts-day.png`, `globes-posts-night.png`, `globes-posts-close-day.png`, `globes-posts-close-night.png`, `globes-posts-dials-night.png` (bigger, higher, both lit)

## How they burn (design call)

- **By day off.** Frosted glass in the sun, like any other thing.
- **At night the power is still on**, so a globe burns: its glass is the light (flat paper white, like the other bulbs), with a halo round it (core/glow.js, radius 1.6 m, strength .8: less than the drive light, more than a bare bulb). Steady: no flicker.
- **One of the two burns, the other is dead** (bulb gone, glass whole). Bulbs die one at a time; a matched lit pair reads as "open", and this place is not. The yard light already fails and one canopy lamp is dead, so a third failing lamp would turn into a gag (against §3). A steady light over an empty lot is the uncanny one. "how many are lit" lets him have both or none.
- **Moths in the bowl** of the burning globe: a dark band in its bottom, seen through the frosting. PROPOSED. Old globes really do fill up like this; it shows from close up only.
- **Less than real light, plainly:** the globe throws no light on the pylon, the wall or the ground. A real three.js light would change every shader program and cost every pixel on his phone (60 fps rule, `concepts/fps/phone-3.txt`), so only the halo is drawn. In the stills the halo lightens what is right behind the globe, which reads as light on the cap from a distance; from close up the pylon is lit by the drive light, not by its own globe. If the director wants real spill, it is one point light with no shadow, measured on his phone first.

## Cost (arrival, `window.cost()`: scene draw calls, shadow maps included)

| | day | night |
|---|---|---|
| before / none | 176 | 245 |
| corners | 187 (+11) | 261 (+16) |
| canopy | 183 (+7) | 257 (+12) |
| posts | 183 (+7) | 255 (+10) |

Triangles go up about 8,000. No new light, no new shadow map. Bodies and flagpole throw shadows; globes and cages do not (too small). The heads are instanced: one draw each for cages, lit globes, dead globes, moths, however many. Each burning globe's halo is two draws.

## My pick: building corners

It takes most directly from his photos (pylon, globe, flagpole: the photos are the building's corners), it fits the station's own streamline language (the angled shape, the roof edge), and at night it fixes something: the building now disappears into the dark at the west end, and the one burning globe gives it an edge. Canopy is ornament; posts are civic.

## Not done, known

- Not copied beyond the world's edge: `core/copies.js` copies a fixed list of layers; adding `globes` is a core edit, not made. In the last 20 m before the edge the globes do not show on the copied station.
- What is solid is fixed at load: posts are solid only if they were the place when the page opened.
- Not checked on a real iPhone; frame rate not measured (draw calls only).
- Team address for stills: `?globes=corners|canopy|posts|none`, `?globelit=n`. Not for him.

## One question for him (when the director passes)

"Which place feels right for the globes: on the building's corners, on the canopy, or on posts at the road?"
