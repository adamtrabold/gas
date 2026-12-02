# Subtler grain: research, measures, routes (owner.md 77)

His words on the grain, oldest first: "This is maybe too coarse still also" (§49); "This is looking so much better/good" (§50, the surface grain, accepted); "Maybe grain size should be coarse or finer as you go front or back" (§66); "2 on grain beautiful" (§71, the paler air, grain left as it was); "We can play with grain density more I think throughout" (§73); "Much better value wise I think the grain could be subtler generally" (§77, after the night values pass). The values he has just approved must not move.

## Routes

| Word after # | What | Button |
|---|---|---|
| (none) | The grain as it is. Pixel-identical to before this pass (5 stands, day and night, checked byte for byte) | **as now** |
| `finegrain` | The same black-and-white specks, smaller: speck size x0.72 (1.25 → 0.90 px at 3x), never under 0.9 px | **finer** |
| `softgrain` | The same specks at 55 % of their contrast; the rest of each tone is carried smooth under them | **softer** |
| `finegrain-softgrain` | Both (address only, no button; for his answer to the one question) | |

Row on the bar: `grain: as now · finer · softer` (`index.html` `#opts`, `core/routes.js`), 210 px wide on a 390 px phone, one line, carried through every link like the other words (checked: none, night, `softgrain`, `finegrain` with `pump` and `fps`). Dials: `?gfk=` (.72, the finer size factor), `?gsa=` (.55, the softer contrast). Code: `core/look.js` (`GFINE GSOFT GFK GSA`), `core/printer.js` (`printN`, `size()`).

## What makes grain loud or quiet in the reference hands

