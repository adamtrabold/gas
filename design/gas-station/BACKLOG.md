# Backlog

Kept by the orchestrator. One line per item: what, why, who, state. Newest decisions from the owner are in `owner.md`; this is the work that follows from them.
States: NOW (someone is on it) · NEXT (ready to start) · BLOCKED (says on what) · LATER · DONE.

## Now (owner §90, 2026-12-03)

- Speed: PAUSED by him at 60 fps night arrival ("pretty good"). Not measured: day, turning, walking, across the road, inside.
- Globes from his photos (inspo 41–43): visual designer NOW → concepts/globes/; options as buttons, degree as dials; director before he sees it.
- His shadow "more like me": BLOCKED on a full-length photo of him (asked). Shadow shape is core/look.js youD.

## Earlier now (owner §85–87, 2026-12-02)

- 60 frames a second on his iPhone at full sharpness, picture unchanged. Audit of every pass (concepts/fps/audit.md) — builder, NOW. On-phone measuring button in the grain group — builder, NOW. Then fixes in order of measured cost — NEXT.
- Edge let-go still shows what is behind (director judge-2, change 1 fail 6/10): near any world edge the station is mixed into the sky; seen glassy at n -118, and from n 120 at 65–105 m. Never show what is behind on any route; must cover the tower wherever he puts it; nothing jumps when crossing the edge. Proof stills n -118, n 120, x 120, day and night. First try failed (judge-3, 5/10: his tower went translucent; backed out). Try 2 (copies beyond the edge) live quietly; try 3 failed and reverted (judge-5). The repeat is HIS concept call → NEXT after frame rate: designers propose 2–3 edge options, director judges, buttons for him. See notes/orchestrator.md.
- Default day air pulls the angled shape to the mountains' grey from his spot (reads as faded outline). Changes the default picture → visual designer, then director. — NEXT
- DONE: group-name gaps; paler air note reworded. Speed test row passed (director asks: show "stop" only while running; drop "about 30 s" from the button) — LATER, after his results.
- (was) Label: paler air note → "Far things settle into the far ground's grey; bright walls dim a little too" (director ruling 2). Group names need their own gap (ruling 3). — builder, NEXT
- Tower quiet by day passed (9/10); one live check that it still fires at night. — NEXT, with the edge fix
- Rulings held: mountains stay out of paler air; clumps/blotches defaults wait for his final numbers; sharpest default only if >30 fps slowest stretch turning, day and night.

## Earlier (owner §52)

- Distance: mountains all the way round becomes the default; randomised clouds moving through day and night; then middle ground (boulders, brush) and the moon. — visual designer
- Sign: riff again, "more unique and cool and creative"; new references inspo 31–34. — visual designer
- Building: riffs toward his amalgamation while he draws his own — more glass, at least one bay, ceiling with character, canopy connected, maybe an angled Googie triangle on the right. Drawings only. — visual designer
- (§53) Wind moving the cactuses and brush; an occasional tumbleweed. — with the distance work
- (§53) Radio tower out back, pirate radio; cartoon lightning bolts and waves coming off it, subtle, random; Metropolis / Frankenstein (inspo 35–37). — visual designer, new element
- (§59) Streetlights, appropriately placed, with real lighting. — visual designer, new element
- He is drawing something tonight: when it arrives it leads.

## Earlier (owner §50)

- Interior: blueprint options (floor plans) for him to choose between. Nothing rendered before he picks. — systems designer
- The distance: what's out there beyond the lot (far land, mesas, mountains, sky, clouds, what's on the horizon), as options. — visual designer
- The neon sign: drawn options from `elements.md` element 5, his three photos and the article. — visual designer
- Then: director's check, on the site as pictures with text, one question at a time.
- Director's leftovers on the grain (look-judge-4.md "Second look"): wall vs low sky by day, dirt patches reading as stains, flat sky overhead, dirt texture day-only, bare lit slab at night.

## The look (the hand)

