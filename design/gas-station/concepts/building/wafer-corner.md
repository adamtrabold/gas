# The angled shape ends on the ground at the far corner (owner.md 98)

His words: "also wafer should "cut" to the far corner and terminate at the ground at that corner"

## What changed (elements/building.js, BLADE)

- **The foot** was halfway down the back right corner, just inside it (6.8, 23.8, 1.75 m up). It is now on the far back corner itself, at the ground (7, 24). The back edge runs straight from the point down to that corner and ends there.
- **The point stays where it is** (11.2, 20.4, 9.2 m up). Seen from where you arrive it still clears the canopy's end and the pale globe, as the director asked in the first "built" fix. From east of the canopy, his line from the point to the corner comes out nearly upright. Moving the point over the corner would make the line plumb from the front left too, but from the arrival it would then sit on top of the building's pale globe.
- **How it stands:** the plate (same 0.2 m thickness) ends in a short level foot, 0.8 m along the ground from the corner into the building, hidden by the walls (PROPOSED). The plate is tilted, so its foot sits 6 cm below the ground so that neither face floats.
- Unchanged: the materials, the two dials, the shadows, the pale edge cap (the foot's edge gets it too), the point, and the top edge out of the roof.

## Checks

- **Arrival, day and night:** the point and the rise are the same. Only a few pixels behind the canopy differ (the edge now passes behind the canopy and the pylon).
- **Globes:** the building's east pylon is at the front corner (7, 16). Along that end wall the plate starts at n 18.9 or further back, so it never touches the pylon.
- **Tower:** where you see the tower from is unchanged. The stills use the tower where it stands at HEAD. Another change in the working tree moves it, and that change is not part of these stills.
- **End glass:** the plate comes through the east wall behind the end window (n 21.5 to 24, below the roof), and the window is clear of it.
- No console errors.

## Stills (before = HEAD's building.js; tower as at HEAD in both)

- `wafer-corner-arrival-day.png`, `-arrival-night.png`: the same as before.
- `wafer-corner-frontleft-night.png`: the front left, over the canopy. From here the corner is behind the building and the canopy, so this view hardly changes.
- `wafer-corner-frontright-night.png`, `-frontright-day.png`, `-end-day.png`: from in front, east of the canopy, and from the east end. In these views you can see the edge reach the ground at the corner. Before, it met the wall partway up. That matches what he described seeing in his still, so his still may have been taken from about here.
- `wafer-corner-before-*.png`: the same views at HEAD.
- Made by `wafer-shots.js`.
