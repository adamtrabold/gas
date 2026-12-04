// THE SPEED TEST (owner: "60 frames a second on my iPhone at full sharpness... start by measuring where the time in each frame goes"). One button in the grain group
// of the panel (core/look.js dials, core/tuning.js) runs a fixed list of variants, each with one thing switched off, then put back exactly. Each variant has a short settle,
// then a timed window. For each: the average and the worst frame (milliseconds between frames), and the milliseconds of script inside one frame (so the phone's processor and its
// graphics chip can be told apart). If the phone offers a graphics timer (EXT_disjoint_timer_query_webgl2), the milliseconds of the scene pass and of the last pass on the chip too.
// The result is words in the live line and, in full, in the text the panel's copy button copies. Owned with the core (see ../README.md).
//
// WITH THE BUTTON NEVER TAPPED NOTHING HERE RUNS: BENCH.on is false, frame.js draws exactly as before (renderFrame's first line is the old last line of the frame),
// main.js reads one flag per frame, printer.js's two additions (benchHold) are 0 and false.
import * as T from './three.js';
import { R, cam } from './stage.js';
import { NIGHT } from './lights.js';
import { parts } from './kit.js';
import { quad, ps, pc, rt, drawing, benchHold } from './printer.js';
import { you } from './controls.js';

export const BENCH = { on: false, skipScene: false, copy: false, alt: null, turn: false };
const SETTLE = 800, WINDOW = 2000, TURN = 40 * Math.PI / 180;   // milliseconds; the turn: 40 degrees a second, about a steady swipe
const copyScene = new T.Scene(), copyQuad = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: { t: { value: null } }, depthTest: false, depthWrite: false,
  vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'precision highp float;varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=vec4(texture2D(t,v).rgb,1.);}' })); copyScene.add(copyQuad);   // the plain copy of the scene image that stands in for the last pass
copyQuad.frustumCulled = false;

// the graphics timer, if there is one. Queries run one at a time and are read a few frames later, so they never stall a frame
const gl = R.getContext(), ext = gl.getExtension && gl.getExtension('EXT_disjoint_timer_query_webgl2');
let pend = [], open = null, cur = null;
const gpuBegin = name => { if (!ext || !run) return; const q = gl.createQuery(); gl.beginQuery(ext.TIME_ELAPSED_EXT, q); open = { q, name, v: cur }; };
const gpuEnd = () => { if (!open) return; gl.endQuery(ext.TIME_ELAPSED_EXT); pend.push(open); open = null; };
const gpuPoll = () => { if (!ext) return; const bad = gl.getParameter(ext.GPU_DISJOINT_EXT); const keep = [];
  for (const p of pend) { if (!gl.getQueryParameter(p.q, gl.QUERY_RESULT_AVAILABLE)) { keep.push(p); continue; } if (!bad && p.v) (p.v.gpu[p.name] ||= []).push(gl.getQueryParameter(p.q, gl.QUERY_RESULT) / 1e6); gl.deleteQuery(p.q); } pend = keep; };

// the last line of the frame (core/frame.js). Not running: the old line, word for word
// ONE-TIME PRECOMPILE (before the first frame is drawn): every ink is its own program in the grain look (core/look.js), and three compiles a program the first time an object that uses it is drawn,
// which on a phone is a hitch of a frame or more when you turn or walk up to something. So every material in the scene, hidden ones too (compile walks all objects), is compiled here, in the real
// target's state, and so is the last pass. Nothing is drawn, so not a pixel changes.
let warmed = false;
function precompile(scene) {
  warmed = true; const prev = R.getRenderTarget();
  try { R.setRenderTarget(rt); R.compile(scene, cam); R.setRenderTarget(null); R.compile(ps, pc); } catch (e) { console.error('precompile', e); } finally { R.setRenderTarget(prev); } }
export function renderFrame(scene) {
  if (!warmed) precompile(scene);
  if (!BENCH.on) { R.setRenderTarget(rt); R.render(scene, cam); R.setRenderTarget(null); R.render(ps, pc); return; }
  const tgt = BENCH.alt || rt, u = quad.material.uniforms; u.t.value = tgt.texture; u.td.value = tgt.depthTexture;
  let a = performance.now(); gpuBegin('scene'); if (!BENCH.skipScene) { R.setRenderTarget(tgt); R.render(scene, cam); } gpuEnd(); R.setRenderTarget(null);
  let b = performance.now(); gpuBegin('last pass'); if (BENCH.copy) { copyQuad.material.uniforms.t.value = tgt.texture; R.render(copyScene, pc); } else R.render(ps, pc); gpuEnd();
  const c = performance.now(); if (cur) { cur.scene.push(b - a); cur.last.push(c - b); } }
export const benchPre = (dt) => { if (BENCH.turn) you.heading = you.heading + TURN * dt; };   // frame.js, before the camera is placed

