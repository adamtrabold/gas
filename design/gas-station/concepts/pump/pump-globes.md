# The globes move to the pumps; one pump light, one dark (owner.md 110, 111)

His words. 110: "I actually decided I don't like the globes let's instead make them the top of the gas pumps". 111: "One gas pump should be light and one dark like the tarot".

## What changed

- **The building and the canopy have no globes now.** `globes.js` starts on `none`. The element and its panel group are kept, not retired, so his "globes: where" buttons and the size and height dials still work if he wants to compare. With nothing touched the picture is pixel-identical to HEAD with `globes.where:none`, by day and by night (arrival, iPhone 14, `cseed=3`): 0 pixels differ.
- **The pump tops are the round-4 globe:** a milk-glass ball sitting in a cup on a short turned neck, painted the colour of the pump's body. The old flat drum with two painted faces is gone.
- **No cage.** At pump scale the cage wires are about a centimetre thick. From arrival they would turn into speckle, and close up they would cross the lettering. The brand roundel does the job the cage did on the building, which was to stop the ball reading as a light bulb.
- **The brand is kept, painted on the ball.** Each side carries a roundel: an outer ring, the low sun on its horizon, LLANO, and GASOLINE. That is the old face, now painted straight onto the glass, as on the one-piece globes of the era. The paint is worn in flecks, and the glass shows through where it is gone. LLANO and CALICHE are still stand-in names (PROPOSED, owner.md 18).
- **The west globe is still cracked**, on its road side. On the dark glass the crack shows as a pale line.

## Light and dark (111), all PROPOSED in its details

The High Priestess card has the dark pillar on the left and the pale one on the right. From arrival the west pump is on the left, so:

- **West: the dark pump.** Its body is dark paint, with a darker base. Its globe is dark glass with white lettering. In daylight a soft sheen sits up on one shoulder, so the dark ball still reads as round against the dark shop windows. It keeps its heavy rust and stains, which show as solid black patches against the dotted dark-grey paint.
  - The body is set to a dark grey, not black. The look can only add ink for rust, so on black paint the rust would vanish.
- **East: the light pump.** Its paint is near white and its base stays dark. It does not take the canopy's veil of shade, so it holds pale under the roof. Its globe is milk glass, palest high up and greying toward the cup, with black lettering. It keeps its light rust low on the base.
- **At night the light globe burns and the dark one is dead.** The burning globe is flat paper white with its lettering, and the dark one disappears into the night. This flips the old arrangement, where the west globe was the lit one. It matches the card, and it matches round 4's pair, where the east globe burned. `k.parts.pumpGlobe`, the glow hook that `radio-tower.js` reads, now points at the east globe.
  - The tower's glow still uses a fixed height of 2.07 m. The new ball's centre is at about 2.02 m, which is inside the ball. That file is not mine.
- No card letters or card art are copied.

## Stills

All are iPhone 14 with `cseed=3`. The "before" stills come from HEAD and the others from HEAD plus these two files. The working tree's in-progress `building.js` is left out of both.

- **Arrival:** `pump-globes-before-arrival-day.png` and `-night`, then `pump-globes-arrival-day.png` and `-night`.
- **Close**, standing in front of the island: `pump-globes-before-close-day.png` and `-night`, then `pump-globes-close-day.png` and `-night`.
- **Script:** `pump-globes-shots.js`. Set `ROOT` to a copy of the repo, and add the `tools/` folder to that copy, or the panel's 404 stalls the page.

## Cost (whole frame at arrival, `#place-*-fps`, cseed 3)

| | day calls | day triangles | night calls | night triangles |
|---|---|---|---|---|
| HEAD | 181 | 250.8k | 253 | 356.8k |
| now | 175 | 243.7k | 242 | 345.7k |

- The building and canopy globes are gone from the default.
- Each pump still draws its globe in one mesh plus two faces, the same count as before.
- The ball's glass is a flat textured basic material, the same program as the pump's painted plates. No new light and no new shader program.
- The ball adds about 3k triangles to the two pumps and their copy beyond the edge.

## Open

- From arrival the light pump's body reads mid-grey, because it is under the canopy. The contrast between the two pumps is carried mostly by the globes. Making the body read whiter would need the look itself (core) to change.
- Do both pumps keep LLANO, or does the dark one get a second brand?
