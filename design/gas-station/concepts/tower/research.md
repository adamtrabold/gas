# Radio tower — team detail and sources

Owner's words (owner.md 53): "And I think I want a radio tower out back for a pirate radio station. It should have cartoon lightning bolts and waves subtly coming out of it randomly think metropolis or Frankenstein". Pictures: inspo 35–37.

## Routes (not public until he says yes)

- `#place-day-tower`, `#place-night-tower`: the arrival with the tower. The word joins any route; the foot links keep it (one additive bit in `core/routes.js`).
- `#view-radio-tower`, `#view-radio-tower-night`: the object viewer. **Not** written into `concepts/look-notes.md` yet, so the site does not embed it. Add it there once he approves.
- Dials: `?every=40`: the mean seconds between happenings (one dial for how often; never sooner than 12 s apart, never in the first 15 s). `?tfire=1`: hold a bolt and its waves (stills and viewer). `?tfire=2`: hold the waves only. `?boltl=1500`: the flash's peak. `?boltlight=0`: no flash light. `?wavenight=.3` / `?waveday=.1`: the waves' tone.
- Without `tower` in the address the element builds nothing, declares no stuff and no light. Checked: `place-day`, `place-night` and `view-pump` are pixel-identical with the element registered and with it commented out (PIL difference: no bounding box).

## What was built, and where each part comes from

