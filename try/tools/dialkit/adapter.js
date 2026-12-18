// DIALKIT ADAPTER: shows the dials the page has already registered with tools/controls/controls.js as a DialKit panel (vendor/, DialKit 3.0.1, MIT).
// A trial, off by default. It adds no dials of its own and keeps no values of its own: the old panel stays the store (same ids, same `set`, same copy text,
// same ?tune= link, same remembered settings under its storage key), and this file only mirrors it, both ways. So the two panels can be swapped at any time.
//
//   import('./adapter.js').then(m => m.startDialKit({ panel, plan, onLeave }))
//
//   panel   the controls.js panel (createPanel's result) that holds the values
//   plan    [{ id, label, open, dials: [...] }] in the order to show, the same group and dial objects the elements declared (core/tuning.js).
//           open: true = an open question, shown as its own folder; false = settled, folded inside "more"
//   onLeave called when "old dials" is pressed, after this view is taken down
// Returns { destroy() }. The DialKit panel opens and closes with panel.open() / panel.close(); it is a sheet along the bottom of the screen.
//
// What does not carry over (DialKit has no such control): a dial's number format (units), the plan drawn under a pad, the note lines and live text lines. See README.md.

const BASE = new URL('./vendor/', import.meta.url).href;
const load = (tag, attrs) => new Promise((res, rej) => { const e = document.createElement(tag); Object.assign(e, attrs); e.onload = res; e.onerror = () => rej(new Error('could not load ' + (attrs.src || attrs.href))); document.head.appendChild(e); });
const clean = s => String(s).replace(/\./g, '\u2024').trim() || '-';

const CSS = `
.gas-dk{position:fixed;left:0;right:0;bottom:0;z-index:1000;height:var(--gas-dk-height,40vh);max-height:calc(100% - 40px);overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;touch-action:pan-y;
  background:rgba(20,19,18,.96);border-top:1px solid rgba(201,195,182,.16);padding-bottom:env(safe-area-inset-bottom,0px);box-sizing:border-box;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.gas-dk[hidden]{display:none}
.gas-dk .dialkit-root{position:static}
.gas-dk .dialkit-actions-host,.gas-dk .dialkit-versions,.gas-dk .dialkit-tool[aria-label^="Randomize"]{display:none}   /* DialKit's own Copy writes a prompt for an AI, its versions row has nothing to do here, and a stray tap on a folder's dice would scramble the picture; ours is the "copy" action */
/* DialKit folders clip with overflow:hidden, which are scroll containers that a finger or wheel cannot scroll but still catch the gesture, so the sheet would not scroll. clip clips the same and catches nothing. */
.gas-dk .dialkit-folder-content,.gas-dk .dialkit-folder-inner{overflow:clip!important}
body.dialkit-on .ctl-root[data-ctl-panel]{display:none!important}
`;

