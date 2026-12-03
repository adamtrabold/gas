# Director: grain defaults-3 (owner.md 94, 95)

**Ruling: pass.** His own settings, applied as he set them. Not re-judging the look; checked only for breakage.

Looked at: `defaults-3-before/after-arrival-day.png` and `-night.png` (iPhone 14), the change in commit 1ffa841 (`core/look.js`, `core/tuning.js`, `core/printer.js` holdSharp/size).

## Picture

- **Banding:** none. Day sky brightens smoothly from top to horizon, row by row; night sky holds flat. No steps.
- **Aliasing / shimmer at the finer far speck (.7):** the speck floor (never under .9 px) still holds, so no speck goes below what the screen can draw. Far softness .4 takes the edge off each speck, which works against crawling rather than for it. Stills cannot show motion; worth one look while walking and turning, but nothing points to a fault.
- **Night legibility:** better, not worse. Tower lattice and rings, canopy edge, both globes, pumps and the far hills all read more clearly than before. The far hills now sit as a soft grey haze against the black sky: that is softness at its 40 % stop, his choice, and it reads as atmosphere, not an error.
- **Day:** finer, quieter ground; the station, tower, wire and clouds keep their edges. Nothing reads as broken.
- **Dials:** each default now shows "as now"; the sharpness dial starts on "sharpest". "Automatic" is one tap away.

## "Sharpest" by default

Acceptable: he asked for it in so many words (95, "fix whatever problem"), and the only phone number we have at full sharpness is night arrival, about 59 fps (89).

Two things not measured, to be said plainly when this goes to him, not hidden:

1. **Day, turning, walking, inside** have no number at full sharpness since the speed fixes. With no automatic step down, a slow spot will stutter instead of softening.
2. **His paste in 94 came from a 2x screen** (1.5 of 2), where the old size cap had stepped it down. The fix now holds that screen at 2: about 1.8 times the points he measured at 60 fps. On his iPhone (3x) the cap never applied, so nothing changes there.

Neither is a reason to hold this back. The one question that follows, when the time comes: run the speed test by day.
