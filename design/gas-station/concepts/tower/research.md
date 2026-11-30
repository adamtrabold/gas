# Radio tower — team detail and sources

His words: owner.md 53 (the tower, bolts and waves, "subtly… randomly", Metropolis or Frankenstein), 58 (older; flat ripples in levels from a centre level), 60 (fluid, lightning in them, "noir glow"), 61 ("The glow is related to the electricity in general"), 65 ("a tower more inspired by rko"). Pictures: inspo 35–37 (Frankenstein), 38–40 (the RKO title card and the studio-roof tower).

## Routes and dials (not public until he says yes)

- `#place-day-tower`, `#place-night-tower`. The viewer is `#view-radio-tower` (`-night`). It is **not** in `look-notes.md` yet, so the site does not embed it.
- `?every=75`: the mean seconds between happenings; never under 20 s apart, none in the first 15 s.
- `?tfire=1`: hold a bolt. `?tfire=2&tt=1.0`: hold the ripples at `tt` seconds in.
- `?boltl=1500`: the flash's peak. `?boltlight=0`: no light. `?wavenight=.34` / `?waveday=.1`: the rings' tone.
- `?glow=1`: the strength of every glow; 0 for none.
- **Pixel-identical without the word.** Checked on a frozen copy of the prototype (so others' edits could not leak in): `place-day`, `place-night` and `view-pump-night` with my changes against the same tree with the tower unregistered and the printer's glow line removed. PIL difference: none.
  - An earlier version of the printer line changed 7 edge pixels even when its test was false. That is compiler float noise. So the line is now compiled in only once a glow exists (`#ifdef GLOW`).

## Which tower, and why

**Chosen: one self-supporting four-legged lattice tower, after RKO** (owner.md 65 settles 58). Legs are splayed wide at the foot with a steep taper and X-braced panels, up to a deck at 18 m. On top of that sits a ribbed insulator stack, then a slim braced upper tower to 29.5 m.
- **Why one tower, not two with a wire between** (how the earliest stations really strung their antennas): the ring picture centres on one top, and so does every reference he sent. A pair would split the picture and double the cost.
- **Paint bands dropped:** they read as modern.
- **Hoops:** three, stacked down the upper tower and facing the road, as on the studio's tower, where each frames a letter. **Ours are empty (PROPOSED).** Call letters would be invented, and his name belongs only on the sign. Question for him: do the hoops want something in them?
- **Starburst:** sixteen zigzag rods of real metal round the hub, always there. This is what marks it as his tower by day; the director found the first tower's rings too small to do that.
- **Lamp:** the caged lamp of inspo 37 became the hub: a glass globe that blinks all night.
- **Feet and insulator stack:** each leg stands on a ribbed porcelain insulator on a concrete footing (insulated feet were real on early self-supporting radiators; the ribbed stack is inspo 37's). The stack under the upper tower is the same idea.
- **Old and patched:** about a third of the members are rusted and a few braces are gone (from `k.rng`, so stills repeat). The tuning hut is real; the power wire from the back wall is PROPOSED.
- **What we took and what we didn't:** the manner of the RKO tower, not its mark. No globe, none of their letters, not the title-card composition.

## The emission: how his asks are one thing

| His words / picture | What it does |
|---|---|
| RKO card (38): bolts radiate from the tip | The rods are the conductors. While it is alive they light (paint), their tips throw short sparks, and at a bolt, zigzag bolts radiate from them outward |
| 35: the spark down through the ring stack | A spark writhes from the hub down through the three hoops |
| 58: flat ripples, levels spreading from a centre level, out and up and down | Real flat rings in the world, centred on the middle hoop. Each eases outward. Levels start in turn (centre, then ±1, then ±2) and drift apart vertically as they grow |
| RKO card: rings spreading wide | Capped (director, "subtly"): they spread to about 13 m, about the station's width as you arrive, and thin away by 2.3 s. At 30 m they filled the sky |
| 60: fluid, dynamic, alive | Rings wobble, thicken and thin along their length, warp up and down like water, and break into more pieces as they age. Sparks change shape 18 times a second |
| 60: lightning in the ripples | In young rings: arcs jump between levels, an arc crawls round a ring, little forks fly off a rim |
| 61: glow on electricity | The shared glow (below) round the hub lamp, round the sparks, round a bolt. Behind `tower` only, for now: also round the canopy lamp and the lit pump globe |
| 30: real light | A spot light at the hub flickers with the sparks and flashes at a bolt. It lights the tower, hut, roof and back lot. Its shadow is worked out once per happening |

- **Timing:** alive for about 2.4 s, with rings out to about 3.6 s. A quarter of happenings are bolts. The default is every 75 s on average, within the director's 60–90.
- **Question for him (if he wants more):** the card's rings cross the whole sky; ours stop at about the station's width, for "subtly". `ripples()` holds the 13 m.

## The glow (shared, `core/glow.js`; contract in `sketches/place/README.md`)

- **Use:** `k.glow([x, n, u], radius, strength)` returns `{ set(s) }`. Night only.
- **What it is:** a soft disc of light in the air at the source, square to you. It is blended by MAX into the tone picture, so it can only lighten. What is behind keeps its own grain, thinning toward bare paper near the source. It sits in the world: whatever stands in front of the source covers it.
- **Over the sky:** a second draw puts a mark (alpha 0) only where sky shows behind the glow. One printer line, compiled in only once a glow exists, lets the glow lighten the sky there. No bloom pass, nothing on the screen.
- **Night away from sources is unchanged:** ink share at the arrival, without and with the tower, quiet:
  - sky top left 97.9 / 97.9 %
  - sky right 92.4 / 92.4 %
  - station wall 71.3 / 71.3 %
  - foreground ground 73.4 / 73.4 %
- **Already used by** `elements/streetlights.js` (another designer).

## Cost (emulated iPhone 14, `window.cost()`, shadow maps included)

| Arrival | Without the word | With `tower` | Added |
|---|---|---|---|
| Day | 175 | 199 | +24 |
| Night, quiet | 225 | 263 | +38 (8 of these are the four glows, two draws each) |
| Night, ripples out | 225 | 267 | +42 |
| Night, bolt | 225 | 266 | +41, plus one shadow render from the spot light as a happening starts |

- **Per pixel at night:** one more spot light, with a 4-tap shadow lookup inside its cone. `?boltlight=0` removes it.
- **Per frame while it goes:** the ring mesh (10 rings × 129 segments) and the spark mesh are rewritten in JS, about 2.6k plus up to 5.6k vertices. Nothing is rewritten while it is quiet.
- Frame rate not measured on a phone.

## Open

- At night, when it is quiet, the lattice is barely there. You see the lamp and its glow over the roof; the whole tower shows only when it fires.
- **Viewer by day** (director: the close-ups kept coming back blinding). Fixed in the core, for every element. The viewer's plain ground behind a thing now takes the world's far day tone (`farday`, .22) instead of bare paper, in `core/printer.js`. The dirt in the viewer keeps its day matter by day, in `core/kit.js`. Bare 8×8 blocks: `view-pump` 38.6 → 1.5 %, `view-canopy` 47.5 → 0.1 %, `view-radio-tower` 43.6 → 0.1 %. Night viewers are unchanged (`view-pump-night` identical). Every viewer route by day changes by design; no other route does.
- The strip of six stills shows the shape; only his phone shows the motion.
- The hoops: empty, or with something in them?
- Rechecks before a close-up: the period practice for insulated feet, and the blink rate.

## Sources

- [Mast radiator (Wikipedia)](https://en.wikipedia.com/wiki/Mast_radiator): self-supporting and guyed radiators, base insulators, top loading
- [Antenna tuning hut (Wikipedia)](https://en.wikipedia.org/wiki/Antenna_tuning_hut)
- [RCA, Planning AM/FM Radio Stations, Part 2](https://worldradiohistory.com/ARCHIVE-RCA/RCA-Miscellaneous/RCA-Planning-AM-FM-Radio-Stations-Part-2-Transmitting-Plant.pdf)
- [Radio World, on base insulators and arc gaps](https://www.radioworld.com/?p=55262)
- [RKO Radio Pictures (avid.wiki)](https://avid.wiki/RKO_Radio_Pictures): the tower-and-globe opening, cel-animated bolts and waves
- [Leonard Maltin, on the RKO logo](https://leonardmaltin.com/what-did-the-rko-logo-have-that-leo-the-lion-lacked/)
- [Metropolis (1927 film) (Wikipedia)](https://en.wikipedia.com/wiki/Metropolis_(1927_film)) and [Far Out, Maria's transformation](https://faroutmagazine.co.uk/anatomy-of-a-scene-maria-metropolis/): the rings of light
- [Kenneth Strickfaden (Wikipedia)](https://en.wikipedia.org/wiki/Kenneth_Strickfaden): the Frankenstein laboratory apparatus
