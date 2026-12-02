# controls

A small panel of live dials for any web page. One ES module, `controls.js`, with its CSS inside it. No dependencies, no build step. It knows nothing about the page that uses it.

It is made for a phone held upright: a strip at the bottom of the screen, a third of its height, so the page above stays in view. One group of dials shows at a time, picked from the names along its top. The names wrap onto as many lines as they need, so every group can be seen at once; nothing is hidden off the edge. It works with a mouse as well.

Its first user is the gas station prototype (`design/gas-station/sketches/place/core/tuning.js`). `example.html` here is a page with two shapes and nothing else. It shows the panel working on its own.

## Ten lines

```js
import { createPanel } from './controls.js';

const panel = createPanel({ storageKey: 'my-page', urlParam: 'tune', trigger: document.querySelector('#adjust') });
const sun = panel.group('sun', { label: 'sun' });
sun.slider('size', { label: 'size', min: 10, max: 200, step: 1, value: 60, format: v => v + ' px',
  onChange: v => { el.style.width = el.style.height = v + 'px'; } });
sun.pad('at', { label: 'where', x: [0, 100], y: [0, 100], value: [70, 75], onChange: ([x, y]) => place(x, y) });
sun.toggle('show', { label: 'shown', value: true, onChange: v => { el.hidden = !v; } });
panel.on('open', () => pauseMyGestures()).on('close', () => resumeMyGestures());
```

`value` is always the page's own starting value. `onChange` fires live, on every move of a finger. If the viewer changed a dial on an earlier visit, or opened a link that carries settings, `onChange` gets that value as soon as the control is added.

## The API

**`createPanel(options)`** returns `panel`. Every option is optional:

| option | |
|---|---|
| `storageKey` | Changed values are kept on this device (localStorage) under this key and come back on the next visit. Leave it out and nothing is kept. |
| `urlParam` | Values are read from this query parameter when the page loads (`?tune=…`), and `panel.link()` writes it. A linked value wins over a remembered one. It is then saved on the device and taken out of the address, so a later reload can't bring it back over newer changes. |
| `trigger` | An element of yours that opens and closes the panel when tapped. `'float'` gives a small built-in button. `null` gives no trigger: call `open()` yourself. |
| `title` | The first line of the copied text. |
| `extra` | A function that returns a few more lines for the end of the copied text, e.g. where the viewer stood. |
| `mount` | Where the panel goes. The default is `document.body`. |
| `onOpen`, `onClose`, `onChange` | The same as `panel.on(…)`. |

**`panel.group(id, { label, note })`** returns a group. Its tab shows a dot once any of its dials has changed. `note` is a line of plain text above the dials, and `group.note(text)` changes it.

Controls. Each takes an id and `{ label, value, onChange }`, plus:

| | |
|---|---|
| `group.slider(id, { min, max, step, format })` | A track with a thumb. You can drag or tap anywhere on it, and the − and + at its ends nudge one step. A tick marks the starting value. |
| `group.pad(id, { x: [min, max], y: [min, max], step, height, draw(ctx, w, h, toPx), format })` | Places a point on a plan: tap or drag. `draw` paints your plan under the point. `toPx(x, y)` gives canvas pixels. y grows upward. |
| `group.toggle(id, { on, off })` | Two words. |
| `group.choice(id, { options: [value, …] or [{ value, label }, …] })` | One of several. |
| `group.counter(id, { button, zero })` | A whole number that a button steps up, e.g. "new pattern". `zero` is what to call 0. |
| `group.button(id, { label, onClick })`, `group.buttons(id, { label, buttons: [{ label, onClick }] })` | Actions with no value. In `buttons` the label sits on the same line as its buttons and wraps under it only when the line is too short. |
| `group.text(id, { text })` | A line of plain words between dials, e.g. to say what the next few are about. Returns `{ text(words) }` to change it; empty words hide the line. Not a value: it is never saved or copied. |

Every value has a key, `group.control` (for example `sun.size`).

