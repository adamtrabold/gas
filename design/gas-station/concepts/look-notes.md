# Look notes — grain, and the place in its desert

Visual designer. Short on purpose. The owner judges the prototype itself, `sketches/place/index.html`, on his iPhone. The long version is `notes/visual.md`.

## What changed this turn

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
