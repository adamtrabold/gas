# Controls on the station: reasoning, choices, numbers

His words: §78 "Instead of buttons and test screens build me some controls to edit tower placement and grain by object (or distance? Idk what the best way to do it is) right there against the ui". §79 "Add controls for the horizon glow and clouds too". §80 "I want this to be a reusable control layer for other things I might build so let's make this a modular tool". §81 "Add controls for everything congrollable".

## Where the panel lives, and why

- **One word on the bar, "adjust".** It sits next to day and night. Tapped, it opens a strip over the **bottom 36 %** of the screen (about 300 px of 844 on his phone). The upper two thirds stay clear: the tower, the horizon, the sky and the station's roofline from the arrival. The bar's own words hide while the strip is open, so nothing is stacked.
- **One group at a time.** The group names run along the top of the strip and scroll sideways; the dials of the open group are below and scroll up and down. Footer: copy, paste, reset this, reset all, close. On a 390 px phone the names don't all fit at once, so the four he asked for come first, where he lands, and the rest follow.
- **Changed is marked.** There is a dot on a changed dial's name and on its group's name. A tick on each track marks today's value. Tapping a value puts that one dial back.
- **Gestures.** Closed, the panel isn't in the page (`hidden`), so it can't take a finger. Open, a finger that starts on the panel stays there: it never turns or moves you (checked: a swipe across the panel left the heading unchanged; a swipe on the picture above it still turned him). The station's capture listeners ask whether a touch is on the panel (`core/controls.js`, `inPanel`), and Safari's own pinch events are refused there too.
- **Alternatives considered.** A drawer from the side would cover the side of the picture where the tower stands. A full-screen settings page is the "test screen" he is done with. Floating sliders over the picture can't be told apart from the walking gestures. A strip at the bottom is where a thumb rests on an upright phone, and it keeps the picture.

## Tower: a plan to drag, nudges, a button to make it go

- **Gesture: dragging a dot on a small plan of the lot.** Where it stands is two numbers that belong together. One drag on a plan moves both at once, the plan shows the station beside it, and the picture above shows the result live. Two sliders would split one thought into two. Nudge buttons alone are slow for a 10 m move. So it's the plan for the big move, plus four **nudge half a metre** buttons (left, right, back, nearer) for the last bit, where a thumb is too coarse. The plan is squashed front to back (60 m across by 66 m deep in a 358 × 170 px box) so it fits the strip.
- **Everything moves with it.** Feet, insulators, lattice, deck, hoops, starburst, globe lamp, hut, feed, rings and sparks (their meshes), its three glows (their `at`), its spot light (which keeps its aim at the back lot, as before), the power wire's far end (re-strung to the hut), and what is solid (`k.refreshSolid`). All of it is positions: no rebuild. `elements/radio-tower.js` `moveTo`.
- **Make it go now:** "rings" or "a bolt", to check the rings stay inside the frame from where he stands.
- **Not dials: height and turning.** Height would mean rebuilding the lattice, and stretching the whole thing stretches the hut and the footings too. He approved it as it stands. It is square in plan, so turning it shows almost nothing (only the hoops face the road).
- **Tower firing (a second group):** how often (20 to 300 s on average), how wide the rings spread (4 to 30 m), how pale the rings are, how much a bolt lights.

## Grain: by distance, not by object

