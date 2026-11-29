# Backlog

Kept by the orchestrator. One line per item: what, why, who, state. Newest decisions from the owner are in `owner.md`; this is the work that follows from them.
States: NOW (someone is on it) · NEXT (ready to start) · BLOCKED (says on what) · LATER · DONE.

## The look (the hand)

- DONE (unchecked by him) — **Fine grain instead of dots**, day and night, on everything drawn so far, moon included. Owner 44–46: dark dots "too gritty", light dots "moire bad", "inconsistent distracting edges", moon dots "way too large… subtle and nice", grain like DKNG ("this is how ill be redrawing it"). In the prototype. Grain is fixed to the paper, not the world (designer's call; director ruling).
- DONE — **Director's check of the grain look** (`concepts/look-judge-3.md`): direction right, edges and moiré fixed, not yet his grain — each grain is a squiggle about 3 × 10 pixels, counted at a glance; night ground is static. Fix first.
- NEXT (after the split lands; same files) — **Grain fixes, in order**: (1) tone grain one phone pixel (`?gpx=1` already shows it), tones re-set so night stays dark; (2) today's larger grain kept only as the coarse one, on road and open dirt, and fixed to the world; (3) night's open ground well away from half tone, toward dark; (4) nothing in smooth grey — boulders and poles' sunlit sides need grain; (5) the mesa behind the station paler and separate, not a black block joined to it; (6) arrival by day: no thick wire across the sky, bottom third not blank, pole and wire shadows across the foreground. Then four stills for the director: arrival day, arrival night, pumps by day, the moon. Visual designer (fresh).
- NEXT — **Grain holds still in motion**: measure shimmer while moving; fix anchoring/filtering if it crawls. Only his iPhone proves it.
- LATER — **His own textures**: scanned papers per surface, his own grain; file-for-file replacement path. Needs him.

## The prototype's structure (so work can run in parallel)

- NOW — **Split `sketches/place/index.html` (900 lines, one file) into modules**: core (renderer, grain look, lights, controls, routes) and one file per element with a small contract, so several people can build elements at once without colliding. Builder.
- NOW — **Frame-rate budget**: count draw calls, shadow lights, shader cost; a cheap on-screen fps readout behind a hash so his phone can tell us. Builder, with the split.

## Elements (each its own file once the split is done; all in the grain hand, real light)

- DONE (first turn, unchecked) — **Environment, whole picture**: road with lines, cracks and shoulder; fence; poles and wires; boulders; scrub (old hand); horizon brush, mesas, far range; day sky with clouds; night sky with stars and moon. Opens on `#place`, across the road. Weak: sunlit foreground nearly blank; clouds barely read; scrub has no shadows; poles and fence can be walked through.
- NEXT — **World's edge**: now a 258 m square joined edge to edge; everything repeats along the road; check nothing pops. Systems designer + director to confirm.
- NEXT — **Road details**: edge line, centre line, cracks, gravel shoulder, wire fence.
- NEXT — **Utility poles and wires**, **lamp post**, **boulders**, **clouds**, **distant brush**.
- NEXT — **Station front**: stucco over brick, stepped top, stripes, door with glass and the BACK IN 5 MINUTES card, shop windows with lettering, garage door, wall lamps, step. Abandoned, power on.
- NEXT — **The sign**: neon, an amalgamation of his three photos and the article; his name; arrow; flicker rule. Entry in `elements.md` is written.
- NEXT — **Small things on the lot**: oil rack, ice box, drum, air post, bench, phone box, tyres.
- LATER — **Interior**: front room, counter things, Employee of the Month (Art Bell, plaque "Art"), the aisle, his things as the squatter. No picture of his behind it yet.
- LATER — **Round the back**. **Marks on the ground** (his chalked plans; the three circles). **Alien material**.
- NEXT — **Each element in the 3D viewer** on the site's elements page as it lands (`#view-…`).

## Lights and time

- NEXT — **Scene lights from `lights.md`** beyond sun, moon, one canopy lamp and one globe: the sign's neon and bulbs, lamp post, wall lamps, windows. Phone budget: two or three shadow-casting lamps.
- NEXT — **A thing's tone follows the light** (matter fixed): director's ruling; switch back kept.
- LATER — **The real clock**: hour of day drives sun, twilight, night; moon's phase and path; "always epic".
- LATER — **Dusk**.

## Controls

- DONE — Swipe, pinch, two-finger track, tap, curves (×1.8, may go to 1.6–1.7), in the station. Confirmed by him on the test page; the station's port is unconfirmed on his phone.
- NEXT — **Ask him**: do the controls work in the station itself.
- LATER — Tilt on his phone; "use" a thing; the door's latch; keyboard Tab.

## Sound

- DONE (unseen by him) — **Sound list** (`sound.md`) (like the element and lights lists): what the place sounds like idle, and what each act sounds like. Owner: "we need sound effects at least"; "yes but idk how to even begin there". Systems designer.
- DONE (unheard by anyone) — **Sound test page** (`sketches/sound-test/index.html`, one file; 16 slots; his recordings go in `sounds/` beside it). Machine-checked only: signal, levels, stop, no clipping.
- LATER — Sound test page: 48 harmless 'not found' console lines per load from looking for his recordings; a list file would remove them.
- NEXT — **Put `sound.md` and the sound test page on the site** (how it works; try). After the prototype split lands (same `site/build.py`).
- NEXT — **Canopy lamp**: `lights.md` says a bulb under a shade (silent), an older plan gave it a tube hum; sound list kept the bulb. Confirm.

## Documentation

- NEXT — **Architecture and rendering doc** (owner 47): how the site and the station are put together; how an object gets from a model to the picture (surfaces → light and wear → the printing pass → grain); how objects work (the element contract, what is solid, lights they own, the 3D viewer, time of day); the controls; how the site is built and published; how his own models, textures and sounds will slot in. Plain words, diagrams where they help, on the site under "how it works". Builder who did the split, then the director reads it cold.

## The site

- DONE — Three nav items: try · elements · how it works. Elements embed 3D views.
- LATER — fps readout link; a short "what changed" line kept current (`site/now.md`).

## Questions for the owner (one at a time, in this order)

1. The new grain: is this the hand? (after the director's check)
2. Do the controls work in the station on your phone, and is it smooth?
3. The moon: always full, or tonight's real shape? Does it stay low?
4. The sign: a neon picture on it (all three of your photos have one)? A blank lit board under the name?
5. Your things in the station, as the squatter.
6. Brand names, when you're ready.

## Housekeeping

- Two early commits are authored "Claude"; rewriting them is blocked for the session. Commands were given to the owner.
