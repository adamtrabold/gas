# Look judge 4: grain on the surfaces (after owner.md 49)

Fifth director, 2026-11-29. Stills only, no walk, no code. Judged at true pixels (crops, not reductions) beside his DKNG phone shots (`inspo/26–30`) and `inspo/dkng-mezzo/`.

His words: "Day has too much blinding highlights. Night is gorgeous. Grain is right but it should be per surface not on top. I'm not interacting with something on paper. The objects are made of it. Maybe there could be a more subtle overlay texture if necessary, but objects first. This is maybe too coarse still also."

## Verdict: no. Back to the visual designer.

Three of his four points are answered. Day is not. The blinding highlights are gone, but the fix put one mid-light tone on everything, so the day frame is now grey static from top to bottom, and the surfaces no longer separate. A new seam also shows in the night sky. Both are dial and blend fixes, not a redesign.

## What is right (keep it)

- **Too coarse:** answered. At true pixels the night ground after the change has a speck about half the size of before (`surf-pair-night-before` against `-after`). Next to ref 28 (gravel) it is still busier than DKNG, but it is the same kind of thing now, not the worm.
- **Night is gorgeous:** kept. Same ink, finer grain. Canopy pump at night and the moon frame keep their drama.
- **Pumps by day** (`surf-pumps-day`): the best frame here. The pump body, the canopy shadow and the slab read as things made of grain, close to ref 27's chrome and shadow.
- **Per surface, not on top:** built the right way (grain on each surface's own map, measured holding .92–.95 on a wall). A still cannot prove it. His phone is the test, and I accept the measure for now.
- **No overlay:** right. Anything fixed to the screen brings back "paper on top".

## Blocking

### 1. Day is now one grey static field

Measured on `surf-pair-day-after`: sky 25 % ink, near ground 28–29 %. Sunlit wall, slab, far floor and sky all sit in the same narrow band (crop of `surf-arrive-day`, rows 850–1350). Bare paper went from 65 % of the frame to 5 %. That was the target, but the value structure went with it. At 25–30 % ink, 1.25 px black specks on white are the most visible noise there is: it reads as TV static, not as tone. The station is harder to pick out than before. That is his oldest complaint ("hard to really make out objects", §8) coming back from the other side. Beside his references it fails the way DKNG never does: in 27 and 28 each surface has its own value, and grain only carries a gradient inside a surface or a material's matter (28's gravel clumps). Large fields are never one flat mid-tone of speckle.

Likely objection from him: "now day is grey and noisy", or "I can't tell the building from the sky."

Required:
- **Values separate the surfaces; grain shapes each one.** Sky, sunlit wall, slab, open ground, road and far floor each get a different tone, with clear steps between the big neighbours: sky against wall, wall against slab, slab against ground. Give a planned number for each and report the measured ink.
- **The sky is a gradient, not a flat.** Denser at the top and opening toward the horizon (or the other way round, the designer's call), so that the grain is doing work. Clouds stay the brightest shapes.
- **Sunlit faces go light, not grey:** sparse grain, well under today's 25 %, with only the small brightest bits at paper. "No blinding highlights" means no big bare-paper areas. It does not mean everything mid-grey.
- **Open ground by day carries its own matter at a larger scale** (the dirt's clumps and patches on its `gM` map, like 28), so the biggest area in the frame is not uniform speckle. That is also what makes "the objects are made of it" visible in a still: today every surface has the same grain at the same tone, and the ground runs into the sky with no seam, so a still reads as one layer over everything.
- Look for the dials first: `dfloor`, `dex`, `dhi0/1`, `farday`, `skyA.w`.

### 2. A light stripe in the night sky, looking south

`surf-seam-check` (the frame meant to prove the compass seam is invisible) shows a vertical band about 150 px wide at x ≈ 90–220. It is up to 7 points lighter than the sky beside it (ink .83 against .88 at mid-height, .76 against .83 just above the horizon) and runs from the zenith down into the far ground. It is easy to see even at a third of the size. It is fixed to the world, so he will meet it every time he turns round at night, in the frame he called gorgeous. Most likely cause: blending two unrelated grain readings narrows their spread, so the same tone prints less ink where they cross. The tone table is built for one reading, not for a mix.

Required: the crossover must keep the tone. Re-shoot `surf-seam-check` and report the column ink profile across the frame: flat within about 1 point. Check the other crossovers the same way: the flat map above 50–65° height, and the surface-to-directions bands at `gan` and `gd`. I found no band on the arrival ground, but the overhead one was not shot.

### Evidence for the next look

`surf-arrive-day`, `surf-pumps-day` and `surf-pair-day-after` re-shot from the same stands, each with the measured ink of sky, wall, slab, near ground and far floor; `surf-seam-check` with its column profile; one still looking up at night (the overhead crossover). Night stills only if anything at night changed.

## Not blocking (fix next, or note for his phone)

- **Moon edge.** The disc's outline breaks up into grain (crop of `surf-moon`). DKNG's moon (ref 26) and the rule "flat, hard-edged shapes" want a clean edge with the grain inside it and in the glow. Check this was not changed this turn. If it was, it is blocking.
- **Lit slab under the canopy at night** is a large area of bare paper. He called night gorgeous, so leave it, but it is the night's version of "blinding". Watch for it.
- Moonlit near ground is still the busiest part of night (the designer's own note). Leave it.
- Posts show their map seam in the grain.
- Only his phone can show: crawl or fizz on near ground, the octave breathing, far ground sliding, frame rate and heat. Say so plainly when it goes to him.

## Placing (private)

Night 8.5 (finer, kept). Pumps by day 8.5–9. Day as it opens 6.5: the value collapse costs more than the highlights it fixed. Once the two blocking fixes are done, this goes to him as the answer to §49, with a plain line on what only his phone can show.
