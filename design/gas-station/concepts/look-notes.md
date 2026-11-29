# Look notes — grain on the surfaces

Visual designer. Short on purpose. The owner judges the prototype itself, `sketches/place/index.html`, on his iPhone. The long version is `notes/visual.md` ("Latest turn").

## What changed this turn (after owner.md 49)

| His words | What was done | See |
|---|---|---|
| "Grain is right but it should be per surface not on top… The objects are made of it" | The grain is laid on each surface's own map in metres and stays on the thing as you turn, walk and track. Its size is held on the screen by blending octaves of one blue noise smoothly with distance, so nothing jumps. The sky, far land and far ground take the same grain laid on the directions round you | `surf-arrive-night`, `surf-canopy-night`, `surf-moon`, `surf-ground-along` |
| "Night is gorgeous" | Same light, same tones: the surface grain prints through the curve the old grain really printed. Ink at the arrival: wall 62.0 → 62.4 %, ground 66.3 → 67.1 %, sky 88.7 → 86.6 % | `surf-pair-night-before` / `-after` |
| "This is maybe too coarse still also" | A speck is about 1.25 phone pixels (was 2, read as 3 × 10 pixel worms). Road and open dirt keep a coarser grain (× 1.4) | `surf-canopy-night` beside `inspo/26` |
| "Day has too much blinding highlights" | Each big surface has its own value, and only the very brightest faces are bare paper. Sky is a gradient (11 % ink low, 36 % overhead). Lit wall 9 %, slab in sun 17 %, open ground 23–24 % with patches and pebbles of its own, far ground 21 %, shade on the wall 45 %, road 62 %. The clouds are the brightest shapes | `surf-pair-day-before` / `-after`, `surf-arrive-day`, `surf-pumps-day` |
| (director, look-judge-4) a stripe in the night sky looking south | Fixed: every crossing between two grains now keeps its tone exactly. Column profile across `surf-seam-check` is flat within 0.5–2 points (before: 10). Looking up, night and day: flat | `surf-seam-check`, `surf-overhead-night`, `surf-overhead-day` |
| (director) the moon's outline breaking into grain | It had changed this turn; fixed: the disc is clean paper to its edge | `surf-moon` |
| "Maybe… a more subtle overlay texture if necessary" | Not added: everything already carries grain, and a screen-fixed texture is the "paper on top" he rejected | `notes/visual.md`, "Overlay" |

**To compare with what he saw:** add `screen` to any route: `#place-day-screen`, `#place-night-screen`. It is pixel for pixel the old screen-fixed grain and old day (checked).

## Each default

- **Grain:** on the surface, about 1.25 pixels a speck at 3× (1.1 at 2×, 1 at 1×); road and dirt × 1.4; goes over to the directions' grain on ground seen edge on (from about 5 to 15 m from your feet) and past 45 to 75 m.
- **Day:** a steep curve (`dex` 1.1, `dgam` 2.6, floor .02); bare paper only for the brightest faces; sky a gradient; dirt a step darker by day, with patches and pebbles (day only); far desert floor .22.
- **Night:** unchanged (moon and canopy lamp; tones as before).
- Moon, arrival, world's edge: unchanged.

## Measured (emulated iPhone 14, true density)

**Does a point of the world keep its grain?** (`surf-hold.js`; correlation of the ink at 4,000 fixed points before and after a move: 1 = same grain, 0 = new)

| | 3 cm forward | 3 cm sideways | turn 0.3° | walking, frame to frame |
|---|---|---|---|---|
| Surface grain, front wall 5 m | .92 | .92 | .95 | .92 |
| Screen grain, front wall 5 m | .65 | .55 | .55 | .64 |
| Surface grain, ground 3–5 m | .63 | .93 | .57 | .66 |
| Screen grain, ground 3–5 m | −.04 | .07 | .12 | −.04 |

