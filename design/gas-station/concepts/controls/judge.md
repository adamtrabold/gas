# Dials on the station: director's check, 2026-12-02

**Verdict: FIX. Not to him yet.** Close: the base is right and most fixes are small. Score 8.

What he asked for (owner.md 78–81): controls right there against the picture for tower placement and grain, horizon glow and clouds too, a reusable modular tool, and everything that can be controlled.

## How I checked

I ran it myself: served from the repo root, Playwright Chromium, iPhone 14 upright (390 × 844 at 3×), day and `#night`, panel closed and open. I turned tower, grain, horizon glow, clouds and lamps, and pushed the clouds and horizon dials to their ends. Real touch through CDP: a real tap on "adjust" opens it, a slider drags, a swipe on the strip leaves the heading alone (4° → 4°), and a swipe on the picture still turns him (4° → 45.5°). For pixel identity I took `?still&cseed=45000` stills against the pre-dials station (commit 551afc9, with its vendored three.js). Day and night are identical above the bar (no differing pixel). Near against far grain: I measured what changes above the strip from where he arrives.

## What is right

- **It belongs to the place.** It is the bottom bar's own dark ground and Courier type, with underlined tab names, hairlines, round thumbs and no colour or boxes. It reads as part of the prototype, not a stock debug panel. It is quiet.
- **He can see the thing.** The upper 64 % stays clear from arrival: sky, tower, horizon, roofline. Tower, far grain, horizon glow and clouds all change visibly above the strip, live.
- **By distance is the right answer** to his "by object (or distance?)": one hand all over, and ink held fixed so the grain dials can't scramble the night's order. His "subtler" is two dials away (smaller and softer specks). The two-value hand survives at the 20 % softness default step. Past about 30 % it goes grey, which the range allows him.
- **The tool is modular.** One file, no dependencies, its own README and an example page with no three.js. Elements declare their own dials, so nothing is wired into the gas station.
- **Nothing touched means nothing changed.** I confirmed this myself. The old option buttons (grain, brush/cut/dot, short/tall) are gone from the bar.
- **Copy, paste, reset this, reset all**, a dot on changed dials and tabs, a tick at today's value: all plain words.
- **Every word is plain.** "sheet" appears nowhere and nothing is clever.

## Likely objections from him

1. "Where are the rest?" Only tower, grain, horizon glow, clouds and tower firing show. Lamps, building, wind, mountains, paler air and moon are off the right edge with no sign that the names slide. He asked for everything, and seven groups' worth looks like four.
2. "The near grain does nothing." From where he arrives, near is the ground under the strip. Near speck size at its maximum changes 2.4 % of the picture above the strip and 17.6 % under it. He would be adjusting what he can't see.
3. "I turned two cloud dials and night became day." At night, "how many" up with "brightness at night" up turns the sky paler than the land. By day, "how many" up with "darkness by day" up turns the sky near black, and it reads as night.
4. On the tower plan, the "road this way" label sits on top of the "station" box. The nudge buttons start below the fold, so the first screen shows a nearly empty rectangle with a dot.

## Fixes, most important first

1. **Show that there are more groups.** All the names must be findable without guessing. Either wrap the names onto two lines (11 short words fit in two lines at 390 px), or fade the right edge with a "more ›" that scrolls. Two lines is better: he sees everything at once.
2. **Make near grain visible while he turns it.** Put far first (it is what he sees from the road) and near second. Change the note to say where each one is, in his words: "Near: the ground within 25 m of you. From the road it is under this strip: pinch forward to see it." Move the note so it doesn't sit over the near dials as if it described them.
3. **Narrow the cloud ranges so day and night can't swap.** At night the clouds at their brightest must stay darker than the lit ground under the lamps. By day the darkest cloud must stay lighter than the mountains' shade. Check the worst corner of each pair of cloud dials, not each dial alone. Apply the same check to horizon glow at 60 / 34°, which today turns night into a stormy dusk. Keep that if it holds the order, otherwise cap it.
4. **Fix the tower plan.** Move "road this way" off the station box. Draw the building, the canopy and the road edge so he can place the tower against things. Make the plan shorter (about 90 px) so the nudge buttons and "rings / a bolt" show on first open.
5. **Plain labels where they are still ours:**
   - "tone left in full sun" → "sunlit things: how white"
   - "light and shade apart" → "sun and shade: how far apart"
   - "how far sunlight spreads" → say what it does on the picture, in a few words
   - "tone of the far floor and sky" → "far ground and sky: how dark"
   - "every glow (the noir glow round lit things)" → "glow round every light"
   - "its edge: how pale" → "the angled shape's edge: how pale"
