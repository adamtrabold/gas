// CONTROLS: a small panel of live dials you can drop into any web page. Plain ES module, no dependencies, no build step. README.md says how to use it.
//
//   import { createPanel } from './controls.js';
//   const panel = createPanel({ storageKey: 'my-page', urlParam: 'tune', trigger: document.querySelector('#adjust') });
//   const g = panel.group('box', { label: 'box' });
//   g.slider('size', { label: 'size', min: 10, max: 200, step: 1, value: 80, onChange: v => (box.style.width = v + 'px') });
//
// Every value has an id, `group.control` ("box.size"). The panel keeps every value, tells you when one changes (live, while a finger is dragging),
// remembers changed ones on this device, writes them as a few lines of plain text to copy, reads such text (or a link carrying it) back, and resets.
// It never imports anything from the page that uses it. It draws only while open, and costs nothing while closed.

const CSS = `
.ctl-root{--ctl-bg:rgba(250,250,248,.96);--ctl-fg:#1b1b1b;--ctl-dim:#77736b;--ctl-accent:#1b1b1b;--ctl-line:rgba(0,0,0,.14);--ctl-track:rgba(0,0,0,.18);--ctl-font:system-ui,sans-serif;--ctl-size:13px;--ctl-height:38vh;--ctl-pad:16px;
  position:fixed;left:0;right:0;bottom:0;z-index:1000;height:var(--ctl-height);max-height:calc(100% - 40px);display:flex;flex-direction:column;background:var(--ctl-bg);color:var(--ctl-fg);font:var(--ctl-size)/1.35 var(--ctl-font);
  border-top:1px solid var(--ctl-line);padding-bottom:env(safe-area-inset-bottom,0px);box-sizing:border-box;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
.ctl-root[hidden]{display:none}
.ctl-root *{box-sizing:border-box}
:where(.ctl-root) button{all:unset;cursor:pointer;touch-action:manipulation;color:inherit;font:inherit}   
:where(.ctl-root) button:focus-visible,.ctl-track:focus-visible,.ctl-pad:focus-visible{outline:1px dashed var(--ctl-accent);outline-offset:2px}
.ctl-tabs{display:flex;flex-wrap:wrap;gap:0 var(--ctl-tab-space,12px);flex:none;padding:3px calc(var(--ctl-pad) - var(--ctl-tab-gap,5px)) 3px;border-bottom:1px solid var(--ctl-line)}
.ctl-tab{flex:none;padding:6px var(--ctl-tab-gap,5px) 6px;color:var(--ctl-dim);white-space:nowrap;font-size:var(--ctl-tab-size,inherit)}
.ctl-tab.on{color:var(--ctl-fg);text-decoration:underline;text-underline-offset:4px}
.ctl-tab.changed::after,.ctl-label.changed::before{content:"";display:inline-block;width:5px;height:5px;border-radius:50%;background:var(--ctl-accent);vertical-align:middle}
.ctl-tab.changed::after{margin-left:4px}
.ctl-label.changed::before{margin-right:6px}
.ctl-body{flex:1;overflow-y:auto;overflow-x:hidden;padding:4px var(--ctl-pad) 6px;touch-action:pan-y;overscroll-behavior:contain}
.ctl-note{color:var(--ctl-dim);padding:8px 0 2px}
.ctl-row{padding:6px 0 2px}
.ctl-head{display:flex;justify-content:space-between;align-items:baseline;gap:8px;min-height:20px}
.ctl-label{flex:1;min-width:0}
.ctl-value{flex:none;max-width:62%;overflow:hidden;text-overflow:ellipsis;color:var(--ctl-dim);font-variant-numeric:tabular-nums;white-space:nowrap}
.ctl-value.changed{color:var(--ctl-fg)}
.ctl-line{display:flex;align-items:center;gap:6px}
.ctl-step{flex:none;width:34px;height:40px;display:flex;align-items:center;justify-content:center;color:var(--ctl-dim);font-size:18px}
.ctl-track{position:relative;flex:1;height:40px;touch-action:none;cursor:pointer}
.ctl-track::before{content:"";position:absolute;left:0;right:0;top:19px;height:2px;background:var(--ctl-track)}
.ctl-fill{position:absolute;top:19px;height:2px;background:var(--ctl-accent)}
.ctl-tick{position:absolute;top:13px;width:1px;height:14px;background:var(--ctl-dim);margin-left:-.5px}
.ctl-thumb{position:absolute;top:8px;width:24px;height:24px;margin-left:-12px;border-radius:50%;background:var(--ctl-bg);border:2px solid var(--ctl-accent)}
.ctl-choices{display:flex;flex-wrap:wrap;gap:0 14px}
.ctl-choice{padding:9px 0;color:var(--ctl-dim)}
.ctl-choice.on{color:var(--ctl-fg);text-decoration:underline;text-underline-offset:4px}
.ctl-act{padding:9px 0;text-decoration:underline;text-underline-offset:4px}
.ctl-acts{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 14px;padding-top:2px}
.ctl-acts>.ctl-act{padding:7px 0}
.ctl-acts>.ctl-act-label{flex:none}
.ctl-pad{position:relative;width:100%;height:150px;margin-top:6px;border:1px solid var(--ctl-line);touch-action:none;cursor:crosshair}
.ctl-pad canvas{position:absolute;inset:0;width:100%;height:100%}
.ctl-foot{flex:none;display:flex;gap:2px 16px;flex-wrap:wrap;align-items:center;padding:2px var(--ctl-pad);border-top:1px solid var(--ctl-line)}
.ctl-foot button{padding:9px 0}
.ctl-foot .ctl-close{margin-left:auto}
.ctl-toast{position:absolute;left:var(--ctl-pad);right:var(--ctl-pad);bottom:calc(100% + 8px);padding:8px 10px;background:var(--ctl-bg);border:1px solid var(--ctl-line);pointer-events:none;opacity:0;transition:opacity .3s}
.ctl-toast.on{opacity:1}
.ctl-float{position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:999;padding:10px 14px;background:var(--ctl-bg,#fff);border:1px solid rgba(0,0,0,.2);font:13px system-ui,sans-serif;cursor:pointer}
`;
let cssIn = false;
const injectCss = () => { if (cssIn || typeof document === 'undefined') return; cssIn = true; const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); };
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const same = (a, b) => Array.isArray(a) ? Array.isArray(b) && a.length === b.length && a.every((x, i) => same(x, b[i])) : a === b;
const decimals = s => { const t = String(s); return t.includes('.') ? t.split('.')[1].length : 0; };
const roundTo = (v, step, min = 0) => { if (!step) return v; const r = Math.round((v - min) / step) * step + min; return +r.toFixed(Math.min(6, decimals(step) + decimals(min))); };

