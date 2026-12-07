# Site cleanup: the plan

For owner.md §112: "lets clean up the gas page there's a bunch of extra shit in the website at this pint". Plan only; nothing is built yet.
Written by the systems designer, 2026-12-07, from the build of that day (`python3 site/build.py`, served locally, iPhone 14 in Playwright).

Pictures: `cleanup-station.png` (the station by day, the three lines of words at the foot), `cleanup-station-night.png`,
`cleanup-panel.png` (adjust open, eleven groups by day), `cleanup-first-page.png` (the first page).

## The idea

The station page holds the place and one line under it: **day · night · adjust**. The words that teach the hands stay, because
they fade as he uses them. Inside adjust, he sees only what is still his to decide: **your shadow** and **grain**, plus copy, reset
all and close. Everything settled leaves his view.

The team keeps all of it. The other dials, the speed test, the old views and looks stay in the code and open behind the team's
own address words (`#team`, `?still`, `-fps`, `#view-pump`), which he never has to see or type.

The first page opens on the station: a large "the station" link, then the last two or three lines of news and the one question.
The older news moves to a history file in the repo, unpublished. Elements, how it works, the test pages and the open option pages
go behind one quiet **workshop** link at the foot. The option pages he has already answered leave the site (they stay in the repo).
That also takes the published site from about 96 MB to under 10 MB: the answered option pages carry 90 MB of pictures.

How "workshop" works: a page of plain links, no address words. If he later wants a settled dial back, the team adds it to his
groups; we do not ask him to dig for it.

PROPOSED throughout. The director looks before it ships, since it changes what he sees on arrival (the picture itself is untouched:
with nothing changed, stills day and night must match before and after, pixel for pixel).

## One question for him

Should the site open straight onto the station, with everything else behind one small "workshop" link?

## Everything a visitor sees, and what happens to it

### Station page (try/), the line of words at the foot

| Item | Call | Why |
|---|---|---|
| the place · together · pump · slab | **cut** the row | Old study views; "the place" is the default. Views stay by address for the team and the elements page |
| day · night | **keep** | The two hours he judges in |
| adjust | **keep** | His way in to the open questions and the copy button |
| swipe to look · pinch to move · tap to go | **keep** | Fades as each is done; a first-time visitor needs it |
| tilt | **keep** | Shows only on phones that can; approved control |
| brush · cut · dot, short/tall, drawn once/lit (#team only) | keep, team only | Already hidden from him |
| frame-rate readout (`-fps`), controls readout (`debug`) | keep, team only | Already hidden |

### Adjust panel: groups (by day; night adds lamps, tower firing, moon)

| Group | Dials | Call | Why |
|---|---|---|---|
| your shadow | hair, on your back (guitar), how full, how tall | **keep** | Open: §90–91, no pick yet |
| grain | sharpness, specks running together, blotches, far and near speck size and softness, far begins at | **keep** the dials | §95 made his values the default, but grain has been his most-tuned thing; stays reachable |
| grain: the live line (sharpness, frames a second) and the three lines of explanation | | **tuck** (team) | Measurement text, not a choice |
| grain: speed test ("measure, about 30 s", stop) | | **cut** from his view | §90: "pause on speed improvements"; keep behind `-fps` for the team |
| globes | where, how big, building and canopy heights, how many burn | **cut** | §110: no globes on the building or canopy. Pump globes have no dials |
| tower | the dot pad, nudge, "make it go now" | **tuck** | §109: "The tower is good" |
| tower firing (night) | how often, rings, bolt | **tuck** | Settled since §84 |
| horizon glow, clouds, mountains | brightness, height, amount, drift, pattern, night tones | **tuck** | Settled §75, §77 |
| paler air far off, day light, moon | starts at, how pale, sun and shade, stars, moon size | **tuck** | Settled §71, §77, §85 |
| building | the angled shape and its edge: how pale | **tuck** | §103: "looks good" |
| wind | brush, tumbleweeds, "send one now" | **tuck** | No open question |
| lamps (night) | glow, canopy lamp, yard light, "make it fail now" | **tuck** | No open question |
| footer: copy, reset all, close | | **keep** | Copy is how his settings come back |
| footer: paste, reset this | | **tuck** | Team tools; one fewer row of words |

### First page (index)

| Item | Call | Why |
|---|---|---|
| title and "the prototypes, and how the place works" | keep the title, **cut** the line | Says nothing he needs |
| nav: try · elements · how it works · options | **cut** the nav | One page; the rest is under workshop |
| Latest (now.md, about 25 items) | **trim** to the newest two or three and the one question | The old items repeat and contradict (globes on the building, then off) |
| The station, with place/pump/slab/together × day/night links | keep "the station", **cut** the view links | Same reason as the row on the station |
| The new controls (test page) | **cut** from the site | Controls are settled and built into the station |
| The sound test page | **tuck** (workshop) | Sound is still open, not on the station |
| elements (with the turnable pump, slab, canopy) | **tuck** (workshop) | Team reference |
| how it works: the concept, moving and looking, the shared place, sound, how it's built | **tuck** (workshop) | Team reference |
| options: interior plans, the sign | **tuck** (workshop) | Still open (§51, §54–63) |
| options: the distance, the building, the radio tower, streetlights, near and far, the night, the grain | **cut** from the site | All answered; 90 MB of pictures |
| walk/ (old address, sends to try/) | keep | Invisible; old links still land |

## For the builder later (not now)

- The panel's groups are gathered in `core/tuning.js`; "his" groups can be a short list there, the rest shown only with `#team`
  or a "more" button. Keys (`group.id`) must not change, or his saved settings and copies break.
- The first page and its nav are `site/build.py` (`OPTION_PAGES`, the test pages, `WORDS`) and `site/app.html`.
- The station's line of words is `index.html` `#note`, with links written in `core/routes.js`.
