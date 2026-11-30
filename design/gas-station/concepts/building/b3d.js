// Round five (owner.md §68, §69): take one moved back. The canopy stays; the raked triangle no longer rises off it but cuts
// into the building's roof behind it, passes the right end, and its right edge comes back onto the building's back right corner:
// b-1 lands on the top of that corner, b-2 runs on down it. Same machine as a3d.js (round four): fills from a three.js render,
// edges tested against a depth/ID pass, solid where seen, dashed white behind the black. Run: node b3d.js && node render.js
const fs = require('fs'), http = require('http'), path = require('path');
const { chromium } = require('playwright');
const { picture, setScale } = require('./riffs.js');
const DIR = '/home/user/gas/design/gas-station/concepts/building/';
const THREE_SRC = '/home/user/gas/site/dist/try/vendor/three.module.min.js';

// ---------------------------------------------------------------- the base building (as base.svg)
const B = { x0: -11, x1: 7, n0: 16, n1: 24 }, ZB = 3.5, ZT = 4.4, HEAD = 3.0, TRANS = 2.25, SILL = .6;
const BAYS = [[-10.1, -7.1], [-6.5, -3.5]];
const OFF = { w: [-2.2, -.65], d: [-.6, .6], e: [.65, 6.6] };
const C = { x0: -2.0, x1: 7.0, n0: 9.0 };
const POSTS = [[-1.3, 9.7], [6.3, 9.7]];
const PUMPS = [2.0, 3.8];

function baseScene(o = {}) {
  const S = [], seg = [];
  const box = (min, max, fill = 'w', id = 1) => S.push({ t: 'box', min, max, fill, id });
  box([B.x0, B.n0, 0], [B.x1, B.n1, ZB]);
  box([B.x0 - .15, B.n0 - .15, ZB], [B.x1 + .15, B.n1 + .15, ZT]);
  if (!o.noCanopyRight) box([C.x0, C.n0, ZB], [C.x1 + .15, B.n0 - .15, ZT]);
  else box([C.x0, C.n0, ZB], [o.canopyTo, B.n0 - .15, ZT]);
  POSTS.forEach(([x, n], i) => { if (o.dropPost === i) return; box([x - .15, n - .15, 0], [x + .15, n + .15, ZB]); box([x - .26, n - .26, 2.7], [x + .26, n + .26, 2.84]); box([x - .3, n - .3, 3.0], [x + .3, n + .3, 3.14]); box([x - .26, n - .26, 0], [x + .26, n + .26, .3]); });
  box([1.2, 11.6, 0], [4.6, 12.4, .15]);
  PUMPS.forEach(x => box([x - .3, 11.75, .15], [x + .3, 12.25, 1.7]));
  // the front: bay doors (proud panels), glass, the door, all with their lines
  const F = 15.97;
  BAYS.forEach(([a, b]) => { box([a, F, 0], [b, 16, HEAD]); for (let i = 1; i < 5; i++) seg.push([[a, F - .01, HEAD * i / 5], [b, F - .01, HEAD * i / 5]]); });
  const rect = (a, b, z0, z1, nn) => { seg.push([[a, nn, z0], [b, nn, z0]], [[b, nn, z0], [b, nn, z1]], [[b, nn, z1], [a, nn, z1]], [[a, nn, z1], [a, nn, z0]]); };
  const g = F - .01;
  rect(OFF.w[0], OFF.w[1], SILL, HEAD, g); seg.push([[OFF.w[0], g, TRANS], [OFF.w[1], g, TRANS]]);
  rect(OFF.d[0], OFF.d[1], 0, HEAD, g); seg.push([[OFF.d[0], g, TRANS], [OFF.d[1], g, TRANS]]);
  rect(OFF.e[0], OFF.e[1], SILL, HEAD, g); seg.push([[OFF.e[0], g, TRANS], [OFF.e[1], g, TRANS]]);
  for (let i = 1; i < 5; i++) { const x = OFF.e[0] + (OFF.e[1] - OFF.e[0]) * i / 5; seg.push([[x, g, SILL], [x, g, HEAD]]); }
  // glass marks (two short strokes per pane), as in the other drawings
  const marks = (a, b, z0, z1, n, side) => { const w = b - a, h = z1 - z0; [[.25, .3], [.42, .45]].forEach(([u, l]) => { const p0 = side ? [B.x1 + .02, a + w * u, z0 + h * .3] : [a + w * u, n, z0 + h * .3]; const d = Math.min(.55, w * l); seg.push(side ? [p0, [p0[0], p0[1] + d, p0[2] + d]] : [p0, [p0[0] + d, p0[1], p0[2] + d]]); }); };
  marks(OFF.w[0], OFF.w[1], SILL, TRANS, g); for (let i = 0; i < 5; i++) { const w = (OFF.e[1] - OFF.e[0]) / 5; marks(OFF.e[0] + i * w, OFF.e[0] + (i + 1) * w, SILL, TRANS, g); }
  // the right end: corner glass
  const E = B.x1 + .02; seg.push([[E, 17, SILL], [E, 20, SILL]], [[E, 20, SILL], [E, 20, HEAD]], [[E, 20, HEAD], [E, 17, HEAD]], [[E, 17, HEAD], [E, 17, SILL]], [[E, 18.5, SILL], [E, 18.5, HEAD]], [[E, 17, TRANS], [E, 20, TRANS]]);
  marks(17, 18.5, SILL, TRANS, 0, true); marks(18.5, 20, SILL, TRANS, 0, true);
  // stripes in the roof band
  [ZB + .3, ZB + .55].forEach(z => { seg.push([[B.x0 - .15, B.n0 - .16, z], [C.x0, B.n0 - .16, z]], [[B.x1 + .16, B.n0 - .15, z], [B.x1 + .16, B.n1 + .15, z]]); seg.push([[C.x0, C.n0 - .01, z], [o.noCanopyRight ? o.canopyTo : C.x1 + .15, C.n0 - .01, z]]); if (!o.noCanopyRight) seg.push([[C.x1 + .16, C.n0, z], [C.x1 + .16, B.n0 - .15, z]]); });
  return { S, seg };
}
// a solid plate: a planar polygon given by its points, made thick along its normal
const plate = (pts, t = .3, id = 2) => ({ t: 'plate', pts, th: t, fill: 'k', id });
// a straight member from p to q, w thick
const beam = (p, q, w = .4, id = 2) => ({ t: 'beam', p, q, w, fill: 'k', id });

