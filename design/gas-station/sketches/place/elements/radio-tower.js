// THE RADIO TOWER, out back (owner.md 53): "a radio tower out back for a pirate radio station. It should have cartoon lightning bolts and waves subtly coming out of it randomly think metropolis or Frankenstein".
// Then, having walked it (owner.md 58): "I want the radio tower to look more old school and the circles to come out as if they were flat ripples not vertical ripples. There sound be multiple levels that are moving outward
// from a center level both horizontally and vertically".
// SHOWN ONLY BEHIND THE WORD `tower` (#place-night-tower, #place-day-tower, #view-radio-tower) until he says yes. Without the word this file builds nothing, declares no stuff and no light, and every route is as it was.
//
// What it is (concepts/tower/research.md has the sources; PROPOSED = ours, traced to his words or pictures):
// - A self-supporting tower of the 1920s–30s: four legs splayed wide at the foot, X-braced panels, drawing in to a small railed gallery at 22 m, then a slim spire. No guys, no paint bands.
//   Each leg stands on a ribbed porcelain insulator on a concrete footing (real: the four-legged broadcast towers of the early 1930s stood insulated on all four feet; the ribbed stack is in inspo 37).
// - Between the gallery and the spire, a tall ribbed insulator stack (real practice for a spire fed apart from the tower; the look is inspo 37's). Height overall about 29.5 m — PROPOSED.
// - At the top: a ring, and over it a glass globe lamp in a wire cage that blinks all night (the caged lamp of inspo 37, as the finial; the ring after inspo 35 and the period's pictures of radio). PROPOSED.
// - Old and patched (he is a squatter running a pirate station): some members rusted, a few braces gone. PROPOSED.
// - A tuning hut beside it (real), a feed from the hut to the nearest leg, and a wire from the station's back wall to the hut (PROPOSED: his station runs on the power that never went off).
// - Where: out back, behind the east half of the station, 12 m behind its back wall (PROPOSED), so it stands over the roof as you arrive.
//
// THE RIPPLES AND BOLTS: "subtly… randomly". Nothing most of the time. Every so often (one dial, ?every=, the mean seconds between happenings: 75 by default; never sooner than 20 s apart, never in your first 15 s)
// the spire sends out ripples: FLAT RINGS lying level round it, like rings on water, real rings in the world (so they are ellipses from where you stand and pass in front of and behind the spire). They start at a centre
// level and open out both ways: each ring grows outward and thins away to nothing, and new levels start above and below the centre one in turn, drifting apart as they go. About one time in four it is a bolt instead:
// a flat cartoon zigzag of bare paper strikes down the spire through where the rings will be (inspo 35: the spark running down through the rings), sometimes a second jumps out sideways; it flickers as lightning
// restrikes do and is gone in a third of a second; then the ripples. At night the bolt is a real light (a spot light, shadow worked out only when a bolt fires).
// Stills: ?tfire=1 holds a bolt (and its ripples, ?tt= seconds in), ?tfire=2 the ripples alone at ?tt= seconds (default 1.1).
const TX = 2, TN = 36, HG = 22, HS = 28.6;   // the tower's middle (x, n); the gallery's height; the top of the spire
const W0 = 3.5, WG = .55, U0 = 1.25;          // half its width at the foot and at the gallery; where the legs leave their insulators
const hw = u => WG + (W0 - WG) * Math.pow(Math.max(0, 1 - (u - U0) / (HG - U0)), 1.7);   // the legs curve in as they rise
const HUT = [TX + 5.2, TN - 5.4];
const UC = 25.6, LEV = [0, 1, -1, 2, -2], LGAP = 1.15, PER = 2, RSEG = 72;   // the ripples: centre level, the levels in the order they start, their spacing, rings per level, segments round a ring
export default {
  name: 'radio-tower',
  layer: 'tower',
  shownIn: ['place'],
  solid: k => k.PLACE && k.HASH.includes('tower') ? [...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => [TX + a * W0, TN + b * W0, .75]), [HUT[0] - 1.35, HUT[0] + 1.35, HUT[1] - 1.1, HUT[1] + 1.1]] : [],
  view: { study: 'place', hide: ['shell', 'detail', 'canopy', 'slab', 'pumps', 'road', 'env'], orbit: [TX, 13, -TN, 50, 8, 85, -.6, .1] },
  build(k) {
    if (!k.HASH.includes('tower')) return;
    const { T, scene, v, num, inkMat, box, wire, lamp, rng, K, LIT, Wc, NIGHT, STILL, VIEWER, BN } = k;
    const st = this.st = {};
    const Wst = inkMat('steel', { tone: .3 }), Wru = inkMat('steel', { tone: .42, rust: 1.6, seed: [4, 9] }), Wpor = inkMat('plaster', { tone: .95, round: [2, 1] }), Whut = inkMat('plaster', { tone: .8, stain: 1 }), Wtin = inkMat('tin', { tone: .7, rust: 1 });
    const add = (m, shadow = true) => { m.castShadow = shadow; m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; };
    // ribbed porcelain: one lathe, ribs alternating; n ribs, r1 the rib, r0 the waist
    const ribbed = (n, r0, r1, step) => { const pr = [new T.Vector2(0, 0)]; for (let i = 0; i <= n; i++) pr.push(new T.Vector2(i % 2 ? r1 : r0, i * step)); pr.push(new T.Vector2(0, n * step)); return new T.LatheGeometry(pr, 18); };
    // the four feet: footings, each with a ribbed insulator, all one instanced mesh each
    const C = [[1, 1], [1, -1], [-1, -1], [-1, 1]];
    { const fo = new T.InstancedMesh(new T.BoxGeometry(1.2, .6, 1.2), Wc, 4), ins = new T.InstancedMesh(ribbed(8, .13, .2, .08), Wpor, 4), o = new T.Object3D();
      C.forEach(([a, b], i) => { o.position.copy(v(TX + a * W0, TN + b * W0, .3)); o.updateMatrix(); fo.setMatrixAt(i, o.matrix); o.position.copy(v(TX + a * W0, TN + b * W0, .6)); o.updateMatrix(); ins.setMatrixAt(i, o.matrix); }); add(fo); add(ins); }
    // THE LATTICE: every member is a box stretched between two points. Two instanced meshes: sound steel, and the rusted (one in three, at random from k.rng). A few braces are missing
    const R = rng(58), M = [[], []], mem = (a, b, w, keep = 1) => { if (R() > keep) return; M[R() < .3 ? 1 : 0].push([a, b, w]); };
    const corner = (i, u, half = hw(u)) => v(TX + C[i][0] * half, TN + C[i][1] * half, u);
    { const us = [U0]; while (us[us.length - 1] < HG - .01) { const u = us[us.length - 1]; us.push(Math.min(HG, u + Math.max(1.1, Math.min(3.4, hw(u) * 1.15)))); }
      for (let p = 0; p < us.length - 1; p++) { const a = us[p], b = us[p + 1];
        for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; mem(corner(i, a), corner(i, b), .16 - .08 * a / HG); mem(corner(i, b), corner(j, b), .07); mem(corner(i, a), corner(j, b), .05, .95); mem(corner(j, a), corner(i, b), .05, .95); }
        if (p % 3 === 1) { mem(corner(0, b), corner(2, b), .05); mem(corner(1, b), corner(3, b), .05); } } }   // the legs heavier at the foot; horizontals at each panel; an X in every face of every panel; a cross brace in plan every third panel
    // the gallery: a deck, posts and (below) a rail ring. the spire: a slim four-legged lattice from the insulator stack to the top
    const SU0 = HG + 1.3, SW = .3; for (let i = 0; i < 4; i++) { const ang = i * Math.PI / 2 + Math.PI / 4, p = (r, u) => v(TX + Math.cos(ang) * r, TN + Math.sin(ang) * r, u); mem(p(1.35, HG + .1), p(1.35, HG + 1.05), .05); }
    { const sp = u => SW * (1 - (u - SU0) / (HS - SU0)) + .05; let s = 0; for (let u = SU0; u < HS - .01; u += .55, s++) { const u1 = Math.min(HS, u + .55); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; mem(corner(i, u, sp(u)), corner(i, u1, sp(u1)), .05); mem(corner(s % 2 ? i : j, u, sp(u)), corner(s % 2 ? j : i, u1, sp(u1)), .025); } } }
    for (let i = 0; i < 6; i++) { const ang = i * Math.PI / 3, c = (r, u) => v(TX + Math.cos(ang) * r, TN + Math.sin(ang) * r, u); mem(c(.36, HS + .5), c(.36, HS + 1.2), .02); mem(c(.36, HS + 1.2), c(0, HS + 1.4), .02); }   // the lamp's cage
    mem(v(HUT[0] - 1.1, HUT[1] + 1.0, 1.7), corner(1, 1.4), .06);   // the feed, from the hut to the nearest leg
    M.forEach((L, q) => { const o = new T.Object3D(), im = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), q ? Wru : Wst, L.length), d = new T.Vector3(), X = new T.Vector3(1, 0, 0);
      L.forEach(([a, b, w], i) => { d.subVectors(b, a); o.position.copy(a).add(b).multiplyScalar(.5); o.quaternion.setFromUnitVectors(X, d.clone().normalize()); o.scale.set(d.length(), w, w); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); add(im); });
    box(2.9, 2.9, .12, TX, TN, HG - .02, Wst);   // the gallery's deck
    { const g = add(new T.Mesh(ribbed(14, .2, .3, .09), Wpor)); g.position.copy(v(TX, TN, HG + .1)); }   // the insulator stack the spire stands on
    // the rings that are part of the tower: the gallery rail, and the ring at the top. no shadow from them (a flash just above threw a perfect ring of shadow on the ground); one instanced torus
    { const im = new T.InstancedMesh(new T.TorusGeometry(1, .05, 6, 64), Wst, 2), o = new T.Object3D(); [[HG + 1.05, 1.9, 1], [HS + .3, 1.25, 1.4]].forEach(([u, r, t], i) => { o.position.copy(v(TX, TN, u)); o.rotation.set(Math.PI / 2, 0, 0); o.scale.set(r, r, t); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); add(im, false); }
    // the lamp: a glass globe in its cage, the finial. at night it blinks (about 20 a minute); by day it is dark glass
    const globeOff = inkMat('glass', { tone: .35 }), globe = add(new T.Mesh(new T.SphereGeometry(.3, 16, 12), globeOff), false); globe.position.copy(v(TX, TN, HS + .82));
    // the tuning hut, and the power line to it from the station's back wall
    box(2.6, 2.1, 2.2, HUT[0], HUT[1], 0, Whut); box(2.9, 2.5, .1, HUT[0], HUT[1], 2.2, Wtin);
    { const dr = new T.Mesh(new T.PlaneGeometry(.8, 1.85), K); dr.position.copy(v(HUT[0] - .3, HUT[1] - 1.06, .95)); dr.rotation.y = Math.PI; scene.add(dr); }
    { const pw = new T.InstancedMesh(new T.BoxGeometry(1, .02, .02), K, 10); wire(pw, v(TX + 1.2, BN + .05, 3.3), v(HUT[0] - .9, HUT[1] - 1.05, 2.05), .5, 0, 10); add(pw).userData.layer = 'shell'; }   // (tagged with the building, so the viewer, which puts the building away, puts this away too)

    // ---- THE RIPPLES. One mesh, every ring in it: its points are rewritten each frame while ripples are out (a ring's radius, width and level all change, which a scale can't do). Both faces, so they show from below
    const NR = LEV.length * PER, VR = (RSEG + 1) * 2, pos = new Float32Array(NR * VR * 3), nor = new Float32Array(NR * VR * 3), idx = [];
    for (let q = 0; q < NR; q++) for (let s = 0; s < RSEG; s++) { const a = q * VR + s * 2, b = a + 2; idx.push(a, b, a + 1, a + 1, b, b + 1, a, a + 1, b, a + 1, b + 1, b); }
    for (let i = 0; i < nor.length; i += 3) nor[i + 1] = 1;
    const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(pos, 3)); rg.setAttribute('normal', new T.BufferAttribute(nor, 3)); rg.setAttribute('uv', new T.BufferAttribute(new Float32Array(NR * VR * 2), 2)); rg.setIndex(idx);
    // its tone is its own light (a dark stuff that glows), so it reads the same in any light: grey grain on the night, darker than the day sky. it fades by thinning, so the grain stays grain
    const waveM = inkMat('plaster', { tone: 0, bare: 1, amb: 0 }); waveM.emissive.setScalar(NIGHT ? num('wavenight', .32) : num('waveday', .1));
    const rip = new T.Mesh(rg, waveM); rip.castShadow = false; rip.frustumCulled = false; rip.visible = false; scene.add(rip);
    // ---- THE BOLTS: flat cartoon zigzags of bare paper on a plane that faces you when one strikes
    const fx = new T.Group(); fx.position.copy(v(TX, TN, HS + 1.0)); scene.add(fx); fx.visible = false;
    const r = rng(53);
    const boltG = s => { const R2 = rng(s), L = 6.5 + R2() * 2, N = 4 + Math.floor(R2() * 2), w0 = .75 + R2() * .25, sh = [];
      const one = (x0, y0, len, n, w, dir) => { const pts = []; for (let i = 0; i <= n; i++) { const t = i / n, off = i === 0 || i === n ? 0 : (i % 2 ? 1 : -1) * (.42 + R2() * .2) * len / n; pts.push([x0 + Math.cos(dir) * len * t - Math.sin(dir) * off, y0 + Math.sin(dir) * len * t + Math.cos(dir) * off, w * (1 - t) + .02]); }
        const sp = new T.Shape(); pts.forEach(([x, y, h], i) => { const nx = -Math.sin(dir) * h, ny = Math.cos(dir) * h; i ? sp.lineTo(x + nx, y + ny) : sp.moveTo(x + nx, y + ny); }); for (let i = pts.length - 1; i >= 0; i--) { const [x, y, h] = pts[i]; sp.lineTo(x + Math.sin(dir) * h * .55, y - Math.cos(dir) * h * .55); } sh.push(sp); return pts; };   // zigzag, heavy at the root, a point at the end
      const p = one(.25, 0, L, N, w0 * .5, 0); if (R2() < .7) { const q = p[2]; one(q[0], q[1], L * .45, 3, w0 * .28, (R2() < .5 ? 1 : -1) * (.5 + R2() * .3)); }   // most of them fork once
      return new T.ShapeGeometry(sh); };
    const BG = [1, 2, 3, 4, 5].map(boltG), bolts = [0, 1].map(() => { const m = new T.Mesh(BG[0], LIT); m.castShadow = false; fx.add(m); return m; });
    // the bolt's light: only at night; in the scene all night at nothing, so a bolt never makes the phone build its shaders again (putting a light in or out does). its shadow is worked out only when a bolt fires
    let L = null; if (NIGHT && num('boltlight', 1)) { L = new T.SpotLight(0xffffff, 0, 0, 1.25, .35, 2); L.position.copy(v(TX, TN, HS)); L.target.position.copy(v(TX - 1, TN - 26, 0)); L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.camera.near = 2; L.shadow.camera.far = 140; L.shadow.bias = -.002; L.shadow.radius = 2; L.shadow.autoUpdate = false; L.shadow.needsUpdate = true; scene.add(L, L.target); lamp(L, 6); }
    const PEAK = num('boltl', 1500), EVERY = Math.max(5, num('every', 75)), t0 = performance.now() / 1000;
    Object.assign(st, { mid: new T.Vector3(), fx, bolts, BG, rip, pos, rg, globe, globeOff, L, PEAK, r, kind: null, at: t0 + 15 + Math.max(0, -Math.log(1 - r() * .999) * EVERY * .5), gap: () => Math.max(20, -Math.log(1 - r() * .999) * EVERY), NIGHT, STILL, VIEWER, LIT });
    const hold = num('tfire', 0); if (hold) { st.hold = hold; st.tt = num('tt', hold === 2 ? 1.1 : .03); this.fire(st, hold === 2 ? 'waves' : 'bolt', t0, VIEWER ? [TX + 50 * Math.sin(num('az', -.6)), -TN + 50 * Math.cos(num('az', -.6))] : [num('x', 0), -num('n', -21)]); }
  },
  // start a happening: pick its bolts and face them toward you
  fire(st, kind, now, eye) { st.kind = kind; st.start = now; const { fx, bolts, BG, r } = st; fx.rotation.set(0, Math.atan2(eye[0] - fx.position.x, eye[1] - fx.position.z), 0); fx.visible = kind === 'bolt';
    bolts.forEach((b, i) => { b.visible = false; b.geometry = BG[Math.floor(r() * BG.length)];
      if (i === 0) b.rotation.set(0, 0, -Math.PI / 2 + (r() - .5) * .35); else { const right = r() < .5, tilt = -(.1 + r() * .7); b.rotation.set(0, 0, right ? tilt : Math.PI - tilt); }   // the first strikes down the spire through the rings; a second may jump out sideways
      b.userData.on = kind === 'bolt' && (i === 0 || r() < .4); });
    if (kind === 'bolt' && st.L) { fx.updateMatrixWorld(true); st.L.position.copy(st.mid.set(2.5, 0, 0).applyMatrix4(bolts[0].matrixWorld)).add(new T0(1.2, 0, 0)); st.L.shadow.needsUpdate = true; } },
  frame(k, you) {
    const st = this.st; if (!st || !st.rip) return; const now = performance.now() / 1000;
    if (st.NIGHT) { const b = st.hold || st.STILL || st.VIEWER ? true : (now % 3) < .9; st.globe.material = b ? st.LIT : st.globeOff; }
    if (st.hold) { this.show(st, st.tt); return; }
    if (st.STILL || st.VIEWER) return;
    if (!st.kind && now >= st.at) this.fire(st, st.r() < .25 ? 'bolt' : 'waves', now, [you.x, -you.n]);
    if (st.kind) { const t = now - st.start; if (t > 4.6) { st.kind = null; st.fx.visible = st.rip.visible = false; if (st.L) st.L.intensity = 0; st.at = now + st.gap(); return; } this.show(st, t); }
  },
  // what shows t seconds into a happening. bolt: on 70 ms, off 60, on again 170 (dimmer), gone; the ripples start as it goes. ripples alone: from the start
  show(st, t) { const b = st.kind === 'bolt', fl = !b ? 0 : t < .07 ? 1 : t < .13 ? 0 : t < .3 ? .6 : 0;
    st.bolts.forEach(m => { m.visible = fl > 0 && m.userData.on; });
    if (st.L) st.L.intensity = st.PEAK * fl;
    st.rip.visible = this.ripples(st, t - (b ? .22 : 0)) > 0; },
  // the ripples at time t: each level starts in turn (centre, then one above and one below, then the next two), each sends PER rings outward. a ring grows from 0.9 m to about 9 m in 2.2 s and thins to nothing; its level drifts away from the centre as it goes
  ripples(st, t) { const P = st.pos, D = 2.2; let shown = 0;
    LEV.forEach((j, li) => { for (let q = 0; q < PER; q++) { const n = li * PER + q, s = Math.abs(j) * .3 + q * .6, p = (t - s) / D, on = p > 0 && p < 1, rad = .9 + 8.2 * Math.pow(Math.max(p, 0), .75), w = on ? .55 * Math.pow(1 - p, 1.4) * (1 - Math.abs(j) * .14) : 0, u = UC + j * LGAP * (1 + .7 * Math.max(p, 0)), base = n * (RSEG + 1) * 6;
        if (on) shown++;
        for (let sg = 0; sg <= RSEG; sg++) { const a = sg / RSEG * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a), o = base + sg * 6; P[o] = TX + c * rad; P[o + 1] = u; P[o + 2] = -TN + sn * rad; P[o + 3] = TX + c * (rad + w); P[o + 4] = u; P[o + 5] = -TN + sn * (rad + w); } } });
    st.rg.attributes.position.needsUpdate = true; return shown; },
};
// a small stand-in so fire() can nudge a vector without the kit's T (elements import nothing)
function T0(x, y, z) { this.x = x; this.y = y; this.z = z; }
