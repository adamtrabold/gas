# Systems notes — gas station portfolio

Handover. Rewritten 2026-11-29 by the third systems designer (the second retired at heavy context after controls, lights, the sign and the squatter proposal; the first after the concept). Read `owner.md` first, all of it; his words win. He wants **one question per message**, short, plain. Never say "sheet" to him (37): it was our export format, not a thing he thinks in.

## Dials on the station, 2026-12-02 (owner.md 78–81)

- **Built:** a reusable panel tool at `tools/controls/` (repo root; no imports from the station; README, `example.html`). The station's side is `sketches/place/core/tuning.js`, which gathers every part's `controls(k)` (new, optional, in the element contract) into groups. 12 groups at night, 10 by day. Settings are kept on the phone (`gas-station-dials`), and **copy** gives changed values plus a `?tune=` link and a "seen from" link. **paste**, **reset all** and **reset this** work. Default and reset are pixel-identical (`?still`, day and night).
- **Decisions:** grain by distance, not object (`concepts/controls/research.md`). The tower is placed on a plan with half-metre nudges, plus "make it go". No height or turning. Nothing may rebuild a shader: lights that start off stay off, and there is no continuous hour.
- **Gestures:** `core/controls.js` ignores touches and Safari pinches that start on the panel (`inPanel`), and lets the panel's list scroll. Walking is unchanged with the panel closed or open (CDP touch, emulated iPhone 14).
- **Open:** real-phone check (Safari pointer capture, clipboard prompt, list scroll); `site/build.py` must copy `tools/controls/controls.js` and rewrite the import in `core/tuning.js`; boulder and brush density needs shuffled instances; the angled roof's height and point need a rebuildable building.

## Where things stand

