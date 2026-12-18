# dialkit

A trial: the station's dials shown by [DialKit](https://github.com/joshpuckett/dialkit) instead of `tools/controls/`. Off by default.

`vendor/` holds DialKit **3.0.1** (MIT, `LICENSE` beside it): `browser.global.js` (sets `window.DialKit`) and `styles.css`, copied unchanged from the npm package's `dist/vanilla/`. No bundler, no build step.

`adapter.js` takes the groups and dials the station already registers (`core/tuning.js`) and builds a DialKit panel from them. It keeps no values of its own: the old panel stays the store, so ids, each dial's `set`, the copied text, `?tune=` links and the remembered settings (`gas-station-dials`) are unchanged, and the two panels can be swapped at any time. Changes are mirrored both ways.

## Switching
- In the old panel, the footer button **try the new dials**. Remembered on this device (`gas-station-dialkit`).
- Or `?dialkit` in the address. `?dialkit=0` forgets it.
- In the new panel, "more actions" > **old dials** goes back.
With neither, nothing loads and the page is as before.

## How controls map
slider → slider · toggle → toggle (true/false) · choice → select · pad → DialKit pad · counter → action button · row of buttons → a small folder of action buttons · open groups → folders, the first unfolded · settled groups → folders inside "more". `copy` and `close` are actions at the top.

## Not carried over (DialKit has no such control)
Number formats (units), the plan drawn under a pad, group note lines, live text lines (frame rate, bench lines). DialKit's own Copy (it writes a prompt for an AI), versions row and per-folder dice are hidden by the adapter's CSS.

## Publishing
`site/build.py` must copy this folder, or the button will 404 on the live site. It also must point the one import in `core/tuning.js`, as it does for `tools/controls`. See the hand-back.
