# Director: globes, height dials and canopy globes over the posts (owner.md §96)

2026-12-03. A quick look at `globes.js` (commit 1c41b72) from the four `globes3c-*` stills, set against `globes3b-*`.

His words: "i want size adjustment again -- too tall. also i want to align them on the canopy with the canopy pillars" (§96).

## Not a pass yet. One fix to the default.

**West (dark) canopy globe: good.** It now stands straight over the west post, shaft over shaft, from both the road and close up. Nothing clips: the pylon sits on the roof edge, not hanging off it.

**East (pale) canopy globe: the eyes are back.** Moving it from the corner to the post (0.6 m west, 0.45 m back) put it on almost the same line from the road as the building's pale globe.
- Close view (`close-day`): before, the two pale globes were far apart, one at the building's corner and one at the far end of the canopy. Now they sit next to each other at the same height, almost touching. Two pale balls side by side is exactly what we fixed in judge-3.
- Arrival (`arrival-day`): the canopy's pale globe is now in front of the building's pale shaft, so the two pale globes and the shaft run together into one blob instead of two pillars.
- Half and half (`half-day`): about the same as the close view. Lowering the building does not pull them apart.

The posts are his call, so the globe stays on the post. What has to change is the height difference between the two pale globes.

## Fix (exact)

1. Change the default for "canopy pillars: how tall" from 1.3 m to 0.7 m (`CPY = .7`). That drops the canopy's pale globe about one globe's width below the building's in the close view, so the two read as a high one and a low one, not a pair. It also answers his "too tall". Leave the building's default at 2.8 m.
2. Take `close-day` and `arrival-day` again at the new default and send them to me. Pass if the two pale globes are clearly at different heights close up and the canopy's globe is clearly below the building's from the road.

## Dial ranges: fine

Building 0.8 to 4.0 m and canopy 0.4 to 2.0 m both reach from low to clearly too tall, which suits "too tall" without going silly. Some settings will line the pale pair up again. That is his choice to make with the dials and does not block.

Night (`arrival-night`) is unchanged and fine: the building's pale globe burns and the canopy's pair are dead. "None" is 0 pixels changed.
