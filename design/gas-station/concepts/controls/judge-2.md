# Director, fourth look: far things solid, tower quiet by day (owner.md §84, §85)

2026-12-02. Judged what is live (commit d020dc0 and the tower change before it). Stills beside this file, all iPhone 14 size at 3x, made with `?still=1`, clouds 8146:

- `judge2-his-day.png`, `judge2-def-day.png`, `judge2-his-night.png`, `judge2-def-night.png`: his own spot across the road (x 5, n -107.6, facing 0.6, looking -8.5), his settings-2 and the defaults.
- `judge2-south-118-his.png`: the same view, 10 m further back, his settings.
- `judge2-north-105-day.png`, `judge2-north-120-day.png`, `judge2-north-120-his.png`, `judge2-north-120-night.png`: from the far side, behind the tower, looking back at the station.
- `judge2-east-100-day.png`: from 100 m east, looking west.

His words: "I think the pale controls aren't working right" (§84). "It looks like things are disappearing . They become translucent." (§85). "I also don't want the tower bolts and stuff to fire during the day." (§84)

## Change 1: far things stay solid. 6 of 10, not passed

**Where it works.** From his own spot, at his settings, the station, angled shape and canopy are now solid. The angled shape is a dark wedge against the mountains, the wall a pale block, the pumps' globes readable. That's the picture he was asking for (`judge2-his-day`). From 100 m east it is solid too (`judge2-east-100-day`). At night it is a solid flat grey shape against the black (`judge2-his-night`, `judge2-def-night`). That's fine for a far silhouette.

**Where it fails: the fault is still there, it has only moved.** The let-go at the world's edge still works by mixing the station into the sky behind it. That mix is exactly what made it see-through. It is keyed to where you stand: anywhere within 20 m of any edge of the world, whatever the distance to the station.
- 10 m behind his own spot (n -118) the angled shape goes glassy again, with the mountain ridge running through it (`judge2-south-118-his`). His screenshot spot is 1.4 m short of where this starts. One step back and he sees the old fault.
- From the far side (n 120, looking back) the station is only 65 to 105 m away, yet the building, the angled shape and the default tower are all see-through, by day and at night (`judge2-north-120-day`, `-night`). At 105 they are solid (`judge2-north-105-day`), so walking back he watches them dissolve.
- With his tower placement (n 82.5) the tower stands outside the lot, so it is never let go. At n 120 it stays solid while the station beside it turns to glass (`judge2-north-120-his`). Unchecked: whether it jumps when you cross the edge, because nothing fades it there. That's a fault in the old code, but his placement now exposes it.

**At the defaults, from his spot, the station still reads washed out** (`judge2-def-day`). This time it isn't see-through. By day the default paler air (from 65 m, full by 125 m, 45 %) pulls the angled shape to the same grey as the mountains behind it, so it shows as an outline and reads as a ghost. His settings start the air at 91 and run it out to 300, which almost turns it off at the station. If he presses "reset all" he will think the fix didn't land.

**Likely owner objections:** "It still goes see-through when I walk back." "Reset all and it looks faded again." Both are likely, so under 9.

**Fixes (requests):**
1. Letting the station go near the world's edge must never show what is behind it through it. However it's done, nothing standing on the lot is ever mixed with the sky behind it at any distance. Prove it with stills from n -118, n 120 and x 120, day and night.
2. Whatever lets things go at the edge must also cover the tower wherever he puts it, inside the lot or not, and crossing the edge must not make anything jump.
3. A designer to look at the default day air against the mountains. From across the road, at defaults, the angled shape should keep its dark against the ridge. That changes the default picture, so it comes back to me before it ships.

## Change 2: the tower is quiet by day. 9 of 10, passed

By day nothing fires, either on its own or from the panel. The firing group is gone from the panel by day, and the tower group says "It only fires at night." The starburst and dark globe still say "his tower" in daylight (`judge2-his-day`). Night is unchanged in the code. I could not see firing in stills, which hold still by design. That is the one thing left unproved: a short live check at night that rings and bolts still come. Not shown to him as a picture, so no further gate.

## Rulings on the open calls

1. **Mountains stay out of the paler air.** Yes, keep them out. They are the painted backdrop with their own dials and the approved night ladder. A second dial moving the same tone would fight the first.
2. **By day "paler" fades toward the far ground's tone, so bright walls dim a little far off.** Keep the behaviour, because it is what sets far things into the floor. Keep the name "paler air far off", since he knows it. Fix the group's note: it says "By day only things past about 65 m fade", which is wrong once he moves the dial. Make it say plainly "Far things settle into the far ground's grey; bright walls dim a little too", without a number.
3. **Group names.** In his screenshot the names run together: "tower firing building" and "wind mountains" read as one name each. The dot that marks "changed" is also the only thing between names, so names left at their defaults have no break. Request: a clear gap between names that doesn't depend on the changed-dot. Three lines are fine. Losing the firing group by day already frees room.
4. **Default specks running together and blotches.** I take back my 35 % and 70 %. He left specks running together at full and cut blotches to 31 %, on "sharpest". At full sharpness the clumps are fine-sized, so full clumping is right there. My call: blotches about a third, clumps at full, but **only together with sharpest** (call 5), because at the lower sharpness full clumping is what he called big (§83). This call depends on his numbers. Do not set it until he says they are final.
5. **"Sharpest" as default.** What I would need: his iPhone at sharpest, after the frame-rate work, measured day and night, at arrival and from across the road, standing still and while turning: average frame rate and the slowest frames. Make it the default only if the slowest stretch while turning stays above 30. He now wants 60 (§85), so at 60 the question goes away.

## Did the work change since my last look

Yes. Far solidity is new and works where he stood. The fault remains at the world's edge, and the default air still washes the station out from his spot. Next look: the three fixes above, with the stills named in fix 1.
