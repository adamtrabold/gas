# Streetlights: research, placing, cost (team detail)

His words: "Also need streetlights appropriately placed with appropriate lighting effects" (owner.md 59). With: "Lighting should work as in the real world" (§30); "Night is gorgeous" (§49); "I don't like the light thing at night. It should just be darker" (§26); and, on electric light, "They should have noir glow" / "The glow is related to the electricity in general" (§60–61).

Built in `sketches/place/elements/streetlights.js`, only behind the word `lights` (`#place-night-lights`, `#place-day-lights`, `#view-streetlights-night`, `#view-streetlights`). The page for him is `options.md`. Everything placed here is PROPOSED.

## What would really light this place

- **The road was never lit.** A rural two-lane highway of the 1940s–60s had no street lighting. Lighting warrants (AASHO) were about city streets and close-spaced interchanges; a 1970 TRB study still found 99 % of rural two-lane road unlit. So a row of streetlights down Route 66 would be false. "Streetlights" here has to mean the lamps a station put up for itself, and the one the power company hung on its own pole.
- **Stations lit their own yard.** Porcelain-enamel reflectors on posts and poles over the pump islands and drives, 1920s–30s (Benjamin, Goodrich and others made "service station" reflectors; one Goodrich fixture "originally mounted to a stationary steel pole towering over the gas pump island"). The radial-wave reflector was the first designed to spread and redirect light, and was the common street and yard reflector of the incandescent years (to about 1933 in towns, much longer in the country); common colour green, sometimes grey, which in our black and white is a mid-dark enamel outside and white inside.
- **Later, the utility's "dusk to dawn" light.** From the 1950s utilities rented mercury-vapour security lights mounted on their own poles, switched by a photocell (rental lights of this kind are still listed by co-ops and city utilities; mercury fixtures are now being phased out). Mercury spread widely after 1950; by 1964 about 39 % of US street lights were mercury. The cobra head proper is 1957–59 (GE M-400) and belongs on highways and streets, not on a rural yard pole, so I did not use one.
- **How a failing mercury lamp behaves.** Mercury lamps mostly fade and fail to start at end of life; on/off "cycling" is the mark of high-pressure sodium (1970s on), not mercury. What a mercury lamp really does when it drops out (a voltage dip, a tired arc tube) is go dark and stay dark until the arc tube cools (hot restrike 3–5 minutes, up to 20 in a tight fixture), then strike and warm up slowly from a dim glow. That is the failing behaviour built here, compressed.

## The three lamps (PROPOSED), each with a reason

Measured from the foot of the sign: x east, n north, up.

| | Where | What | Why it is there | Light | Shadow |
|---|---|---|---|---|---|
| **A. Lamp post** | East end of the slab, foot at 9.6 E, 9.8 N; bulb 4.0 m up | Tapered steel post on a collar, a gooseneck to the west, an RLM-type enamel dome, a bare incandescent bulb | He said yes to it ("lamp post yes", §16); it is the one already on the lists (`lights.md`, `elements.md` 9), placed where lights.md put it | Weak: 16 cd, cone 64°, reach 13 m. A small pool on the east forecourt | None (no map). Your own shadow, yes |
| **B. Drive light** | At the road edge at the lot entrance, pole foot at 7.7 W, 2.8 S (inside the arrival frame, west of the canopy's post, standing against the sky); bulb 6.7 m up on a 1.6 m pipe arm reaching north over the lot | 8 m wooden pole, pipe arm and brace, radial-wave reflector, 300 W-class incandescent | On an unlit road, a driver has to see where to turn in. The one strong light at the road | 45 cd, cone 46°, reach 12 m (steep falloff), aimed at the island. A pool on the slab front that fades to dark before the pumps | **Yes: the one shadow caster.** Pumps, canopy posts and the canopy throw long shadows toward the wall (the hard triangle under the canopy in the arrival is the canopy's shadow from it) |
| **C. Yard light** (failing) | On the utility pole across the road at 21.5 W (poles.js), the pole the service wire to the station leaves from; bulb 6.8 m up on a 1.3 m bracket | Bracket, ballast box, domed open-bottom housing, photocell on top, long mercury bulb | Utilities hung dusk-to-dawn lights on their own poles; this is the pole that feeds the station. It lights the road and the shoulder you arrive on | 80 cd, cone 76°, reach 30 m. **Failing:** on for 70–180 s, flickers out (about a second), dark 18–34 s, warms up over 40–60 s from a dim glow. Random per visit; a still holds it on; `?yard=0..1` fixes its level | None (no map) |

