// STREETLIGHTS (owner.md 59): "Also need streetlights appropriately placed with appropriate lighting effects". With "Lighting should work as in the real world" (§30) and night "should just be darker" (§26).
// PART OF THE STATION (he said "things don't need to be behind weird dashes"). The word `nolights` (#place-night-nolights) hides them: then this file builds nothing, declares no stuff and no light, and the route is as it was before the lamps.
//
// What really lit a station like this (concepts/streetlights/research.md has the sources; PROPOSED = ours):
// - The highway itself was never lit. A two-lane rural road had no street lighting then (and 99% of rural two-lane road still had none in 1970). So there is no row of lamps down the road: the light is the station's own.
// - Three lamps, each with a reason, all PROPOSED in their placing:
//   A. THE LAMP POST he said yes to ("lamp post yes", §16; lights.md): a steel post with an enamel dome (RLM-type) on a gooseneck at the east end of the slab, a weak incandescent bulb. Lights the east forecourt. No shadow map.
//   B. THE DRIVE LIGHT at the road: a wooden pole at the road edge at the lot entrance, west of the canopy (where you see it as you arrive, against the sky), with a radial-wave reflector on a pipe arm, a 300 W incandescent bulb. It is there so a driver on an unlit road can see where to turn in.
//      The strongest light on the lot, and the one shadow caster: the pumps and canopy posts throw long shadows from it toward the wall. Its shadow map is worked out once and then only every ?shup= frames (the place hardly moves).
//   C. THE YARD LIGHT on the utility pole across the road (poles.js, x -21.5): the pole the service wire to the station leaves from. A mercury-vapour "dusk to dawn" lamp, the kind utilities rented on their own poles from the
//      1950s, added late in the station's life. It lights the road and the shoulder you arrive on. No shadow map. IT IS FAILING (his randomness, used once): it drops out, stays dark while it cools, then strikes again and
//      warms up slowly from a dim glow, as a mercury lamp really does (real restrike takes 3 to 5 minutes; here compressed to about a minute: PROPOSED). The timing is random per visit; a still holds it fully on (?yard= 0..1 fixes it).
// - By day the lamps are off (no light in the scene at all) and the fixtures are things in the sun, throwing shadows like anything else.
// - Lights stay in the scene all night, whatever they do: the failing lamp only changes intensity, never `visible`, so nothing ever rebuilds a shader.
// - Each lamp's glow (core/glow.js, the "noir glow" of electric light, owner.md 60–61) is asked for from the table LAMPS below: where, how big, how strong. ?glow=0 shows them without.
// Dials: ?lpi= ?dri= ?yli= (candela of A, B, C), ?shup= (frames between B's shadow updates, 0 never after the first), ?yard= (hold C's level 0..1), ?lightsoff= (a comma list of a,b,c to leave out, for measuring).
const ON = k => !k.HASH.includes('nolights');
const OLD = /oldbuilding/i.test(location.hash + location.search);   // `oldbuilding`: the pumps at the west end, as before
// THE LAMPS, in one place: the bulb (x, n, u), the light (candela, reach in metres, cone half-angle in degrees, penumbra, where it is aimed), the glow (radius m, strength 0..1), and whether it casts a shadow map.
const LAMPS = {
  a: { name: 'lamp post', bulb: [9.02, 9.8, 4.02], cd: 16, reach: 13, cone: 64, pen: .75, aim: [8.6, 9.6, 0], glow: [1.1, .6], shadow: false },
  b: OLD ? { name: 'drive light', bulb: [-8.02, -1.23, 6.74], cd: 45, reach: 12, cone: 46, pen: .6, aim: [-8.6, 4, 0], glow: [1.8, .9], shadow: true }
    : { name: 'drive light', bulb: [-6.68, -1.57, 6.74], cd: 130, reach: 24, cone: 34, pen: .6, aim: [2.0, 10.5, 0], glow: [1.8, .9], shadow: true },   // with the building he chose the pumps stand at the office end: the arm turns to them and the light reaches them (the same pole)
  c: { name: 'yard light', bulb: [-21.4, -12.22, 6.78], cd: 80, reach: 30, cone: 76, pen: .6, aim: [-19.5, -6, 0], glow: [1.9, .8], shadow: false },
};
const POST = [9.6, 9.8], DPOLE = [-7.7, -2.8], UPOLE = [-21.5, -13.6];
export default {
  name: 'streetlights',
  shownIn: ['place'],
  solid: k => k.PLACE && ON(k) ? [[POST[0], POST[1], .3], [DPOLE[0], DPOLE[1], .35]] : [],
  view: { study: 'place', hide: ['shell', 'canopy', 'slab', 'pumps', 'road', 'env', 'tower', 'boulders', 'middle', 'tumbleweed'], orbit: [-8.02, 6.3, 1.25, 3.4, 1.6, 14, .75, .05] },
  build(k) {
    if (!ON(k)) return;
    const { T, scene, v, num, Q, inkMat, lamp, glow, rng, LIT, NIGHT, STILL, VIEWER, RAD } = k;
    const off = (Q.get('lightsoff') || '').split(',');
    // THE FIXTURES are made of eight meshes, not thirty: every part of one stuff is baked into one geometry (draw calls are the phone's budget)
    const bulbM = () => inkMat('glass', { tone: .85, fine: .5, round: [.3, .2] });
    const MAT = { steel: inkMat('steel', { tone: .55, round: [.2, 1], rust: 1, fine: .6 }), wood: inkMat('wood', { tone: .5, vert: true }), dark: inkMat('steel', { tone: .32, fine: .6, round: [1.4, .3] }),
      out: inkMat('steel', { tone: .34, fine: .5, round: [1.6, .3] }), inAB: inkMat('plaster', { tone: .9, fine: .5 }), inC: inkMat('plaster', { tone: .9, fine: .5 }), bulbAB: bulbM(), bulbC: bulbM() };
    MAT.inAB.side = MAT.inC.side = T.BackSide;   // the inside of a reflector: white enamel, lit by its own bulb at night (a stuff that glows: emissive). its outside is `out`
    const G = {}, o3 = new T.Object3D(), put = (key, g, at = [0, 0, 0], rot = null) => { o3.position.copy(v(...at)); o3.rotation.set(...(rot || [0, 0, 0])); o3.updateMatrix(); const q = (g.index ? g.toNonIndexed() : g).applyMatrix4(o3.matrix); (G[key] ||= []).push(q); };
    const rod = (r0, r1, h, x, n, u, key, rot) => put(key, new T.CylinderGeometry(r0, r1, h, 20), [x, n, u + h / 2], rot);
    const tube = (pts, r, key) => put(key, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => v(...p))), 24, r, 10, false));
    // a reflector: a lathe of [radius, height] points, open. waves: the radial-wave reflector's fluted rim
    const shade = (prof, at, inKey, waves = 0) => { const g = new T.LatheGeometry(prof.slice().reverse().map(([r, y]) => new T.Vector2(r, y)), 64);   // (points rising, so its front faces look outward)
      if (waves) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z), a = Math.atan2(z, x), f = 1 + waves * Math.sin(16 * a) * Math.min(1, Math.max(0, (r - .08) / .2)); p.setX(i, x * f); p.setZ(i, z * f); } g.computeVertexNormals(); }
      put('out', g.clone(), at); put(inKey, g, at); };
    // ---- A. THE LAMP POST: a tapered steel post on a collar, a gooseneck out to the west, an RLM-type dome, a bare bulb
    rod(.12, .14, .32, POST[0], POST[1], 0, 'steel'); rod(.045, .07, 4.15, POST[0], POST[1], 0, 'steel');
    tube([[POST[0], POST[1], 4.1], [POST[0], POST[1], 4.32], [POST[0] - .2, POST[1], 4.42], [POST[0] - .5, POST[1], 4.35], [9.02, 9.8, 4.2]], .028, 'steel');
    shade([[.03, .1], [.1, .085], [.17, .04], [.22, -.02], [.225, -.04]], [9.02, 9.8, 4.12], 'inAB'); put('bulbAB', new T.SphereGeometry(.055, 18, 12), LAMPS.a.bulb);
    // ---- B. THE DRIVE LIGHT: a wooden pole (8 m, a little lean), a pipe arm with a brace reaching toward the lot, a radial-wave reflector, a big bulb
    { const [x, n] = DPOLE, ux = OLD ? -.2 : .637, un = OLD ? .98 : .772, H = 7.9, at = (d, u) => [x + ux * d, n + un * d, u];
      rod(.1, .15, H, x, n, 0, 'wood', [.012, 0, -.01]);
      tube([at(0, 6.9), at(.8, 6.98), at(1.42, 7.0), at(1.6, 6.96)], .026, 'steel'); tube([at(0, 6.3), at(.75, 6.9)], .018, 'steel'); rod(.03, .03, .16, ...at(1.6, 6.82), 'steel');
      shade([[.05, .1], [.12, .085], [.22, .04], [.3, -.01], [.31, -.03]], at(1.6, 6.8), 'inAB', .045); put('bulbAB', new T.SphereGeometry(.075, 18, 12), LAMPS.b.bulb); }
    // ---- C. THE YARD LIGHT on the utility pole across the road: a bracket, a ballast box, a domed open-bottom housing with a photocell on top, a long mercury bulb
    { const [x, n] = UPOLE, x0 = x + .1, u = 6.9;
      tube([[x0, n + .12, u], [x0, n + .7, u + .1], [x0, n + 1.2, u + .16]], .024, 'steel'); tube([[x0, n + .12, u - .5], [x0, n + .6, u + .06]], .016, 'steel');
      put('dark', new T.BoxGeometry(.13, .12, .28), [x0, n + .55, u + .04]); rod(.022, .022, .07, x0, n + 1.38, u + .1, 'dark');
      shade([[.04, .13], [.15, .1], [.22, .03], [.235, -.02]], [x0, n + 1.38, u - .02], 'inC'); put('bulbC', new T.SphereGeometry(.05, 16, 12).scale(1, 1.9, 1), LAMPS.c.bulb); }
    const mesh = {}; for (const [key, gs] of Object.entries(G)) { const at = ['position', 'normal', 'uv'], g = new T.BufferGeometry();
      at.forEach(a => { const n = gs.reduce((s, q) => s + q.attributes[a].array.length, 0), arr = new Float32Array(n); let o = 0; gs.forEach(q => { arr.set(q.attributes[a].array, o); o += q.attributes[a].array.length; }); g.setAttribute(a, new T.BufferAttribute(arr, a === 'uv' ? 2 : 3)); });
      const m = new T.Mesh(g, MAT[key]); m.castShadow = !key.startsWith('in') && !key.startsWith('bulb'); m.receiveShadow = true; scene.add(m); mesh[key] = m; }
    const parts = { a: { inner: MAT.inAB, bulb: mesh.bulbAB }, b: { inner: MAT.inAB, bulb: mesh.bulbAB }, c: { inner: MAT.inC, bulb: mesh.bulbC } };
    // ---- THE LIGHTS: night only. By day nothing is in the scene.
    if (!NIGHT) return;
    const st = this.st = { L: {}, t0: performance.now() / 1000, STILL, VIEWER, LIT, frames: 0, shup: num('shup', 20) };
    for (const [id, d] of Object.entries(LAMPS)) {
      if (off.includes(id)) continue;
      const cd = num({ a: 'lpi', b: 'dri', c: 'yli' }[id], d.cd);
      const L = new T.SpotLight(0xffffff, cd, d.reach, d.cone * RAD, d.pen, 2); L.position.copy(v(...d.bulb)); L.target.position.copy(v(...d.aim)); scene.add(L, L.target);
      if (d.shadow) { L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.camera.near = .3; L.shadow.camera.far = d.reach + 4; L.shadow.bias = -.0015; L.shadow.normalBias = .03; L.shadow.radius = 3; L.shadow.autoUpdate = false; L.shadow.needsUpdate = true; }
      lamp(L, d.reach * .5);
      const P = parts[id]; P.inner.emissive.setScalar(.55); P.bulb.material = LIT;
      st.L[id] = { L, cd, cd0: cd, P, g: glow(d.bulb, d.glow[0], d.glow[1]), gs: d.glow[1], gs0: d.glow[1], dim: id === 'c' ? MAT.bulbC : null, name: d.name };
    }
    // the failing mercury lamp (C): a random life per visit (the visit's own seed, so a still repeats)
    if (st.L.c) { const W = globalThis.GAS_WIND || { seed: 1 }; st.r = rng(7100 + (W.seed % 1000)); st.hold = Q.has('yard') ? Math.max(0, Math.min(1, num('yard', 1))) : (STILL || VIEWER ? 1 : null);
      st.on = 1; st.dark = 1; st.c = { phase: 'on', until: st.t0 + 25 + 60 * st.r() }; st.L.c.dim.emissive.setScalar(0); }
  },
  // THE DIALS (README.md, "Controls"): each lamp's strength, reach and glow; the failing yard light's timing. Night only (by day there is no light in the scene)
  controls(k) {
    const st = this.st; if (!st) return []; const dials = [], x = v => v === 1 ? 'as now' : 'x' + v.toFixed(2);
    for (const [id, c] of Object.entries(st.L)) { const R0 = c.L.distance, live = id === 'c';
      dials.push({ id: id + '-strength', label: c.name + ': strength', min: 0, max: 4, step: .05, value: 1, format: x, set: v => { c.cd = c.cd0 * v; if (!live) c.L.intensity = c.cd; } },
        { id: id + '-reach', label: c.name + ': how far it reaches', min: 2, max: 60, step: .5, value: R0, format: v => v + ' m', set: v => { c.L.distance = v; if (c.L.shadow && c.L.castShadow) c.L.shadow.needsUpdate = true; } },
        { id: id + '-glow', label: c.name + ': glow', min: 0, max: 1, step: .01, value: c.gs0, format: v => Math.round(v * 100) + ' %', set: v => { c.gs = v; if (!live) c.g.set(v); } }); }
    if (st.L.c) dials.push({ id: 'c-on', label: 'yard light: how long it stays on', min: .1, max: 4, step: .05, value: 1, format: x, set: v => { st.on = v; } },
      { id: 'c-dark', label: 'yard light: how long it stays dark', min: .1, max: 4, step: .05, value: 1, format: x, set: v => { st.dark = v; } },
      { id: 'c-fail', kind: 'buttons', label: 'yard light', buttons: [{ label: 'make it fail now', run: () => { if (st.hold == null && st.c.phase === 'on') st.c.until = performance.now() / 1000; } }] });
    return [{ group: 'lamps', label: 'lamps', order: 11, dials }];
  },
  frame(k) {
    const st = this.st; if (!st) return;
    if (st.L.b && st.shup > 0 && !st.STILL && ++st.frames % st.shup === 0) st.L.b.L.shadow.needsUpdate = true;   // the tumbleweed and the wind in the scrub, caught now and then
    const c = st.L.c; if (!c) return;
    let lv = 1;
    if (st.hold != null) lv = st.hold;
    else { const now = performance.now() / 1000, s = st.c, r = st.r;
      if (now > s.until) { s.from = s.until; if (s.phase === 'on') { s.phase = 'drop'; s.until = s.from + .7 + .5 * r(); } else if (s.phase === 'drop') { s.phase = 'cool'; s.until = s.from + (18 + 16 * r()) * st.dark; } else if (s.phase === 'cool') { s.phase = 'warm'; s.until = s.from + 40 + 20 * r(); } else { s.phase = 'on'; s.until = s.from + (70 + 110 * r()) * st.on; } }
      const f = Math.min(1, (now - s.from) / (s.until - s.from));
      lv = s.phase === 'on' ? 1 : s.phase === 'drop' ? ((now * 23) % 1 < .45 ? .9 * (1 - f) : .1) : s.phase === 'cool' ? 0 : .04 + .96 * f * f * (3 - 2 * f); }   // warm: a dim glow first, then up
    c.L.intensity = c.cd * lv; c.g.set(c.gs * lv); c.P.inner.emissive.setScalar(.55 * lv);
    if (lv >= .98) c.P.bulb.material = st.LIT; else { c.P.bulb.material = c.dim; c.dim.emissive.setScalar(lv * 1.6); }
  },
};
