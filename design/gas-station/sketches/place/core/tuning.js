// THE PANEL OF DIALS (owner.md 78: "build me some controls to edit tower placement and grain… right there against the ui"; 79: horizon glow and clouds; 80: "a reusable control
// layer… a modular tool"; 81: "Add controls for everything controllable"). The panel itself is a separate tool, tools/controls/ at the root of the repository, which knows nothing
// of the station. This file is the station's side: it gathers the dials every part declares and hands them to the tool.
//
// WHERE DIALS COME FROM: nobody keeps a list here. An element declares its own dials in an optional `controls(k)` (README.md, "Controls"); a core module that owns something
// adjustable does the same (core/look.js: the grain; core/printer.js: the paler air, the moon, the day's light; core/glow.js: every glow). Each returns groups:
//   [{ group: 'tower', label: 'tower', order: 1, note: '…', dials: [{ id, label, kind: 'slider' (default) | 'pad' | 'toggle' | 'choice' | 'counter' | 'buttons' | 'text' (a line of words between dials: `text`), value, …, set(v) }] }]
// `value` is today's number, read from the thing itself; `set(v)` changes the thing at once, a uniform or a position, never a rebuilt shader. Groups with the same id are joined.
// Lower `order` comes first: the four he asked for by name (tower 1, grain 2, horizon glow 3, clouds 4), then the rest.
//
// What it costs: declaring dials adds nothing to a frame. With nothing changed, no `set` is ever called and the picture is the one approved, pixel for pixel. The panel draws only while open.
import { createPanel } from '../../../../../tools/controls/controls.js';
import { VIEWER, TEAM, MODE, STUDY, inView } from './routes.js';
import { k } from './kit.js';
import { printerTime, drawing, holdSharp } from './printer.js';
import { controls as grainControls } from './look.js';
import { controls as airControls } from './printer.js';
import { controls as glowControls } from './glow.js';
import { benchStart, benchStop, benchLine, benchText } from './bench.js';
import { ELEMENTS } from '../elements/index.js';

export function startTuning() {
  if (VIEWER || TEAM) return null;
  k.printerTime = printerTime;
  // the drawing's sharpness and the frame rate, for the grain group's first line and the copied text (owner.md 83; judge.md third look). Frames are counted only while the panel is open:
  // the average over the last two seconds, refreshed every two seconds, so the number holds still
  let mode = 'sharp'; holdSharp('sharp'); k.drawing = drawing;   // owner.md 95: 'sharpest' by default, no automatic step down (the panel's sharpness dial starts on it)
  k.holdSharp = v => { mode = v; holdSharp(v); }; k.sharpness = () => mode; k.fps = () => FPS; k.bench = { start: benchStart, stop: benchStop, line: benchLine };   // the speed test (core/bench.js): one button and its live line, in the grain group (core/look.js)
  const specs = [grainControls(k), airControls(k), glowControls(k), ...ELEMENTS.filter(e => e.controls && (inView(e) || e.layer === 'sky')).map(e => e.controls(k))].flat().filter(Boolean);
  const groups = new Map(); for (const g of specs) { if (!g.dials?.length) continue; const have = groups.get(g.group); if (have) { have.dials.push(...g.dials); have.note ||= g.note; have.order = Math.min(have.order, g.order ?? 50); } else groups.set(g.group, { ...g, dials: g.dials.slice(), order: g.order ?? 50 }); }
  const trigger = document.getElementById('adjust');
  const panel = createPanel({ storageKey: 'gas-station-dials', urlParam: 'tune', trigger, title: 'gas station settings', extra: () => [seenAt(), benchText()].filter(Boolean).join('\n') });
  const api = { get: key => panel.control(key)?.value, set: (key, v) => panel.control(key)?.set(v) };
  for (const g of [...groups.values()].sort((a, b) => a.order - b.order)) {
    const G = panel.group(g.group, { label: g.label, note: g.note });
    for (const d of g.dials) { const o = { ...d, onChange: d.set };
      switch (d.kind || 'slider') {
        case 'pad': G.pad(d.id, o); break;
        case 'toggle': G.toggle(d.id, o); break;
        case 'choice': G.choice(d.id, o); break;
        case 'counter': G.counter(d.id, o); break;
        case 'text': if (typeof d.text === 'function') { const t = G.text(d.id, { text: d.text() }), re = () => t.text(d.text()); panel.on('open', re); addEventListener('drawdensity', re); addEventListener('dialsfps', re); addEventListener('benchstate', re); } else G.text(d.id, { text: d.text }); break;   // a function: worked out again each time the panel opens and whenever the drawing's density changes (core/printer.js size())
        case 'buttons': G.buttons(d.id, { label: d.label, buttons: d.buttons.map(b => ({ label: b.label, onClick: () => b.run(api) })) }); break;
        default: G.slider(d.id, o); } } }
  panel.on('open', () => { startFps(); document.body.classList.add('dials-open'); trigger?.setAttribute('aria-expanded', 'true'); });
  panel.on('close', () => { stopFps(); document.body.classList.remove('dials-open'); trigger?.setAttribute('aria-expanded', 'false'); });
  window.dials = panel;   // for checking from the console and the scripts
  return panel;
}
// a line or two at the end of the copied text, so we can stand where he stood: the hour, his place and view, the clouds' pattern of that visit, and a link that opens exactly that
function seenAt() {
  const s = window.state ? window.state() : null, seed = globalThis.GAS_WIND?.seed; if (!s) return '';
  const u = new URL(location.href); u.search = ''; const q = new URLSearchParams({ x: s.x, n: s.n, head: s.head, pitch: s.pitch }); if (seed != null) q.set('cseed', seed);
  const tune = window.dials?.link(); if (tune) { const t = new URL(tune).searchParams.get('tune'); if (t) q.set('tune', t); }
  u.search = q.toString(); u.hash = STUDY + '-' + MODE;
  const d = drawing(), sharp = d.now >= d.full - .01 ? 'full' : Math.round(d.now / d.full * 100) + ' % of full';
  return `sharpness: ${sharp} (${+d.now.toFixed(2)} of ${+d.full.toFixed(2)})${FPS ? `, about ${FPS} frames a second` : ''}\nseen: ${MODE}, standing at x ${s.x}, n ${s.n}, facing ${s.head}°, looking ${s.pitch}°${seed != null ? ', clouds ' + seed : ''}\nto see it as he did: ${u.href}`;
}
// the frame rate while the panel is open: frames counted over two seconds, then shown; nothing runs while it is closed
let FPS = 0, fpsRaf = 0;
function startFps() { if (fpsRaf) return; let n = 0, t0 = performance.now(); const tick = now => { n++; if (now - t0 >= 2000) { FPS = Math.round(n * 1000 / (now - t0)); n = 0; t0 = now; dispatchEvent(new Event('dialsfps')); } fpsRaf = requestAnimationFrame(tick); }; fpsRaf = requestAnimationFrame(tick); }
function stopFps() { cancelAnimationFrame(fpsRaf); fpsRaf = 0; }