On the ground the grain is about one pixel tall, and re-sampling it at a new fraction of a pixel is the floor of what any grain this fine can score (a turn changes nothing in the grain's sums yet scores .57). Change of ink at a point while walking, frame to frame: 5–10 % on the ground and 5 % on the wall, against 17–24 % for the screen grain.

**Cost:** draw calls and triangles unchanged (171 day, 219 night). Per pixel: 3 noise reads + 1 table read in the material, more in a band where it goes over to the directions' grain; the printer about the same as before. Frame time here (software renderer, so only ratios mean anything): place by day 3.92 s against 3.88 s with `screen` (+1 %); at night 4.21 against 4.21 s; together at night 7.43 against 7.78 s. On a phone's GPU the extra texture reads are the cost to watch; not measured on a phone.

## Not good yet, or not real

- Moonlit ground near you is still the busiest part of the night frame.
- Far ground looked along sits on the directions' grain, so it slides slightly as you walk.
- Lit wall against the low sky is the weakest step by day (9 against 11 %): the band of far land between them separates the building.
- The day sky straight overhead is one flat 60 % field.
- The dirt's patches and pebbles are day only (night kept as he saw it); a thing's matter changing with the hour is a cheat to put right later.
- Unchanged from before: the building's blank box, hidden sign, scrub tufts, clouds' shapes, moon's seas, walk-through poles.

## Only his iPhone can say

- Whether the objects now read as made of grain as he turns, pinches and tracks.
- Whether the ground near him fizzes in motion.
- Whether 1.25 pixels reads as tone like DKNG.
- Frame rate: the work per pixel went up.

## Stills kept as evidence (true density)

`surf-arrive-day`, `surf-arrive-night`, `surf-pumps-day`, `surf-canopy-night`, `surf-moon`, `surf-ground-along`, `surf-seam-check`, `surf-overhead-night`, `surf-overhead-day`; pairs from the arrival stand: `surf-pair-day-before`/`-after`, `surf-pair-night-before`/`-after` (before = `#…-screen`). Earlier `env-*` and `night-*` stills show the screen grain.

## The one question for him

> The grain is now on the things themselves, finer, and the day is less bright. Walk around a bit: do the things feel made of it now?

## Routes

- `#place` (default), `#together`, `#pump`, `#slab`; add `-day` or `-night`. Add `-screen` for the old screen-fixed grain.
- `#view-pump`, `#view-slab`, `#view-canopy`; add `-night`.
- The dots he saw, for comparison only: `#together-dots-day`, `#together-dots-night` (dark dots), `#together-dots-night-light` (light dots).
- Older hands: `#team-…`, `#team-lines-…`, `stipple-…-dots`. Add `-debug` for the controls readout, `-fps` for the frame-rate readout.

---

# Before this turn: grain, and the place in its desert (kept for history)

## What changed that turn

| | What was done | See |
|---|---|---|
| **The look is grain** (`owner.md` 46) | Flat, hard-edged shapes. Every tone (shade, the turn of a form, night, sky, distance) is fine two-value grain, printed in one place. No dots, no screens, no outlines. One day, one night | `env-pumps-day`, `env-canopy-night` |
| **Night's middle ground** (44) | The same grain, darker: the lamp's pool is paper, walls facing the moon are light, open ground a mid tone, the moon's shade near black. No pattern to beat and no clumps to read as grit | `night-after-ground` against `night-before-ground` |
| **Edges** (45) | No drawn outline anywhere. An edge is two tones meeting | `night-after-window` against `night-before-window` |
| **The moon** (46) | A paper disc the same size as before, its seas a light tone, the sky paling round it. No fat dots, no dotted rings | `night-after-moon` against `night-before-moon`, `env-moon` |
| **Real light on things** (the director) | A pump's light side follows the sun and the moon; it takes shadows like a wall. Rust, stains, wear and paper stay fixed | `env-canopy-night` |
| **The environment, first turn** | Road with its lines, shoulder, fence, poles and wires, boulders, scrub, mesas, a far range, brush on the horizon, sky, clouds, stars | `env-arrive-day`, `env-arrive-night`, `env-road-east`, `env-road-west-night`, `env-ground-along` |
| **His phone drew at 2.97 on a 3× screen** | Fixed: only the screen's own density or a clean step down | Below |
| **The world's edge** | The world is 258 m square and joins edge to edge, so the road survives the join | `notes/visual.md` |

Not in the new hand yet: the station front (next turn) and the sign (after). The building is a blank box and the sign is hidden.

## Each default

- **Grain:** a blue-noise pattern, fixed to the paper. One point of it is 2 pixels on a 3× phone, 1.5 on 2×, 1 on 1×.
- **Day:** sun and sky. White in sun is paper; shade on white is 40 to 45 %.
- **Night:** moon and the canopy lamp. Open dirt 65 to 70 %, the moon's shade about 90 %, sky 76 % at the horizon to 95 % overhead.
- **Moon:** 13 degrees wide, 24 degrees up, at this test's fixed hour.
- **Arrival:** 21 m south of the sign, facing the station; 3:24 in the afternoon in spring by day.
- **Lost with distance:** the lot by 110 m from you; open ground plain by 125 m.

## Routes

- `#place` (default), `#together`, `#pump`, `#slab`; add `-day` or `-night`.
- `#view-pump`, `#view-slab`, `#view-canopy`; add `-night`.
- The dots he saw, for comparison only: `#together-dots-day`, `#together-dots-night` (dark dots), `#together-dots-night-light` (light dots).
- Older hands: `#team-…`, `#team-lines-…`, `stipple-…-dots`. Add `-debug` for the controls readout.

## Measured

Emulated iPhone 14, software renderer.

**Repeating pattern in the night ground** (strongest repeat against the typical one; a lattice gives thousands):

| Grain at 3 | Grain at 2 | Light dots at 3 | Light dots stretched from 2.97 | Dark dots at 3 |
|---|---|---|---|---|
| 126 | 60 | 3,945 | 8,653 | 1,006 |

**Moving** (ink at 3,600 fixed points of moonlit slab, 1.6 m away):

| | Grain | Dark dots |
|---|---|---|
| Standing still, drawn twice | nothing changes | nothing changes |
| 7 cm forward | 28 % of points flip | 0.5 % |
| Half a metre | 27 % | 17 % |
| Tone of the patch across the three | 55.5 to 56.1 % | 67.8 to 71.9 % |

The grain is on the paper, so point for point it does not travel with the ground; the tone does, and nothing moves when you stop. Whether that reads as calm on a phone is not known.

**Cost:** the place is 167 draw calls by day and 215 at night (shadow maps included), 78,000 to 100,000 triangles, one or two lights throwing shadows. A grain frame takes about 70 % of the time of a dots frame here. **Frame rate on a phone: not measured.**

## Not good yet, or not real

- The sunlit ground in front of you at arrival is nearly blank.
- Clouds barely read.
- Scrub is the old black brush tufts, without shadows.
- Moonlit ground at half tone is the busiest the grain gets.
- No edge between two faces of the same tone (the building's corner in shade).
- The moon's seas are placeholder blobs. Stars don't turn or wait for you.
- Poles and fence can be walked through.
- Coarse on a 1× desktop screen.
- Not checked: that nothing pops at the world's edge.

## Only his iPhone can say

- Whether the grain reads as tone, "subtle and nice", or as texture.
- Whether a grain that stays still while the picture moves is calm or distracting.
- That every trace of beating is gone, and that it now draws at 3.
- Frame rate with the whole place in view.

## Stills kept as evidence

Walked frames at true density, nothing composed, saved in 8 shades.
- His three phone views, before and after: `night-before-window` / `night-after-window`, `night-before-ground` / `night-after-ground`, `night-before-moon` / `night-after-moon`. Before is "night, light dots" as he saw it; the stands are matched by eye to `owner-phone-night-1` to `-3`.
- The place: `env-arrive-day`, `env-arrive-night`, `env-moon`, `env-road-east`, `env-road-west-night`, `env-ground-along`, `env-canopy-night`, `env-pumps-day`.
- Deleted as superseded: `night-fix-*` and `dots-*`. The director's `lj2-*` and the owner's `owner-phone-*` are kept.

## The one question for him

> The whole place is redone in fine grain, after the DKNG pictures you sent, and it now opens across the road with the desert round it. Open the link, look, then tap "night". Is this the grain you meant? (The building's front and the sign aren't redrawn yet.)

## Queue (one at a time)

1. Move around: does the grain stay calm, and is it smooth?
2. Is the grain the right size, or should it be finer or coarser?
3. The night: dark enough, or too dark to find your way?
4. The moon: always full, or tonight's real shape? And does it stay low?
5. In the elements page: can you turn a thing with a swipe and still scroll past it?

Told, not asked: the working canopy lamp is the middle one; poles are across the road and the fence is on the station's side.
