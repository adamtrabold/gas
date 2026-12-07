# Glass bay doors (owner.md 109, 52)

His words (109): "The tower is good let's make the garage doors glass". Earlier (52): "I do know I want more glass and definitely at least one bay".

## What changed (elements/building.js only, the bay doors)

- **Both overhead doors are now glass sectional doors**, shut, in the same openings (3 m by 3 m) and set back as before. Each door has five sections 0.6 m high, with four lights across each section. That makes a grid of twenty lights a door. **PROPOSED:** the count follows the usual full-view aluminium door of the 1950s. It is not taken from one of his pictures.
- **Frames:** thin and pale (aluminium paint; the old door's paint and wear). There is a wider stile at each edge and three slim ones between. The bottom rail is deeper, the top rail slim. At each section joint two rails meet with a hairline gap, and the glass shows through it dark, so the joints read as horizontal lines across the door, as on the real doors.
- **The glass** is the office's glass (the same material and look): from outside it is dark with slanting reflections, and from inside it is open, so you see out. Behind the frames there is one pane per door.
- **What shows through: the dark of the empty bay.** The look's glass is not see-through, so the glass's own tone stands for the bay behind it. The office glass sits in the canopy's shade and reads near black. The bay doors stand in full sun, so the same glass would have read pale grey, like a wall and not like an opening. The bays' glass is the same material made darker (**PROPOSED**, tone 0.14 against the office's 0.55). It now reads as a dark room behind glass by day. The reflections still show, and the pale grid stands out against it. There is a `?bayglass=` value for trying other tones; it is not a dial.
- **A hint of the back wall: not done.** Showing it would need see-through glass, which means a new shader program. The reflections carry the depth instead.
- **Night:** the doors read like the office glass, dark with moonlit slanting reflections. The frames are mostly lost in the dark.
- **Inside** (glass-doors-inside-day.png): from in the bay you see out through the grid to the lot, the road and the mountains. The glass casts no shadow, so sun comes in through it; the frames cast a grid.
- **Unchanged:** the openings, walls, office glass and frames, the angled shape, the canopy, the globes, the roof edge.

## Cost

Draw calls in the arrival view, counted by `window.cost()` with shadow maps included: by day 179 before and 180 after, at night 255 before and 256 after. That is one more, for the bays' darker glass: a second material, but the same shader program as the office glass. It casts no shadow, so it adds no shadow-map draw. Triangles go up by about 500 by day and 720 at night. No new lights or programs. The frame pieces go into the door's existing mesh.

## Open

- Whether one draw call is worth the darker glass. With zero extra calls, the bays share the office glass's tone and read pale grey in the sun (try `?bayglass=.55`).
- At night the frames barely show. A lamp in the bay would bring them out, but that is a new light, and the brief rules out new lights.
- The bay floor seen from inside is very dark even where sun comes through. That part belongs to the interior, which is not designed yet.

## Stills

`glass-doors-{arrival-day,arrival-night,frontleft-day,close-day}.png`, with `glass-doors-before-*` from HEAD (the close before rendered from a HEAD copy). Plus `glass-doors-inside-day.png`. Made by `glass-doors-shots.js`. There were no console errors.

## Director's fixes (judge-glass-doors.md), done

- The section joints are now two 6 cm rails with a 2.5 cm dark gap. They read as five stacked panels from the arrival view (`glass-doors-arrival-day-crop.png`, 2x).
- The three middle stiles are 3 cm. The edge stiles stay 7 cm.
- The bottom rail is 18 cm, with a 2 cm weather strip at its foot in the `frame` material (steel 0.5).
- One lift handle per door: a 0.25 m bar standing 3 cm proud, centred in the second section, in `frame`.
- Cost: still 180 draw calls by day and 256 at night. About 100 more triangles.
- Open: in full sun the `frame` steel reads pale, so the weather strip barely shows as a dark line. A darker strip would need its own material, which is one more draw call.
- The stills were rendered from a copy of HEAD with only this building.js, so the uncommitted globes and pump work is left out.