6. **`options.md`:**
   - Call the group "paler air far off", as the panel does, not "far air".
   - Add "slide the names sideways for more" (or drop it if fix 1 wraps them).
   - Add one plain line on what isn't a dial yet and why, since he asked for everything: the tower's height, the angled roof's height, the hour of day, the dead canopy bulbs, and how much brush and how many boulders.
   - Redo the grain picture with far changed, not near. Today it shows a near change that is invisible in the frame.
   - Otherwise it is fit: 198 words, three pictures each described, one question.

Once 1 to 6 are done, send me four stills: night with the panel open on two-line names, grain open from arrival, the tower plan, and the worst cloud corner at night. I look once, briefly.

## Not checked

- Safari on a real iPhone: pointer capture on the tracks, the clipboard prompt for paste, the strip's own scroll under the station's touch handling.
- The frame rate on his phone with the panel open.
- The copy → paste round trip, which I did not run myself.
- The tool's `example.html`, which I did not open.

## Seen in passing (not this gate)

- Some cloud patterns at night still give a lone pale oval (top left in one seed, and two floating ovals round the tower's head under the lamps tab), which is the saucer read again.
- By day one seed showed a white S-shaped blob.
- The tower group by night: the lattice is so faint that a move is hard to see. Maybe the plan should note "easier to place by day".

---

# Second look, 2026-12-02 (after the six fixes and owner.md §82)

**Verdict: FIX. Small, and no further look needed once done.** All six fixes are in:
- the names sit on two lines and all eleven show;
- far grain comes first, with the line on near;
- the ranges are narrowed;
- the tower plan has the building, canopy and road with no collision;
- the labels are plain, and both of the designer's own wordings are fine;
- options.md is 274 words with a line on what isn't a dial yet.

I looked at every new still and ran it myself (iPhone 14, day and night).

## Still wrong

1. **"Reverse" is probably misread.** His history with "reverse" is the night in light dots: white specks on black (owner.md §44, `-night-reversed`). The designer built "swap them", which trades near and far grain. That is a guess, and the likelier reading is the other one. Don't guess: make it the one question on the page: "By 'reverse', do you mean white specks on black, or near and far swapped?" Keep the swap button. Build white-on-black only once he says so. (It moiréd as a dot screen in §44. The random grain now may not, but it has to be checked on his phone.)
2. **At night, "how many" at its maximum turns the whole sky mid grey, and the gaps become black closed ovals.** That is the saucer read, again (`controls-clouds-night.png`). Cap "how many" at night where gaps stop closing into ovals, or let night use a lower cap than day.
3. **Softness: stop at 40 %** (call a below). Keep the line.
4. **Put the drawing density in the copied text** (`window.stat().drawnAt`, e.g. "drawn at 3×"), and make the "finer" line conditional (call b).

## Calls

**a) Softness to 100 %:** stop the dial at 40 %. At 100 % his view (`grain-his-subtlest-night.png`) is a grey 3D render, not "a black and white painting" (§10). That isn't a subtler grain; it's a different product. At 30 to 40 % the specks fade and the picture is still print. That is the "fade" he asked for. A warning line doesn't fix a dial whose far half shows something we would never ship.

**b) "Finer cannot go further": true at 3×, not guaranteed on his phone.**
- `core/printer.js` `size()` draws at `devicePixelRatio`, which is 3 on his iPhone (2.3 Mpx, under the 5.2 Mpx cap).
- At 3× a speck is 1.25 device px (`sgP.x`), floored at 0.9 device px. So 72 % is the floor, and smaller would alias and crawl. In emulation it stays at 3× (I checked `drawnAt`).
- But `core/main.js` steps down to 2× when frames run over 36 ms. Night is the heavy case. At 2× the same floor is 50 % bigger on his screen, and the panel line "finer than one pixel of your phone" would be false.
- Nobody knows which he gets. Designer: add the density to the copy text, and say "finer than one pixel" only when it is drawing at 3×. If he turns out to be at 2×, the finer he wants is real and the work is frame rate, so he stays at 3×. It is not a new dial.

**c) Nudges:** keep the strip at 36 % and let the nudges sit below the fold. Dragging the dot is the main gesture and the plan is in view. A strip covering 46 % of Safari's 664 px view costs the thing he is looking at. One short scroll for half-metre nudges is fine.

## Fine as is

- The day cloud extreme (darkness 28, more 25) reads as an overcast day, not night.
- Horizon glow capped at 40.
- The tower range is extended.
- Names on two lines at 11 px are small but legible.
