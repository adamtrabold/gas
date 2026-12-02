# Director, sixth look: copies beyond the edge (owner.md §85)

2026-12-02. Judged commit 1e4c21c (not published). I looked at the builder's `edge2-*.png` and `edge2-arrival-diff.txt`, and took three stills of my own:
- `judge4-south-copy-his-day.png`: his settings, standing at n -112, -118 and -124 and facing south (away from the station, toward its copy). The station's copy is in the middle, crop at 3x.
- `judge4-south-row.png`: the same three, plus defaults at night from n -118, as a horizon band.
- `judge4-s118-def-night.png`: the night one whole.

His words: "It looks like things are disappearing . They become translucent." (§85)

## Score: 7 of 10, not passed

**What is right, and it's most of it.**
- **Crossing moves nothing.** In `edge2-cross-nS-his-day` the two halves are the same picture: tower, station, rocks, mountains. The old code lost the station on the far side (`-oldcode`). Request 2 is met.
- **His tower at n 120 is the solid black lattice again** (`edge2-n120-his-day`). Request 1 is met: nothing near him changes because of where he stands.
- **Arrival is identical**, also at his settings and mid-world, day and night. Extra draw calls appear only near an edge. This is the right idea, and it is built cleanly: the world's own copies, not a trick.

**What is still wrong: the copies fade the old way.** Walking inward, a copy "thins into what is behind it". That is the same mix that started all this. It now happens only on copies and only far off, but it does happen:
- **His tower's copy** (`edge2-towerfade-his-day`, left): from n -41.5, looking south, a pale lattice stands in front of the ridge with the ridge showing through it, then two steps on it is gone. That spot is in the middle of the world, where he walks all the time, so it's the likeliest place for him to catch it.
- **The station's copy** (`judge4-south-copy-his-day`): walking toward the south edge and facing out, it is not there at n -112. At n -118 it is an outline with the ridge running through it. Only near the edge is it solid. It shows up like a ghost growing solid, which is exactly his word.
- At night the copy is a flat grey wedge and reads fine (`judge4-s118-def-night`).

**Likely owner objection:** "There's a see-through tower out there." That is likely, so it stays under 9.

## Requests

1. **Nothing is ever mixed with what lies behind it, the copies included.** Where a copy has to come or go, fade it into one flat air tone, the same for that line of sight whatever is behind it: the far-ground tone below the horizon, the low-sky tone above. That is haze, not glass. The first builder's flat tone is the right material; it was only wrong because it was used close up.
2. **Make the come-and-go far, and keep it slow.** Draw a copy whenever it is within reach, say about 140 m, the way the tower already works, and do the same for the station rather than only the last 20 m. Fade it in only over the outer part of that, say 115 to 140 m, where the paler air has already made things pale. Nothing a copy does should be visible nearer than about 110 m.
3. **Proof:** these, day and night, his settings:
   - the `edge2-towerfade` pair;
   - n -112, -118 and -124 facing south;
   - one crossing pair.

   At every distance the copy must look like the original would at that distance.

## May it go live now?

Yes, quietly. It is strictly better than what is live now. Live, the station goes glassy at the back and pops when he crosses the edge. This version doesn't pop, keeps his tower solid, and arrival is identical. What is left is a far-off ghost on the copies, which is less than he has now. Do not show it to him as the fix, and don't ask him about it until the requests above are met.

## Did the work change

Yes, substantially. Both requests from judge-3 are met in what they asked for. The see-through mix survives only on the copies' far fade.
