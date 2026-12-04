# Globes, round 4: simpler, and one family of pillars (owner.md 105)

His words: "I'm thinking like this I think but I'm not sold on globe style yet. It should be simpler like in my inspo and the polar should match the other pillars or vice verse." His settings: building pillars 0.8 m, canopy pillars 0.5 m. These are now the defaults.

## The globe: his photos, plainly

In 41, 42 and 43 the globe is a milk-glass ball in a thin dark cage. The cage is a ring round the middle and a few ribs over the top. It sits on a short neck and cup on a flat cap. That is all there is to it now. The cage is the one detail kept, because without it the ball reads as a lamp bulb and not a globe.

Dropped from round 3: the black glass, the stars, the crescents, the desk-globe rings and axis, the crown points, the brass band and the fluted pylons.

**The tarot pair** (PROPOSED, the lightest touch, from 45): by day all four globes are the same milk glass. At night the east globe of each pair burns and the west one stays dark, so each pair is a lit pillar beside a dark one. By default only one burns, the building's east globe. "How many burn" lights the east globes first, then the west ones.

## A: the globe pillars become the canopy's posts (built, and the default)

- **Building:** a free-standing round steel post just off each front corner, from the ground to 0.8 m above the roof edge. It has the canopy posts' plinth and their two collars, at the same heights, so from the road the collars on all four posts line up. A cap collar sits under the globe.
- **Canopy:** the canopy post carries on up through the roof for 0.5 m, with a low ring where it comes out, then the cap and the globe.
- It uses the same rusted steel as the canopy posts.
- Stills: `globes4-A-arrival-day.png`, `globes4-A-arrival-night.png`, `globes4-A-close-day.png`.

**Why A is the default:** it is photo 42 almost exactly, a ringed round post with a caged globe. The canopy posts are already approved, so A adds no new shape to the station. It needs no change to the canopy. From arrival, the six ringed posts read as one family.

## B: the canopy posts take the globe pillars' form (mock only, not built)

- All the pillars become fluted square plaster pylons with a flat cap slab, as in photos 41 and 43. The canopy's two posts become the same pylon at full height.
- This is closer to the deco building in his photos. But it is chunkier under the canopy, and it replaces an approved part.
- Stills: `globes4-B-arrival-day.png`, `globes4-B-close-day.png`. These were made from a scratch copy with the canopy posts changed there. `canopy.js` is untouched, because another designer is reworking the canopy. B would be built later, in `canopy.js`.
- There is no button for B in the panel yet. It can get a choice button once it is built.

## Checks

- **None is pixel-identical** to HEAD (`fb85706`), day and night: iPhone 14, `?still&cseed=3&tune=globes.where%3Anone`, `#place-day` and `#place-night`. 0 pixels differ.
- **Cost by day, whole frame at arrival (`#place-day-fps`):**
  - HEAD: 184 draw calls and 253.1k triangles, of which the globes are 9 calls and 13.3k triangles.
  - Now: 180 draw calls and 250.3k triangles, of which the globes are 5 calls and 10.4k triangles.
  - Globes "none" gives 175 calls and 239.9k triangles in both.
  - The globes are now three meshes by day and four at night, down from six and eight.
- **Cost at night:** the readings in this sandbox vary from run to run. Across runs the globes add about 12 to 13 calls, mostly the glow passes and shadow maps, both before and after the change.
- No new light and no new shader program: they use steel and glass inks already on the page, and the stock white for lit glass.
- Which globes show and which burn is now set by each mesh's index list, so any count can burn in any place. It is rewritten when a button changes, never rebuilt.

## Open

- Whether the building's posts should stand free of the corner, as now, or be set into it.
- From arrival the canopy's east globe sits in front of the building's east globe (§97 says that is fine).
- `elements/index.js`'s comment still describes round 3 (a dark and a pale pair). It is not mine to edit.
