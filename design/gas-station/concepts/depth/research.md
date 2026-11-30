# Near and far — research, routes, numbers (after owner.md 66)

**Decision (owner.md 71): "2 on grain beautiful".** The paler air (option 2) is the station's default. `#…-depth0` gives the look before it, for comparison. Grain size by distance (options 1 and 3) was not picked, and its code has been removed. The routes table below is history: `depth1`, `depth2` and `depth3` no longer exist. The new default was checked pixel-identical to the old `depth2`, and `depth0` to the old default (day, night, arrival, lot).

His words: "Tower looks great but I need more visual separation from foreground and background, especially at night. Maybe grain size should be coarse or finer as you go front or back"

## Routes (none are in the foot links yet: the orchestrator adds them in `core/routes.js` if wanted)

| Word | What |
|---|---|
| `depth1` | Grain size by distance: speck x (d/10 m)^-0.45, clamped x0.85 (far, also the sky and far land) to x2 (near) |
| `depth2` | The air: night horizon band, ranges stepped darker toward you, surfaces pulled toward the air's tone with distance |
| `depth3` | `depth2` plus the size change at near x1.4 |

E.g. `#place-night-tower-depth2`, `?x=13&n=11&head=28&pitch=7#place-night-tower-depth2` (the lot looking out back). The tower word is in every still because the tower was still gated when these were shot.

Dials: `dsz0 dszk dszn dszf` (size); `airb airh` (the band's tone at the horizon and its height in radians), `airr0 airr1 airr2` (night range tones, near to far), `airn air0 air1 airk` (night haze target, start, full, strength), `aird0 aird1 airkd` (day haze, from 65 to 125 m so the tower keeps its day drawing).

Files: `core/look.js` (`DEPTH`, `dszF`, the size in the surface grain and in `skyU`), `core/printer.js` (`AIRG`, one line), `elements/distance.js` (`SKYG`: string replacements on the sky GLSL; cloud gating untouched). Without a word every shader is the same text as before: proved pixel-identical on `place-night-tower` and the lot night stand against a copy of the tree without my three files (the builder was changing other files at the same time, so the earlier baseline differs for their reasons, not mine).

## How the hands separate planes (and what each suggests here)

- **Texture gradient** (J. J. Gibson, *The Perception of the Visual World*, 1950): real texture gets finer with distance, and that is a main depth cue. Our grain holds its size on the screen everywhere, so that cue is gone. This is the strongest argument for his idea. The limit: far grain cannot go much below 1.25 px (it would alias and crawl when you turn), so in practice the cue can only work by making the near grain coarser.
- **Stipple engraving and hand stipple:** finer, tighter dots for distance, bolder ones in the foreground. **Mezzotint** (and DKNG's Mezzo, his reference) separates planes by **tone, not grain**: one rocker grain, burnished lighter where it recedes. In DKNG's posters (inspo 26, 30) the far city and hills are flat, pale, low-contrast planes, and grain carries gradients inside them. Coarser grain is used for a material (ref 28's road), not for nearness.
- **Aerial perspective in value** (Leonardo; every landscape print): far planes lose contrast and go toward the air's tone, and near planes keep full black and white. In two values this is the far plane printed at one flat middle tone.
- **Nocturnes and night prints** (Whistler; Hiroshige's and Kawase Hasui's night prints; Ruscha's night pieces): the land is a dark silhouette against a paler band of sky at the horizon, and each farther range is a step paler. That is what makes night readable without lighting it.
- **Forced connection, drawn at random (stage lighting gels):** the theatre separates planes at night by lighting the backdrop (a "cyc") paler than the dark stage, so the actors read as silhouettes, and by putting a gauze (scrim) between planes. The horizon band is the lit cyc, and the haze is the scrim.
- **Not used:** a pale gap or rim where a near thing overlaps a far one (Kirby's white separation, the earlier `halo`). It is the same family as the pale outlines he rejected (§45). A darker foreground (repoussoir) that follows you would be the visitor's lamp in reverse (§28).

## What was measured

**Night ink, arrival** (my regions on the 1170 x 1992 still: top rows 0–300, middle rows 500–900, ground rows 1400 on; the earlier team's middle region is not recorded, so its 91.6 % is not comparable):

| | top | middle | near ground | whole |
|---|---|---|---|---|
| now | 98.4 % | 87.4 % | 73.6 % | 83.7 % |
| depth1 | 98.3 | 87.6 | 73.5 | 83.7 |
| depth2 | 99.0 | 91.2 | 73.6 | 84.8 |
| depth3 | 99.0 | 91.3 | 73.6 | 84.8 |

From the lot, at night: now 75.3 % whole, with depth2 and depth3 76.4 %. The air makes night slightly darker, not lighter: the sky above the band goes from about .85 to .95 in tone, which lets the paled tower read against it. Day ink is unchanged except beyond 65 m.

**Moving** (fixed points on the night ground from the arrival, the share of grain points that flip between ink and paper):

| | near, 7 cm step | near, 50 cm | 20 m off, 7 cm | 20 m off, 50 cm |
|---|---|---|---|---|
| now | 8.3 % | 10.1 % | 3.3 % | 7.3 % |
| depth1 | 6.9 | 9.4 | 3.7 | 7.1 |
| depth3 | 6.9 | 9.3 | 3.6 | 7.1 |

The size change does not make the grain swim more. Near, it flips a little less, because coarser grain changes octave more slowly as you walk. A size that is a smooth function of distance only re-weights the octaves that already blend as you move, so no new pops are possible. The air changes tone smoothly with distance and adds no grain movement.

**Cost:** depth1 adds a pow and a clamp a surface pixel. depth2 adds one mix and smoothstep a printer pixel, and the sky is the same work with other constants. No draw calls, textures or passes are added. Software frame times (10–12 s a frame in headless software GL) are noise and say nothing about his phone. **Frame rate on his phone has never been measured.**

## What still falls short

- depth1 at true size: the near ground at x2 is visibly clumpy, close to the "worm" of look-judge-3. At x1.4 (depth3) it is milder but still reads as a different, coarser grain.
- depth2: low clouds sitting in the band lose some contrast. The lit slab and wall at 30–40 m are slightly compressed (greyer lights). The far floor at night now lifts a little toward the band. A real moonlit lattice is not paler than the sky by air alone: this is a print device, not physics. Say so if he asks "is that how it'd be irl".
- The near ground and the lot are still close in tone from the arrival. The air separates the far things, not near from middle.
- The tower's lower lattice is behind the building from the arrival. It shows best from the lot.
