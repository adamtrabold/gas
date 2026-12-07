# Director's ruling: globes onto the pumps, one light and one dark (owner.md 110, 111)

Judged from the eight stills in this folder (arrival and close, day and night, before and after, iPhone 14, cseed 3), `pump.js` at b19129a and its history, and owner.md 18, 110, 111.

## Ruling: not yet the default. Score 6.

Three parts pass. The pair does not.

**Passes**
- **Globes off the building and canopy.** Clean. The roofline reads simpler and nothing is left hanging where they stood. This is exactly 110.
- **The ball on the pump.** The milk-glass ball on a short neck is the right shape, and no cage is the right call. The painted roundel stops it reading as a light bulb. The crack on the west ball shows.
- **Brand.** Both pumps say LLANO by default. CALICHE only ever appeared on the `tall` variant (`TALL ? 'CALICHE' : 'LLANO'`), never on the default. One station sells one brand, and HI-TEST and REGULAR already tell the two apart. Keep LLANO on both. It is still a stand-in (owner.md 18: he names the brands).

**Fails: the light and dark pair doesn't read straight away.**
- *Arrival, day.* The dark ball sits in front of the dark shop windows and disappears. The west pump reads as a pump with no top and a white notice floating in front of it, not as a dark pump. The east pump reads as a white ball on a grey pump.
- *Close, day.* The globes read well: dark with white letters, and pale with black letters. But the bodies are nearly the same value. The "light" pump is a mid-to-dark dotted grey under the roof. He asked for one *pump* light and one dark, like the two pillars on the card, and the pillars are the whole column, not their caps. As it stands, it is two dark pumps with different hats.
- *Night.* The light globe burns, which is right. But the dead dark globe is simply gone, so the west pump looks headless rather than dark. The two bodies are the same value under the drive light.

## The objections he is likely to raise
1. "Which one is the light pump?" This one is near certain, and it is why the score is under 9.
2. "The left pump lost its globe" (arrival, day and night).

## Fixes, in order
1. **Make the light pump's body read pale wherever you stand, by day and by night.** Paint its body with the same flat, unlit material as its plates, with the light-to-dark turn painted into its texture: paper white on the lit edge, falling to a pale grey at the far edge, with no darker than about a third ink anywhere on the body. This is canon, not a workaround: owner.md 18 D says a thing keeps its own shading at every hour. It is a change inside `pump.js`, not in core. Keep the dark base and the low rust. The target is the close day still, with the east body clearly paler than the paving in shade behind it.
2. **Make the dark pump stay solid ink.** Keep its body where it is or darker; the rust can stay barely visible. The pair should read as a black pillar and a white pillar at arrival size, before you can read a single letter.
3. **Give the dark ball an edge at arrival.** Widen the daytime sheen into a pale crescent on the shoulder facing the road, wide enough to survive at arrival (about two pixels at iPhone arrival), so the ball reads as a dark round against the dark windows instead of a hole.
4. **At night, the dead ball should still be there.** Give it a faint pale rim on the side facing the burning east globe and the drive light: just enough to show a dark ball that is unlit, not missing.
5. **Separate job, not the pump designer's:** `radio-tower.js` uses a fixed glow height of 2.07 m while the new ball's centre is about 2.02 m. Route it to whoever owns the tower. It is minor.

Do not change the brand, the roundel or the crack, and leave the globes off the building and canopy.

## Re-judge on
The same eight stills, plus one arrival still at golden hour if the hour dial allows. A 9 needs the pair to read as dark-left, light-right at arrival, day and night, before you notice the globes.

## Re-judge after the four fixes: pass as the default. Score 9.

Judged from the four retaken stills (arrival and close, day and night).

- **The pair reads straight away.** From arrival by day and by night, a white pump stands on the right and a dark one on the left, before any lettering can be read. Close up, the white pump stays paper white under the roof and in the drive light, and the dark pump is ink. Dark on the left and pale on the right, as on the card.
- **Night.** The pale globe burns. The dead globe now shows as a dim ball with a faint rim, not a missing head.
- **Brand.** LLANO on both pumps, unchanged. The crack and the roundel are unchanged.
- **The one weak spot:** from arrival by day, the dark ball's crescent is barely there against the windows. The dark body carries the read, so this does not block the pass.

**Optional follow-up, not a condition of the pass:** close up, the dark pump's pale rust patches climb to about half its height, which greys its lower body. Keep them to the bottom quarter, above the base, so the dark pillar stays solid ink.
