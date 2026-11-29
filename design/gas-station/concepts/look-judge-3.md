# Look judge 3 — design director: the place in grain

A check before the owner is asked anything. Not a score. After `owner.md` 44 to 46. I am the fourth director.

## Verdict: fix first. One setting and five small things, then ask.

The direction is right and the day is close. But the grain as it opens is not yet his grain, and at night he would say "too gritty" a second time. The good news: the grain he asked for is already in the file, one setting away. I saw it.

## How I checked

- The designer's `env-*` and `night-before-*` / `night-after-*` stills, beside his three phone screenshots and his DKNG pictures.
- The prototype myself, Playwright iPhone 14 descriptor, nothing overridden: canvas 1170 × 1992, drawn at 3, confirmed. `#place` day and night from nine stands each (arrival, turned round, along the road both ways, at the pumps, beside a pump, the building's corner and window, looking down at the ground, 45 m back, the moon), the three viewers, and `#together-dots-night` for comparison. Two passes, one while the designer was still writing up and one after; no route failed.
- His DKNG screenshots scaled to the same phone width and laid beside our frames at true pixels. This is the comparison that decides it.
- Limits: headless, software rendering, stills only. The live link loads and shows its foot links, but I could not capture a moving frame. Nothing here was seen in motion. Frame rate unknown.

## Against his words

| His words | Found |
|---|---|
| "Subtle and nice… how DKNG does their grain" | **Not yet.** Beside his pictures at the same size, DKNG's grain is too fine to count: you see smooth tone inside hard shapes, with a tooth. Ours is counted at a glance. Up close each grain is a squiggle, a little worm about 3 by 10 phone pixels, not a speck. It is the coarse grain from the Mezzo preview, used for everything |
| "Dark dots… a little too gritty" | **He would say it again at night.** Open moonlit ground is printed near half tone, which is where any two-value grain is busiest, and it fills the lower half of the screen from his feet to the horizon. It reads as television static, not as a dark field |
| "Inconsistent distracting edges" | **Gone.** No outline anywhere. The window and the building's corner are two tones meeting, and they read. This is fixed and is the clearest win |
| "They moire bad" | **Gone.** No rings, no rows, no seam where the pattern changes scale, at density 3, in any frame I took |
| "Moon dots are way too large" | **Fixed in kind.** A paper disc with a soft glow and small stars. The glow is made of the same worms, and the seas are cut like a jigsaw piece |
| "It should just be darker" | Yes. Dark sky, a lamp's pool, a moonlit wall. Night is night |
| No outlines, flat hard-edged shapes | Yes |
| A coarser grain only where a material wants it | No. One grain for everything, and it is the coarse one |

## What I saw that settles it

The file takes `?gpx=1`: one grain point to one phone pixel instead of two. With it, the pumps under the canopy by day are the first frame of this project I would put next to his black car and his oranges: smooth tone on the wall, a hard shadow edge, the pump's roundness carried by grain you feel more than see. The moon with `gpx=1` and a softer threshold (`gsoft=.25`) is "subtle and nice".

It is not a drop-in: at `gpx=1` the tones drift lighter (the night sky goes mid grey), so the tone correction has to be re-set for it. That is the fix, and it is small.

## Fix first (in order; each is something he'd catch in a glance)

1. **Make the tone grain one phone pixel (the `gpx=1` look), with the tones re-set so night is as dark as it is now.**
2. **Keep today's larger grain only as the coarse one, on the road and the open dirt, so there are two sizes as in his reference.**
3. **Take night's open ground well away from half tone, toward dark, so the lit things are the light part of the picture and the lower half of the screen is quiet.**
4. **Nothing in smooth grey: the boulders and the sunlit side of the poles are soft pale 3D shapes with no grain and look unfinished.**
5. **The mesa behind the station is as dark as the station by day and a black block joined to it at night; far things go paler by day and never touch the station as its darkest shape at night.**
6. **By day the link opens with a thick black wire across the top of the sky and the bottom third blank; move the stand or the wire, and let the poles' and wires' real shadows fall across the foreground.**

I'll look at four stills after (arrival day, arrival night, the pumps by day, the moon). No full re-check.

**Not fix-first** (tell him in half a sentence, don't fix now): the building is a blank box and the sign is hidden; scrub is still the old black tufts; clouds are faint; the moon's seas are placeholders; the canopy's underside has blotches and its top edge a streaky band; the building's corner disappears where both faces are in shade.

## The designer's two calls

**1. Grain fixed to the paper, not to the world: accepted, with a condition, and it is the second question to him.**
- For a grain this fine it is the right choice. Fine grain stuck to moving surfaces is re-sampled every frame and sparkles; grain on the paper is the tooth of the print, which is what his reference is (a texture laid over flat shapes). At one pixel it should read as paper, not as a layer sliding over the world.
- The history matters only for marks you can see one by one. The first prototype swam because its marks were large. So the condition: **anything large enough to count belongs to the world.** Wear, stains, cracks, shadows and form already are. The coarse grain (fix 2) must be too, or it will swim on the road as he walks, and that he has already rejected once.
- 28 % of points flipping per step is not the number that matters; the tone holding steady is. But only his eye in motion says so. Ask it second, plainly.

**2. The world as a 258 m square that joins itself: accepted.**
- Walk east long enough and the station comes up again ahead. That is the liminal place he described, and it costs nothing. Better than an edge.
- Conditions: nothing pops at the join (unchecked; check it), and the station is fully lost before it reappears (lost by 110 m of 258 m: it is). The far range and mesas must not repeat with it.
- Not a question for him now. One line in "how it works". He'll say if he minds.

Also asked: poles across the road, fence on the station's side, is fine. No outlines at all is right; the Kirby line does not come back until he asks for it.

## The one question (after the fixes)

> The whole place is redrawn in fine grain, like the DKNG pictures you sent, with the desert round it. Open the link, look around, then tap "night". Is this the grain you meant? (The building's front and the sign aren't redrawn yet.)

**Then, one at a time:**
1. Walk around. Does the grain sit still like paper, or does it crawl? And is it smooth?
2. Night: dark enough, or too dark to find your way?
3. The moon: always full, or tonight's real shape? Does it stay low?
4. Do the controls work in the station itself?

## The picture he stands in

- **Works:** a horizon all the way round; a far range; the road with poles running to a vanishing point (the east view is the best composition in the place); stars; the lamp's pool at night; black yucca shapes against paper.
- **Missing at a glance:** depth in the ground. By day it is blank paper to the horizon; at night one even tone. Neither gets lighter or darker with distance, so the land is a wall, not a plain. His night reference grades the land toward the horizon.
- **Missing at a glance:** the moon in the first night frame. It is behind your left shoulder at arrival. "Always epic" wants it found without being told to turn. Rising behind the station, with the canopy lamp's pool under it, is the frame. Real light still holds; it is only the test's fixed hour.

## What to build next (after the question goes)

1. **Station front in grain** (walls with tones that separate the faces, door, windows, garage door, wall lamps). It is the blank box in the middle of every frame.
2. **Ground with depth, and the foreground**: tone grading to the horizon, shadows of poles and wires, scrub and boulders as designed shapes in grain with shadows, clouds that read.
3. **Night's test hour moved** so the moon is in the arrival frame.
4. **The split into modules and the fps readout** (builder; unblocked once fixes 1 to 3 land, since they touch the same lines).
5. **The sign.**
6. **Grain in motion**: act on his answer; if it crawls, the coarse grain goes to the world first.

## For the next director

Private placing. Day: 8 as it opens; 8.5 to 9 at the pumps with the one-pixel grain. Night: 6.5 as it opens (the drawing is right, the grain is loud); about 8 with fixes 1 and 3. Nothing is a 9 and nothing goes to him as finished.
