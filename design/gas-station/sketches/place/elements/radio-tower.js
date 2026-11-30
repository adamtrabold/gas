// THE RADIO TOWER, out back (owner.md 53): "a radio tower out back for a pirate radio station. It should have cartoon lightning bolts and waves subtly coming out of it randomly think metropolis or Frankenstein".
// SHOWN ONLY BEHIND THE WORD `tower` (#place-night-tower, #place-day-tower, #view-radio-tower) until he says yes. Without the word this file builds nothing, declares no stuff and no light, and every route is as it was.
//
// What it is (concepts/tower/research.md has the sources; PROPOSED = ours, traced to his words or pictures):
// - A small guyed mast of the 1930s–50s, the kind a little AM or shortwave station had: a triangular steel lattice standing on a single point on a ribbed porcelain base insulator, on a concrete pier;
//   held by guy wires at three heights to three anchors, each guy broken near the mast by porcelain egg insulators; a red beacon on top (it reads as a lamp in black and white). Height 27 m (about 90 ft) — PROPOSED.
// - At the top, a ring and spokes: a real "top hat" (capacitive loading of a short mast), with two smaller rings hung under it — the two are PROPOSED, after the stacked rings of his Frankenstein still (inspo 35).
// - The beacon is in a wire cage (PROPOSED, after the caged lamp in inspo 37). It blinks, slowly, all night: the power never went off.
// - A tuning hut at the foot (real: the shed that holds the matching coils), a tin roof, a door; a wire from the station's back wall brings it power (PROPOSED: his pirate station runs off the station's power).
// - Where: out back, behind the east half of the station, 18 m behind its back wall (PROPOSED), so from the arrival it stands over the roof against the sky.
//
// THE BOLTS AND WAVES: "subtly… randomly". Nothing most of the time. Every so often (one dial, ?every=, the mean seconds between happenings; 40 by default, never sooner than 12 s apart, never in your first 15 s)
// the tip sends out three arcs either side, one after another, outward, each a flat band of grain that is there and gone (the cartoon radio wave). About one time in three it is a bolt instead: one or two flat
// cartoon zigzags of bare paper jump from the tip, flicker as real lightning restrikes do, and are gone in a third of a second, and the waves follow. At night the bolt is a real light: a lamp at the tip lights the
// back lot, the roof, the mast and the ground either side of the station, and the station throws its shadow toward you (a spot light with a shadow worked out only when a bolt fires).
// The shapes face you when they appear and stay as they are till they go. ?tfire=1 holds a bolt and its waves for a still (or the viewer); ?tfire=2 the waves alone.
const TX = 2, TN = 36, H = 27, FW = .9;   // the mast's foot (x, n), its height, the width of a face of its lattice
const GUYS = [9, 17.5, 25.5], GR = 15.5, GAZ = [0, 2.094, 4.189];   // guy heights, how far out the anchors are, their bearings (north, east of south, west of south)
const HUT = [TX + 2.6, TN - 2.4];   // the tuning hut's middle
export default {
  name: 'radio-tower',
  layer: 'tower',
  shownIn: ['place'],
  solid: k => k.PLACE && k.HASH.includes('tower') ? [[TX, TN, 1.1], [HUT[0] - 1.35, HUT[0] + 1.35, HUT[1] - 1.1, HUT[1] + 1.1], ...GAZ.map(a => [TX + Math.sin(a) * GR, TN + Math.cos(a) * GR, .7])] : [],
  view: { study: 'place', hide: ['shell', 'detail', 'canopy', 'slab', 'pumps', 'road', 'env'], orbit: [TX, 12, -TN, 46, 8, 80, -.6, .12] },
  build(k) {
    if (!k.HASH.includes('tower')) return;
    const { T, scene, v, num, inkMat, box, rod, wire, lamp, rng, K, LIT, Wc, NIGHT, STILL, VIEWER, RAD, BN } = k;
    const st = this.st = { on: false };
    const Wst = inkMat('steel', { tone: .3 }), Wwh = inkMat('steel', { tone: .95 }), Wpor = inkMat('plaster', { tone: .95, round: [2, 1] }), Whut = inkMat('plaster', { tone: .8, stain: 1 }), Wtin = inkMat('tin', { tone: .7, rust: 1 }), Wpier = Wc;
    const add = (m, shadow = true) => { m.castShadow = shadow; m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; };
    // the pier and the base insulator: a ribbed porcelain stack (the ribbed stack in inspo 37 is the same thing, at the size a tower stands on)
    box(1.5, 1.5, .9, TX, TN, 0, Wpier);
    { const pr = []; for (let i = 0; i <= 12; i++) pr.push(new T.Vector2(i % 2 ? .3 : .21, .9 + i * .07)); pr.unshift(new T.Vector2(0, .9)); pr.push(new T.Vector2(0, .9 + 12 * .07)); const g = new T.LatheGeometry(pr, 20), m = add(new T.Mesh(g, Wpor)); m.position.copy(v(TX, TN, 0)); }
    const U0 = .9 + .84, UT = U0 + 1.6;   // the top of the insulator (the mast's point stands on it); where the taper ends and the straight lattice begins
    // THE LATTICE: every member (legs, zigzag bracing, struts, the taper, the hat's spokes, the cage) is one box stretched between two points, all in one instanced mesh: one draw call
    const M = [], MW = []; const mem = (a, b, w, white) => (white ? MW : M).push([a, b, w]);
    const band = u => Math.floor((u - UT) / (H - UT) * 7) % 2 === 1;   // painted in seven bands, dark (aviation orange, in black and white) at the top and the foot, white between: how masts were marked for aircraft (research.md)
    const leg = (i, u) => { const a = i * 2.094 + .3, r = u < UT ? FW / 1.732 * (u - U0) / (UT - U0) : FW / 1.732; return v(TX + Math.sin(a) * r, TN + Math.cos(a) * r, u); };
    for (let i = 0; i < 3; i++) mem(leg(i, U0), leg(i, UT), .09);
    { const P = .62; let s = 0; for (let u = UT; u < H - .01; u += P, s++) for (let i = 0; i < 3; i++) { const j = (i + 1) % 3, u1 = Math.min(H, u + P); const w = band(u + P / 2); mem(leg(i, u), leg(i, u1), .085, w); mem(s % 2 ? leg(i, u) : leg(j, u), s % 2 ? leg(j, u1) : leg(i, u1), .04, w); if (s % 4 === 0) mem(leg(i, u), leg(j, u), .04, w); } }
    for (let i = 0; i < 3; i++) mem(leg(i, H), leg((i + 1) % 3, H), .04);
    // the top hat: six spokes out to a ring (the rings themselves are below), and a short pole up to the beacon
    const HR = [[H + .15, 2.1], [H - 1.1, 1.45], [H - 2.2, .95]];
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; mem(v(TX, TN, H + .15), v(TX + Math.sin(a) * HR[0][1], TN + Math.cos(a) * HR[0][1], H + .15), .035); }
    for (const [u, r] of HR.slice(1)) for (let i = 0; i < 3; i++) { const a = i * 2.094 + .3; mem(leg(i, u), v(TX + Math.sin(a) * r, TN + Math.cos(a) * r, u), .025); }
    mem(v(TX, TN, H), v(TX, TN, H + .9), .06);
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .4, c = (r, u) => v(TX + Math.sin(a) * r, TN + Math.cos(a) * r, u); mem(c(.2, H + .85), c(.2, H + 1.35), .014); mem(c(.2, H + 1.35), c(0, H + 1.45), .014); }   // the beacon's cage
    // the feed: from the hut to the foot of the mast, on a low frame
    mem(v(HUT[0] - 1.2, HUT[1] + .6, 1.6), v(TX + .3, TN - .1, 1.25), .05);
    [[M, Wst], [MW, Wwh]].forEach(([L, mat]) => { const o = new T.Object3D(), im = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), mat, L.length), d = new T.Vector3(), X = new T.Vector3(1, 0, 0);
      L.forEach(([a, b, w], i) => { d.subVectors(b, a); o.position.copy(a).add(b).multiplyScalar(.5); o.quaternion.setFromUnitVectors(X, d.clone().normalize()); o.scale.set(d.length(), w, w); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); add(im); });
    // the rings, one instanced torus, three sizes
    { const o = new T.Object3D(), im = new T.InstancedMesh(new T.TorusGeometry(1, .022, 5, 56), Wst, 3); HR.forEach(([u, r], i) => { o.position.copy(v(TX, TN, u)); o.rotation.set(Math.PI / 2, 0, 0); o.scale.set(r, r, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); add(im); }
    // the beacon: a globe in its cage. at night it blinks (about 20 a minute, as an obstruction beacon flashes); by day it is dark glass
    const globeOff = inkMat('glass', { tone: .35 }), globe = add(new T.Mesh(new T.SphereGeometry(.16, 14, 10), globeOff), false); globe.position.copy(v(TX, TN, H + 1.08));
    // the guys, broken by egg insulators near the mast, to three concrete anchors
    { const SEG = 6, gw = new T.InstancedMesh(new T.BoxGeometry(1, .022, .022), K, GUYS.length * 3 * SEG), eggs = new T.InstancedMesh(new T.SphereGeometry(.09, 8, 6), Wpor, GUYS.length * 3 * 2), anc = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), Wpier, 3), o = new T.Object3D(); let wi = 0, ei = 0;
      GAZ.forEach((a, j) => { const A = v(TX + Math.sin(a) * GR, TN + Math.cos(a) * GR, .35); o.position.copy(A); o.rotation.set(0, -a, 0); o.scale.set(.9, .7, .9); o.updateMatrix(); anc.setMatrixAt(j, o.matrix);
        GUYS.forEach(u => { const B = v(TX + Math.sin(a) * .25, TN + Math.cos(a) * .25, u); wire(gw, A, B, .12 + u * .004, wi, SEG); wi += SEG; [.08, .16].forEach(t => { o.position.lerpVectors(B, A, t); o.rotation.set(0, 0, 0); o.scale.set(1, 1.5, 1); o.updateMatrix(); eggs.setMatrixAt(ei++, o.matrix); }); }); });
      [gw, eggs, anc].forEach(m => add(m)); }
    // the tuning hut, and the power line to it from the station's back wall
    box(2.6, 2.1, 2.2, HUT[0], HUT[1], 0, Whut); box(2.9, 2.5, .1, HUT[0], HUT[1], 2.2, Wtin);
    { const dr = new T.Mesh(new T.PlaneGeometry(.8, 1.85), K); dr.position.copy(v(HUT[0] - .3, HUT[1] - 1.06, .95)); dr.rotation.y = Math.PI; scene.add(dr); }
    { const pw = new T.InstancedMesh(new T.BoxGeometry(1, .02, .02), K, 10); wire(pw, v(TX + 1.2, BN + .05, 3.3), v(HUT[0] - .6, HUT[1] - 1.05, 2.05), .5, 0, 10); add(pw).userData.layer = 'shell'; }   // (tagged with the building, so the viewer, which puts the building away, puts this away too)

    // ---- THE BOLTS AND WAVES. Made once; shown only while one happens
    const fx = new T.Group(); fx.position.copy(v(TX, TN, H + 1.1)); scene.add(fx); fx.visible = false;
    const r = rng(53);
    const boltG = s => { const R = rng(s), L = 7 + R() * 2.5, N = 4 + Math.floor(R() * 2), w0 = .75 + R() * .25, sh = [];
      const one = (x0, y0, len, n, w, dir) => { const pts = []; for (let i = 0; i <= n; i++) { const t = i / n, off = i === 0 || i === n ? 0 : (i % 2 ? 1 : -1) * (.42 + R() * .2) * len / n; pts.push([x0 + Math.cos(dir) * len * t - Math.sin(dir) * off, y0 + Math.sin(dir) * len * t + Math.cos(dir) * off, w * (1 - t) + .02]); }
        const s = new T.Shape(); pts.forEach(([x, y, hw], i) => { const nx = -Math.sin(dir) * hw, ny = Math.cos(dir) * hw; i ? s.lineTo(x + nx, y + ny) : s.moveTo(x + nx, y + ny); }); for (let i = pts.length - 1; i >= 0; i--) { const [x, y, hw] = pts[i]; s.lineTo(x + Math.sin(dir) * hw * .55, y - Math.cos(dir) * hw * .55); } sh.push(s); return pts; };   // a cartoon bolt: zigzag, heavy at the root, a point at the end; one edge sharper than the other
      const p = one(.25, 0, L, N, w0 * .5, 0); if (R() < .7) { const q = p[2]; one(q[0], q[1], L * .45, 3, w0 * .28, (R() < .5 ? 1 : -1) * (.5 + R() * .3)); }   // most of them fork once
      return new T.ShapeGeometry(sh); };
    const BG = [1, 2, 3, 4, 5].map(boltG), bolts = [0, 1].map(() => { const m = new T.Mesh(BG[0], LIT); m.castShadow = false; fx.add(m); return m; });
    // a wave: an arc either side of the tip, a flat band of grain. its tone is its own light (a dark stuff that glows), so it reads the same in any light: grey grain on the night, darker than the day sky
    const waveM = inkMat('plaster', { tone: 0, bare: 1, amb: 0 }); waveM.emissive.setScalar(NIGHT ? num('wavenight', .3) : num('waveday', .1));
    const WR = [2.4, 3.7, 5.0], waves = WR.map((R0, i) => { const g = [-1, 1].map(s => new T.RingGeometry(R0, R0 + .2 - i * .03, 24, 1, s > 0 ? -.62 : Math.PI - .62, 1.24)), m = new T.Mesh(mergeG(T, g), waveM); m.castShadow = false; fx.add(m); return m; });
    // the bolt's light: only at night; on all night at nothing, so that a bolt never makes the phone build its shaders again (switching a light in and out does). its shadow is worked out only when a bolt fires
    let L = null; if (NIGHT && num('boltlight', 1)) { L = new T.SpotLight(0xffffff, 0, 0, 1.25, .35, 2); L.position.copy(v(TX, TN, H + 1)); L.target.position.copy(v(TX - 1, TN - 26, 0)); L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.camera.near = 2; L.shadow.camera.far = 140; L.shadow.bias = -.002; L.shadow.radius = 2; L.shadow.autoUpdate = !!num('boltauto', 0); L.shadow.needsUpdate = true; scene.add(L, L.target); lamp(L, 6); }
    const PEAK = num('boltl', 1500), EVERY = Math.max(5, num('every', 40)), t0 = performance.now() / 1000;
    Object.assign(st, { mid: new T.Vector3(), fx, bolts, waves, BG, globe, globeOff, L, PEAK, r, kind: null, at: t0 + 15 + Math.max(0, -Math.log(1 - r() * .999) * EVERY * .5), gap: () => Math.max(12, -Math.log(1 - r() * .999) * EVERY), NIGHT, STILL, VIEWER, LIT });
    const hold = num('tfire', 0); if (hold) { st.hold = hold; this.fire(st, hold === 2 ? 'waves' : 'bolt', t0, VIEWER ? [TX + 46 * Math.sin(num('az', -.6)), -TN + 46 * Math.cos(num('az', -.6))] : [num('x', 0), num('n', -21) * -1]); }
  },
  // start a happening: face it toward you, pick its shapes
  fire(st, kind, now, eye) { st.kind = kind; st.start = now; const { fx, bolts, BG, r } = st; fx.rotation.set(0, Math.atan2(eye[0] - fx.position.x, eye[1] - fx.position.z), 0); fx.visible = true;
    bolts.forEach((b, i) => { b.visible = false; b.geometry = BG[Math.floor(r() * BG.length)]; const right = (r() < .5) !== (i === 1), tilt = r() < .25 ? r() * .5 : -(.1 + r() * .85); b.rotation.set(0, 0, right ? tilt : Math.PI - tilt); b.userData.on = kind === 'bolt' && (i === 0 || r() < .4); });
    if (kind === 'bolt' && st.L) { fx.updateMatrixWorld(true); st.L.position.copy(st.mid.set(3.5, 0, 0).applyMatrix4(bolts[0].matrixWorld)); st.L.shadow.needsUpdate = true; } },   // the light is where the bolt is, out beside the tip, not at its middle (from there the top hat threw a perfect ring of shadow on the ground)
  frame(k, you) {
    const st = this.st; if (!st || !st.fx) return; const now = performance.now() / 1000;
    if (st.NIGHT) { const b = st.hold || st.STILL || st.VIEWER ? true : (now % 3) < .9; st.globe.material = b ? st.LIT : st.globeOff; }
    if (st.hold) { const t = st.kind === 'bolt' ? .03 : 1.0; this.show(st, t); return; }
    if (st.STILL || st.VIEWER) return;
    if (!st.kind && now >= st.at) this.fire(st, this.st.r() < .34 ? 'bolt' : 'waves', now, [you.x, -you.n]);
    if (st.kind) { const t = now - st.start, end = st.kind === 'bolt' ? 2.0 : 1.6; if (t > end) { st.kind = null; st.fx.visible = false; if (st.L) st.L.intensity = 0; st.at = now + st.gap(); return; } this.show(st, t); }
  },
  // what shows t seconds into a happening. bolt: on 70 ms, off 60, on again 170 (dimmer), gone; the waves start as it goes. waves alone: from the start
  show(st, t) { const b = st.kind === 'bolt', fl = !b ? 0 : t < .07 ? 1 : t < .13 ? 0 : t < .3 ? .6 : 0, w0 = b ? .3 : 0;
    st.bolts.forEach(m => { m.visible = fl > 0 && m.userData.on; });
    if (st.L) st.L.intensity = st.PEAK * fl;
    st.waves.forEach((m, i) => { const a = t - w0 - i * .3; m.visible = st.hold ? (b || true) : a > 0 && a < .45; }); },
};
// two geometries as one (a wave's two arcs), so each wave is one draw call
function mergeG(T, gs) { const pos = [], idx = []; let o = 0; gs.forEach(g => { const p = g.attributes.position.array, ix = g.index.array; for (let i = 0; i < p.length; i++) pos.push(p[i]); for (let i = 0; i < ix.length; i++) idx.push(ix[i] + o); o += p.length / 3; });
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.setAttribute('normal', new T.Float32BufferAttribute(pos.map((_, i) => i % 3 === 2 ? 1 : 0), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(o * 2).fill(0), 2)); return g; }
