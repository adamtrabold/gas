# The angled shape ends on the ground at the far corner (owner.md 98)

His words: "also wafer should "cut" to the far corner and terminate at the ground at that corner"

## What changed (elements/building.js, BLADE)

- **The foot** was halfway down the back right corner (6.8, 23.8, 1.75 m up). It is now on the far back corner, at the ground (7, 24). It ends in a short level foot, 0.8 m along the ground into the building and hidden by the walls (PROPOSED). The foot sits 6 cm below the ground so that neither face of the tilted plate floats.
- **The point** moved from (11.2, 20.4, 9.2) to **(7.0, 21.5, 11)**. It now stands on the line of the east end wall, 2.5 m in front of the far corner and 1.8 m higher than before. This follows judge-wafer-corner.md. I used the ruling's named fallback rather than its first figure, (7.25, 22): from the arrival, the first figure left the upright edge less than a globe's width from the pale globe.
- The back edge now stands almost upright from the front left (his red line), from east of the canopy and from the east end.
- Unchanged: the materials, the two dials, the pale edge cap, the shadows, and the corner L where the shape comes out of the roof.

## Checks

- **Arrival:** the point rises just left of the pale globe, with a gap of about a globe's width. The plate and its cap do not touch the globe.
- **Front left:** the upright edge shows above the canopy and drops toward the corner. The front-left camera moved slightly, from (-14, -14) to (-16, -10). From the old spot the lamp post on the slab stood exactly in front of the edge.
- **East end:** the shape leans forward and does not tip back. The end window is clear, and the top edge still comes out of the roof cleanly.
- **Tower:** as at HEAD (x -6.5, n 74). The point does not meet it in any of the views.
- No console errors.

## Stills (four views, day and night)

- `wafer-corner-{arrival,frontleft,frontright,end}-{day,night}.png`: the new shape. `frontright` is in front, east of the canopy. `end` is from the east end.
- `wafer-corner-before-*.png`: the same views at 6685024's building.js, with the rest of the tree at HEAD.
- Made by `wafer-shots.js`.