Not used, and why: a row of lamps along the road (false: the road was unlit); a cobra head (wrong place and late); a lamp over the door or wall lamps (`lights.md` says none, PROPOSED there); a light out back (the tower has its own beacon).

**Your shadow** (concept, Left on). The look draws your shadow from the nearest lit lamp, analytically, at no shadow-map cost. So where these stand decides it: under B you throw a clear shadow away from it; in `sl-under-night.png` you have two, a short dark one from the lamp and a long one from the moon, as you really would; by the lamp post a short one; arriving, the nearest is C across the road and it is too far to show; out on the open ground only the moon's. When C drops out, the nearest lamp changes and your shadow swings to another one.

**By day** no light is in the scene at all. The fixtures are things in the sun and throw sun shadows like the poles.

## The effects, and how

- **Real lights.** Three three.js spot lights with inverse-square falloff (decay 2), so each pool has a true falloff and a soft edge (penumbra). Each is told to the look with `k.lamp`, so the ground grain lays out from it and your shadow can come from it.
- **The fixture is the brightest thing.** The bulb is bare paper (`LIT`); the inside of each reflector is white enamel lit by its bulb (an emissive stuff, printed in the grain); the outside is dark enamel and takes the moon. During C's warm-up its bulb is grain that thins toward paper as it brightens.
- **The glow** is the shared helper `core/glow.js` (the radio tower designer's), asked for once per lamp from the table `LAMPS` at the top of the file: radius 1.1 / 1.7 / 1.9 m, strength .6 / .75 / .8. It follows C's level. `?glow=0` shows them without (`sl-arrive-night-noglow.png`). I built no glow of my own.
- **No cone in the air.** Not built: no haze volume in the grain hand that isn't a screen-space glow. The glow helper's halo is in the world (it stands at the source, is covered by what stands in front), which is as far as I'd go.
- **Lights stay in the scene all night.** The failing lamp only changes intensity (never `visible`), so no shader is ever rebuilt.

## Night stays dark: measured

Arrival at night (`sl-arrive-night.png` against `sl-arrive-night-without.png`, same code, emulated iPhone 14, share of pixels that are ink):

| Region | Without | With | |
|---|---|---|---|
| Sky (rows 0–900) | 93.8 % | 93.6 % | −0.2 (the drive light's head and glow) |
| Near ground (rows 1400–2532) | 73.7 % | 73.7 % | 0.0 |
| Road | 90.8 % | 90.6 % | −0.2 |
| Station wall, east | 70.2 % | 70.2 % | 0.0 |
| Slab front, left (B's pool) | 64.4 % | 53.1 % | −11.3 |
| Slab, east (lamp post's pool) | 67.0 % | 58.3 % | −8.7 |
| Whole frame | 84.3 % | 83.9 % | −0.4 |

(Re-measured after the drive light moved into frame and was dimmed. Standing under it, `sl-under-night`, is now 60 % ink, against 25 % for the day arrival.)

Away from the pools the night is unchanged to the tenth of a percent; the light is only where the lamps are.

## Cost (iPhone budget)

- **Shadow casters:** one new (B), 1024 × 1024, PCF (three's 9-tap PCF: 9 hardware depth compares in every lit pixel). Its map is not redrawn every frame: once at load, then every 20 frames (`?shup=`, 0 = never again), to catch the tumbleweed and the wind in the scrub. That is about one extra shadow pass (~200 calls) per 20 frames, ~10 calls a frame amortised. Night now has three shadow casters in the place: the moon (2048), the canopy lamp (1024, every frame), B. With the word `tower` the bolt light is a fourth, but it updates only when a bolt fires.
- **Per pixel, at night:** three more spot lights in every lit pixel (each a few dozen ALU for direction, cone and falloff), plus B's 9 shadow taps. Day: nothing (no lights added).
- **Draw calls** (window.cost, arrival): night **225 → 242** (+17: 8 fixture meshes, 6 for the three glows at two calls each, the rest not traced); without glow 236. Day **175 → 184**. The fixtures were first 23 meshes; every part of one stuff is now baked into one geometry (8 meshes).
- **Not measured:** frame rate on his phone. `#place-night-lights-fps` shows it. `?lightsoff=a,b,c` leaves lamps out, to find what costs.

## Checked

- Every route without the word is pixel-identical: `place-night`, `place-day`, `together-night`, `view-pump-night`, `place-night-tower`, and a stand at `x=-12.5&n=2.2` (same code with the registry line removed, compared pixel for pixel: no difference).
- The foot links keep the word `lights`.
- All stills looked at at true size.

## Stills (`concepts/streetlights/`, emulated iPhone 14, true density)

`sl-arrive-night` / `sl-arrive-night-without` (the pair), `sl-arrive-night-noglow`, `sl-road-night` (down the road from the east, both lit poles), `sl-road-failing` (the same with the yard light warming, `yard=.25`), `sl-under-night` (standing under the drive light, your shadow), `sl-arrive-day`, `sl-fixture-night` (the drive light's head in the viewer), `sl-fixture-day` (the same head by day, shot in the world with the eye at 6.3 m, because the viewer's day is still the old blinding one; it is not on his page).

## Open

- After the director (judge.md): the drive light moved from the lot's far west corner into the arrival frame, at the road edge at the lot entrance west of the canopy (second look: kept clear of the canopy and the pumps), and its cone was tightened and dimmed (80 → 45 cd, 72° → 46°, reach 30 → 12 m) so standing under it is a pool in the dark, not day. The fixture close-up by day is now shot in the world (eye at 6.3 m), not the viewer, which has the old blinding day.
- Whether the failing yard light reads as failing, or as broken code, only shows on his phone over a few minutes.
- The tumbleweed's shadow in B's pool is up to 20 frames late.
- The lamp post's own element (9 in `elements.md`) is this lamp A; if he approves, the lamp post line in `lights.md` should point here.
- Sources for the fixtures came from search summaries and dealer listings; no period catalogue was read. Check before a close-up he will study.

## Sources

- [History of street lighting in the United States (Wikipedia)](https://www.wikipedia.org/wiki/History_of_street_lighting_in_the_United_States): mercury spread after 1950; 39 % mercury in 1964.
- [Ingenium, lamp and bracket](https://collection.ingeniumcanada.org/en/id/1992.1663.001/): incandescent street lighting to about 1933; radial-wave reflector the first designed to diffuse and redirect light.
- [Collectors Weekly, green radial wave street light](https://collectorsweekly.com/stories/103577-green-radial-wave-street-light-side-mo?in=user) and [Fedora Lounge thread](https://thefedoralounge.com/threads/radial-wave-shades-when-were-they-introduced.38270): colours, outdoor use.
- [Urban Remains: 1930s service station island reflector](https://www.urbanremainschicago.com/hard-to-find-original-c-1930-s-american-outdoor-shell-service-station-red-porcelain-enameled-steel-island-reflector.html); [late 1930s overhead pump reflector](https://www.urbanremainschicago.com/unusual-and-original-late-1930-s-vintage-american-service-station-gas-pump-overhead-red-porcelain-enameled-reflector-with-adjustable-cast-aluminum-bracket.html); [c.1920s service station reflectors](https://www.urbanremainschicago.com/two-matching-original-c-1920-s-unusually-shaped-green-porcelain-enameled-outdoor-service-station-sign-reflectors-with-threaded-steel-pipe-and-braided-cloth-cord.html).
- [TRB, Highway Research Record 312 (1970)](https://onlinepubs.trb.org/Onlinepubs/hrr/1970/312/312-007.pdf): 99 % of 2-lane rural data unlit. [TRB Special Report 134](https://onlinepubs.trb.org/Onlinepubs/sr/sr134/134-006.pdf): AASHO lighting warrants.
- Utility rental dusk-to-dawn lights: [Adams Electric Cooperative](https://adamselectric.coop/?p=221), [CWLP security lighting](https://cwlp.com/Departments/ElectricDeptHome/ElectricInformation/SecurityLighting.aspx), [BrightRidge](https://www.brightridge.com/?p=540); vintage area lights: [kbrhorse.net](https://kbrhorse.net/streetlights/area_lighting01.html).
- Cobra head dates: [Willis Lamm, GE M-400](https://kbrhorse.net/streetlights/ge_m400-01.html); [streets.mn](https://streets.mn/2016/08/31/the-overhead-streetlights-of-the-local-streets-part-2-clamshells-and-cobraheads/).
- Mercury restrike and end of life: [Mercury-vapor lamp (Wikipedia)](https://EN.wikipedia.com/wiki/Mercury_Lamp); [LRC Lighting Answers, HID](https://www.lrc.rpi.edu/programs/NLPIP/lightingAnswers/pdf/print/LAHID.pdf); [Venture Lighting troubleshooting](https://hid.venturelighting.com/TechCenter/troubleshooting.html); [EC&M, discharge lamp problems](https://www.ecmweb.com/content/article/20888487/troubleshooting-discharge-lamp-problems).
