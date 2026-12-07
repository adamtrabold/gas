# Site cleanup: the director's ruling

Plan: `cleanup.md` (systems designer, 2026-12-07). For §112: "lets clean up the gas page there's a bunch of extra shit in the website at this pint".
Looked at: `cleanup-station.png`, `cleanup-panel.png`, `cleanup-first-page.png`; owner.md §78, §81, §90, §105, §109 to §112; `site/now.md`; `site/build.py` `OPTION_PAGES`.

## Ruling: pass with five changes

The direction is right and it answers him: one line under the place, a short panel, a first page that is mostly the station, 90 MB gone.
The pixel-identical rule for the picture stands as written. Build it with these changes.

### 1. Settled groups go behind "more" in his panel, not to the team only

§78 ("build me some controls ... right there against the ui") and §81 ("Add controls for everything congrollable") are still standing; §112 asks for less clutter, not fewer powers. The plan's line "If he later wants a settled dial back, the team adds it to his groups" makes him ask us to touch his own tower pad or building blade. That is a step back.

- His group row shows: **your shadow · grain · more**. "more" opens the settled groups in the same panel (tower, tower firing, horizon glow, clouds, mountains, paler air far off, day light, moon, building, wind, lamps), closed by default and folded again on close.
- `group.id` keys unchanged, so his saved settings and copies keep working. The copy button still copies every group, shown or folded.
- `#team` still shows everything open, as today.

### 2. Open questions get a slot in his row, and leave it when answered

The plan freezes his panel at shadow and grain. Two things are pending that need buttons there (CLAUDE.md: options get buttons on the page):
- **the pumps** (§111, §112 "im not seeing it yet"): which pump is dark, and anything the next round offers, arrive as a "pumps" group with buttons;
- **the canopy posts** (§105, now.md: "the canopy posts taking the pillar shape, comes later as a button").

Write the rule into the plan: an open question enters his row as its own group, and moves to "more" once he answers it. The cleanup builds the row so a group can be added without reshaping it.

### 3. Keep one way to see the pumps up close

In `cleanup-station.png` the pumps are two small marks deep under the canopy. "Not seeing it yet" may be literal. Cutting the "pump" view link removes the only way he has to see them close, at the moment they are the open question.
- Cut the row as planned, but the newest news line about the pumps carries a link that opens the pump close view (a link he taps, not words he types).
- The workshop page keeps the turnable pump, as planned.
- Whether the pumps need to read from the default view is the next design job, not this one. Do not let the cleanup wait for it.

### 4. Check streetlights before cutting its page

The plan calls streetlights answered. `CONTEXT.md` §5 still lists "Are these the right lights, or do you want lamps along the road too?" as open with him, and I find no answer in owner.md after §59. The orchestrator checks; if unanswered, the page goes to workshop, not off the site. The other six cuts (distance, building, tower, near and far, night, grain) stand.

### 5. Drop the question about opening onto the station; ask about the pumps

"Clean up" is the instruction; how the site opens is the cleanup itself, a call we can make and undo. Asking him to approve our tidying spends his one question on our work.
- Build the first page as planned (title, large "the station", newest two or three news lines, workshop at the foot). Do not make the bare address open the station yet; that can follow if he never uses the first page.
- The one question stays on the live thread: the pumps, with the close-up link from change 3.

## Points that pass as written

- Cut the "the place · together · pump · slab" row; keep day · night · adjust, the fading hand words and tilt.
- Cut the globes group (§110 decided it). Cut the speed test from his view (§90); tuck the live frame-rate line and the three lines of grain explanation.
- Keep **your shadow** whole: hair and the guitar are open (§90 to §91).
- Keep all grain dials in his row.
- Footer: copy, reset all, close for him; paste and reset this to the team. (The per-group "as now" mark already tells him a group is back at default.)
- Cut the nav and the controls test page; sound test, elements, how it works, interior and sign go behind workshop.
- Trim news to the newest two or three; older items to an unpublished history file. Watch that no kept line points at the globes group.

## Likely owner objections, checked

- "Where did the tower pad go?" Answered by change 1.
- "I still can't see the pumps." Answered by change 3 for now; the design fix is the next job.
- "You asked me something I already told you to do." Answered by change 5.

Score for the plan with these changes: 9. As written: 7, for hiding dials he asked to have and losing the only close look at the open question.
