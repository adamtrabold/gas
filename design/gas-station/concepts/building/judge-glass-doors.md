# Director's ruling: glass bay doors (owner.md 109)

**Ruling: exact fix, then pass. Score 7 as it stands.** Not the default yet.

Judged from `glass-doors-{arrival-day,arrival-night,frontleft-day,close-day,inside-day}.png` against `glass-doors-before-*`, and the door block in `elements/building.js` (lines 68-79).

## What works

- **It reads as glass.** By day the panes are dark with the same slanting reflections as the office, so the two glass walls belong together and the building now has the "more glass" he asked for (52). The darker bay tone (0.14) is right: at 0.55 it would be a grey wall in the sun. Keep it and the one draw call.
- **Inside is the best view.** From the bay you see the lot, road and mountains through the grid. That alone justifies the change.
- Openings, walls, canopy and office are untouched. The before stills match.

## What stops a 9

**It reads as a big gridded window, not an overhead door.** At arrival and front-left distance the 4 x 5 grid is even in both directions: steel factory sash, or more office glass in a different frame. The cue that makes a sectional door a door is the horizontal banding of the sections, and that is lost: the 1.2 cm joint gap does not survive the grain, so the section joints look the same as the stiles. The bottom rail barely shows and there is no hardware. Likely owner objection: "those are windows, where are the garage doors?"

## Exact fixes (building.js, door block only; no new lights, programs or draw calls)

1. **Make the sections the strongest lines.** Section joint: each rail `rl` 0.045 → 0.06, and gap `jt` 0.012 → 0.025, so each joint is a pale band of about 14.5 cm with a dark line through it that still reads at arrival distance.
2. **Make the stiles quieter.** Slim stiles `sm` 0.045 → 0.03. Leave edge stiles at 0.07. The door should look like five stacked panels at a glance, with the vertical lines second.
3. **A real bottom rail.** Bottom rail 0.10 → 0.18 m. Add a dark weather strip 2 cm high along its foot, in the existing `frame` (steel 0.5) material, so the door visibly meets the floor as a door.
4. **One piece of hardware.** A lift handle on each door: a short horizontal bar, 0.25 m wide by 0.03 m, standing 3 cm proud of the frame, centred in the second section up, in `frame` material. It is the one detail that says "this lifts".
5. **Night: no change asked.** The frames go dark with everything else in moonlight, the same as the office glass. That is consistent and needs no new light.

## Proof wanted for the re-check

Same five stills, plus `arrival-day` cropped to the doors at 2x. Pass condition: from the arrival view, without being told, a person sees **two shut garage doors with glass in them**, five panels high, and does not read them as windows. Draw calls stay at 180 by day and 256 at night.

Light count (4 x 5) and darker tone stay PROPOSED; both are fine to show him.

## Re-check (after the four fixes)

**Ruling: pass as default. Score 9.** Based on `glass-doors-arrival-day-crop.png`, `glass-doors-arrival-day.png` and `glass-doors-close-day.png`.

- The section joints now read as doubled pale bands with a dark line between them, and the middle uprights have gone quiet. From arrival the doors look like **five stacked panels with glass in them**, shut garage doors and not windows. The pass condition is met.
- The bottom rail shows as a solid pale band where the door meets the floor, and the lift handles can just be seen in the close view. That is enough.
- Glass, tone and draw calls (180 by day, 256 at night) are unchanged. Night still needs nothing.

**One small follow-up, no re-check needed:** the weather strip shows pale in sun. Move its geometry from the `frame` group into the `bayglass` group, which is already dark (0.14). That makes it a dark line along the foot with no new material or draw call. If it ends up in any other material, it comes back to me.