| Part | Source |
|---|---|
| Guyed triangular steel lattice, 27 m (about 90 ft), 0.9 m face | Real small AM/shortwave masts of the period (mast radiator; RCA planning guide). Height and face: PROPOSED |
| Mast tapers to one point on a ribbed porcelain base insulator on a concrete pier | Real: guyed AM masts stand on a base insulator (Radio World). The ribbed stack is also in inspo 37 |
| Painted in seven bands, dark at top and foot | Real: aviation orange and white obstruction marking. In black and white the orange is the dark band. **Recheck** the period rule before a close-up (no search result found for the 1940s standard) |
| Guys at three heights to three concrete anchors; egg insulators near the mast | Real practice: guys broken by porcelain strain insulators (Radio World notes the porcelain is put in compression). "Egg" shape for the 1940s: not confirmed by search, recheck |
| Top hat: a ring and six spokes | Real: capacitive top loading of short masts (Wikimedia category "antenna masts with capacitive top hats"; mast radiator) |
| Two smaller rings hung under the hat | PROPOSED, after the column of stacked rings in inspo 35 (Strickfaden's apparatus) |
| Beacon on top, blinking about 20 a minute | The red beacon from the brief; the blink rate is our reading of obstruction beacons, recheck. On all night: "abandoned can still have power" (owner.md 16) |
| Wire cage round the beacon | PROPOSED, after the caged lamp in inspo 37 |
| Tuning hut at the foot, tin roof, a door; a feed to the mast | Real: the antenna tuning hut or helix house holds the matching coils (Wikipedia, Antenna tuning hut) |
| A power wire from the station's back wall to the hut | PROPOSED: his pirate station runs on the power that never went off |
| Placement: 2 m east, 36 m north (12 m behind the back wall) | PROPOSED: "out back"; chosen so it stands over the roof from the arrival |

Left out on purpose: knife switches, dials, glass globes, chains (inspo 36–37). They belong inside the hut and would not read from anywhere you can stand. The ball gap across the base insulator (real) is a candidate for a tiny spark later.

## The bolts and waves

- **The look:** the cartoon convention of the period's best-known radio icon, the RKO Radio Pictures opening (1929): a mast on a globe sending out zigzag bolts and wave arcs, the bolts and waves drawn as cel animation over live action (avid.wiki; Leonard Maltin). Ours is not a copy of it: our arcs are bands of grain, our bolts flat paper zigzags, and nothing turns.
- **Metropolis (1927):** the image he likely means is the transformation in Rotwang's laboratory, where rings of light rise and fall round the machine-woman (made with circular neon lights and mattes; Wikipedia, Far Out). That is where our rings come from. The film has no radio mast as such.
- **Frankenstein (1931):** Kenneth Strickfaden built the laboratory's electrical apparatus from industrial parts (Wikipedia; Princeton Frankenstein 200). Inspo 35's hanging ring column is his kind of piece.
- **Behaviour:** waves are three arcs a side, shown in turn outward, 0.45 s each, 0.3 s apart. A bolt is one or two forked zigzags of bare paper (paint, `LIT`). They show for 70 ms, go off for 60 ms, and come back for 170 ms, as restrikes flicker. Then the waves follow. Five bolt shapes are made at load from `k.rng`. Each happening faces you when it starts and stays as it is. Mix: about one in three is a bolt.
- **Tone:** a wave is a dark stuff that glows (`inkMat` with tone 0 and an emissive). So its tone is its own: grey grain at night (.3), darker than the sky by day (.1), whatever the light.
- **The flash (night only):** a spot light, intensity 0 between bolts, kept in the scene all night so a bolt never makes the phone rebuild its shaders (putting a light in or out does). At each bolt it moves to the bolt (3.5 m out from the tip), and its shadow map is worked out once (`shadow.autoUpdate = false`, `needsUpdate` at the bolt). It lights the mast, the hut, the back lot, the roof and the open ground either side of the station. It reaches the forecourt beyond the roof's short shadow, as a real flash 28 m up would. Told to the look with `k.lamp`. At the light's middle, the top hat threw a perfect ring of shadow on the ground, so the light was moved onto the bolt.

## Cost (emulated iPhone 14, `window.cost()`, shadow maps included)

| Arrival | Without the word | With `tower` | Added |
|---|---|---|---|
| Day | 175 calls | 195 | +20 |
| Night, quiet | 225 | 251 | +26 |
| Night, bolt showing | 225 | 255 | +30, plus one shadow render from the flash light on the frame a bolt starts |

The lattice, the cage, the struts and the spokes are two instanced meshes (one per paint band). The rings, guys, eggs and anchors are one instanced mesh each. At night there is one more light in every lit pixel's sum: a spot light with a 4-tap shadow lookup, inside its cone. That is the per-pixel cost to watch on his phone. `?boltlight=0` removes it. Not measured on a phone.

## Open / not good yet

- **At night, quiet, the mast nearly disappears.** It is one to three pixels wide against a dark sky, and the grain eats it. What you see is the blinking beacon over the roof, and the whole mast only in a flash. This is real, and quite liminal. If he wants it read at night, thicken the members or give the white bands a faint glow (that would not be real light).
- The bolt shapes are drawn on a flat plane facing you. Walk round during the third of a second it is up and you would see that. Nobody can.
- The egg insulators read as little white beads at night in the viewer.
- Frame rate, and whether "every forty seconds or so" feels subtle or busy: only his phone shows.
- Random timing was checked running (first happening at 21 s with `every=6`, no errors). The software renderer runs at seconds a frame, so the flicker timing was not watched in motion.

## Sources

- [Mast radiator (Wikipedia)](https://en.wikipedia.com/wiki/Mast_radiator)
- [Antenna tuning hut (Wikipedia)](https://en.wikipedia.org/wiki/Antenna_tuning_hut)
- [RCA, Planning AM/FM Radio Stations, Part 2: Transmitting Plant](https://worldradiohistory.com/ARCHIVE-RCA/RCA-Miscellaneous/RCA-Planning-AM-FM-Radio-Stations-Part-2-Transmitting-Plant.pdf)
- [Radio World, on base insulators, arc gaps and guy insulators](https://www.radioworld.com/?p=55262)
- [WGY tower base insulator (Engineering Radio)](https://www.engineeringradio.us/blog/2010/03/history-of-the-wgy-broadcasting-tower/wgy-tower-base-insulator/)
- [Category: antenna masts with capacitive top hats (Wikimedia, mirror)](https://download.osmand.net/wiki/Category:Antenna_masts_with_capacitive_top_hats)
- [RKO Radio Pictures (avid.wiki)](https://avid.wiki/RKO_Radio_Pictures)
- [Leonard Maltin, on the RKO logo](https://leonardmaltin.com/what-did-the-rko-logo-have-that-leo-the-lion-lacked/)
- [Metropolis (1927 film) (Wikipedia)](https://en.wikipedia.com/wiki/Metropolis_(1927_film))
- [Anatomy of a scene: Maria's transformation in Metropolis (Far Out)](https://faroutmagazine.co.uk/anatomy-of-a-scene-maria-metropolis/)
- [Kenneth Strickfaden (Wikipedia)](https://en.wikipedia.org/wiki/Kenneth_Strickfaden)
- [Frankenstein in the laboratory (Princeton, Frankenstein 200)](https://frankenstein200.princeton.edu/whale-frankenstein-lab)
