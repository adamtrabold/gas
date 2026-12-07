# The globes move to the pumps; one pump light, one dark (owner.md 110, 111)

His words. 110: "I actually decided I don't like the globes let's instead make them the top of the gas pumps". 111: "One gas pump should be light and one dark like the tarot".

## What changed

- **The building and the canopy have no globes now.** `globes.js` starts on `none`. The element and its panel group are kept, not retired, so his "globes: where" buttons and the size and height dials still work if he wants to compare. With nothing touched the picture is pixel-identical to HEAD with `globes.where:none`, by day and by night (arrival, iPhone 14, `cseed=3`): 0 pixels differ.
- **The pump tops are the round-4 globe:** a milk-glass ball sitting in a cup on a short turned neck, painted the colour of the pump's body. The old flat drum with two painted faces is gone.
- **No cage.** At pump scale the cage wires are about a centimetre thick. From arrival they would turn into speckle, and close up they would cross the lettering. The brand roundel does the job the cage did on the building, which was to stop the ball reading as a light bulb.
- **The brand is kept, painted on the ball.** Each side carries a roundel: an outer ring, the low sun on its horizon, LLANO, and GASOLINE. That is the old face, now painted straight onto the glass, as on the one-piece globes of the era. The paint is worn in flecks, and the glass shows through where it is gone. LLANO and CALICHE are still stand-in names (PROPOSED, owner.md 18).
- **The west globe is still cracked**, on its road side. On the dark glass the crack shows as a pale line.

## Light and dark (111), all PROPOSED in its details

The High Priestess card has the dark pillar on the left and the pale one on the right. From arrival the west pump is on the left, so it is the dark one. This is round 2, after the director's 6 (`judge-pump-globes.md`): the two bodies had come out nearly the same value.

- **The bodies are flat paint now, with their light painted in** (owner.md 18 D: a thing keeps its own shading at every hour). They use the same flat material as the pump's plates. The turn into shade is stippled into the paint, following the side the day's sun lights, and it stays the same at every hour.
  - **East, the light pump:** paper white on its lit edge, falling to no more than about a third ink on the far side. It reads pale under the canopy, and pale at night. Its rust is low dark patches near the base, with a softer bloom above them.
  - **West, the dark pump:** solid ink, with a few paper dots of sheen on its lit edge. Its rust comes up from the base as paler patches, the way rust shows on black paint, and its stains are faint.
  - The pump tops are painted the same as each body, near white or solid black. The bases stay dark on both.
- **The dark ball by day** is near-black glass with a pale crescent on the shoulder that faces the road and the sun's side. The crescent is wide enough to hold at arrival, so the ball reads as a dark round in front of the dark windows, not a hole. White lettering sits on it.
- **The milk-glass ball** is palest high up and greys toward the cup. Its lettering is black.
- **At night the light globe burns** and is flat paper white. **The dead dark globe** keeps a faint pale rim on the side toward the burning globe and the drive light, so it reads as an unlit ball, not a missing one.
  - This flips the old arrangement, where the west globe was the lit one. `k.parts.pumpGlobe` now points at the east globe.
  - The tower's glow height (a fixed 2.07 m) is left alone. It is a separate job.
- No card letters or card art are copied.

## Stills

All are iPhone 14 with `cseed=3`. The "before" stills come from HEAD and the others from HEAD plus these two files. The working tree's in-progress `building.js` is left out of both.

- **Arrival** (round 2 overwrote the four "after" stills): `pump-globes-before-arrival-day.png` and `-night`, then `pump-globes-arrival-day.png` and `-night`.
- **Close**, standing in front of the island: `pump-globes-before-close-day.png` and `-night`, then `pump-globes-close-day.png` and `-night`.
- **Script:** `pump-globes-shots.js`. Set `ROOT` to a copy of the repo, and add the `tools/` folder to that copy, or the panel's 404 stalls the page.

## Cost (whole frame at arrival, `#place-*-fps`, cseed 3)

| | day calls | day triangles | night calls | night triangles |
|---|---|---|---|---|
| HEAD before round 1 | 181 | 250.8k | 253 | 356.8k |
| round 1 (b19129a) | 176 | 244.3k | 241 to 243 | 346.1k to 346.5k |
| round 2 (now) | 176 | 244.3k | 243 | 346.5k |

- Round 2 costs the same as round 1. Night readings in this sandbox vary from run to run, and one run read 303 calls for round 2 against 243 for round 1. In the other run, round 2 read exactly what round 1 read.
- The bodies and balls went from lit inks to flat textured basic paint, which is the program the plates already use. That is cheaper to draw, not dearer.
- No new light and no new shader program. Each pump adds three small textures, painted once at load.

## Open

- Flat paint takes no cast shadow, so the light pump stays pale even where the hose or the canopy would shade it. That is D1 read strictly. A painted shadow could follow if he wants one.
- The dark ball's pale crescent crosses the top of the roundel's sun rays when seen close.
