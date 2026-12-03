# Your shadow, more like you (to the team)

His words, owner.md 90: "I'd like to work on the shape of my shadow to be more like me". 91: five photos, which are not in the repository. For the shadow they show long straight hair past the shoulders with a centre parting, sometimes half up in a small bun at the back of the crown, a short beard, a knit beanie in one, and an acoustic guitar in two. No photo is full length, so height and build stay as before (about 1.72 m). The height dial is a guess, PROPOSED.

## Round 2, after the director (judge.md)

His requests, verbatim:
1. "The hair hangs straight, about head width, from a round crown, with the shoulders stepping out past it."
2. "Side-on, a notch under the chin with the beard edge in front, and hair falling behind."
3. "Retake the stills."

What changed, in `core/look.js` (`SHADOW_PANEL` is still false):
- **Head:** one part from a round crown down to the chin. The chin end sits forward, which gives the beard's upright edge side-on.
- **Hair:** two thin parts side by side behind the head. Together they are about head width, they hang straight and never flare, and they slant back so that side-on they fall behind the shoulders, ending a hand below the shoulder line. The two overlap down the middle, so no light shows between them. One round part as wide as the hair would also be as deep, and side-on it filled the neck; that is why there are two.
- **Body:** with his hair, the body's top is 8 cm lower (the shoulders still make the top line) and the shoulders sit 3 cm further back. That opens the notch under the chin. "Plain" is exactly as before.
- **Half up:** the hair is narrower at the top, plus the bun.
- **Beanie:** the beanie crown, with the hair hanging below it.

Parts per ground pixel:

| option | parts |
|---|---|
| plain | 7 |
| **hair down** | **9** |
| half up | 10 |
| beanie | 10 |
| guitar | +2 (most: 12, beanie or half up plus guitar) |

The uniform arrays are 12 long. The director asked to spend a part on the side-on view; it took two, because of the depth problem above. Cost on his phone is not measured.

Under the lamp at night the hair is now a straight-sided column from a round crown, with the shoulders stepping out on both sides (`shadow-down-night`). Side-on there is a chin jut with a small notch under it at the front and a slope of hair down the back (`shadow-down-side`). The notch is shallow: the shadow's soft edge eats about 5 cm.

Proof, round 2: HEAD against HEAD plus this `look.js`, 0 differing pixels in every comparison:
- arrival and lot stand, day and night, on the default;
- the shadow views on the default, by sun and by lamp;
- the arrival and lot views with "down + guitar" and with "half up + guitar" chosen.

All stills in this folder are retaken. Look first: `shadow-down-night`, `shadow-down-side`, `shadow-guitar-night`, `shadow-up-night`.

The rest of this page is round 1. Its counts and shapes are superseded by the table above.

## What is built

- **Code:** `core/look.js` only. The figure's parts now live in uniforms (`YOU`, `yA` `yB` `yN`). Each part is a capsule that may taper: one radius at one end, another at the other. `youD` (lamp) and `youSh` (sun, moon) loop over the parts, so switching costs no shader rebuild and no stutter. `capD` and `capS` gained the far radius. With both radii equal they do exactly what they did before. The fixed-branch compile (`fix`, near the end) is unchanged.
- **The default is unchanged:** "plain (as before)". Nothing changes until someone presses a button, so the panel can go to him straight away. To make a pick the default, change `Y.shape` and the `shape` dial's `value` together.
- **Panel:** a new group, **your shadow**, between the tower and grain groups.
  - Buttons for hair: plain (as before) · down · half up, a bun · beanie.
  - Buttons for what is on your back: nothing · your guitar.
  - Dials: "hair: how full at the shoulders", and "how tall (a guess)" from about 1.55 to 1.93 m.
  - Settings come back in the copied text (`shadow.shape = …`).

## The options (parts tested per ground pixel; today 7)

| option | parts | how it reads |
|---|---|---|
| plain (as before) | 7 | round head on square shoulders |
| **hair down** | **7** | the head runs into hair that widens to the shoulders, with no neck. From the side, the hair falls down the back. |
| half up, a bun | 8 | narrower hair, a small bun at the back of the crown. Side-on it is clearly his. From behind under the canopy lamp, and a little in the sun, the bun makes a point at the crown. |
| beanie | 8 | a rounder, taller head with a soft ledge where the knit meets the hair |
| + your guitar | +2 | a neck rising past the left shoulder, above the head, and the body showing past the right hip. Ten parts at most (beanie + guitar). |

**Pick: hair down.** It is his most constant feature and costs nothing extra (still 7). It reads from behind, side-on, at a low and a high sun, and under the lamp. Guitar as an add-on: it is the strongest "him" outline, and a drifter with a guitar suits the empty station at night, but it is his call. Half up: only if he wants it, because of the point it makes (elements.md 8: "nothing pointed", from "liminal not funny"). Beanie: it is a hat, which the same line rules out, but it is his own and round. Offered, not pushed.

**Risk for the director:** hair down can read as a hood from straight behind. The taper is kept tight at the crown and flares only toward the shoulders, which is what separates it from a hood. Look at `shadow-down-night.png` first.

## Stills (iPhone 14, ?still)

`shadow-<now|down|up|beanie|guitar>-<view>.png`. The `guitar` stills are hair down plus the guitar.

- `day`: on the slab with the sun at your back.
- `night`: under the canopy lamp, with the lamp behind you.
- `low` and `high`: the sun at 5:20 pm and 12:30.
- `side`: the sun side-on. Your shadow then falls at your side, out of view, so these were taken with the figure turned 90° in a scratch copy of `frame.js`. That change is not in the repository.

Look first: `shadow-down-night`, `shadow-down-side`, `shadow-guitar-day`, `shadow-up-night` (the point).

## Proof that nothing else changed

The committed tree (HEAD) and HEAD plus this `look.js` were each rendered and compared pixel for pixel. Every comparison had **0 differing pixels**:

- arrival, day and night;
- the lot stand, day and night;
- the same four views with "hair down + guitar" and with "beanie" selected;
- the default shadow itself, under the sun and under the lamp, with "plain" in the new uniform form.

Live switching on a running page threw no errors, and the draw calls stayed the same.

## Open

- The hood risk (above).
- His height and build: unknown. The dial is there.
- The beard shows only as an upright face line side-on; nothing more is worth a part.
- Cost on his phone is not measured. At most 3 more capsule tests on ground pixels within 14 m of you.