// ---- the settings as text: one line per value, `group.control = value`. Arrays are "a, b". A control may give its own wording (`write`) and read it back (`read`). Lines without "=" are ignored, so a heading or a link can sit in it.
function writeLines(vals, words) { return Object.entries(vals).map(([k, v]) => `${k} = ${(words && words(k, v)) ?? (Array.isArray(v) ? v.join(', ') : v)}`).join('\n'); }   // words(key, value): a control's own wording, if it has one
function parseValue(s) { s = s.trim(); if (s === 'true' || s === 'on') return true; if (s === 'false' || s === 'off') return false; if (/^-?[\d.]+(\s*,\s*-?[\d.]+)+$/.test(s)) return s.split(',').map(Number); if (/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return +s; return s; }
export function parseText(text) {   // -> { id: value }. Reads the lines this panel writes, and also the compact form a link carries (`a.b:1;c.d:2,3`)
  const out = {}; if (!text) return out; let t = String(text);
  const m = t.match(/[?&#]([\w-]+)=([^&#\s]+)/g); if (m && !/\n/.test(t.trim())) { for (const p of m) { try { Object.assign(out, parseCompact(decodeURIComponent(p.split('=').slice(1).join('=')))); } catch (_) { } } return out; }
  for (const line of t.split(/\r?\n/)) { const q = line.match(/^\s*([\w-]+\.[\w.-]+)\s*[=:]\s*(.+?)\s*$/); if (q) out[q[1]] = parseValue(q[2]); }
  return out; }
function writeCompact(vals) { return Object.entries(vals).map(([k, v]) => `${k}:${Array.isArray(v) ? v.join(',') : v}`).join(';'); }
function parseCompact(s) { const out = {}; for (const part of s.split(';')) { const i = part.indexOf(':'); if (i > 0) out[part.slice(0, i)] = parseValue(part.slice(i + 1)); } return out; }

// createPanel(options) -> panel. Options (all optional):
//   storageKey  remember changed values on this device under this key (localStorage). Without it nothing is remembered
//   urlParam    read values from this query parameter (?tune=...) at load, and use it in panel.link(). The address wins over what is remembered
//   trigger     an element that opens and closes the panel when tapped (yours, styled your way); 'float' for a small built-in button; null for none (call open())
//   triggerLabel  the built-in button's word ('adjust')
//   title       the first line of the copied text
//   mount       where the panel goes (document.body)
//   extra       a function returning a few more lines for the end of the copied text (where the viewer stood, say). Lines without "group.id =" are never read back
//   onOpen, onClose, onChange   the same as panel.on('open' | 'close' | 'change', fn)
export function createPanel(opt = {}) {
  injectCss();
  const groups = [], ctls = new Map(), ev = { open: [], close: [], change: [] }, store = opt.storageKey;
  let isOpen = false, active = null, saveT = 0, toastT = 0;
  // what to start from: the address (if asked), else what this device remembered
  let start = {}; try { if (store) start = JSON.parse(localStorage.getItem(store) || '{}') || {}; } catch (_) { start = {}; }
  if (opt.urlParam && typeof location !== 'undefined') { const q = new URLSearchParams(location.search).get(opt.urlParam); if (q != null) { try { start = parseCompact(q); } catch (_) { }
    // the linked values become this device's own, and leave the address, so a later reload (or a link the page itself makes) does not bring the old ones back over newer changes
    try { if (store) localStorage.setItem(store, JSON.stringify(start)); const u = new URL(location.href); u.searchParams.delete(opt.urlParam); history.replaceState(history.state, '', u.href); } catch (_) { } } }

  const root = el('div', 'ctl-root'); root.hidden = true; root.setAttribute('data-ctl-panel', ''); root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', opt.title || 'controls');
  const tabs = el('div', 'ctl-tabs'), body = el('div', 'ctl-body'), foot = el('div', 'ctl-foot'), toast = el('div', 'ctl-toast');
  root.append(tabs, body, foot, toast);
  // the host's own gestures must not see a finger that is on the panel: stop them here (bubbling); a host listening in the capture phase asks panel.owns(e.target)
  for (const t of ['touchstart', 'touchmove', 'touchend', 'pointerdown', 'pointermove', 'pointerup', 'wheel', 'click', 'dblclick', 'keydown', 'gesturestart', 'gesturechange']) root.addEventListener(t, e => e.stopPropagation());
  (opt.mount || document.body).appendChild(root);
  const fb = (label, fn, cls) => { const b = el('button', cls, label); b.type = 'button'; b.addEventListener('click', fn); return b; };
  foot.append(fb('copy', () => panel.copy()), fb('paste', () => panel.paste()), fb('reset this', () => active && active.reset()), fb('reset all', () => panel.reset()), fb('close', () => panel.close(), 'ctl-close'));

  function emit(name, ...a) { for (const f of ev[name]) { try { f(...a); } catch (e) { console.error(e); } } }
  function saveNow() { clearTimeout(saveT); saveT = 0; if (!store) return; try { const c = panel.changed(); if (Object.keys(c).length) localStorage.setItem(store, JSON.stringify(c)); else localStorage.removeItem(store); } catch (_) { } }
  function saveSoon() { if (!store) return; clearTimeout(saveT); saveT = setTimeout(saveNow, 250); }
  addEventListener('pagehide', () => { if (saveT) saveNow(); }); document.addEventListener('visibilitychange', () => { if (document.hidden && saveT) saveNow(); });
  function say(msg) { toast.textContent = msg; toast.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('on'), 2200); }
  function markTabs() { for (const g of groups) g.tab.classList.toggle('changed', g.controls.some(c => c.changed())); }
  function show(g) { active = g; for (const x of groups) { x.tab.classList.toggle('on', x === g); x.box.hidden = x !== g; } if (g) { body.scrollTop = 0; g.refresh(); } }

  // ---- a control: the part every kind shares. kind-specific drawing is in `draw` (makes the row) and `paint` (shows the value)
  function control(g, id, o, kind, draw, paint, norm) {
    const key = g.id + '.' + id; if (ctls.has(key)) throw new Error('two controls are called ' + key);
    const c = { key, id, kind, group: g, def: o.value, value: o.value, o, row: null };
    c.changed = () => !same(c.value, c.def);
    c.set = (v, silent) => { if (typeof v === 'string' && o.read) { try { v = o.read(v); } catch (_) { v = undefined; } } v = norm(v); if (v === undefined || same(v, c.value)) return; c.value = v; if (isOpen && g === active) paint(c); markTabs(); if (!silent) { if (o.onChange) { try { o.onChange(v, c); } catch (e) { console.error(e); } } emit('change', key, v); saveSoon(); } };
    c.reset = () => c.set(c.def);
    c.paint = () => paint(c);
    c.row = draw(c); g.box.appendChild(c.row); g.controls.push(c); ctls.set(key, c);
    if (key in start) { let v = start[key]; if (typeof v === 'string' && o.read) { try { v = o.read(v); } catch (_) { v = undefined; } } v = norm(v); if (v !== undefined && !same(v, c.def)) { c.value = v; if (o.onChange) { try { o.onChange(v, c); } catch (e) { console.error(e); } } } }   // a remembered or linked value: given to the page at once
    markTabs(); return c;
  }
  const head = (c, valueText) => { const h = el('div', 'ctl-head'), l = el('span', 'ctl-label', c.o.label || c.id), v = el('button', 'ctl-value'); v.type = 'button'; v.title = 'tap to put it back'; v.addEventListener('click', () => c.reset()); h.append(l, v); c.labelEl = l; c.valueEl = v; return h; };
  const markRow = c => { c.labelEl.classList.toggle('changed', c.changed()); c.valueEl.classList.toggle('changed', c.changed()); };

  // drag on an element: fn(fractionX, fractionY) while the finger or mouse is down
  function drag(target, fn) {
    let id = null; const at = e => { const r = target.getBoundingClientRect(); fn(clamp((e.clientX - r.left) / r.width, 0, 1), clamp((e.clientY - r.top) / r.height, 0, 1)); };
    target.addEventListener('pointerdown', e => { if (id !== null) return; id = e.pointerId; try { target.setPointerCapture(id); } catch (_) { } at(e); e.preventDefault(); });
    target.addEventListener('pointermove', e => { if (e.pointerId === id) { at(e); e.preventDefault(); } });
    const up = e => { if (e.pointerId === id) id = null; }; target.addEventListener('pointerup', up); target.addEventListener('pointercancel', up);
  }

  function makeGroup(id, o = {}) {
    const g = { id, label: o.label || id, controls: [], box: el('div'), tab: el('button', 'ctl-tab', o.label || id) };
    g.box.hidden = true; body.appendChild(g.box); g.tab.type = 'button'; g.tab.addEventListener('click', () => show(g)); tabs.appendChild(g.tab);
    const noteEl = el('div', 'ctl-note'); noteEl.hidden = !o.note; noteEl.textContent = o.note || ''; g.box.appendChild(noteEl);
    g.note = text => { noteEl.textContent = text || ''; noteEl.hidden = !text; return g; };
    g.refresh = () => { for (const c of g.controls) c.paint(); };
    g.reset = () => { for (const c of g.controls) c.reset(); };
    g.changed = () => g.controls.some(c => c.changed());

    // slider: { label, min, max, step, value, format(v) -> text, onChange(v) }
    g.slider = (cid, s) => {
      const min = s.min ?? 0, max = s.max ?? 1, step = s.step ?? 0, fmt = s.format || (v => String(v));
      const norm = v => { v = +v; return Number.isFinite(v) ? roundTo(clamp(v, min, max), step, min) : undefined; };
      return control(g, cid, { ...s, value: norm(s.value ?? min) }, 'slider', c => {
        const row = el('div', 'ctl-row'), line = el('div', 'ctl-line'), tr = el('div', 'ctl-track'), fill = el('div', 'ctl-fill'), tick = el('div', 'ctl-tick'), th = el('div', 'ctl-thumb');
        tr.tabIndex = 0; tr.setAttribute('role', 'slider'); tr.setAttribute('aria-label', s.label || cid); tr.append(fill, tick, th);
        const nudge = d => c.set(c.value + d * (step || (max - min) / 100));
        line.append(fb('−', () => nudge(-1), 'ctl-step'), tr, fb('+', () => nudge(1), 'ctl-step'));
        drag(tr, fx => c.set(min + fx * (max - min)));
        tr.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key]; if (d) { nudge(d * (e.shiftKey ? 10 : 1)); e.preventDefault(); } });
        Object.assign(c, { fill, tick, th, tr }); row.append(head(c), line); return row;
      }, c => { const f = x => ((x - min) / (max - min) * 100) + '%', lo = Math.min(c.value, c.def), hi = Math.max(c.value, c.def);
        c.th.style.left = f(c.value); c.tick.style.left = f(c.def); c.fill.style.left = f(lo); c.fill.style.width = ((hi - lo) / (max - min) * 100) + '%'; c.valueEl.textContent = fmt(c.value); c.tr.setAttribute('aria-valuenow', c.value); markRow(c); }, norm);
    };
    // toggle: { label, value: true|false, onChange(v) }
    g.toggle = (cid, s) => control(g, cid, { ...s, value: !!s.value }, 'toggle', c => {
      const row = el('div', 'ctl-row'), h = head(c), b = el('div', 'ctl-choices'); c.btns = [true, false].map(v => { const x = fb(v ? (s.on || 'on') : (s.off || 'off'), () => c.set(v), 'ctl-choice'); b.appendChild(x); return x; });
      row.append(h, b); return row; }, c => { c.btns[0].classList.toggle('on', c.value); c.btns[1].classList.toggle('on', !c.value); c.valueEl.textContent = ''; markRow(c); }, v => typeof v === 'boolean' ? v : v === 'on' || v === 1 ? true : v === 'off' || v === 0 ? false : undefined);
    // choice: { label, options: [value, ...] or [{ value, label }, ...], value, onChange(v) }
    g.choice = (cid, s) => { const opts = (s.options || []).map(x => typeof x === 'object' ? x : { value: x, label: String(x) });
      return control(g, cid, { ...s, value: s.value ?? opts[0]?.value }, 'choice', c => {
        const row = el('div', 'ctl-row'), h = head(c), b = el('div', 'ctl-choices'); c.btns = opts.map(x => { const y = fb(x.label, () => c.set(x.value), 'ctl-choice'); b.appendChild(y); return y; });
        row.append(h, b); return row; }, c => { opts.forEach((x, i) => c.btns[i].classList.toggle('on', same(x.value, c.value))); c.valueEl.textContent = ''; markRow(c); }, v => opts.some(x => same(x.value, v)) ? opts.find(x => same(x.value, v)).value : undefined); };
    // counter: a whole number that a button steps on, e.g. "a new random pattern": { label, button: 'new', value: 0, onChange(v) }
    g.counter = (cid, s) => control(g, cid, { ...s, value: Math.round(s.value ?? 0) }, 'counter', c => {
      const row = el('div', 'ctl-row'), h = head(c), b = el('div', 'ctl-choices'); b.appendChild(fb(s.button || 'next', () => c.set(c.value + 1), 'ctl-act')); row.append(h, b); return row;
    }, c => { c.valueEl.textContent = c.changed() ? String(c.value) : (s.zero || String(c.value)); markRow(c); }, v => Number.isFinite(+v) ? Math.max(0, Math.round(+v)) : undefined);
    // pad: place a point on a plan. { label, x: [min, max], y: [min, max], value: [x, y], step, draw(ctx, w, h, toPx) to draw the plan under the point, format([x, y]), flipY }
    // toPx(x, y) -> [px, py] in the canvas. y grows upward unless flipY is false
    g.pad = (cid, s) => { const [x0, x1] = s.x || [0, 1], [y0, y1] = s.y || [0, 1], st = s.step || 0, up = s.flipY !== false, fmt = s.format || (v => v.join(', '));
      const norm = v => Array.isArray(v) && v.length === 2 && v.every(Number.isFinite) ? [roundTo(clamp(v[0], x0, x1), st, 0), roundTo(clamp(v[1], y0, y1), st, 0)] : undefined;
      return control(g, cid, { ...s, value: norm(s.value || [(x0 + x1) / 2, (y0 + y1) / 2]) }, 'pad', c => {
        const row = el('div', 'ctl-row'), pad = el('div', 'ctl-pad'), cv = el('canvas'); pad.appendChild(cv); if (s.height) pad.style.height = s.height + 'px'; pad.tabIndex = 0; pad.setAttribute('aria-label', s.label || cid);
        drag(pad, (fx, fy) => c.set([x0 + fx * (x1 - x0), up ? y1 - fy * (y1 - y0) : y0 + fy * (y1 - y0)]));
        pad.addEventListener('keydown', e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (d) { const k = (st || (x1 - x0) / 100) * (e.shiftKey ? 10 : 1); c.set([c.value[0] + d[0] * k, c.value[1] + d[1] * k * (up ? 1 : -1)]); e.preventDefault(); } });
        c.cv = cv; row.append(head(c), pad); return row;
      }, c => { const cv = c.cv, r = cv.getBoundingClientRect(), dpr = devicePixelRatio || 1; if (!r.width) return; cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
        const x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); const w = r.width, h = r.height, toPx = (a, b) => [(a - x0) / (x1 - x0) * w, up ? (y1 - b) / (y1 - y0) * h : (b - y0) / (y1 - y0) * h];
        const cs = getComputedStyle(root); x.clearRect(0, 0, w, h); x.strokeStyle = x.fillStyle = cs.getPropertyValue('--ctl-dim').trim() || '#888'; x.lineWidth = 1;
        if (s.draw) { x.save(); s.draw(x, w, h, toPx); x.restore(); }
        const fg = cs.getPropertyValue('--ctl-accent').trim() || '#000', [dx, dy] = toPx(...c.def), [px, py] = toPx(...c.value);
        x.strokeStyle = fg; x.setLineDash([2, 3]); x.strokeRect(dx - 5, dy - 5, 10, 10); x.setLineDash([]); x.fillStyle = fg; x.beginPath(); x.arc(px, py, 6, 0, 7); x.fill();
        c.valueEl.textContent = fmt(c.value); markRow(c); }, norm); };
    // button: an action, no value: { label, onClick() }
    g.button = (cid, s) => { const row = el('div', 'ctl-row'); row.appendChild(fb(s.label || cid, () => s.onClick && s.onClick(), 'ctl-act')); g.box.appendChild(row); return { row }; };
    // buttons: a row of actions, no value: { label, buttons: [{ label, onClick() }, ...] }
    // the label sits on the same line as its buttons, so a row of actions takes one line; it wraps only when the line is too short
    g.buttons = (cid, s) => { const row = el('div', 'ctl-row ctl-acts'); if (s.label) row.appendChild(el('span', 'ctl-act-label', s.label)); for (const x of s.buttons || []) row.appendChild(fb(x.label, () => x.onClick && x.onClick(), 'ctl-act')); g.box.appendChild(row); return { row }; };
    // text: a line of plain words between dials, e.g. to say what the next few are about: { text }. text(id, words) on the returned object changes it
    g.text = (cid, s = {}) => { const row = el('div', 'ctl-note', s.text || ''); row.hidden = !s.text; g.box.appendChild(row); return { row, text: t => { row.textContent = t || ''; row.hidden = !t; } }; };   // empty text: the line is hidden
    groups.push(g); if (!active) active = g; return g;
  }

  // the trigger: the host's own element, or a small built-in button
  let trig = opt.trigger; if (trig === 'float') { trig = el('button', 'ctl-float', opt.triggerLabel || 'adjust'); trig.type = 'button'; document.body.appendChild(trig); }
  if (trig && trig.addEventListener) trig.addEventListener('click', e => { e.preventDefault(); panel.toggle(); });

  const panel = {
    el: root,
    group: makeGroup,
    groups: () => groups.slice(),
    control: key => ctls.get(key),
    get: () => { const o = {}; for (const [k, c] of ctls) o[k] = c.value; return o; },
    changed: () => { const o = {}; for (const [k, c] of ctls) if (c.changed()) o[k] = c.value; return o; },
    // set({ id: value }): values for those ids (others are left alone). With reset: true, everything else goes back to its default first
    set(vals, { reset = false } = {}) { let n = 0; for (const [k, c] of ctls) { if (k in vals) { c.set(vals[k]); n++; } else if (reset) c.reset(); } return n; },
    reset() { for (const c of ctls.values()) c.reset(); say('back to the defaults'); },
    toText() { const c = panel.changed(), lines = [opt.title || 'settings']; if (!Object.keys(c).length) lines.push('(nothing changed)'); else lines.push(writeLines(c, (k, v) => { const x = ctls.get(k); return x && x.o.write ? x.o.write(v) : undefined; })); const l = panel.link(); if (l && Object.keys(c).length) lines.push('', 'link: ' + l); const x = opt.extra ? opt.extra() : ''; if (x) lines.push('', x); return lines.join('\n'); },
    fromText(text) { const vals = parseText(text), known = Object.keys(vals).filter(k => ctls.has(k)); if (!known.length) return 0; panel.set(vals, { reset: true }); return known.length; },
    link() { if (!opt.urlParam || typeof location === 'undefined') return ''; const u = new URL(location.href), c = panel.changed(); if (Object.keys(c).length) u.searchParams.set(opt.urlParam, writeCompact(c)); else u.searchParams.delete(opt.urlParam); return u.href; },
    async copy() { const t = panel.toText(); let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch (_) { }
      if (!ok) { const ta = el('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(ta); ta.select(); try { ok = document.execCommand('copy'); } catch (_) { } ta.remove(); }
      say(ok ? 'copied: paste it in a message' : 'could not copy'); return ok ? t : null; },
    async paste(text) { let t = text; if (t == null) { try { t = await navigator.clipboard.readText(); } catch (_) { } }
      if (t == null || !parseText(t) || !Object.keys(parseText(t)).length) { if (text == null && typeof prompt === 'function') t = prompt('Paste the settings here'); }
      const n = t ? panel.fromText(t) : 0; say(n ? 'settings restored' : 'no settings found in that'); return n; },
    open() { if (isOpen) return; isOpen = true; root.hidden = false; show(active || groups[0]); if (trig && trig.classList) trig.classList.add('on'); emit('open'); },
    close() { if (!isOpen) return; isOpen = false; root.hidden = true; if (trig && trig.classList) trig.classList.remove('on'); emit('close'); },
    toggle() { isOpen ? panel.close() : panel.open(); },
    show: id => { const g = groups.find(x => x.id === id); if (g) show(g); },
    get isOpen() { return isOpen; },
    owns: t => !!(t && t.nodeType && root.contains(t)),
    on(name, fn) { (ev[name] || (ev[name] = [])).push(fn); return panel; },
  };
  if (opt.onOpen) panel.on('open', opt.onOpen); if (opt.onClose) panel.on('close', opt.onClose); if (opt.onChange) panel.on('change', opt.onChange);
  return panel;
}