// ---------------------------------------------------------------- the take (owner.md §68, §69)
// Take 1 moved back: it no longer rises off the canopy. Its base lies on the roof, cutting into the building from just behind
// the front roof edge; the point still passes the right end; its right edge comes back down onto the building's back right corner.
const TAKES = [];
// b-1: the foot on the back corner of the roof (his words read literally: on the building, off the ground)
TAKES.push({ file: 'b-1.svg', title: 'Take one, moved back', sub: ['It cuts into the roof behind the canopy, passes the', 'right end, and lands on the back corner of the roof.'],
  build(sc) { sc.S.push(plate([[0.6, 16.6, ZB + .5], [9.8, 20.4, 7.6], [B.x1 - .05, B.n1 - .05, ZT - .05]], .35)); },
  base: {},
  stands: 'a steel frame clad in metal and rendered like the walls, its base let into the roof and its foot fixed to the back corner of the roof, over the corner of the walls.',
  canopy: 'untouched, with both posts back. The point stands behind it, clear of it.',
  front: [[10.0, 8.05, 'point at 7.6 m', 'end'], [13.3, 3.2, 'foot on the back', 'end'], [13.3, 2.55, 'corner of the roof', 'end']] });
// b-2: the right edge runs on down the back corner and stops halfway down the wall, off the ground; the part inside the building is dashed
TAKES.push({ file: 'b-2.svg', title: 'Take one, partway down the corner', sub: ['The same, but its right edge runs on down the back', 'corner and stops halfway down the wall, off the ground.'],
  build(sc) { const L = [0.6, 16.6, ZB + .5], T = [9.8, 20.4, 7.6], F = [B.x1 - .2, B.n1 - .2, 1.75]; sc.S.push(plate([L, T, F], .35)); sc.hid = [[L, F], [L, T], [T, F]]; },
  base: {},
  stands: 'a steel frame clad in metal and rendered like the walls, let into the roof and fixed to the back corner down to halfway, clear of the ground. Black dashes: its edge inside the building.',
  canopy: 'untouched, with both posts back. The point stands behind it, clear of it.',
  front: [[10.0, 8.05, 'point at 7.6 m', 'end'], [13.4, 1.1, 'stops halfway', 'end'], [13.4, .45, 'down the corner', 'end']] });