// ---- the variants. on() switches one thing off, off() puts it back exactly. Round two (the phone's first results: the cost is the ground drawn into the multisampled picture), so these split that cost.
// The ground's variants are twins of its material (core/look.js: inkMat's twin, benchV): each compiled before the timing starts (warm), swapped in for its window, and the original put back.
const saved = {}, u0 = () => quad.material.uniforms, twins = {};
const groundTwin = (tag, label) => ({ id: tag, label, settle: 500, twin: tag, on() { parts.ground.material = twins[tag]; }, off() { parts.ground.material = saved.gm0; } });
const altRt = n => { const W = R.domElement.width, H = R.domElement.height; BENCH.alt = new T.WebGLRenderTarget(W, H, { samples: n, minFilter: T.NearestFilter, magFilter: T.NearestFilter }); BENCH.alt.depthTexture = new T.DepthTexture(W, H); };
const altOff = () => { const a = BENCH.alt; BENCH.alt = null; if (a) { a.depthTexture.dispose(); a.dispose(); } const u = u0(); u.t.value = rt.texture; u.td.value = rt.depthTexture; };
const panelEl = () => document.querySelector('[data-ctl-panel]');
const VARIANTS = [
  { id: 'start', label: 'as is (start)', on() {}, off() {} },
  { id: 'flat', label: 'ground a trivial flat material (fill, not shading)', settle: 500, twin: 'flat', on() { parts.ground.material = twins.flat; }, off() { parts.ground.material = saved.gm0; } },
  groundTwin('noshadow', 'ground without shadow lookups'),
  groundTwin('nopaper', 'ground without paper texture reads'),
  groundTwin('nograinread', 'ground without grain-noise reads'),
  groundTwin('nohash', 'ground without hash noises (drift, mottle, pebbles)'),
  { id: 'msaa2', label: 'multisampling 2 instead of 4 (a reference point only)', settle: 1200, on() { altRt(2); }, off: altOff },
  { id: 'nopanel', label: 'panel hidden', on() { saved.pe = panelEl(); if (saved.pe) { saved.pd = saved.pe.style.display; saved.pe.style.display = 'none'; } }, off() { if (saved.pe) saved.pe.style.display = saved.pd; saved.pe = null; } },
  { id: 'msaa', label: 'scene pass without multisampling', settle: 1200, on() { altRt(0); }, off: altOff },
  { id: 'ground', label: 'ground not drawn', on() { saved.gv = parts.ground.visible; parts.ground.visible = false; }, off() { parts.ground.visible = saved.gv; } },
  { id: 'end', label: 'as is (end)', on() {}, off() {} },
];
// every twin is built and compiled here, before any timing, in the real scene and the real target's state (so it is the very program the window will use). It is a compile and nothing is drawn
function warm() {
  const g = parts.ground, scn = g.parent; saved.gm0 = g.material;
  const prev = R.getRenderTarget(); R.setRenderTarget(rt);
  try { for (const V of VARIANTS) if (V.twin) { const m = twins[V.twin] = V.twin === 'flat' ? new T.MeshBasicMaterial({ color: 0x8a8780 }) : saved.gm0.twin(V.twin); g.material = m; R.compile(scn, cam); } }
  finally { g.material = saved.gm0; R.setRenderTarget(prev); } }
const unwarm = () => { if (saved.gm0) parts.ground.material = saved.gm0; for (const k of Object.keys(twins)) { twins[k].dispose(); delete twins[k]; } };

// ---- running
let run = null, starting = false, text = '', line = 'Speed test: not run yet. It takes about 30 seconds. Hold the phone still.', info = null;
const say = () => dispatchEvent(new Event('benchstate'));
const mean = a => a.length ? a.reduce((p, q) => p + q, 0) / a.length : 0, f1 = x => (+x).toFixed(1);

function begin() {
  if (run || starting) return; if (document.hidden) { line = 'Speed test: the page is hidden. Bring it to the front and try again.'; say(); return; }
  const d = drawing(); info = { hour: NIGHT ? 'night' : 'day', dpr: +(devicePixelRatio || 1).toFixed(2), now: +d.now.toFixed(2), full: +d.full.toFixed(2), canvas: R.domElement.width + ' x ' + R.domElement.height, gpu: !!ext, panel: true };
  starting = true; line = 'Speed test: getting ready (building the variants).'; say(); setTimeout(go, 60);   // the line is painted first: the variants' compile is one long frame
}
function go() {
  starting = false; if (document.hidden) { line = 'Speed test: the page went to the background. Bring it to the front and try again.'; say(); return; }
  try { warm(); } catch (e) { unwarm(); console.error(e); line = 'Speed test could not build its variants: ' + e.message; say(); return; }
  benchHold(true, 0); BENCH.on = true;
  run = { i: -1, phase: 'settle', t0: 0, last: 0, results: [], v: null }; addEventListener('resize', abortResize); document.addEventListener('visibilitychange', abortHidden); next(performance.now()); say();
}
function next(now) {
  let i = run.i + 1; while (i < VARIANTS.length && VARIANTS[i].skip && VARIANTS[i].skip()) { run.results.push({ label: VARIANTS[i].label, skipped: true }); i++; }
  if (i >= VARIANTS.length) return finish(now); run.i = i; const V = VARIANTS[i]; V.on(); cur = { label: V.label, ints: [], js: [], scene: [], last: [], gpu: {} }; run.v = cur; run.phase = 'settle'; run.t0 = now; run.settle = V.settle || SETTLE; run.last = 0;
  line = `Speed test: ${i + 1} of ${VARIANTS.length}, ${V.label}. Hold the phone still.`; say(); }