One concept: **Left on** (`concepts/05-left-on.md`, how-it-works half is ours; `concepts/00-shared.md` for the place). Scored 9 by the director in round 3, sent back by the owner **on the look**, never on the idea. Work is now organised by `BACKLOG.md` (orchestrator's): the look is moving from dots to fine grain (visual, in the prototype); the controls are settled and confirmed on his phone on the test page; lights and elements are lists he reacts to.

The systems files, in the order to read them:

- `jobs.md` — jobs 1–14 the world, 15–19 parked. Unchanged this turn except one pointer (job 6's "way to begin" now names `sound.md`).
- `concepts/05-left-on.md` (first half), `concepts/00-shared.md` (first half) — the concept and the place.
- `concepts/controls.md` — the gesture spec. `sketches/controls-test/` is the working copy on boxes.
- `elements.md` — every element; visual fills the drawing-needs slots. Never rewrite it wholesale.
- `lights.md` — every light.
- **`sound.md` — every sound. New this turn. Not yet seen by the owner or the director.**

## Interior: era floor plans (2026-11-30, owner §50 and a follow-up)

**His words:** "For the interior I want to see some blueprint options before we render anythkng" (§50), then, passed on by the orchestrator: "I'd like to see common interiors blueprints from the era so I can get creative on repurposing. If you have thoughts cool". The second message changed the job. The lead is now the **common real layouts of the era** for him to repurpose himself. Our own ideas come second and are short.

**Delivered** in `concepts/interior/`:
- `options.md`, written for him: plain words, one question at the end.
- `plan-ours.svg/png`: the standing shell, empty.
- `plan-a` cottage station; `plan-b` cottage with a bay; `plan-c` box with two bays; `plan-d` station with a house behind. Each has an SVG and a PNG.
- The PNGs are rendered at 390 px wide at 3x and checked by eye. The drawings come from `plans.js` (metres in, SVG out); re-render with `render.js` (Playwright). Edit the numbers in `plans.js`, never the SVGs by hand.

**Why these four:** they are the distinct common types in the Jakle and Sculle typology, as summarised by History Colorado, the UVM Landscape Change pages and NPS Preservation Brief 46, plus the rural operator's dwelling (Osterman's, Peach Springs AZ; Provine, Hydro OK).
- Left out: the shed, which is too small to have an inside worth repurposing, and the 1950s stylised box, which is the box with two bays with more glass and more bays. That point is one line in the box entry.
- Each drawing says it is our reconstruction of a type, not a copy of one building.
- The sizes are my typical estimates; no source gave dimensions.
- **Research limit:** nps.gov and historycolorado.org would not open from this session (not on the network allow list). Every claim from them came through WebSearch summaries. I have not read Jakle and Sculle directly. If anyone has to stand on a detail, allow those hosts and check it.

**Fit to the standing building** (`core/plan.js`, `elements/building.js`):
- The shell is 20 × 8 m, x −13…7, front at n = 16.
- Front openings: garage door painted on only (x −10.52…−6.68), west window (−4.6…−2.0, sill 0.9), door (−0.6…0.6), east window (4.0…6.2, low sill).
- Back: the aisle opening (4.6…6.4). Partition at x −5.2, shown behind #team only.
- This is already a two-bay oblong box in size (66 × 26 ft against about 56 × 28), so the box with two bays is the near-exact fit. It needs:
  - a real garage door;
  - a second bay door, unless we keep one bay;
  - rest room doors on the back or a side wall (PROPOSED).
- The house behind needs a back-wall door and a small house about 3 m north.

**Repurposing thoughts given to him (all PROPOSED):**
- The office is the arrival.
- The bays are where work lives. Precedent: Brief 46's Newport RI box station turned gallery, "service bays function as open exhibit space".
- The lift as a plinth; the grease pit as a room under the floor.
- One outside-entered rest room door opens on something else.
- The store room door is where the concept's long aisle starts, so the impossible part begins behind an ordinary door.
- The house behind is where he sleeps; its lit window from the road says "out, not hiding".
- Employee of the Month in one of three places: behind the counter facing the door (my pick), over the bay workbench, or by the rest room key hook ("ask attendant for key").

**My own option plans, written up before the reshape and never drawn.** Kept here for when he asks for "thoughts":
- A. Shop and the long aisle, the concept as written: a deep line through.
- B. One long room, partitions gone, his studio: you move side to side under a row of pull-cord tubes. From "I always wanted to own an old gas station to make into something", §2.
- C. By the book: office as hub, closed doors to the bay, store room and his back room, rest rooms from outside.
- D. Two halves joined only outdoors: the frozen station in front, his rooms behind, reached by going round to a back door.

My pick was B, with the aisle kept behind the store room door. It is the most "making it into something", and every light you pull adds to one room you can see whole.

**After the director's check (`concepts/interior/judge.md`).** The plans stood; the page and the question changed:
- `options.md` cut to about 300 words.
- Sources, the blocked-sites caveat and the ideas cut from the page (the Art Bell placements, the aisle behind the store room, lift and pit, the house behind) moved to `concepts/interior/research.md`.
- The thoughts on his page are now three PROPOSED lines.
- `plan-ours` shows only what stands; the aisle note is gone.
- `plan-c` labels cleared.
- American spelling ("tires") throughout.

**The one question for him (open, because he wants to repurpose it himself):** "What would you like to do with the inside? Start from one of these, mix them, or tell me what goes where."

**Not changed:** `elements.md` 13 and 14, `05-left-on.md` and `lights.md` stay as they were until he picks. When he does, the front room and aisle entries and the Employee of the Month's place get rewritten from his pick.
- Note for whoever draws it: in `front-room.js` the clock is on the inside of the front wall, while `elements.md` puts the clock, chart and Employee of the Month together behind the counter. Reconcile this when the interior is drawn.

## Sound: what I did this turn, and why

Task: the sound list, "so he can begin from something concrete and say wrong / missing / strike". He has said only: "we need sound effects at least" (2) and, on the place having its own sound, "yes but idk how to even begin there" (6); music as work or atmosphere "idk yet" (2). He is a musician.

**The file.** `sound.md`, in the manner of `lights.md`: one sound per line with a slot name (which is its file name), what makes it, when, how far it carries, a source tag, and how its stand-in is generated. Sections: the place idle by where you are; the day as a tide table; every act; standing still; how sound follows the real world; the odd ones (alien, payphone, radio); music and the hums (options, not chosen); practical rules; how sounds get made; not known; a test page spec; one question.

**The decisions in it, and the reasons.**

1. **The rule: sound works as in the real world.** His rule for light (30), carried over. Every sound has a thing on the lists making it, at that thing's spot; louder near, duller behind and through a wall; no echo in the open; nothing "for atmosphere". It makes the list checkable against `elements.md`/`lights.md` the same way lights were, and it gives the alien material its sound for free (below). Kept from my predecessor and the visual designer: the place's sound is the sum of what is on.
2. **By day weather, by night electricity.** Wind follows the sun (still at dawn, strongest mid-afternoon, dead at night: true of deserts), so "the sun's sound is wind" is real. Metal ticks warming and again cooling at dusk. Crickets at night slow as it cools (true: the sound twin of the stars' tails). No insects in winter (the date is known). A radio only gets far stations after dark (true of AM). Laid out as a tide table. This came from a real random draw ("tide tables" as the borrowed field) and it organised the hour better than a day/dusk/night list.
3. **No footsteps on a pinch; a settle step on stopping.** The open problem from `controls.md` ("twenty metres in half a second can't be twenty-five steps"). The sound of moving is the place coming toward you; when you come to rest, one scuff and one step on that ground. Keyboard (a real 4 m/s) keeps real steps. "Wait is something you hear yourself begin" survives. The settle near a thing is shorter and duller, which also answers "in the dark, no sign you've arrived" from the lamp table. Rejected: steps all the way (machine-gun), a whoosh (makes it a zoom), pitch bend (makes you a vehicle; kept as a test-page switch).
4. **Ears adjust.** From the first second of standing still, the far quiet things come up over ten seconds. Fills the hole my predecessor listed as "stillness showing before 10–15 s: left with nothing" once the lamp went. Sound-only; with sound off the hole stays, and the file says so.
5. **The alien material is a silence.** Light with nothing to cast it ↔ no sound, and the sounds near it stop. The patch thins what's near; the light at four minutes is a hole that crosses the forecourt. Never a sound *of* the thing. Keeps "liminal not funny" and "evidence only". Risk, listed: it may read as the page glitching.
6. **Small real things as Easter eggs:** the bell line rings once for you on foot and **twice** when it rings with nobody on it (a driveway bell rings per axle: it rang for a car); the pump dings once as a gallon goes by (old pumps did); crickets stop near you and on the side the patch is on; far double thump by day (strikeable).
7. **The arrow is a rhythm:** relay clicks in bulb order, the dead third are rests. **The name is seven letters:** at dusk a letter a second, so if tuned the sign plays seven notes once a day (music option M2).
8. **The mains.** Every hum is the same electricity. H1 real 60 Hz (between B flat and B) with each device stressing different overtones; H2 same but he picks the pitch the station's power runs at; H3 a note per light (my predecessor's chord offer). Not chosen. Building it as one shared hum through per-thing filters is both true and cheap on a phone.
9. **The radio keeps real radio's hours** (hiss by day, far stations at night, never resolving). What comes in is his: R1 static only, R2 a voice you can't make out (generated, no words), R3 his music. Hard line written in: never Art Bell's real voice or a recording of the show. `elements.md` already says "the radio does not play him"; unchanged.
10. **The payphone's "something that isn't one"** = the phone box outside, heard down a wire, live at this hour. PROPOSED. The place calling itself; no voice, nobody hiding.
11. **The aisle's join, in sound:** indoors the payphone is 28 m down the aisle; outdoors it is just behind the back door. Never both at once, as with the picture.
12. **Practical:** silent until first touch (browser rule, and "place first"); on from the first touch unless turned off before; one margin switch; phone on silent stays silent (PROPOSED: don't override); quiet, limiter; must survive a phone speaker (no reliance on bass; front/back by dullness because left/right barely exists on an upright phone); at most 8 steady + 4 short sounds at once; one echo set by which of five places you're in; stops when hidden.
13. **Nothing depends on hearing** (jobs 6, 12): restated per kind; the two honest limits are named (heard-first things are noticed later; ears-adjusting has no picture).
14. **Made how:** four generated sources (mains, noise, struck, sliding tone); each slot replaceable file-for-file by his recording; takes numbered `-1 -2 -3`; mono; loops for steady sounds.

**Where `sound.md` goes against what was written before** (I edited the two concept files in place where they contradicted):

- **The canopy lamp has no hum.** `lights.md` makes it a bulb under an enamel shade; a bulb is silent. My predecessor's eleven sounds gave it "tube hum". I kept `lights.md` and gave it a faint ring, moths and the shade ticking, and said so to him in the list. If he wants a hum there, the lamp changes. Not edited in `lights.md`.
- **The cooler's compressor runs by itself** (PROPOSED), cycling 40 s on / 90 s off, as one of his things left on; the lid is still the visitor's. The concept had it as a plain switch that adds its sound. Reason: a sound in a dark room you've never entered; and the silence when it cuts out is the 15 s indoor event. Marked in the concept's lights table as PROPOSED, strikeable. Consequence: after the main, the room is not silent (compressor, clock).
- **The radio never turns itself on.** The concept's 45 s row had "the radio finds a station"; now only if the visitor turned it on, otherwise the bell line. And by my radio rule it mostly finds things at night.
- **Footsteps** as above. `00-shared.md`'s sound section is replaced by a summary pointing at `sound.md` (the "eleven sounds" table is gone; all eleven survive in the list under slot names).
- **A wall clock that ticks** (PROPOSED) and a **door bell on a spring** (from the predecessor's "Bell: the door") are new small sounds on existing elements.
- Left out on purpose and said so: sound lagging light; pitch bend.

**Edits made outside `sound.md`:** `00-shared.md` "Sound: where to begin" (rewritten as summary); `05-left-on.md` lights table (cooler, payphone rows), asking table (bell once; pump's ding), standing-still table (1–10 s row added; 15 s, 45 s, 4 min rows), "Sound, here", jobs row 6, "Choices for the owner" item 1, footsteps line in "Where this goes against"; `jobs.md` one pointer. Look-and-feel halves, `elements.md`, `lights.md`, `sketches/` untouched.

**Not checked by anyone:** the director hasn't seen the alien-as-silence or the compressor change; visual hasn't seen what "a small repeating mark where its hum would be" has to be in grain. Nothing is audible.

**The test page** is specified at the end of `sound.md` (ten sounds on the controls-test boxes, six switches, a solo list). Builder's. It must be tried on his iPhone: whether Web Audio starts on the end of the first touch, and what the silent switch does (I believe Safari mutes Web Audio on silent unless the page asks for the playback audio session; unverified here, no iOS).

**The one question sent up with the list:** "At night, should the radio almost pick up a late-night talk show: a voice you can never quite make out?"

**Queued sound questions, in the order I'd ask** (after he has heard the test page, not before):

1. The hums: as they really are, in a key, or a note per light? (Better asked by ear, with the page's switch.)
2. When you stop, one step. Right, or do you want to hear yourself walk?
3. Should the cooler already be running when you first come in?
4. Under the canopy: silent bulb and moths, or a lamp that hums?
5. The payphone: after the dial tone you hear the phone box outside. Right kind of thing?
6. Music: any, beyond what the place makes? (M0–M5.) Only once he's heard the hums.
7. Phone on silent: stay silent? (Lean yes; ask only if he trips over it.)
8. Will you record these yourself? (Assumed yes.)

## Controls: what was decided and why

**One finger turns, two fingers move, a tap goes there or uses the thing; holding does nothing.**

- **A pinch moves you; it never narrows the view.** Anchor = what is under the midpoint of the two fingers when the second lands. You travel the level line toward it: forward `D(1 − 1/s^1.5)`, back `D(1/s − 1)` capped 30 m, `D` = anchor distance held to 3–40 m, `s` = spread ratio. Stop 0.9 m short of a thing or wall; ground has no stop. Live and reversible under the fingers, no coasting. Never turns or tilts.
  - Why: moving straight toward a point keeps it at the same place left-to-right on the screen, and its size grows with the fingers. That is the photo feel, and it gets you everywhere. Multiplicative, so far is quick and near is fine.
  - Power 1.5 on the way in is a guess to cut the pinch count (road to door: 3). 1 is exactly a photo. First number to tune on his phone.
- **Rejected:** narrowing the view (can't get through the door; the screen-sized dots would re-dot); a mix; moving along the view's centre (photos zoom on the fingers); fixed distance per pinch (40 pinches to walk off and back); stepping between set spots ("walk around"); two fingers also turning (pinches are lopsided, the midpoint drifts); tilting to keep the anchor under the fingers (you'd arrive staring at your feet).
- **THE RULE (settled, section 41): the picture follows the fingers; you drag the world.** One finger right → picture right → you turn LEFT. One finger down → picture down → you look UP. Two fingers right → picture right → you step LEFT. Pinch as before. Width = 90°, height = 60°; limits 75° up, 60° down; brief carry-on. Track is exact: the thing between the fingers stays between them (≈0.6 × D per phone width). **History, do not flip again:** v1 (follow both) → "Swiping is backwards" (33), which he later called answering wrong; v2 (right→right, up→up) and v3 (right→right, down→up, the station's sense) each tried; of v3: "Left and right are still backwards I think I answered wrong earlier as is the tracking but otherwise is great" (41). Final = v1's swipe + follow-tracking. The station prototype's left–right is wrong by this rule and must change when the visual designer puts the controls in. Tilt keeps the window sense (phone right = look right) on purpose; keys move you the way the key points. Compare hashes: `#leftright=against`, `#updown=against`, `#track=against`.
- **The curve (section 42: "controls feel great now. Tracking feels a little slow and I feel like all moves could have curves… if I swipe faster it should shift more in space").** Directions confirmed; do not change them. (1) Tracking base gain ×1.5 of exact following. (2) One speed curve for turn, track, pinch: ×1 under 300 px/s (so slow = picture follows fingers exactly), linear to ×2 at 1500 px/s, capped; speed measured over the last 80 ms (event-to-event was wildly noisy and inflated slow moves; fixed). Pinch applies it to the log of the spread ratio. (3) Carry-on after a flick for all three, halving every 0.12 s, capped (60° / 100 px / ×1.4), stops at things, walls and doorways; a flick cannot cross the door. Reduce Motion: none of it. `#curve=off` to compare. Measured slow/fast/flicked: turn 43.7° / 76.7° / 137.6°; track 13.2 / 16.8 / 28.2 m; pinch 12.3 / 14.0 / 16.8 m. Timed in-page TouchEvents, not a hand. The pinch is no longer strictly reversible (fast out, slow back ends short), as with any pointer acceleration.
- **Curve eased (section 43: "Slightly slightly slightly too intense pull back a LITTLE").** About a fifth off: top gain ×2 → ×1.8; carry-on half-life 0.12 → 0.10 s; caps 60° → 50°, 100 → 80 px, ×1.4 → ×1.33. Threshold (300 px/s), top speed (1500), window (80 ms), tracking base (×1.5) unchanged. All in one marked block in `controls.md` ("THE CURVE'S NUMBERS") and one object `C` in the test page. `#curve=before` = the stronger set; `#curve=off` still there. Old → new, fast / flicked: turn 76.7° → 65.9°, 137.6° → 121.5°; track 17.1 → 15.1 m, 26.3 → 24.4 m; pinch 14.0 → 13.6 m, 17.0 → 16.3 m; slow unchanged (43.7°, 12.2 m, 12.3 m). If he says still too much, take the same step again rather than a bigger one.
- **Two-finger swipe = track sideways** (section 40: "two finger swipe should track left and right"). Fingers right → the picture goes right, you step LEFT, facing unchanged (flipped at his word, 41). Pinch or track is decided once per gesture in the first 12 px (gap change vs sideways move of the midpoint; a lopsided pinch moves its midpoint half as far as its gap, so stays a pinch); never both. Up/down with two fingers does nothing. Stops at walls, no doors. Trackpad two-finger sideways and A/D now track (they used to turn; arrows still turn). `#track=against` reverses it. CDP-tested; the flipped sense not yet back in his hand.
- **Tap:** use within 2.5 m; go within 40 m (10 m/s, 0.3–2.5 s); the one-handed way to move, and the keyboard/screen-reader backbone. Kept from the old "go to".
- **Door:** two beats. Anything that would carry you through stops 0.9 m short; the next pinch (×1.15), tap, Enter, or forward key for 0.5 s crosses, with the stroke, landing 1.5 m in. One pinch never carries through (also stops trackpad inertia). Midday: off the latch, straight through. Never backward through a door. Replaces "keep walking into it for a second".
- **Tilt (gyro):** relative, 1:1, added to swipe (one heading, both push it; a swipe is the re-centre). Slack 0.75° so tremor and drift do nothing. Frozen during a pinch. Roll ignored. iPhone: the word **tilt** in the margin is the ask (system dialog needs a tap); "no" removes the word for the visit. Android: on from the start, word is the off switch. Reduced motion: starts off.
- **Standing still:** still = not being moved, not using. Turning never counts (it never did; tilt makes that essential). Clock starts when you stop.
- **Other inputs:** mouse drag/wheel (anchored on pointer, ×1.25 a notch), trackpad pinch, keyboard arrows at 4 m/s (holding a key is fine; it was the finger he disliked), Tab/Enter/Escape, list of places unchanged. Reduced motion: pinch, tap, door are cuts.
- **Browser:** take pinch-zoom, double-tap, ctrl-wheel, pull-to-refresh, long-press on the canvas only. Leave edge-swipe back (20 px edge margin is not ours; back = outside last door), keyboard zoom, accessibility zoom, and all zoom on the list/no-3D pages. Never `user-scalable=no`.
- **Discovery:** margin words **swipe · pinch** (· **tilt**), each gone once done. Taps and drags work anyway, so nobody is stuck.

**Pinch on a real phone (section 34–35):** he tried the test page on iPhone Safari: swipe "works great l r and u d"; "pinching doesn't work yet". I could not reproduce (no iOS here). The first version drove touch from pointer events with capture and a count of fingers down. Likeliest cause: iOS Safari not delivering, or mis-ordering, the second finger's pointer events (WebKit bugs 246313, 211521, 203237 describe a swallowed second start and odd pinch ordering); not proven. Fix: touch gestures are now worked out from `e.touches` on every touch event (no counting), pointer events are mouse/pen only, Safari `gesture*` `e.scale` is a fallback pinch when the touch list shows fewer than two, the whole page refuses zoom, and `#debug` shows fingers / mode / last events for a screenshot. If it still fails, ask him for a screenshot with `#debug` while two fingers are down. Another thing to rule out then: Reduce Motion on his phone makes a pinch jump in cuts (the readout says so). He has still said nothing about how pinch feels.

**Tested how:** Playwright with emulated touches on the test page, 390×844. Sums check out (road → door in 3 pinches + 1; pump from 15 m in 2; desert loop in 8; tap, tap through the door; swipe signs). **Not a hand. Tilt untested (no sensor).** Test page omits: edge rule, mouse/keyboard hint words, standing spots, Tab.

## Where I went against the concept or the director

Listed in `05-left-on.md`, "Where this goes against the concept as written":
1. Walking is no longer a pace on touch. "Nine seconds to the door", "4 m/s", "half a minute out and back" now describe the keyboard only. Footsteps need rethinking.
2. **I removed "the view levels when you stop".** `steer-5.md` keeps it ("the list starts with the view levelling"). My reason: with swipe and tilt the view is where the hand put it; a picture that drifts isn't "like photos"; you lose the name you tilted up to read. Director may overrule.
3. "Nothing needs an interface" now has margin words and the tilt ask.
4. Looking does nothing any more.
5. Margin has a fourth item on phones.

## Light: what was decided

- One mark of you: **your shadow, from any real light** (sun, canopy lamp, lamp post, a lit window's spill, a room light you switched on). None in shade, twilight, dark. What you switch on stays on, and is what gives you a shadow indoors and at night. The owner's rule answered the director's A/B question as B-by-consequence.
- "Drawn once" (18) squared with real light: a thing's own marks are fixed; the shade and shadow on it are real.
- **Table of everything the lamp did and what does it now** is in `05-left-on.md`. Left with nothing: any sign of you in full dark; seeing unlit things (now the dark drawing's job, in the prototype); stillness showing before 10–15 s; a lit way to the first cord at night; a focus mark for keyboard in the dark.
- **Table checking every light-thing against the rule** is in `05-left-on.md`. Deliberate exceptions for the director: the alien material (patch with no lamp, the light at four minutes, one left on); lights lost past 100 m; dusk's letter-a-second; the wall clock turning the sun; star tails. Flagged for visual: "dims = smaller not fainter", light "arriving in strokes", "paper edge in shade" are drawing rules from the brush rounds and want restating.
- New PROPOSED things I added, all need a look or a yes: **the moon (settled by him, section 32: "Yes there's a moon and it's always epic… exaggerated"; phase following the real cycle is floated, not decided)** written as: up every night dusk to dawn on a full moon's real path (east, south at midnight, west), about 15× real size, bright enough for a faint shadow of you in the open, never over the station (it would break real light; his call), moonlight through the south-facing door gives the first cord a patch at night; phase options A always full / B real phase always up (my lean, build this) / C fully real (against "always epic"); look is visual's. Also: the arrow's bulbs as the strong night light on the forecourt (flashes throw your shadow toward the door and reach the floor inside, where the first cord hangs); a blank lit plastic reader board on the sign; no wall lamps; phone box dark; west pump globe lit, east dead; sunrise/sunset times at 35° N with the visitor's clock read as sun time.

## The sign (element 5), as rewritten

Neon letters in dark boxes, one per box, stacked down a pole (his diver MOTEL photo does exactly this, so neon-vs-boxes is settled); each letter painted under a double-line tube (reads by day; the glow on the box face is what reads at night); bulb arrow bolted on the other side, hooked in at the bottom; stone base PROPOSED; blank plastic board PROPOSED; starburst dropped; flicker rule kept (one letter, a blink, never in the first seconds; only inner or outer tube dead). Left out and said so: a neon picture (all three photos have one), small neon words, script. **Job 2 at night** now rests on the name being readable from 21 m at phone size in the new dark: test before promising.

## Employee of the month, and no more sheets (sections 36–39)

- **New element, his words:** a framed EMPLOYEE OF THE MONTH on the wall, a portrait of Art Bell, plaque reading "Art". Added under element 14 in `elements.md` (drawing-needs slot untouched), one line in the front room in `05-left-on.md`, one row in `lights.md` (no light of its own; lit by the counter tube). PROPOSED by me: behind the counter beside the clock and chart; heading on a card in the frame; brass plaque ART; nothing else written; dusty, off level. Portrait drawn fresh in the place's hand, never traced. Nothing built on it (the radio does not play him).
- **"Sheet" is not his word and not a plan** (37): no numbered pages; the look is judged in the prototypes; the site is for prototypes and the logic/systems. Removed "Sheet 3" and "pump sheet" from my halves and `elements.md`. Old sheet files and the visual half's "stroke sheet" (a different thing: the texture) are untouched. He also wants each element shown as an embedded 3D view he can rotate (38): the site's and visual's job; `elements.md` stays the list. Nav words: "try", "elements"; lights may fold into the elements page (unconfirmed).

## Still true from before

- The lot: sign at the road, door 16 m north of it, canopy and pumps west, bench east of door, phone box off the slab east; arrive 21 m south of the sign. Reason: where a 12 m sign's shadow falls.
- Inside bigger than outside: real 8 m front room, then a 28 m aisle (14 bays), payphone and back door at the end; the door stroke hides the join. Back/Escape = outside the last door. Links land on the road.
- World's edge: lost past ~100 m; at 130 m you're put on the far side keeping your heading; centre is the sign's foot. Ground marks must obey the join. Sounds too: nothing with a place may be audible out there (wind and crickets are placeless).
- Standing-still list: ears adjust 1–10 s (sound only, new); stars 10–15 s (night, outdoors); first small thing 15 s; 45 s; payphone 2 min; light across the forecourt 4 min. Nothing moves while looked at; each once a visit; moving or using stops everything; turning never counts.
- "Who isn't here" = Adam, squatting; out, not hiding (proposal he hasn't checked). No figure, no photo, no voice: this is why the radio's voice (R2) is generated and wordless, and why the payphone has nobody on it.
- No-3D / screen reader: the named places as a list; each says what is lit and what can be heard. The shadow has no version there.
- Jobs 1–14 world, 15–19 parked. Never rewrite `elements.md` wholesale; visual fills its slots.

## Open with the owner (one at a time; the orchestrator holds the queue in `BACKLOG.md`)

Ahead of sound in his queue: is the grain the hand; do the controls work in the station; the moon's shape (A/B/C in `lights.md`, we build B) and whether it may hang over the station; the blank board and a neon picture on the sign; his things as squatter and "out, not hiding"; brand names (he supplies). Flash-sheet vibes was never confirmed and has been overtaken by the grain reference (46). Time of day "does something": the concept answers it.

Sound: the one question above, then the queue above.

## Open with the team

- **Director:** confirm the light exceptions list (in `05-left-on.md`); rule on levelling (I, like my predecessor, keep it out); is fifteen seconds with no *visible* sign of stillness acceptable now that sound answers from second one. New: the other thing as silence; the compressor running by itself; "sound as in the real world" as a rule with one exception.
- **Visual:** the mark for a hum with sound off, and for a heard-first event, in the grain hand; the dark as a walkable drawing; the name at night from the road; a focus mark; whether the arrow's flash reads as light or lightning. The arrow's bulb order and which third are dead should be one pattern shared by the light and the clicks.
- **Builder:** the sound test page from `sound.md`; later, sound as a module in the split prototype (one shared mains source, one noise source, a voice budget, zones). Each element's file should carry its own sound slots alongside its shape and light, so "Adam adds a thing" stays one entry.

## Next

- His reaction to `sound.md` and the one question.
- The sound test page on his phone; tune reaches, levels, the settle step, ears-adjust by ear. Expect most reaches to be wrong first time.
- Then the queued sound questions, one at a time.
- Re-run `coverage-05.md` properly once lights, sign and sound are agreed (it carries a dated note only).
- Handoff "How it works" once the look is approved: from `05-left-on.md`, `00-shared.md`, `controls.md`, `lights.md`, `sound.md`.
