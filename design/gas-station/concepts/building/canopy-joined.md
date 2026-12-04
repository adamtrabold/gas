# The canopy joined to the building (owner.md 5, line 435, 106)

His words (106): "And also I've said it a bunch but I want the canopy connected to the building"

## What was wrong

The two were already touching: the canopy ran back to the face of the building's roof edge (n 15.85), at the same height (3.5 to 4.4 m) and in the same edge band and stripes (`roofedge`). There was no gap. It still read as a separate table, because the canopy is nearer to you. From where you arrive its band sits higher on the screen than the building's band and stands in front of it, and the turn where one band becomes the other was hidden: the canopy's west side faced away from you.

## What changed (elements/canopy.js only)

- **The canopy's west side is raked (PROPOSED).** It leaves the building's roof edge over the pier between the two bays (x -6.8) and runs diagonally out to the canopy's front left corner (-2, 9), at about 35 degrees. The building's band now visibly turns and carries on as the canopy's band, as the DKNG poster's canopy runs out of its building (inspo 30). The east side was already in line with the building's east end, as on the Richfield (inspo 01), and is unchanged.
- From where you arrive, the raked band leads your eye from the building's roof edge to the canopy front. Its shadow lays a long diagonal across the second bay door, which matches the angled shape above.
- **The underside** is one plane at 3.5 m and meets the front wall along its top, from the pier to the east end. Over the second bay it sits half a metre above the door head.
- **Unchanged:** the front edge, the east edge, the height, the band and its stripes, the posts, the three lamps, the globes on the posts, and the angled shape. building.js is unchanged: its roof edge already matched, and the part of it behind the new wing is simply covered.
- **Cost:** no new lights, materials or meshes. The new pieces go into the canopy's existing roof and underside meshes, adding about 10 triangles.

## Open

- The canopy now reaches over most of the second bay's mouth. The research pages had kept the canopy in front of the office only. If that matters, the wing can land at x -3.5, the bay's east jamb, but at that angle the raked side is barely visible from where you arrive.
- The worked-out roof shade used by the earlier looks (`cRect`) is still the canopy's rectangle and leaves out the wing. The grain look's real shadows include it.

## Stills

`canopy-joined-{arrival-day,arrival-night,frontleft-day,close-day}.png`, with `canopy-joined-before-*` from HEAD. Both were rendered from copies of HEAD (the after with only this canopy.js), so the globes work in progress is not in either. Made by `canopy-joined-shots.js` (ROOT=<copy> node canopy-joined-shots.js <prefix> <outdir>). There were no console errors.

## The seal (owner.md 107, 108)

The pale strip above the office windows was sunlight, or moonlight at night, falling on the top 0.2 m of the front wall. It did not pass through a real slot: the geometry was already closed. The cause is how the shadows are drawn. A face casts its shadow from its back side, so only the canopy's underside cast one; its top and its edge band did not. The underside sits at 3.5 m, level with the top of the wall, and the sun's shadow treats anything within about half a metre of what casts it as lit (core/lights.js, bias -.0012 over a 400 m range). That let the light slide under the canopy onto the wall. Fix, in canopy.js only: the canopy's top and its edge band now cast shadows from both sides (`shadowSide = DoubleSide`), so its shadow starts 0.9 m higher, as a solid roof's would. The strip is gone from all five views, by day and night. Nothing else in any of the views changed. Cost: the same meshes and draw calls. Stills: `canopy-seal-{arrival,frontleft,west,under,right}-{day,night}.png`, with `canopy-seal-before-*` from HEAD. Made by `canopy-seal-shots.js`.
