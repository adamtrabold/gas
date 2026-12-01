# Night values: research, ladder, numbers (owner.md 76)

His words: "I like as now. But I think the values of everything are a bit wonky in the night view especially. The glow behind the mountains is too bright, as are the clouds." Since then: flat clouds only (§75), the new building on the station.

## Routes

| Word | What |
|---|---|
| (none) | The new night values: the station's default |
| `oldnight` | The night exactly as before this pass, for before/after stills only. No button. Pixel-identical to the station before (checked on all six stands, day and night) |
| `depth0`, `piledclouds`, `oldbuilding`, `notower`, `nolights` | Still work (smoke-tested, no page errors). `depth0` with the new values keeps the darker clouds but drops the band and the air |

The horizon row on the bar (`hz1`, `hz2`, `hz2-dn`) and its code are gone: he chose "as now". `index.html` `#opts`, `core/routes.js` (the row's link logic, the `#opts` line), `core/look.js` (`DEPTH.dens`, `DN`), `elements/distance.js` (`HZ` choices, `gR`). The foot links keep `oldnight` like the other words.

Dials (all `?name=`): `mk0` .10, `mkc` .07 (the moon's shoulder), `airb` .68 (band at the horizon, was .6), `ncl` .72, `ncs` .80 (flat clouds at night, lit and shade side; were .6 and .74), `airn` .66 (the air's night tone, was .62). Near the moon clouds now go toward .5 (was .2).

## How night is keyed in the reference hands

- **Noir and day-for-night photography.** Exposure is set for the practicals: a lamp and the pool it throws are the only things near white. Moonlight is a low key, held two or more stops under the lamps; a moonlit wall is a middle grey at most. In day-for-night the sky is pulled down (filters, underexposure) so it never outshines the land, and only a thin pale edge is kept at the horizon so hills read as silhouettes. (John Alton, *Painting with Light*, 1949, on night exteriors; the standard day-for-night practice of underexposing and darkening the sky.)
- **The zone system** (Ansel Adams): a moonlit landscape sits in the low zones; only light sources and what they light reach the top zones. Two things cannot share the top of the scale without one of them reading as a lamp.
- **Nocturnes and night prints** (Whistler; Hiroshige's and Kawase Hasui's night prints): the horizon is a little paler than the sky above it, the land dark against it, lit windows and lanterns the brightest marks. Clouds are a breath off the sky, never white unless they cross the moon.
- **DKNG** (his grain reference, inspo 26): in the night city the lights are the paper; the sky and far planes are flat, close tones of fine grain.

## The ladder: target (ink, 0 paper, 100 black)

1. **Paper, 0 to 20:** the lamps, the electric glows, the bolts, the slab right under the canopy lamp, the moon's disc, stars. Nothing else.
2. **Lamp light, 20 to 50:** what the lamps reach: the kerb, the edges of the pools, the canopy fascia in the drive light.
3. **Moonlit faces, 55 to 65:** a wall the moon faces. Moonlight's ceiling: two steps under the lamps.
4. **Moonlit ground and the near air, 65 to 80:** the lot, the near ground (74, as he approved), the far desert floor.
5. **The sky's paler parts, 80 to 92:** the clouds' lit sides, the band just over the ridge. In the sky, never glowing.
6. **Dark, 90 to 100:** the far range, cloud shade, shaded walls, the road, the near ranges, brush, the sky above.

The rule behind it: nothing unlit competes with the lit pool, and the sky never outshines the land it stands behind.

## Measured (stills at 1170 x 1992, `nv-measure.py`; ink %)

Tone to ink is steep at night (sky ramp: tone .60 prints 65 %, .68 75 %, .76 85 %, .84 94 %, .92 99 %), so small tone changes move a lot of ink.

| Plane | before | after |
|---|---|---|
| **Arriving** sky top | 99.6 | 99.6 |
| band just over the ridge | 85.5 | 90.6 |
| low cloud in the band | 75.9 | 86.5 |
| high cloud | 67.8 | 81.4 |
| far range | 95.0 | 95.6 |
| near range | 99.2 | 99.2 |
| far desert floor | 73.6 | 76.3 |
| lot (outside the pools) | 65.3 | 69.7 |
| near ground | 74.2 | 74.2 |
| front wall, moonlit | 69.9 | 72.6 |
| front wall, shaded | 92.3 | 92.8 |
| canopy fascia (drive light) | 55.1 | 56.6 |
| canopy underside | 82.5 | 83.9 |
| road | 93.1 | 93.1 |
| brush | 96.3 | 96.3 |
| tower lattice + sky / sky beside | 93.6 / 99.2 | 94.4 / 99.2 |
| **From the lot** wall, moonlit | **33.7** | 62.6 |
| tower hut, moonlit face | 42.3 | 63.1 |
| angled roof face | 84.4 | 84.4 |
| band over the ridge | 88.3 | 92.5 |
| tower lattice + sky / sky beside | 95.6 / 99.5 | 95.8 / 99.5 |
| **Down the road** low cloud on the horizon | 72.3 | 84.3 |
| band | 94.9 | 96.7 |
| shoulder | 80.2 | 80.2 |
| **Under the canopy** lit slab | 14.3 | 14.3 |
| lit kerb | 35.0 | 35.0 |
| sky round the moon | 60.9 | 60.9 |
| band / low cloud | 79.8 | 88.3 |
| **Tower firing** (arrival, `tfire=1`) | bolts and glow paper in both; everything round them as "arriving" |
| Whole frame, arriving / lot / road / canopy | 85.7 / 83.1 / 90.7 / 65.5 | 86.4 / 85.4 / 92.2 / 66.8 |

**What was out of order before:** the moonlit wall from the lot (34) was lighter than the lit kerb (35) and near the lit slab; the moonlit hut likewise. Clouds' lit sides (68 to 76) and the band at the ridge (85) were lighter than the moonlit ground in places, so the sky glowed over the land. Everything else sat in order.

## What changed, and how

- **The moon's shoulder** (`core/look.js`, `MOONF`): a soft ceiling on the moon's light only, applied to the one directional light (the moon at night) after its shadow and before the sum, and to the same amount where the look subtracts the moon for your shadow. Light under `mk0` is untouched, so moonlit ground (light at a grazing angle) keeps its tone; a face turned square to the moon bends over toward `mk0 + mkc`. Lamps and glows are not touched, so they keep the top of the scale.
- **The band** (`elements/distance.js`): the same curve and height (.3 rad); its foot at the horizon goes from .60 to .68 tone. The ranges keep their tones (.87 / .945 / .99).
- **The flat clouds at night** (`elements/distance.js`, `FLATC`): lit .72, shade .80, near the moon toward .5 at most (was .6, .74, .2).
- **The air** (`core/printer.js`): far surfaces drift toward .66 at night (was .62), to match the darker band.
- **Day:** pixel-identical. Checked against the same idea: clouds and the sunlit wall are the lightest, the sky darkens upward, the far range is darker than the low sky, the canopy's shade and the dark angled roof are the darkest. Nothing clearly out of order; left as it is.

**Cost:** one dot product, one exp and one divide per pixel in the moon's light, at night only. No draws, passes or textures. Draw calls and triangles identical. Phone frame rate not measured.

## What still falls short

- The ridge against the band is softer: band 90.6 against the far range 95.6 (was 85.5 against 95.0). The near ranges (99) still stand clearly against the band. Watch whether he loses the mountains.
- The near ground (74) is now the largest light plane in the arrival frame and the busiest. He declined the darker ground (§76), so it stays.
- A moonlit wall at 63 may read as dull; the dial is `mkc`.
- Lit by the drive light, the canopy fascia (57) is as light as the pool; that is lamp light, so it stays.
