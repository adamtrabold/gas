# Director, fifth look: the far edge, the speed test row, the group gaps (owner.md §84, §85)

2026-12-02. Judged commit f344048 (edge, not published) and bcc65be / a53b6ac (panel, live). Stills: the builder's `edge-*.png` (before left, after right) and `panel-gaps.png`. I took none of my own; his stills were enough to decide. Arrival: `edge-arrival-diff.txt` says 0 differing pixels day and night, and the code change only acts within 20 m of the edge, so I accept that.

His words: "I think the pale controls aren't working right" (§84). "It looks like things are disappearing . They become translucent." (§85)

## Edge fix: 5 of 10, not passed

**What got better.** The station is no longer mixed with the sky behind it. From n 120 and x 120, and from n -118, the building and the angled shape are solid flat shapes. No ridge runs through them now (`edge-n120-def-day`, `edge-x120-def-night`, `edge-n-118-def-day`). Request 1 is met for the station.

**What got worse: his tower.** At his settings the tower stands at n 82.5. From n 120 it is under 40 m away. Before, it was a black lattice. Now it is a thin pale-grey lattice the same tone as the sky (`edge-n120-his-day`, right). On a thin lattice a flat pale tone reads as see-through, which is exactly his word, "translucent". His own tower, close up, is now the thing that fades. At night the same lattice turns pale on black, which is less bad but still a change to a near thing just because of where he stands.

**Why.** The let-go is still keyed to where you stand (the last 20 m before the edge), not to how far away the thing is. Anything that stands near the edge gets let go at any distance. His tower placement shows that up at once. Changing what it fades into doesn't fix this. As long as close things are let go, they will look like they are disappearing.

**Crossing the edge.** The builder did not test it and says it can't be fully jump-free. Code reading: the thing is fully let go at the edge, but it is drawn as a solid flat shape, not as nothing. So when you cross, a pale silhouette standing 40 to 130 m away will vanish from behind you or turn up in front of you. Request 2 is not met.

**Likely owner objections:** "The tower goes ghostly when I walk to the back." "Things still pop." Both are likely, so it can't score 9.

**Requests:**
1. Nothing within about 100 m of you may change because you are near the world's edge. Only distance to the thing may make it paler or let it go.
2. Crossing the edge must not make anything appear or vanish. If that means the station, tower and fence show on the far side too, the way the road and poles already repeat (always drawn at the copy nearest you), then do that. Then nothing needs letting go at the edge at all. Far things go flat by the ordinary distance rules. Letting go into the far ground's tone is fine for those far things.
3. Proof: n 120 and n -118 at his settings, and x 120 at defaults, day and night. His tower at n 120 must look like the left half of `edge-n120-his-day`. Also a crossing pair: one step either side of the edge, facing the station, day and night.

**May it go live now?** No. It swaps one fault for a worse one on his own tower. Keep what is live until the requests above are met.

## Panel: speed test row and group gaps. Passed

- **Group names**: "grain, horizon glow, clouds, building, mountains / paler air far off, day light" now each stand apart, with a clear gap that doesn't depend on the changed-dot. Ruling 3 is met. 9.
- **Speed test row**: plain words, one line saying what it does and "Hold the phone still", one button. Passes as a tool that leaves the picture alone. Two small requests, which don't block it: show "stop" only while the test is running (it reads as a live button now), and drop "about 30 s" from the button, since the line above already says it.
- **Day note**: "Far things settle into the far ground's grey; bright walls dim a little too." This matches ruling 2. Passed.

## Did the work change

Yes. The see-through station is fixed. The let-go is still keyed to where you stand, so it now catches his tower instead. Next look: the three edge requests.