- DONE (unchecked by him) — **Fine grain instead of dots**, day and night, on everything drawn so far, moon included. Owner 44–46: dark dots "too gritty", light dots "moire bad", "inconsistent distracting edges", moon dots "way too large… subtle and nice", grain like DKNG ("this is how ill be redrawing it"). In the prototype. Grain is fixed to the paper, not the world (designer's call; director ruling).
- DONE — **Director's check of the grain look** (`concepts/look-judge-3.md`): direction right, edges and moiré fixed, not yet his grain — each grain is a squiggle about 3 × 10 pixels, counted at a glance; night ground is static. Fix first.
- NOW — **Grain on the surfaces** (owner 49: "it should be per surface not on top… The objects are made of it"; "Night is gorgeous"; "Day has too much blinding highlights"; "maybe too coarse still"). In order: (1) grain belongs to each surface in the world, stable as you move and at every distance, no shimmer — keep night's look; (2) finer; (3) day: far less bare bright paper — surfaces in sun carry tone; (4) only then, if needed, a subtler overlay. Then the director's remaining items (nothing in smooth grey; the mesa separate from the station; arrival composition). Visual designer (opus), fresh, from CONTEXT.md + notes/visual.md + sketches/place/README.md.
- NEXT — **Grain holds still in motion**: measure shimmer while moving; fix anchoring/filtering if it crawls. Only his iPhone proves it.
- LATER — **His own textures**: scanned papers per surface, his own grain; file-for-file replacement path. Needs him.

## The prototype's structure (so work can run in parallel)

- DONE — **Prototype split into modules** (`sketches/place/core/`, `elements/`, `README.md`): 19 stills identical pixel for pixel to the one-file version; controls check passes; `#fps` readout added.
- DONE (readout) / NEXT (his number) — **Frame-rate budget**: count draw calls, shadow lights, shader cost; a cheap on-screen fps readout behind a hash so his phone can tell us. Builder, with the split.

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
- DONE — `sound.md` and the sound test page are on the site (how it works → sound; try).
- NEXT — **Canopy lamp**: `lights.md` says a bulb under a shade (silent), an older plan gave it a tube hum; sound list kept the bulb. Confirm.

## Documentation

- DONE (unread by him) — **Architecture and rendering doc** (`architecture.md`; on the site under how it works → how it's built). Section 3 will need rewriting once grain is on surfaces.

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

## Found in the code, not fixed (from the split)

- LATER — Paint (plates, globes, lettering, fence, scrub) ignores light entirely; "light is real on everything" isn't true of it.
- LATER — Scrub stands in different places by day and by night (shared random stream).
- LATER — Every load builds things only `#team` shows (old stroke sheet, a 4096-wide horizon picture, 36 star meshes); four stock materials unused. Cheap win for phones.
- LATER — Road's gravel shoulder is drawn in the dirt's shader and the island's sand in the concrete's, at fixed coordinates; inside-walking logic lives in `controls.js`.
- LATER — `notes/visual.md` is out of date on file locations and draw-call counts (171 day / 219 night for the place).

## Housekeeping

- Two early commits are authored "Claude"; rewriting them is blocked for the session. Commands were given to the owner.

- [x] (published) Grain defaults from owner-settings-3 (owner.md §94–95), including sharpness = sharp. Values live in core/look.js — wait for the shadow designer's hand-back, then a builder sets them, director looks, publish.
- [x] Sharp ignores the size cap on big screens (§95): done, published. His "75 %" was the pixel cap on a 2x screen, not the speed step-down.

- [ ] Speed by day: his phone read about 47 fps by day at full sharpness (§105). Sharpest is now the default, so no step-down. Measure with the speed test by day when he resumes speed work.
- [x] Globes round 4 (§105): A built and published (judge-6).
- [ ] Globes B: canopy posts as fluted plaster pylons, building pylons set into the corners, as a button ("steel posts" / "plaster pylons"); director before shipping (judge-6).
- [x] (moot: globes moved to the pumps, §110)
- [ ] Follow-up (judge-canopy-joined): the older looks' worked-out roof shade leaves out the canopy's new angled part.
- [ ] Glass doors follow-up (judge-glass-doors): weather strip into the darker bay-glass group so it shows dark in sun.
- [ ] Pump follow-up (judge-pump-globes): keep the dark pump's pale rust to its bottom quarter. Tower glow height (2.07 m) vs new pump globe: separate small job.
- [x] Site cleanup (§112) published: first page + workshop, station page row gone, panel open questions + more.