export async function startDialKit({ panel, plan, onLeave }) {
  if (!window.DialKit) { await Promise.all([load('link', { rel: 'stylesheet', href: BASE + 'styles.css' }), load('script', { src: BASE + 'browser.global.js' })]); }
  const DK = window.DialKit;
  if (!document.getElementById('gas-dk-css')) { const s = document.createElement('style'); s.id = 'gas-dk-css'; s.textContent = CSS; document.head.appendChild(s); }

  // ---- what DialKit shows for each of our controls, and how a value crosses over. entries: [{ key, path, toDial(v), fromDial(d) }]
  const entries = [], actions = new Map(), config = {};
  const unique = (obj, name) => { let n = clean(name), i = 2; while (n in obj) n = clean(name) + ' (' + i++ + ')'; return n; };
  const sheet = document.createElement('div'); sheet.className = 'gas-dk'; sheet.hidden = true; sheet.setAttribute('data-ctl-panel', ''); sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-label', 'gas station settings (DialKit)');
  // a finger on the sheet is the sheet's: the station's own gestures ignore it (they look for [data-ctl-panel]); keep the touch events from bubbling to window, as the old panel does (not the pointer events: DialKit's sliders listen for them on the window while a drag is on)
  for (const t of ['touchstart', 'touchmove', 'touchend', 'wheel', 'click', 'dblclick', 'keydown', 'gesturestart', 'gesturechange']) sheet.addEventListener(t, e => e.stopPropagation());
  document.body.appendChild(sheet);

  // top: the actions the old panel's footer had. copy and close stay in reach; reset all and the way back to the old panel are one fold down
  config[unique(config, 'copy')] = { type: 'action', label: 'copy' }; actions.set('copy', () => panel.copy());
  config[unique(config, 'close')] = { type: 'action', label: 'close' }; actions.set('close', () => panel.close());
  { const f = { _collapsed: true }; config[unique(config, 'more actions')] = f;
    f['reset all'] = { type: 'action', label: 'reset all' }; actions.set('more actions.reset all', () => panel.reset());
    f['old dials'] = { type: 'action', label: 'old dials' }; actions.set('more actions.old dials', () => leave()); }

  const more = {}; let moreHas = false, first = true;
  for (const g of plan) {
    const into = g.open ? config : more, folder = {}; if (!g.open) moreHas = true;
    const fname = unique(into, g.label || g.id); into[fname] = folder;
    if (!g.open || !first) folder._collapsed = true; if (g.open) first = false;   // the first open question is unfolded; the rest fold
    const base = g.open ? [fname] : ['more', fname];
    for (const d of g.dials) {
      const key = g.id + '.' + d.id, c = panel.control(key), kind = d.kind || 'slider';
      const name = unique(folder, d.label || d.id), path = [...base, name].join('.');
      if (kind === 'slider' && c) {
        const min = c.o.min ?? 0, max = c.o.max ?? 1, step = c.o.step || undefined;
        folder[name] = step ? [c.def, min, max, step] : [c.def, min, max]; entries.push({ key, path, toDial: v => v, fromDial: v => v });
      } else if (kind === 'toggle' && c) { folder[name] = c.def; entries.push({ key, path, toDial: v => !!v, fromDial: v => !!v }); }
      else if (kind === 'choice' && c) {   // DialKit selects hold text, ours hold any value: the option's place in the list stands in
        const opts = (d.options || []).map(x => typeof x === 'object' ? x : { value: x, label: String(x) }), at = v => String(Math.max(0, opts.findIndex(x => JSON.stringify(x.value) === JSON.stringify(v))));
        folder[name] = { type: 'select', options: opts.map((x, i) => ({ value: String(i), label: String(x.label) })), default: at(c.def) };
        entries.push({ key, path, toDial: at, fromDial: s => opts[+s]?.value });
      } else if (kind === 'pad' && c) {
        const [x0, x1] = d.x || [0, 1], [y0, y1] = d.y || [0, 1], st = d.step || undefined, ax = (lo, hi, dv) => st ? [dv, lo, hi, st] : [dv, lo, hi];
        folder[name] = { type: 'pad', x: ax(x0, x1, c.def[0]), y: ax(y0, y1, c.def[1]), labels: { x: 'across', y: 'back' } };   // positive y points up in both
        entries.push({ key, path, toDial: v => ({ x: v[0], y: v[1] }), fromDial: v => [v.x, v.y] });
      } else if (kind === 'counter' && c) { folder[name] = { type: 'action', label: d.button || 'next' }; actions.set(path, () => c.set(c.value + 1)); }
      else if (kind === 'buttons') {   // a row of actions: a small folder named for the row, so "left / right / back" still say what they move
        const sub = {}, sname = unique(folder, d.label || d.id), sbase = [...base, sname]; folder[sname] = sub;
        for (const b of d.buttons || []) { const bn = unique(sub, b.label); sub[bn] = { type: 'action', label: b.label }; actions.set([...sbase, bn].join('.'), () => b.run({ get: k => panel.control(k)?.value, set: (k, v) => panel.control(k)?.set(v) })); } }
      // 'text' lines: nothing to show them with
    }
  }
  if (moreHas) { more._collapsed = true; config[unique(config, 'more')] = more; }

  let syncing = false, alive = true;
  const root = DK.createDialRoot({ mode: 'inline', target: sheet, theme: 'dark' });
  const dial = DK.createDialKit('gas station', config, { onAction: p => { try { actions.get(p)?.(); } catch (e) { console.error(e); } } });
  const get = (o, p) => p.split('.').reduce((a, k) => a?.[k], o);
  const toNested = pairs => { const o = {}; for (const [p, v] of pairs) { const ks = p.split('.'); let t = o; ks.slice(0, -1).forEach(k => t = t[k] ||= {}); t[ks.at(-1)] = v; } return o; };
  // what the old panel already holds (remembered, or from a ?tune= link) goes in first
  syncing = true; try { dial.setValues(toNested(entries.map(e => [e.path, e.toDial(panel.control(e.key).value)]))); } finally { syncing = false; }
  // DialKit -> the old panel (its `set` runs, so the picture moves; the store saves; the copy text and link follow)
  const stopSub = dial.subscribe(vals => {
    if (syncing) return; syncing = true;
    try { for (const e of entries) { const c = panel.control(e.key), dv = get(vals, e.path); if (c && dv !== undefined) { const v = e.fromDial(dv); if (v !== undefined) c.set(v); } } } finally { syncing = false; }
  }, false);
  // the old panel -> DialKit (reset all, a pasted text, a ?tune= value, anything that changes a control from the page's side)
  const onChange = (key, v) => { if (syncing || !alive) return; const e = entries.find(x => x.key === key); if (!e) return; syncing = true; try { dial.setValue(e.path, e.toDial(v)); } finally { syncing = false; } };
  const onOpen = () => { if (alive) sheet.hidden = false; }, onClose = () => { if (alive) sheet.hidden = true; };
  panel.on('change', onChange); panel.on('open', onOpen); panel.on('close', onClose);
  document.body.classList.add('dialkit-on'); if (panel.isOpen) onOpen();

  function destroy() {
    alive = false; stopSub(); dial.destroy(); root.destroy(); sheet.remove(); document.body.classList.remove('dialkit-on');
    // the old panel has no way to take a listener off; ours do nothing once `alive` is false
  }
  function leave() { destroy(); onLeave && onLeave(); }
  return { destroy: leave, sheet, dial };
}