// ---------------------------------------------------------------- the 3D pass, in the browser
const PAGE = `<!doctype html><html><body style="margin:0;background:#fff"><script type="module">
import * as THREE from '/three.js';
const V = (x, n, z) => new THREE.Vector3(x, z, -n);
function geomOf(o) {
  if (o.t === 'box') { const [a, b] = [o.min, o.max]; const g = new THREE.BoxGeometry(b[0] - a[0], b[2] - a[2], b[1] - a[1]); g.translate((a[0] + b[0]) / 2, (a[2] + b[2]) / 2, -(a[1] + b[1]) / 2); return g; }
  if (o.t === 'plate') { const P = o.pts.map(p => V(...p)); const n = new THREE.Vector3().crossVectors(P[1].clone().sub(P[0]), P[2].clone().sub(P[0])).normalize();
    const u = P[1].clone().sub(P[0]).normalize(), w = new THREE.Vector3().crossVectors(n, u);
    const sh = new THREE.Shape(P.map(p => { const d = p.clone().sub(P[0]); return new THREE.Vector2(d.dot(u), d.dot(w)); }));
    const g = new THREE.ExtrudeGeometry(sh, { depth: o.th, bevelEnabled: false }); g.translate(0, 0, -o.th / 2);
    const m = new THREE.Matrix4().makeBasis(u, w, n).setPosition(P[0]); g.applyMatrix4(m); return g; }
  if (o.t === 'beam') { const p = V(...o.p), q = V(...o.q), len = p.distanceTo(q); const g = new THREE.BoxGeometry(o.w, len, o.w);
    const dir = q.clone().sub(p).normalize(); const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    g.applyQuaternion(quat); const mid = p.clone().add(q).multiplyScalar(.5); g.translate(mid.x, mid.y, mid.z); return g; }
}
window.renderView = (desc, cam, W, H) => {
  const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(W, H); r.setPixelRatio(1);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xffffff);
  let camera;
  if (cam.kind === 'ortho') { camera = new THREE.OrthographicCamera(cam.l, cam.r, cam.t, cam.b, .1, 1000); }
  else camera = new THREE.PerspectiveCamera(cam.fov, W / H, .5, 500);
  camera.position.copy(V(...cam.pos)); camera.up.set(0, 1, 0); camera.lookAt(V(...cam.at)); camera.updateMatrixWorld(); camera.updateProjectionMatrix();
  const objs = desc.S.map(o => ({ o, g: geomOf(o) }));
  // fill pass
  objs.forEach(({ o, g }) => { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: o.fill === 'k' ? 0x000000 : 0xffffff, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })); scene.add(m); });
  r.render(scene, camera); const fill = r.domElement.toDataURL('image/png');
  // depth and id pass
  const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType, format: THREE.RGBAFormat });
  const scene2 = new THREE.Scene(); scene2.background = new THREE.Color(0, 0, 0);
  objs.forEach(({ o, g }) => { const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { id: { value: o.id } }, vertexShader: 'varying float vz; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.); vz = -mv.z; gl_Position = projectionMatrix * mv; }', fragmentShader: 'uniform float id; varying float vz; void main(){ gl_FragColor = vec4(vz, id, 1., 1.); }', side: THREE.DoubleSide })); scene2.add(m); });
  r.setRenderTarget(rt); r.render(scene2, camera); const buf = new Float32Array(W * H * 4); r.readRenderTargetPixels(rt, 0, 0, W, H, buf); r.setRenderTarget(null);
  const at = (px, py) => { const x = Math.round(px), y = Math.round(py); if (x < 0 || y < 0 || x >= W || y >= H) return null; const i = ((H - 1 - y) * W + x) * 4; return buf[i + 2] > 0 ? [buf[i], buf[i + 1]] : [1e9, 0]; };
  const proj = p => { const v = p.clone().applyMatrix4(camera.matrixWorldInverse); const d = -v.z; const s = p.clone().project(camera); return [(s.x + 1) / 2 * W, (1 - s.y) / 2 * H, d]; };
  // edges: every object's hard edges, plus the extra marks
  const segs = [];
  objs.forEach(({ o, g }) => { const e = new THREE.EdgesGeometry(g, 20).attributes.position.array; for (let i = 0; i < e.length; i += 6) segs.push({ a: new THREE.Vector3(e[i], e[i + 1], e[i + 2]), b: new THREE.Vector3(e[i + 3], e[i + 4], e[i + 5]), id: o.id }); });
  desc.seg.forEach(([p, q]) => segs.push({ a: V(...p), b: V(...q), id: 1 }));
  if (desc.hid && !cam.noHid) desc.hid.forEach(([p, q]) => segs.push({ a: V(...p), b: V(...q), id: 3 }));
  const out = [];
  for (const s of segs) {
    const A = proj(s.a), Bq = proj(s.b); const len = Math.hypot(Bq[0] - A[0], Bq[1] - A[1]); const N = Math.max(2, Math.ceil(len / 1.2));
    let run = null, kind = null;
    const flush = () => { if (run && run.length > 1 && kind) { const L = Math.hypot(run[run.length - 1][0] - run[0][0], run[run.length - 1][1] - run[0][1]); if (!(s.id === 2 && L < 40)) out.push({ k: kind, pts: run, id: s.id }); } run = null; };
    for (let i = 0; i <= N; i++) {
      const t = i / N, p = s.a.clone().lerp(s.b, t), [x, y, d] = proj(p);
      let best = null; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const q = at(x + dx, y + dy); if (q && (!best || q[0] > best[0])) best = q; }
      const here = at(x, y);
      let k = null;
      if (s.id === 3) { k = (d > best[0] + .03 + d * .004 && here && here[1] === 1) ? 'hb' : null; }
      else if (!best) k = null;
      else if (d <= best[0] + .03 + d * .004) k = 'v';
      else if (here && here[1] === 2 && s.id !== 2) k = 'h';
      if (k !== kind) { flush(); kind = k; run = []; }
      if (k) run.push([+x.toFixed(1), +y.toFixed(1)]);
    }
    flush();
  }
  r.dispose();
  return { fill, lines: out };
};
window.ready = true;
</script></body></html>`;