**Answer to his question: by distance, with two properties.** The grain is one hand over the whole picture: the print, not a property of the pump or the wall. His own references separate planes that way (mezzotint and DKNG's Mezzo: one grain everywhere, planes told apart by tone). His first idea for separation was distance (§66). By object would mean six or more kinds, each with its own dials, and two neighbouring things could fall into different hands. It would also need a new channel in the picture of tones to say which object each pixel is. By distance needs only the distance, which both passes already have.

- **Dials (five):** near speck size, near softness, far speck size, far softness, where far begins (5 to 120 m; near is under half of it, far over twice it, eased between). The sky and the land beyond the ground count as far.
- **Speck size** 70 to 160 % (never under 0.9 px, where it would alias and crawl). The old "finer" is 72 %.
- **Softness** 0 to 50 %: the speck moves that far back toward the tone's own grey. The old "softer" is 20 %. Above about 30 % it stops being black and white. The director's line was 80 % contrast, so 20 % is "still print". That is his to push.
- **Fixed on purpose: how much ink (density, tone).** It is what holds the approved order of lights and darks. Size and softness both keep each tone's share of ink (shown in `concepts/grain/research.md`). So the grain dials cannot scramble the night's order: at worst the specks go big or grey. The dials that can break the order are the values: horizon glow, clouds, mountains, air, lamps, moon. That is his to do, and **reset all** always brings it back.
- **Code:** `core/look.js` `GT` (`gT`, `gD`: uniforms shared by every surface's material and the printer), `gzF` in `SGL`, `skyU(d, gk)`, and `printN(t, n, so)` in `core/printer.js`. The `finegrain` and `softgrain` words, the grain row and `GFINE GSOFT GFK GSA` are gone.

## Horizon glow and clouds

- **Horizon glow** (the pale band behind the mountains, night only): **brightness** (5 to 60; today 32, which is the band's tone .68 at the ridge) and **how high it climbs** (2 to 52°; today 17°). Its shape stays his "as now". By day there is no band, and the group says so.
- **Clouds** (flat only, as he chose): **how many** (±25, a shift in the threshold that cuts clouds out of the field), **brightness at night** (−25 to +30, added to both the lit and shaded sides), **darkness by day** (0 to 60, the day clouds are bare paper today), **how fast they drift** (0 to 8×, with its own clock so the clouds don't jump when it changes), **pattern** (0: a new one each visit, as today; "new pattern" steps to fixed patterns 1, 2, 3 …, which are kept, copied and restored).
- **Code:** `elements/distance.js`. The numbers that were written into the sky's GLSL are now uniforms (`hzB hzH hzR cA cN cDy cOff ctm stK`), starting at exactly the old numbers. `skyUniforms` is merged onto the last pass in `core/printer.js`.

## Everything else (owner.md 81): each part declares its own

The panel's list comes from the parts: an element's optional `controls(k)` (README, "Controls"), and the same from the core modules that own something adjustable. Groups, in order:

| group | dials | from |
|---|---|---|
| tower | where (plan), nudges, make it go | radio-tower.js |
| grain | 5 | core/look.js |
| horizon glow | 2 (night) | distance.js |
| clouds | 5 | distance.js |
| tower firing | 4 (3 by day) | radio-tower.js |
| lamps | per lamp: strength, reach, glow; the yard light: how long on, how long dark, fail now; canopy lamp: strength, reach; every glow at once (night: 16) | streetlights.js, canopy.js, core/glow.js |
| building | the angled shape's tone, its edge's tone | building.js |
| wind | brush movement, tumbleweeds how often, send one now | scrub.js, tumbleweed.js |
| mountains | far / middle / near range, tone at night | distance.js |
| paler air far off | night: starts at, fully pale by, how pale, its tone; day: starts at, fully pale by, how pale | core/printer.js |
| moon (night) | how high, how much it lights, how big it looks, how many stars | core/printer.js, distance.js |
| day light (day) | tone left in full sun, how far sunlight spreads, light and shade apart, light in the shade, tone of the far floor and sky | core/printer.js |

Counts on the arrival view: night 11 groups (46 dials plus action buttons), day 10 (the moon and horizon groups are night only, day light is day only; lamps and glows exist only at night).

**Ranges** are clamped so no end can break the page. Every slider was driven to both ends (the pad to its corners) with no page error. Tones run 0 to 1 or narrower; distances stay positive and "starts at" is held under "fully pale by"; multipliers run 0 to 4.

**Skipped, and why:**
- The tower's height and turning: above.
- The angled roof shape's height and where its point sits. The shape is cut into the building's walls and roof when they are built, so moving it means rebuilding the building, and a cheap debounced rebuild isn't possible as the file stands. Its tones are dials.
- Time of day as a continuous hour. Day and night are built differently: day has no lamps in the scene, night has the lamps, glows and moon. Putting a light in or out rebuilds every shader. The day and night words stay.
- Turning a lamp that starts off (the canopy's dead bulbs) on, for the same reason. Dials only change lamps that are already lit.
- Boulder and brush density. Instanced, but not in random order, so hiding some would clear one side of the lot, not thin it all. Doing it right needs a shuffled instance order: it can be added.
- The earlier looks behind `#team`, the dots, lines and screen grain: comparison only.
- The canopy, pump and sign: nothing in them is live today beyond the canopy lamp. Their tones could become dials the same way as the building's (`m.setTone`, `core/look.js`).

## Settings: kept, copied, restored

- Kept on his phone (localStorage `gas-station-dials`), saved a quarter of a second after the last change and again when the page is hidden. Day, night and the views reload the same page, so they keep them (checked: tapping "day" kept all 9 changed values).
- **copy** writes only what differs from today: `key = value` lines, a `?tune=` link with the same values, and "seen: night, standing at x … n …, facing …°, clouds 45000" with a link that opens exactly his view, his hour, his cloud pattern and his settings (`?x n head pitch cseed tune`). `?still` with that link gives the same frame.
- **paste** reads the clipboard (iPhone asks once) or asks him to paste the text in. **reset all** / **reset this** put back today's numbers exactly. Where a dial's starting value is rounded or worked out (moon height, horizon brightness), `set` puts back the original number when given the start.

## Cost

- Closed: nothing per frame. Declaring dials is a few objects at load. With nothing changed no `set` runs, and the picture is pixel-identical to before (arrival day and night, `?still`, compared byte for byte).
- The shaders now read some numbers from uniforms instead of having them written in (grain: one smoothstep and a few multiplies a pixel; the air, the band, the clouds: the same arithmetic as before). Not measurable in software rendering. **Not measured on his phone.**
- Open: the panel draws only when a value changes (DOM, a canvas for the plan). Each drag event sets one or two uniforms; the next frame draws as usual. No shader is rebuilt by any dial. In software rendering at 1× density frames were about 585 ms with the panel open; open against closed was not compared, and software rendering is no guide to his phone.

## The tool and the site build

The tool is `tools/controls/controls.js` (one file, CSS inside), with `README.md` and `example.html` (no three.js: two shapes it moves, sizes and shades; checked loading and working in Playwright). The station imports it from `core/tuning.js` as `'../../../../../tools/controls/controls.js'` (repo root, relative). **`site/build.py` has to copy it**: today it copies only the station's own folder, and its import check will stop the build on this line. See the hand-back for the exact change.

## Not checked by real touch

Driven with CDP touch events on an emulated iPhone 14 (Chromium): opening by a real tap, dragging the plan's dot, dragging a slider, swiping on and above the panel, tabs and buttons by tap. Not checked: Safari on a real phone (pointer capture on the track, the clipboard read prompt, the native scroll of the list under the station's own touch handling), and the frame rate on his phone.

## "Paler air far off": what each dial really does (owner.md 84, 85: "things are disappearing. They become translucent")

Checked from his exact view (day, x 5, n −107.6, facing 0.6°, looking −8.5°, clouds 8146, his settings-2), moving each dial across its range. The table gives the mean change in brightness, in 0–255 steps, against his settings.

| moved to | sky and mountains | the station, 115–130 m off | far ground and rocks | near ground |
|---|---|---|---|---|
| how pale 0 | 0 | −1.6 | +0.2 | 0 |
| how pale 100 % | 0 | +0.3 | −0.1 | 0 |
| starts at 10 m | +0.2 | +4.7 | +1.5 | 0 |
| fully pale by 30 m | +0.6 | +15.6 | +0.9 | 0 |

**The fault: the dials barely move anything, because the station was already being dissolved.** Before the air touched it, the printer faded everything standing on the lot into *the sky behind it* between 80 and 110 m (`core/printer.js`). That was put there so the lot is gone before you walk off the world's edge and come round to the other side. The mountains and sky then show through the station, and only the edges between its faces stay visible, as broken outlines. That is the "translucent" he sees. The paler air acts on that already see-through picture, so it has almost nothing left to change.

**Fixed.** What stands on the lot (station, canopy, tower, fence) now stays solid at any distance, and how pale it goes is the paler air's job and his dials'. It is let go only in the last 20 m before the world's edge, so it is gone at the moment you cross and nothing jumps. The lot's ground and the open ground fade as before. The default stills (arrival, day and night) are unchanged, 0 differing pixels. The picture changes only once you stand more than 80 m from the station.

**Each dial, by day** (`air.dayfrom`, `air.dayfull`, `air.dayhow`):
- *starts at*: where paling begins. Works now.
- *fully pale by*: where it reaches "how pale". If set nearer than "starts at", it is held at 1 m beyond it, and it never does nothing.
- *how pale*: shown as a straight percentage of the copied value (0.83 is 83 %). His screenshot shows 76 %, so he moved it after copying.

**What a person would expect but isn't so (decisions, for the director):**
- **The mountains don't take part.** They are painted in the sky and keep their own tones (the "mountains" group), which hold the approved night ladder. My call is to leave them out: their distance is fixed, so a distance dial would only shift their tone again, and the mountains group already does that.
- **By day "paler" moves things toward the far ground's tone** ("day light: far ground and sky: how dark", 24 % for him). It is not toward white. A sunlit wall that is lighter than that gets slightly *darker* as it goes far. My call is to keep it: it is what makes far things sit into the far floor. The label could say "fades into the far ground" instead of "paler"; that is left for the director.
- **By day and at night are separate dials** (night: starts at, fully pale by, how pale, darkness of the air). Only the hour you are in shows. This is unchanged.