Any control also takes **`write(value) -> text`** and **`read(text) -> value`**: its own wording for the copied text, so a person reads it the way the panel shows it (`tower.at = 25 left, 25 back` rather than `-14, 73`). `read` turns that wording back into a value when it is pasted; return `undefined` if it can't. Plain numbers and lists are still read as before, so text copied before a control had a wording still loads. The link (`?tune=`) and the device's memory always keep plain numbers.

| | |
|---|---|
| `panel.get()` | Every value, `{ key: value }`. |
| `panel.changed()` | Only the values that differ from their starting value. |
| `panel.set({ key: value }, { reset })` | Sets those values. With `reset: true`, everything else goes back to its start. |
| `panel.reset()`, `group.reset()` | Back to the starting values: all of them, or one group's. |
| `panel.toText()` | The copied text. |
| `panel.fromText(text)` | Reads settings back from that text or from a link. Returns how many it found. |
| `panel.link()` | The page's address with the changed values in it. |
| `panel.copy()` | Puts `toText()` on the clipboard. |
| `panel.paste(text?)` | Reads the clipboard. If that fails, it asks for the text to be pasted in. |
| `panel.open()`, `close()`, `toggle()`, `isOpen` | |
| `panel.show(groupId)` | Opens that group's tab. |
| `panel.on('open' \| 'close' \| 'change', fn)` | Events. `change` gets `(key, value)`. |
| `panel.owns(target)` | True if an event target is inside the panel. |
| `panel.control(key)` | One control: `.value`, `.set(v)`, `.reset()`, `.changed()`. |

The panel's own footer has: **copy · paste · reset this** (the group that is open) **· reset all · close**. You can also tap a dial's value to put that one dial back.

## Gestures

While the panel is closed it isn't in the page at all (`hidden`), so it can't take a finger. While it is open, touches, pointers, wheel and keys that start on it stop there: they never reach listeners on `window` or `document` that wait for them to bubble up.

A host that listens in the capture phase must ignore events on the panel. A host that cancels `touchmove` on the whole document must also skip the panel, or the panel's list can't scroll:

```js
document.addEventListener('touchmove', e => { if (!panel.owns(e.target)) e.preventDefault(); }, { passive: false, capture: true });
```

Sliders and the pad use pointer events with pointer capture and `touch-action: none`. The list of dials scrolls up and down (`pan-y`). The group names don't scroll: they wrap.

## Theming

Everything is a CSS custom property on `.ctl-root`. The defaults are neutral (light ground, system font). Override them from the host with a selector that is more specific, because the tool's own style goes into the page after yours:

```css
body .ctl-root {
  --ctl-bg: rgba(20,19,18,.94); --ctl-fg: #d8d2c4; --ctl-dim: #8d877b; --ctl-accent: #d8d2c4;
  --ctl-line: rgba(201,195,182,.16); --ctl-track: rgba(201,195,182,.28);
  --ctl-font: "Courier New", monospace; --ctl-size: 12px; --ctl-height: 36vh; --ctl-pad: 16px;
  --ctl-tab-gap: 5px;   /* space each side of a group name; make it smaller to fit more names on a line */
  --ctl-tab-space: 12px; /* a clear gap between one group name and the next, apart from the changed-dot */
  --ctl-tab-size: 11px; /* the group names' type size (the panel's own size if not set) */
}
```

## The settings as text

`copy` writes only what changed, one line each, then a link that carries the same values:

```
gas station settings
tower.at = 15, 52
grain.near-size = 1.35

link: https://…/?tune=tower.at%3A15%2C52%3Bgrain.near-size%3A1.35
```

Lists are written `a, b`; on and off are `true` and `false`. `fromText` reads any text that holds `key = value` lines, and ignores lines without a `group.control` key, so the text can be pasted back with a greeting round it. It also reads a link on its own. Values outside a dial's range are clamped. Keys it doesn't know are skipped.

## Cost

Nothing per frame. The panel draws only while it is open and only when a value changes. Each value change costs one `onChange` call, and what that costs is up to the host. Saving to the device waits a quarter of a second after the last change.