// ---------------------------------------------------------------- views and pictures
const K = 2;   // render at twice the drawing's pixels
const S_ORTHO = 28;
const FRONT = { h0: -12.2, h1: 13.5, v0: -.7, v1: 8.8 };
const SIDE = { h0: 6.0, h1: 26.0, v0: -.7, v1: 8.8 };
const PERSP = { w: 720, h: 380, pos: [15.5, 1.0, 1.6], at: [1.5, 18.0, 4.9], fov: 41 };

function linesSvg(ls, ox, oy, k) {
  return ls.map(l => { const d = l.pts.map((p, i) => (i ? 'L' : 'M') + (ox + p[0] / k).toFixed(1) + ',' + (oy + p[1] / k).toFixed(1)).join('');
    if (l.k === 'hb') return `<path d="${d}" fill="none" stroke="#000" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    return l.k === 'v' ? `<path d="${d}" fill="none" stroke="#000" stroke-width="${l.id === 2 ? 2.4 : 1.9}" stroke-linejoin="round" stroke-linecap="round"/>`
      : `<path d="${d}" fill="none" stroke="#fff" stroke-width="1.4" stroke-dasharray="4 4"/>`; }).join('');
}

(async () => {
  const srv = http.createServer((q, s) => { if (q.url === '/three.js') { s.writeHead(200, { 'content-type': 'text/javascript' }); s.end(fs.readFileSync(THREE_SRC)); } else { s.writeHead(200, { 'content-type': 'text/html' }); s.end(PAGE); } }).listen(0);
  const port = srv.address().port;
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage(); pg.on('pageerror', e => console.error('page:', e.message)); pg.on('console', m => { if (m.type() === 'error') console.error('console:', m.text()); });
  await pg.goto(`http://localhost:${port}/`); await pg.waitForFunction('window.ready === true');
  setScale(S_ORTHO, FRONT.h0);
  for (const T of TAKES) {
    const sc = baseScene(T.base); T.build(sc);
    const fw = Math.round((FRONT.h1 - FRONT.h0) * S_ORTHO * K), fh = Math.round((FRONT.v1 - FRONT.v0) * S_ORTHO * K);
    const front = await pg.evaluate(([d, c, w, h]) => window.renderView(d, c, w, h), [sc, { kind: 'ortho', noHid: true, l: FRONT.h0, r: FRONT.h1, t: FRONT.v1, b: FRONT.v0, pos: [0, -200, 0], at: [0, 0, 0] }, fw, fh]);
    const sw = Math.round((SIDE.h1 - SIDE.h0) * S_ORTHO * K), sh = fh;
    const side = await pg.evaluate(([d, c, w, h]) => window.renderView(d, c, w, h), [sc, { kind: 'ortho', l: SIDE.h0, r: SIDE.h1, t: SIDE.v1, b: SIDE.v0, pos: [200, 0, 0], at: [0, 0, 0] }, sw, sh]);
    const persp = await pg.evaluate(([d, c, w, h]) => window.renderView(d, c, w, h), [sc, { kind: 'persp', fov: PERSP.fov, pos: PERSP.pos, at: PERSP.at }, PERSP.w * K, PERSP.h * K]);
    const img = (g, r, h0, v1, wM, hM, k) => { const [x, y] = g.P(h0, v1); const s = g.scale(); const W = wM * s, H = hM * s;
      g.raw(`<image x="${x}" y="${y}" width="${W.toFixed(1)}" height="${H.toFixed(1)}" href="${r.fill}" preserveAspectRatio="none"/>`, 'back');
      g.raw(linesSvg(r.lines, x, y, k * (g.scale() / s)), 'mid'); };
    const pic = {
      file: T.file, title: T.title, sub: T.sub, noKey: true, barS: S_ORTHO, scaleNote: false,
      notes: ['How it stands: ' + T.stands, 'The canopy: ' + T.canopy, 'Scale bar: front and end views. The last view is in perspective.', 'Solid, no glass. The building is the base, unchanged. PROPOSED.'].flatMap(wrap),
      panels: [
        { head: 'FRONT, FROM THE ROAD', kind: 'e', h0: FRONT.h0, v0: FRONT.v0, v1: FRONT.v1, draw(g) { img(g, front, FRONT.h0, FRONT.v1, FRONT.h1 - FRONT.h0, FRONT.v1 - FRONT.v0, K); g.ground(FRONT.h0, FRONT.h1); T.front.forEach(([h, v, t, a]) => g.text(h, v, t, { fs: 20, anchor: a })); } },
        { head: 'FROM THE RIGHT END', note: ['Road on the left.'], kind: 's', h0: SIDE.h0 - 2.8, v0: SIDE.v0, v1: SIDE.v1, draw(g) { img(g, side, SIDE.h0, SIDE.v1, SIDE.h1 - SIDE.h0, SIDE.v1 - SIDE.v0, K); g.ground(SIDE.h0, SIDE.h1); } },
        { head: 'ARRIVING, FROM DOWN THE ROAD', kind: 's', S: 1, h0: 0, v0: 0, v1: PERSP.h, draw(g) { img(g, persp, 0, PERSP.h, PERSP.w, PERSP.h, K); } },
      ],
    };
    console.log(picture(pic));
  }
  await b.close(); srv.close();
})();
function wrap(t) { const words = t.split(' '), out = []; let l = ''; for (const w of words) { if ((l + ' ' + w).trim().length > 62) { out.push(l.trim()); l = w; } else l += ' ' + w; } if (l.trim()) out.push(l.trim()); return out; }