- **DKNG Mezzo** (`inspo/dkng-mezzo/m1–m3`, the product's own previews at 2000 px): up close the grain is hard-edged, wormy specks, much like ours. But the speck is never black on paper. It dithers between two neighbouring flat colours (orange specks on cream), so the speck/ground contrast is the step between two close tones, perhaps a quarter of the full range. Grain sits in transitions; big areas are flat.
- **DKNG as he sees it on his phone** (`inspo/26–30`, his screenshots, 1320 px wide, the same 3x density as the stills): the specks are smaller than a pixel and arrive soft and grey. Measured below, the grain's contrast is a tenth of ours.
- **Mezzotint**: tone is the density of one rocker grain, burnished; a print reads quiet because the burr prints velvety, not crisp, and because a grain much finer than the eye resolves at reading distance becomes tone.
- **Halftone and dither practice** (Ulichney, *Digital Halftoning*, 1987, on blue noise): a dither looks quiet when its energy is pushed to the highest frequencies and kept out of the middle ones; a dither whose energy leaks into the middle frequencies reads as "worms" and clumps. Multi-level dithering (dithering between two neighbouring levels rather than black and white) is the standard way to make a dither less visible at the same resolution.
- **The eye** (contrast sensitivity, Campbell and Robson 1968): most sensitive at 3–10 cycles a degree, falling off steeply above 20, gone near 50–60. On an iPhone 14 (460 ppi) at 30 cm one pixel is 0.0105°: 2–4 px features are 24–48 cycles a degree (barely seen), 8–16 px features are 6–12 (seen best). So on his phone the loudness of our grain is mostly its **contrast** and its **clumps of 8–16 px**, not the single speck.

## What is there now, measured (true-size crops of the stills, ink 0 paper .. 1 black)

`grain-measure.py` (hf: grain contrast at speck size, std of picture minus its 6 px blur; bin: share of pixels within 12 % of pure paper or ink), `grain-bands.py` (std carried by each band of feature size). "Ideal" is a single-octave blue noise at 1.25 px thresholded at the same ink, made the way `core/look.js` makes its noise.

| | ink | hf | bin | speck (px, correlation diameter) | 2–4 px | 4–8 | 8–16 | 16–32 |
|---|---|---|---|---|---|---|---|---|
| day sky | .28 | .41 | .94 | 1.27 | .31 | .23 | .075 | .037 |
| day near ground | .24 | .36 | .94 | 1.29 | .26 | .17 | .086 | .042 |
| sunlit wall below the glass | .63 | .40 | .87 | 1.37 | .31 | .26 | .091 | .032 |
| night near ground | .74 | .40 | .94 | 1.28 | .30 | .20 | .093 | .039 |
| ideal blue noise, 25 % / 63 % | | | | | .21 / .34 | .12 / .21 | .048 / .059 | .023 / .026 |
| white noise, 25 % / 63 % | | | | | .33 / .37 | .17 / .19 | .084 / .090 | .042 / .048 |
| DKNG 27 (car wing, his phone) | .83 | .03 | .41 | | .003 | .019 | .026 | .018 |
| DKNG 28 (tarmac, his phone) | .53 | .06 | .33 | | .004 | .017 | .027 | .033 |

Mean run of ink pixels along a row: day sky 1.7 px, day ground 2.1, wall 3.8, night ground 6.0.

**What makes it loud, in order:**
1. **Speck contrast.** Every speck is pure ink on pure paper (94 % of pixels at an extreme). His reference, as his phone shows it, has a tenth of that contrast.
2. **Clumps in the band the eye sees best.** At 8–16 px our grain carries .075–.093, as much as white noise and 1.6–1.9 times an ideal blue noise. The cause is the octave blend that holds the speck size on screen (`sgZ`, three octaves of one noise, the coarser one up to half the weight between octaves): the coarser octave's grain is what reads as worms.
3. Not speck size: 1.3 px is already near the eye's limit on his phone. Not edge crispness alone: widening the threshold's soft edge (`gsoft` .05 → .30) only took hf from .40 to .34, because neighbouring pixels' thresholds are so far apart that a soft edge rarely lands. Not values: those are his and stay.

So there are two honest levers, and they are different in kind: smaller specks (less clumping, the hand kept pure black and white) or less contrast per speck (the DKNG-on-a-phone look, a step toward grey).

## The choices, measured

Ink per plane, % (same stands, same boxes as `concepts/night-values/nv-measure.py`; `grain-ink.py`). Everything holds within 0.6 of a point.

| Plane | as now | finer | softer |
|---|---|---|---|
| Day arrival, whole | 30.1 | 30.0 | 30.2 |
| sky top / sky low | 41.2 / 16.6 | 41.1 / 16.5 | 41.3 / 16.7 |
| far range | 51.3 | 51.6 | 51.3 |
| wall, sunlit | 10.1 | 10.2 | 10.2 |
| canopy shade | 75.0 | 75.2 | 75.0 |
| lot / road / near ground | 19.0 / 62.7 / 23.7 | 18.9 / 62.9 / 23.7 | 18.9 / 62.8 / 23.8 |
| Night arrival, whole | 86.4 | 86.4 | 86.5 |
| sky top | 99.6 | 99.6 | 100.0 |
| band just over the ridge | 90.6 | 90.8 | 90.7 |
| low cloud in the band | 86.5 | 86.4 | 86.7 |
| far range / far desert floor | 95.6 / 76.3 | 95.7 / 76.0 | 95.6 / 76.2 |
| lot, unlit / lit pool | 69.7 / 58.5 | 70.0 / 58.6 | 69.9 / 58.7 |
| near ground | 74.2 | 74.2 | 74.3 |
| wall moonlit / shaded | 72.6 / 92.8 | 73.0 / 92.7 | 72.5 / 92.6 |
| canopy fascia | 56.6 | 56.6 | 56.6 |
| tower lattice + sky / sky beside | 94.4 / 99.2 | 94.5 / 99.2 | 94.1 / 99.7 |
| Close to the wall by day: lit wall / glass / slab in sun | 63.9 / 97.7 / 34.4 | 63.9 / 97.6 / 34.4 | 63.9 / 97.7 / 34.6 |
| Ground at your feet by day: dirt | 19.9 | 19.9 | 20.0 |
| Under the canopy at night: lit slab / pump body / lot beyond | 14.3 / 80.4 / 69.9 | 14.3 / 80.3 / 70.1 | 14.0 / 80.3 / 70.0 |

The night order of lights and darks (lamps, then lamp light, moonlit faces, moonlit ground, the sky's pale parts, dark) and the day's tone steps are unchanged.

Loudness on the big planes (hf, then the 8–16 px band):

| Plane | as now | finer | softer | both |
|---|---|---|---|---|
| day sky top | .46, .108 | .46, .092 | .26, .081 | |
| day near ground | .36, .086 | .36, .075 | .20, .054 | |
| sunlit wall below the glass | .41, .084 | .40, .059 | .23, .048 | .23, .035 |
| dirt at your feet | .35, .088 | .35, .057 | .20, .050 | |
| night near ground | .39, .093 | .39, .078 | .22, .053 | .22, .045 |
| pump body under the canopy | .34, .045 | .34, .041 | .19, .026 | |

Finer keeps full contrast and cuts the clumps by 10–35 %. Softer cuts contrast by 45 % and clumps by 25–45 %. Both together bring the clumps under an ideal blue noise.

## Moving (`grain-move.js`)

Fixed points on the ground (60 x 60 grid), read at the pixel they land on, before and after a move. Change: mean change of ink at a point; flip: share of points that go from ink to paper or back. Some change is sampling (a point lands on a different part of its pixel); the comparison between choices is what counts.

| | 7 cm forward | 7 cm sideways | turn 0.5° | 50 cm forward |
|---|---|---|---|---|
| near ground by day, as now | .184 / 18.1 % | .084 / 8.1 % | .184 / 17.9 % | .196 / 19.2 % |
| finer | .217 / 21.5 % | .106 / 10.4 % | .212 / 21.1 % | .226 / 22.4 % |
| softer | .102 / 15.0 % | .047 / 5.7 % | .103 / 15.3 % | .109 / 16.4 % |
| near ground at night, as now | .228 / 22.9 % | .099 / 9.6 % | .228 / 22.7 % | .248 / 24.9 % |
| finer | .271 / 27.4 % | .128 / 12.7 % | .265 / 26.6 % | .284 / 28.5 % |
| softer | .127 / 20.4 % | .055 / 7.9 % | .127 / 20.4 % | .138 / 22.3 % |
| ground 15 m off by day, as now | .344 / 34.4 % | .483 / 48.5 % | .147 / 14.5 % | .468 / 47.0 % |
| finer | .403 / 40.1 % | .467 / 46.6 % | .196 / 19.7 % | .471 / 47.6 % |
| softer | .194 / 32.7 % | .266 / 46.6 % | .085 / 12.3 % | .258 / 45.1 % |

**Finer shimmers more**: 15–30 % more change near you, and more when you turn. Its specks are smaller, so each flip is less visible, but on his phone it may fizz. This is the risk the brief named. **Softer moves about half as much** as now: every flip is a smaller step. At 15 m the ground's grain is on the directions round you (as before), so walking re-lays it whatever the choice.

## Cost

Finer: none. The shader text is the same as now; only the speck size handed to it changes. Softer: one mix a printed pixel, compiled in only with its word. The default compiles the same shader text as before. No draw calls, textures or passes added. Not measured on his phone.

## What falls short (looked at every still at true size)

- **Softer** turns the paper between specks a warm grey wherever the tone is middling: the day sky and the far range read as grey paper with soft specks, not black and white. Under the grain, the tone's own slow blotches (cloud edges, the sky's large mottle, stains on the fascia) show more, because the grain no longer hides them. The tower at night reads a little dimmer (94.1 against 94.4).
- **Finer** is only a little subtler in a still: the worms go, the specks stay pure black and white at full contrast. On the phone it moves more.
- Neither touches what the tone itself does (the dirt's patches, the cloud steps). That would be a values change.
- His phone is the only test for how either moves and for frame rate.

## Rework after the director (judge.md): softer at 80 %, and both

- **Softer is now 80 % contrast** (`gsa` .8; was .55). Paper stays near paper and ink near black (lit wall: lightest 1 % of pixels 211 against paper 236, darkest 19 against ink 20). It still uses some real grey: the ground between specks takes 20 % of the tone, so dark middle tones at night have a faint grey cast. The page says so.
- **New button `both`** (`finegrain-softgrain`): row `grain: as now · finer · softer · both`, fits 390 px on one line.
- **Not done: the clumping fixed at its cause** (the three-size blend in `sgZ`). The clumps come from the crossfade with the next larger size, which is what keeps the speck the same size on screen as you walk. Narrowing it brings back visible size steps as you walk; high-passing the larger size costs extra noise reads a pixel and breaks the table that holds the ink even. Finer is the cheap form of that fix: it moves the blend toward the smaller sizes.
- **Default:** pixel-identical, arrival day and night, against the code before this pass on the same tree (tower as now committed).

| Plane, ink % | as now | finer | softer (80 %) | both |
|---|---|---|---|---|
| day whole / sky top / sky low | 30.0 / 41.2 / 16.6 | 29.9 / 41.1 / 16.5 | 30.1 / 41.3 / 16.7 | 30.0 / 41.2 / 16.6 |
| day wall sunlit / canopy shade / road / near ground | 10.1 / 75.0 / 62.7 / 23.7 | 10.2 / 75.2 / 62.9 / 23.7 | 10.2 / 75.1 / 62.8 / 23.8 | 10.2 / 75.2 / 62.9 / 23.8 |
| night whole / band / far floor / lot / lit pool | 86.4 / 90.6 / 76.1 / 69.7 / 58.5 | 86.4 / 90.8 / 75.9 / 70.0 / 58.6 | 86.5 / 90.7 / 76.0 / 69.8 / 58.6 | 86.5 / 90.8 / 75.9 / 70.1 / 58.7 |
| night near ground / wall moonlit / fascia | 74.2 / 72.6 / 56.6 | 74.2 / 73.0 / 56.6 | 74.2 / 72.6 / 56.6 | 74.3 / 72.9 / 56.6 |
| wall close by day: lit wall / slab | 63.9 / 34.4 | 63.9 / 34.4 | 64.0 / 34.4 | 64.0 / 34.5 |

Loudness (hf, 8–16 px band): lit wall close by day .41,.084 / .40,.059 / .33,.068 / .32,.048; night near ground .39,.093 / .39,.078 / .32,.075 / .32,.063. Softer at 80 % is a smaller step than at 55 % (contrast -20 % instead of -45 %); both together is the quietest that stays near two values. Moving was measured at 55 %; at 80 % softer should move about 80 % as much as now (the change scales with contrast), not re-measured.

Stills on the page now: `grain-<now|finer|softer|both>-arrival-<day|night>.png`, `-wall-day.png`, and the strip `grain-true-size-wall-day.png` (four bands). The close-ups at the feet and under the canopy were dropped from the page and the folder; `grain-shots.js` remakes them.

## Files

Stills `grain-<now|finer|softer>-<arrival-day|arrival-night|wall-day|feet-day|canopy-night>.png` (`grain-shots.js`, ?still, ?cseed=3, iPhone 14; the script names them by route word, `grain-finegrain-…`, and they were renamed to the button names). True-size strip `grain-true-size-wall-day.png`: 1170 px wide, so on his phone at full width it shows at its own pixels; three bands from the same place (as now, finer, softer). Measures: `grain-measure.py`, `grain-bands.py`, `grain-ink.py` (`python3 -I grain-ink.py . now,finer,softer`), `grain-move.js`. The stills were made from a copy of the tree with `elements/radio-tower.js` as committed, because another designer was mid-edit on it.

## Why "even super fine looks big" on his phone (owner.md 83, 2026-12-02)

**Mainly because his phone is drawing at 2 dots a point, not 3.** `core/main.js` steps the drawing down from 3x to 2x when frames run over 36 ms twice. The canvas is then stretched by 1.5 onto his screen. Every speck and clump is half again as big and smeared across pixels, and the speck-size floor rises from 72 % to 82 %. That is why "85 %" did nothing he could see.

**How sure: very.** His screenshot (`concepts/controls/owner-phone-1.png`, real Safari, 1320 px) was set against his view drawn here at a 440 x 956 viewport, at 3x and at a forced 2x (`stepDown()`), with his settings. The crop is the ground below the tufts, 600 x 300 px, and both statistics are shape statistics. Share of mid-grey pixels: a crisp grain has almost none; a stretched one has many. Autocorrelation is how alike a pixel is to its neighbour 1, 2… px away.

| | mid-grey | alike at 1 / 2 px across | alike at 1 px down | 8–16 px band |
|---|---|---|---|---|
| his phone | .63 | .68 / .21 | .52 | .047 |
| here, 2x | .56 | .67 / .20 | .49 | .046 |
| here, 3x | .06 | .29 / −.01 | −.06 | .036 |

2x matches on every column; 3x matches on none.

**What else makes clumps, with no dial before today:**
1. **The three-size blend.** A speck's coarser neighbour size runs specks together into horizontal worms on the ground. Turning it to none takes "alike at 1 px across" from .29 to .07 at 3x. New dial: **specks running together**, as now to none.
2. **The materials' mottle** (`mo` in `core/look.js`). Blotches under the grain, a small part of the effect on this ground. New dial: **blotches in the ground and walls**, as now to none.
3. **The speck-size floor** of 0.9 device px. A finer speck than that aliases, so it isn't a dial. It is reached only by drawing sharper. New choice: **sharpness**, automatic (as now) or always sharp. A live line in the grain group says which density it is drawing at, and the floor that goes with it.

**What holding 3x costs:** 2.25 times the pixels of 2x in the scene pass and in the grain pass, which are the costly ones. His phone fell to 2x because 3x ran over 36 ms a frame. Held at 3x, nights will probably run at 20–28 frames a second instead of a steady 30 or more; this was not measured on his phone. The cheaper alternative is to make a frame cheaper so 3x holds, for example by redrawing shadows less often or cutting the grain pass's noise reads. That is frame-rate work, not a dial.
