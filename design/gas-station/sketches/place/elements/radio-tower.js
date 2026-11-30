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
    const { T, scene, v, num, inkMat, box, wire, lamp, glow, rng, K, LIT, Wc, NIGHT, STILL, VIEWER, BN } = k;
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
    box(2.9, 2.9, .06, TX, TN, HG - .02, Wst);   // the gallery's deck
    { const g = add(new T.Mesh(ribbed(14, .2, .3, .09), Wpor)); g.position.copy(v(TX, TN, HG + .1)); }   // the insulator stack the spire stands on
    // the rings that are part of the tower: the gallery rail, and the ring at the top. no shadow from them (a flash just above threw a perfect ring of shadow on the ground); one instanced torus
    { const im = new T.InstancedMesh(new T.TorusGeometry(1, .05, 6, 64), Wst, 2), o = new T.Object3D(); [[HG + 1.05, 1.9, 1], [HS + .3, 1.25, 1.4]].forEach(([u, r, t], i) => { o.position.copy(v(TX, TN, u)); o.rotation.set(Math.PI / 2, 0, 0); o.scale.set(r, r, t); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); add(im, false); }
    // the lamp: a glass globe in its cage, the finial. at night it blinks (about 20 a minute); by day it is dark glass
    const globeOff = inkMat('glass', { tone: .35 }), globe = add(new T.Mesh(new T.SphereGeometry(.3, 16, 12), globeOff), false); globe.position.copy(v(TX, TN, HS + .82));
    // the tuning hut, and the power line to it from the station's back wall
    box(2.6, 2.1, 2.2, HUT[0], HUT[1], 0, Whut); box(2.9, 2.5, .1, HUT[0], HUT[1], 2.2, Wtin);
    { const dr = new T.Mesh(new T.PlaneGeometry(.8, 1.85), K); dr.position.copy(v(HUT[0] - .3, HUT[1] - 1.06, .95)); dr.rotation.y = Math.PI; scene.add(dr); }
    { const pw = new T.InstancedMesh(new T.BoxGeometry(1, .02, .02), K, 10); wire(pw, v(TX + 1.2, BN + .05, 3.3), v(HUT[0] - .9, HUT[1] - 1.05, 2.05), .5, 0, 10); add(pw).userData.layer = 'shell'; }   // (tagged with the building, so the viewer, which puts the building away, puts this away too)

    // ---- THE RIPPLES. One mesh, every ring in it: its points are rewritten each frame while ripples are out (radius, width, level and wobble all change along a ring, which a scale can't do). Both faces, so they show from below
    const NR = LEV.length * PER, VR = (RSEG + 1) * 2, pos = new Float32Array(NR * VR * 3), nor = new Float32Array(NR * VR * 3), idx = [];
    for (let q = 0; q < NR; q++) for (let s = 0; s < RSEG; s++) { const a = q * VR + s * 2, b = a + 2; idx.push(a, b, a + 1, a + 1, b, b + 1, a, a + 1, b, a + 1, b + 1, b); }
    for (let i = 0; i < nor.length; i += 3) nor[i + 1] = 1;
    const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(pos, 3)); rg.setAttribute('normal', new T.BufferAttribute(nor, 3)); rg.setAttribute('uv', new T.BufferAttribute(new Float32Array(NR * VR * 2), 2)); rg.setIndex(idx);
    // the rings give their own light (a dark stuff that glows), so they read the same in any light: pale grain on the night, darker than the day sky. they fade by thinning and breaking, so the grain stays grain
    const waveM = inkMat('plaster', { tone: 0, bare: 1, amb: 0 }); waveM.emissive.setScalar(NIGHT ? num('wavenight', .4) : num('waveday', .1));
    const rip = new T.Mesh(rg, waveM); rip.castShadow = false; rip.frustumCulled = false; rip.visible = false; scene.add(rip);
    // ---- THE SPARKS: arcs between ring levels, arcs crawling round a ring, little forks thrown off a rim, the spark running down the spire through the stack, and the big bolt. All thin ribbons of bare paper (paint),
    // rebuilt each frame while one is out, laid square to you. One mesh, one draw call. Their shapes change 18 times a second and come from a stream seeded by the moment, so a still repeats
    const SMAX = 900, spos = new Float32Array(SMAX * 4 * 3), sidx = []; for (let i = 0; i < SMAX; i++) { const a = i * 4; sidx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3, a, a + 2, a + 1, a + 2, a + 3, a + 1); }
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(spos, 3)); sg.setIndex(sidx); sg.setDrawRange(0, 0);
    const spark = new T.Mesh(sg, LIT); spark.frustumCulled = false; spark.castShadow = false; spark.visible = false; scene.add(spark);
    // ---- THE GLOW (core/glow.js): round the lamp (always at night, as it blinks), round the sparks at the top, round a bolt. And, behind the word `tower` only for now, round the canopy lamp and the lit pump globe (owner.md 61: the glow is the electricity's, everywhere)
    const gLamp = glow([TX, TN, HS + .82], 2.2, .8), gSpark = glow([TX, TN, UC], 6, 0), gBolt = glow([TX, TN, HS - 2], 5, 0);
    if (NIGHT && k.TOG) { glow([-6.8, 12, 3.44], 1.6, .75); glow([-8.2, 11.5, 2.07], .9, .55); }
    // the light the electricity gives, for real: only at night; in the scene all night at nothing, so a spark never makes the phone build its shaders again (putting a light in or out does). its shadow is worked out once as each happening starts
    let L = null; if (NIGHT && num('boltlight', 1)) { L = new T.SpotLight(0xffffff, 0, 0, 1.25, .35, 2); L.position.copy(v(TX + 1.6, TN - 1.6, UC)); L.target.position.copy(v(TX - 1, TN - 26, 0)); L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.camera.near = 1; L.shadow.camera.far = 140; L.shadow.bias = -.002; L.shadow.radius = 2; L.shadow.autoUpdate = false; L.shadow.needsUpdate = true; scene.add(L, L.target); lamp(L, 6); }
    const PEAK = num('boltl', 1500), EVERY = Math.max(5, num('every', 75)), t0 = performance.now() / 1000, r = rng(53);
    Object.assign(st, { T, rip, pos, rg, spark, spos, sg, gLamp, gSpark, gBolt, globe, globeOff, L, PEAK, r, kind: null, at: t0 + 15 + Math.max(0, -Math.log(1 - r() * .999) * EVERY * .5), gap: () => Math.max(20, -Math.log(1 - r() * .999) * EVERY), NIGHT, STILL, VIEWER, LIT });
    const hold = num('tfire', 0); if (hold) { st.hold = hold; st.tt = num('tt', hold === 2 ? 1.0 : .03); this.fire(st, hold === 2 ? 'waves' : 'bolt', t0); }
  },
  fire(st, kind, now) { st.kind = kind; st.start = now; st.seed = 1 + Math.floor(st.r() * 1e6); if (st.L) st.L.shadow.needsUpdate = true; },
  frame(k, you) {
    const st = this.st; if (!st || !st.rip) return; const now = performance.now() / 1000;
    if (st.NIGHT) { const b = st.hold || st.STILL || st.VIEWER ? true : (now % 3) < .9; st.globe.material = b ? st.LIT : st.globeOff; st.gLamp.set(b ? .8 : 0); }
    if (st.hold) { this.show(st, st.tt, you.eye); return; }
    if (st.STILL || st.VIEWER) return;
    if (!st.kind && now >= st.at) this.fire(st, st.r() < .25 ? 'bolt' : 'waves', now);
    if (st.kind) { const t = now - st.start; if (t > 3.6) { st.kind = null; st.rip.visible = st.spark.visible = false; st.gSpark.set(0); st.gBolt.set(0); if (st.L) st.L.intensity = 0; st.at = now + st.gap(); return; } this.show(st, t, you.eye); }
  },
  // everything that shows t seconds into a happening, seen from E
  show(st, t, E) {
    const b = st.kind === 'bolt', fl = !b ? 0 : t < .07 ? 1 : t < .13 ? 0 : t < .3 ? .6 : 0, tr = t - (b ? .22 : 0);
    // a stream of its own for this moment: the sparks change 18 times a second
    let s = (st.seed * 7919 + Math.floor(t * 18) * 104729) % 2147483646 + 1; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const rings = this.ripples(st, tr), life = Math.max(0, Math.min(1, tr / .25)) * Math.max(0, 1 - Math.max(0, tr - 1.2) / 1.4);   // how alive it is: comes up fast, dies away over the second half
    // the sparks
    const P = st.spos; let n = 0; const T = st.T, A = new T.Vector3(), B = new T.Vector3(), D = new T.Vector3(), S = new T.Vector3(), M = new T.Vector3();
    const seg = (a, b2, w) => { if (n >= 900) return; D.subVectors(b2, a); M.addVectors(a, b2).multiplyScalar(.5); S.subVectors(E, M).cross(D).normalize().multiplyScalar(w / 2); const o = n * 12; [[a, 1], [a, -1], [b2, 1], [b2, -1]].forEach(([p, sg], i) => { P[o + i * 3] = p.x + S.x * sg; P[o + i * 3 + 1] = p.y + S.y * sg; P[o + i * 3 + 2] = p.z + S.z * sg; }); n++; };
    const zig = (a, b2, k, j, w, fork) => { let prev = a.clone(); for (let i = 1; i <= k; i++) { const q = new T.Vector3().lerpVectors(a, b2, i / k); if (i < k) q.add(new T.Vector3((R() - .5) * j, (R() - .5) * j * .6, (R() - .5) * j)); seg(prev, q, w * (1 - .5 * i / k)); if (fork && i === 2 && R() < .6) zig(q, q.clone().add(new T.Vector3((R() - .5) * 2.4, -R() * 1.6, (R() - .5) * 2.4)), 3, j * .6, w * .6, false); prev = q; } };
    const onRing = (q, a, lift = 0) => { const g = rings[q]; return g ? new T.Vector3(TX + Math.cos(a) * g.rad, g.u + lift, -TN + Math.sin(a) * g.rad) : null; };
    if (b && fl > 0) { const top = new T.Vector3(TX, HS + .9, -TN); zig(top, new T.Vector3(TX + (R() - .5) * .8, HG - 3.5, -TN), 7, 1.1, .5, true); if (R() < .5) zig(top, top.clone().add(new T.Vector3((R() - .5) * 12, -3 - R() * 3, (R() - .5) * 12)), 6, 1.4, .35, true); }   // the bolt: down the spire through the stack (inspo 35), sometimes a second one out sideways (inspo 36)
    if (life > 0 && R() < .25 + .75 * life) zig(new T.Vector3(TX, HS + .7, -TN), new T.Vector3(TX + (R() - .5) * .3, UC - 2.6, -TN), 6, .7, .16, true);   // the spark running down through the stack, writhing
    const live = rings.map((g, q) => g ? q : -1).filter(q => q >= 0);
    if (live.length) {
      for (let i = 0, na = Math.floor(R() * 3 * life + life); i < na; i++) { const q = live[Math.floor(R() * live.length)], g = rings[q], q2 = rings.findIndex((h, w) => h && w !== q && Math.abs(h.lev - g.lev) === 1); if (q2 < 0) continue; const a = R() * 6.283; zig(onRing(q, a), onRing(q2, a + (R() - .5) * .5), 4, .5, .09, false); }   // arcs jumping between levels
      for (let i = 0, nc = Math.floor(R() * 2 * life + .5); i < nc; i++) { const q = live[Math.floor(R() * live.length)], a0 = R() * 6.283, len = .4 + R() * .6; let prev = onRing(q, a0); for (let j = 1; j <= 6; j++) { const p = onRing(q, a0 + len * j / 6, (R() - .5) * .35); seg(prev, p, .08); prev = p; } }   // an arc crawling round a ring
      for (let i = 0, nf = Math.floor(R() * 5 * life); i < nf; i++) { const q = live[Math.floor(R() * live.length)], a = R() * 6.283, p = onRing(q, a), out = new T.Vector3(Math.cos(a), (R() - .3) * .8, Math.sin(a)); zig(p, p.clone().addScaledVector(out, .6 + R() * 1.1), 2, .35, .06, false); }   // little forks thrown off a rim
    }
    st.sg.setDrawRange(0, n * 12); st.sg.attributes.position.needsUpdate = true; st.spark.visible = n > 0;
    // the glow and the light: they follow the sparks' life, flickering with them
    const fk = .65 + .35 * R();
    st.gSpark.set(life * fk * .75); st.gBolt.set(fl * .95);
    if (st.L) st.L.intensity = st.PEAK * fl + st.PEAK * .12 * life * fk;
  },
  // the ripples at time t. each level starts in turn (the centre, then one above and one below, then the next two) and sends PER rings outward. a ring eases out from 0.9 m to about 9 m in 2.2 s; it wobbles,
  // thickens and thins along its length, breaks into pieces as it goes, warps a little up and down like water, and thins away; its level drifts away from the centre. returns, per ring, where it is (or null)
  ripples(st, t) { const P = st.pos, D = 2.2, out = [];
    LEV.forEach((j, li) => { for (let q = 0; q < PER; q++) { const n = li * PER + q, s = Math.abs(j) * .28 + q * .55, p = (t - s) / D, on = p > 0 && p < 1, e = 1 - Math.pow(1 - Math.max(0, Math.min(1, p)), 2.4), rad = .9 + 8.4 * e,
        w = on ? .7 * Math.pow(1 - p, 1.2) * (1 - Math.abs(j) * .13) : 0, u = UC + j * LGAP * (1 + .8 * e), base = n * (RSEG + 1) * 6, ph = n * 1.7 + 3.1, brk = .05 + .4 * p * p;
        out.push(on ? { rad, u, lev: j } : null);
        for (let sg = 0; sg <= RSEG; sg++) { const a = sg / RSEG * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a), o = base + sg * 6;
          const wob = 1 + .035 * Math.sin(3 * a + ph + 5 * t) + .02 * Math.sin(7 * a - ph * 2 - 7 * t), thick = .5 + .5 * Math.sin(3 * a + ph * 3 + 4 * t) * Math.sin(2 * a - ph + 2.5 * t), gap = .5 + .5 * Math.sin(4 * a + ph * 5 - 3 * t + Math.sin(9 * a + ph) * .8);
          const R0 = rad * wob, W = gap < brk ? 0 : w * (.25 + 1.2 * thick), du = .18 * e * Math.sin(2 * a + ph - 3 * t) + .05 * Math.sin(5 * a + ph * 4 + 6 * t);
          P[o] = TX + c * R0; P[o + 1] = u + du; P[o + 2] = -TN + sn * R0; P[o + 3] = TX + c * (R0 + W); P[o + 4] = u + du; P[o + 5] = -TN + sn * (R0 + W); } } });
    st.rg.attributes.position.needsUpdate = true; st.rip.visible = out.some(Boolean); return out; },
};