// main.js calls this after each frame's work while running: now is the frame's time, ms the script time of the frame
export function benchTick(now, ms) {
  if (!run) return; gpuPoll();
  if (run.draining) { if (!pend.length || ++run.draining > 40) done(); return; }
  if (run.phase === 'settle') { if (now - run.t0 >= run.settle) { run.phase = 'win'; run.t0 = now; run.last = now; cur.js.length = cur.scene.length = cur.last.length = 0; } return; }
  cur.ints.push(now - run.last); run.last = now; cur.js.push(ms);
  if (now - run.t0 >= WINDOW) { const V = VARIANTS[run.i]; run.results.push(cur); cur = null; V.off(); next(now); } }
function finish(now) { run.draining = 1; run.phase = 'done'; line = 'Speed test: working out the numbers.'; say(); }
function restore() { if (run && run.i >= 0 && run.i < VARIANTS.length && run.phase !== 'done' && !run.draining) VARIANTS[run.i].off(); cur = null; BENCH.on = false; benchHold(false, 0); BENCH.skipScene = BENCH.copy = BENCH.turn = false; BENCH.alt = null; unwarm(); if (saved.pe) { saved.pe.style.display = saved.pd; saved.pe = null; }
  removeEventListener('resize', abortResize); document.removeEventListener('visibilitychange', abortHidden); R.shadowMap.autoUpdate = true; for (const p of pend) gl.deleteQuery(p.q); pend = []; open = null; }
function abort(why) { if (!run) return; restore(); run = null; line = `Speed test stopped: ${why}. Everything is back as it was.`; text = ''; say(); }
const abortResize = () => abort('the screen changed size'), abortHidden = () => { if (document.hidden) abort('the page went to the background'); };
export const benchStop = () => abort('stopped by you');
function done() {
  const rs = run.results; restore(); run = null;
  const row = r => r.skipped ? null : { label: r.label, avg: mean(r.ints), worst: Math.max(0, ...r.ints), js: mean(r.js), sc: mean(r.scene), la: mean(r.last), n: r.ints.length, gpu: r.gpu };
  const R2 = rs.map(row), ok = R2.filter(Boolean), by = l => ok.find(r => r.label === l);
  const fast = Math.min(...ok.map(r => r.avg)), capped = fast >= 30.5 && fast <= 36;
  const nm = (r, k) => r.skipped ? 'skipped' : `${f1(r.avg)} ms (${f1(1000 / r.avg)} fps)`;
  const head = `speed test: ${info.hour}, screen density ${info.dpr}, drawn at ${info.now} of full ${info.full}, drawing ${info.canvas} px, panel open (hidden only where a line says so)`,
    cap = `frames look capped at 30: ${capped ? 'yes, even the lightest variant ran at ' + f1(fast) + ' ms (Low Power Mode?)' : 'no (the lightest variant ran at ' + f1(fast) + ' ms)'}`,
    gp = info.gpu ? 'GPU timer: yes' : 'no GPU timer';
  const lines = rs.map((r, i) => { const q = R2[i]; if (!q) return `${r.label}: skipped`;
    const g = ['scene', 'last pass'].filter(k => q.gpu[k] && q.gpu[k].length).map(k => `GPU ${k} ${f1(mean(q.gpu[k]))}`);
    return `${q.label}: ${f1(q.avg)} ms average, ${f1(q.worst)} worst, script ${f1(q.js)} ms (scene ${f1(q.sc)}, last pass ${f1(q.la)})${g.length ? ', ' + g.join(', ') : ''}`; });
  text = [head, cap, gp, `windows: ${WINDOW / 1000} s each after a settle of under 2 s; script = milliseconds of script inside one frame; the rest is the graphics chip and the screen`,
    `16.7 ms is the screen's ceiling (60 frames a second): a line showing 16.7 means at or under 16.7, so it cannot be told apart from a lighter one${ok.some(r => r.avg < 17.3) ? '; at or under: ' + ok.filter(r => r.avg < 17.3).map(r => r.label).join(', ') : ''}`, ...lines].join('\n');
  const s = by('as is (start)'), e = by('as is (end)'), drift = s && e ? ` Start ${f1(s.avg)} ms, end ${f1(e.avg)} ms.` : '';
  line = `Speed test done (${info.hour}, ${info.now} of ${info.full}). ` + ok.map(r => `${r.label} ${f1(r.avg)} ms`).join('; ') + `. Script in a frame: ${f1(s ? s.js : 0)} ms.${drift}${capped ? ' Frames look capped at 30.' : ''} ${ok.some(r => r.avg < 17.3) ? ' 16.7 ms means at or under (the screen\'s ceiling).' : ''} Tap copy to send it.`;
  say(); }
export const benchLine = () => line, benchText = () => text;
export const benchStart = begin;
window.benchResult = () => text;
