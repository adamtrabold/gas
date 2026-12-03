# Globes, round 3: two pairs of pillars (to the team)

Owner, §92: "i kinda want globes on the left and right corners of the building and the canopy. i want them to feel liek references to the tarot and masonic symbolism as well as the era's aesthetic"
Owner, §93: "i dont like the flagpole drop that"

His pictures: `inspo/41`–`43` (caged globes on fluted pylons), `44` (Masonic pairs of columns, one celestial globe with stars, one terrestrial; brass, leafy capitals), `45` (the High Priestess between a black pillar and a white one, a crescent moon at her feet). References, not copies: no letters, no emblems, no card art.

Built in `sketches/place/elements/globes.js`. **The flagpole is gone.** Default on arrival: **building and canopy**. Panel group **globes**: buttons **none · building and canopy · building only · canopy only**; **how big** (30 to 96 cm); at night **how many burn** (none to all four).

## What you see

- **Two pairs, dark on the left and pale on the right**, as on the card when you face it. The building's two front corners carry one pair, the canopy's two front corners the other. From the road each globe stands against something of the opposite tone: the dark ones against the sky, the pale ones against the black angled shape.
- **The building's pillars.** The fluted square pylons from his photos 41 and 43, from the ground to a metre over the roof edge. The west one is clad in black glazed tile, the east one is the building's plaster (PROPOSED: black glazed terracotta and black structural glass are of the era). Each ends in a brass band with a crown of twelve brass points round the foot of the globe (PROPOSED: the card's lotus capitals turned into a deco zigzag; also photo 44's brass capitals). The east pylon is mostly behind the canopy, so from the road only its globe shows.
- **The canopy's pair.** Short stepped plinths on the roof edge, three setbacks with a brass collar, dark on the west, plaster on the east (PROPOSED). Smaller globes, 45 cm against the building's 60.
- **The dark globe: celestial.** Black painted glass with pale studs for stars and a narrow brass band on the tilt of the sun's path (photo 44's star globes). It sits in two crossed brass crescents, horns up: from the road it reads as a dark disc between two horns. That is the moon at the Priestess's feet and the horned crown round a disc on her head (PROPOSED).
- **The pale globe: terrestrial.** Frosted glass in a brass meridian ring on a tilted axis, with an equator ring, as a desk globe stands (photo 44) (PROPOSED).

## At night (design call)

The power is still on. The building's pale globe burns: the glass is the light, the brass rings dark across it, with a soft glow. The building's dark globe burns too, but only through its stars: pin points of light in a black ball. So the pair burns as light and as darkness with stars. The canopy's pair is dead (its bulbs are gone), so the lot does not read as open. No new light: nothing is lit by a globe, there is only the glow.

## Stills

- `globes3-arrival-day.png`, `globes3-arrival-night.png`: from where you arrive.
- `globes3-close-day.png`, `globes3-close-night.png`: from the drive, both pairs.
- `globes3-west-day.png`, `globes3-west-night.png`: the black pylon and its celestial globe; at night its stars show.

## Proof and cost

- **None is pixel-identical** to the published station (HEAD), day and night, arrival, iPhone 14, `?still&cseed=3`. Checked by pixel difference: zero pixels differ.
- Draw calls at arrival (`window.cost()`): none 176 day / 245 night (as before); building and canopy **185 / 261** (+9 / +16). The last round's corners were +11 / +16. About 12,000 more triangles. No new light, no new shader program, no new shadow map. All four heads and their bodies are one mesh per stuff; the buttons and the burning only change which run of each mesh is drawn.

## Open

- Only the director has not yet seen it. It is the default in the code (`DEFAULT = 'both'`); set it to `'none'` if it should wait.
- The two pale globes sit close together inside the black angled shape from the road (the building's corner is right behind the canopy's). I kept it: each reads against the black, and they rhyme near and far. The director may want one moved.
- "how many burn" counts from the building's pale globe, so with "canopy only" and one burning, nothing burns.
- `elements/index.js`'s comment still says caged globes, none by default (not mine to edit).
- Not checked on a real iPhone.
