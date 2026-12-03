// THE RADIO TOWER, out back. His words, in order:
//   owner.md 53: "a radio tower out back for a pirate radio station. It should have cartoon lightning bolts and waves subtly coming out of it randomly think metropolis or Frankenstein"
//   owner.md 58: "more old school and the circles to come out as if they were flat ripples not vertical ripples. There sound be multiple levels that are moving outward from a center level both horizontally and vertically"
//   owner.md 60: "more fluid and dynamic like the inspo and to also have lightning y bolts and stuff. They should have noir glow"   owner.md 61: "The glow is related to the electricity in general"
//   owner.md 65: "What about a tower more inspired by rko" (inspo 38–40: the title card's tower, and the real one on the studio roof)
// PART OF THE STATION (he said "Tower looks great"). The word `notower` (#place-night-notower) hides it, and the electric glow round the canopy lamp and the pump globe that comes with it: then this file builds nothing, declares no stuff and no light, and the route is as it was before the tower.
//
// What it is (concepts/tower/research.md has the sources; PROPOSED = ours, traced to his words or pictures). The manner of the RKO tower, not its mark: no globe, no letters, not that composition.
// - A self-supporting four-legged lattice tower of the late 1920s: legs splayed wide at the foot, a steep taper, X-braced panels, to a small deck at 18 m; on a ribbed insulator stack, a slim upper tower to 29.5 m.
//   Each leg stands on a ribbed porcelain insulator on a concrete footing (real: early four-legged broadcast towers stood insulated on all four feet; the ribbed stack is inspo 37's).
// - Three hoops stacked down the upper tower, facing the road, as on the studio's tower (inspo 39, 40), where each frames a letter. Ours are EMPTY: PROPOSED, and whether they want letters is his question.
// - At the top, a fixed starburst of zigzag rods, real metal, always there (inspo 39, 40), round a glass globe lamp that blinks all night (the caged lamp of inspo 37 is now the hub). By day, this is what says "his tower".
// - Old and patched (a squatter's pirate station): some members rusted, a few braces gone. A tuning hut (real) with a feed to the nearest leg; a wire from the station's back wall to the hut (PROPOSED).
// - Where: out back, behind the station and east of its east end, 24 m behind its back wall (owner.md 77; was 12 m), so it stands over the angled roof as you arrive.
//
// WHEN IT GOES ("subtly… randomly": one dial, ?every=, the mean seconds between happenings, 75 by default; never sooner than 20 s apart, never in your first 15 s). How his three asks and the title card are one thing:
// - The starburst's rods light (they are the conductors): their tips throw short sparks, and at a bolt, zigzag bolts radiate from them outward like the title card's (inspo 38).
// - A spark runs down from the hub through the hoops (inspo 35: the spark down through the stack of rings).
// - FLAT RINGS lie level round the tower and spread from a centre level (the middle hoop): each grows outward, eased, and the levels open up and down from the centre in turn, drifting apart (owner.md 58).
//   They spread to about 13 m (about the station's width as you arrive; at 30 m they filled the sky, not subtle), thinning and breaking as they go; they wobble and warp like water, never clean circles (owner.md 60).
// - Lightning lives in them while they are young: arcs jump between ring levels, crawl round a ring, little forks are thrown off a rim (owner.md 60).
// - The glow of electricity (core/glow.js, owner.md 61) round the hub, the sparks and a bolt, and the real light: a spot light that flickers with the sparks and flashes with a bolt, lighting the tower, the hut,
//   the roof and the back lot for real (its shadow worked out once as each happening starts). By day the rings are dark grain against the sky, the sparks still paper, and nothing glows.
// Stills: ?tfire=1 holds a bolt (?tt= seconds in, default .03), ?tfire=2 the ripples alone at ?tt= seconds (default 1.0).
// WHERE NOW (owner.md 97, 99): x -6.5, n 74 ("17.5 left, 26 back" of the old x 11, n 48): where he had set it with the panel's pad; his setting lived only in his device's remembered dials and was lost when a ?tune= link replaced them, so it is the default now. Read from his screenshot of the pad (concepts/tower).
// WHERE BEFORE (owner.md 77: "I want the tower to be a but further back from the station and over to the right a bit"): moved from x 2, n 36 to x 11, n 48 (concepts/tower/options.md, the end). As you arrive it stands over the angled roof, its feet behind it, the lattice rising out of it; further right and the rings and bolts are cut by the frame's right edge. Everything that is the tower's
// is placed from TX, TN, so it all moved with it: the feet, the hut, the feed, the lamp, the glows, the rings and sparks, the spot light, what is solid. The word `oldtower`
// (#place-night-oldtower) puts it back where it stood, for before/after stills only; no button. It goes once he has seen it.
const OLDT = /oldtower/i.test(location.hash + location.search);
const TX = OLDT ? 2 : -6.5, TN = OLDT ? 36 : 74, HG = 18, HS = 29.5;    // the tower's middle (x, n); the deck's height; the top of the upper tower
const W0 = 3.7, WG = .55, U0 = 1.25;          // half its width at the foot and at the deck; where the legs leave their insulators
const hw = u => WG + (W0 - WG) * Math.pow(Math.max(0, 1 - (u - U0) / (HG - U0)), 1.45);   // the legs: splayed at the foot, a steep taper
const HUB = HS + .65, HOOPS = [HS - 1.7, HS - 3.6, HS - 5.5], HOOPR = .95;
const HUT = [TX + 5.2, TN - 5.4];
let OX = 0, ON = 0;   // how far the panel has moved it from TX, TN (core/tuning.js; this file's controls()). 0, 0: where it stands
const UC = HS - 3.6, LEV = [0, 1, -1, 2, -2], LGAP = 1.3, PER = 2, RSEG = 128;   // the ripples: centre level (the middle hoop), the levels in the order they start, their spacing, rings per level, segments round a ring
export default {
  name: 'radio-tower',
  layer: 'tower',
  shownIn: ['place'],
  solid: k => k.PLACE && !k.HASH.includes('notower') ? [...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => [TX + OX + a * W0, TN + ON + b * W0, .75]), [HUT[0] + OX - 1.35, HUT[0] + OX + 1.35, HUT[1] + ON - 1.1, HUT[1] + ON + 1.1]] : [],
  view: { study: 'place', hide: ['shell', 'detail', 'canopy', 'slab', 'pumps', 'road', 'env'], orbit: [TX, 14, -TN, 50, 8, 85, -.35, .1] },
  build(k) {
    if (k.HASH.includes('notower')) return;
    const { T, scene, v, num, inkMat, box, wire, lamp, glow, rng, K, LIT, Wc, NIGHT, STILL, VIEWER, BN, TOG } = k;
    const st = this.st = {}, c0 = scene.children.length;   // (c0: everything added from here to the glows round the canopy lamp is the tower's, and moves with it)
    const Wst = inkMat('steel', { tone: .3 }), Wru = inkMat('steel', { tone: .42, rust: 1.6, seed: [4, 9] }), Wpor = inkMat('plaster', { tone: .95, round: [2, 1] }), Whut = inkMat('plaster', { tone: .8, stain: 1 }), Wtin = inkMat('tin', { tone: .7, rust: 1 });
    const add = (m, shadow = true) => { m.castShadow = shadow; m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; };
    const ribbed = (n, r0, r1, step) => { const pr = [new T.Vector2(0, 0)]; for (let i = 0; i <= n; i++) pr.push(new T.Vector2(i % 2 ? r1 : r0, i * step)); pr.push(new T.Vector2(0, n * step)); return new T.LatheGeometry(pr, 18); };   // ribbed porcelain
    const C = [[1, 1], [1, -1], [-1, -1], [-1, 1]];
    { const fo = new T.InstancedMesh(new T.BoxGeometry(1.2, .6, 1.2), Wc, 4), ins = new T.InstancedMesh(ribbed(8, .13, .2, .08), Wpor, 4), o = new T.Object3D();   // the four feet: footings and insulators
      C.forEach(([a, b], i) => { o.position.copy(v(TX + a * W0, TN + b * W0, .3)); o.updateMatrix(); fo.setMatrixAt(i, o.matrix); o.position.copy(v(TX + a * W0, TN + b * W0, .6)); o.updateMatrix(); ins.setMatrixAt(i, o.matrix); }); add(fo); add(ins); }
    // THE LATTICE: every member is a box stretched between two points. Two instanced meshes: sound steel, and rusted (one in three, from k.rng). A few braces are missing
    const R = rng(58), M = [[], []], mem = (a, b, w, keep = 1) => { if (R() > keep) return; M[R() < .3 ? 1 : 0].push([a, b, w]); };
    const corner = (i, u, half = hw(u)) => v(TX + C[i][0] * half, TN + C[i][1] * half, u);
    { const us = [U0]; while (us[us.length - 1] < HG - .01) { const u = us[us.length - 1]; us.push(Math.min(HG, u + Math.max(1.1, Math.min(3.4, hw(u) * 1.15)))); }
      for (let p = 0; p < us.length - 1; p++) { const a = us[p], b = us[p + 1];
        for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; mem(corner(i, a), corner(i, b), .17 - .09 * a / HG); mem(corner(i, b), corner(j, b), .07); mem(corner(i, a), corner(j, b), .05, .95); mem(corner(j, a), corner(i, b), .05, .95); }
        if (p % 3 === 1) { mem(corner(0, b), corner(2, b), .05); mem(corner(1, b), corner(3, b), .05); } } }
    // the upper tower: a slim four-legged lattice from the insulator stack to the top, X-braced
    const SU0 = HG + 1.25, sp = u => .34 - .18 * (u - SU0) / (HS - SU0);
    { let s = 0; for (let u = SU0; u < HS - .01; u += .6, s++) { const u1 = Math.min(HS, u + .6); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; mem(corner(i, u, sp(u)), corner(i, u1, sp(u1)), .06); mem(corner(i, u, sp(u)), corner(j, u1, sp(u1)), .025); mem(corner(j, u, sp(u)), corner(i, u1, sp(u1)), .025); } } }
    for (const u of HOOPS) { mem(v(TX - sp(u), TN - sp(u), u), v(TX - HOOPR, TN - sp(u), u), .04); mem(v(TX + sp(u), TN - sp(u), u), v(TX + HOOPR, TN - sp(u), u), .04); }   // the hoops' brackets
    mem(v(TX, TN, HS), v(TX, TN, HUB), .07);
    mem(v(HUT[0] - 1.1, HUT[1] + 1.0, 1.7), corner(1, 1.4), .06);   // the feed, from the hut to the nearest leg
    const inst = (L, mat) => { const o = new T.Object3D(), im = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), mat, L.length), d = new T.Vector3(), X = new T.Vector3(1, 0, 0);
      L.forEach(([a, b, w], i) => { d.subVectors(b, a); o.position.copy(a).add(b).multiplyScalar(.5); o.quaternion.setFromUnitVectors(X, d.clone().normalize()); o.scale.set(d.length(), w, w); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); return add(im); };
    M.forEach((L, q) => inst(L, q ? Wru : Wst));
    box(2.2, 2.2, .06, TX, TN, HG - .02, Wst);   // the deck
    { const g = add(new T.Mesh(ribbed(12, .19, .28, .1), Wpor)); g.position.copy(v(TX, TN, HG + .04)); }   // the insulator stack the upper tower stands on
    // the hoops: three rings stacked down the upper tower, facing the road (south). EMPTY (PROPOSED). one instanced torus
    { const im = new T.InstancedMesh(new T.TorusGeometry(HOOPR, .07, 8, 56), Wst, HOOPS.length), o = new T.Object3D(); HOOPS.forEach((u, i) => { o.position.copy(v(TX, TN - sp(u) - .05, u)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); add(im); }
    // THE STARBURST: zigzag rods radiating from the hub, real metal (inspo 39, 40). Their own instanced mesh, so they can light when it goes
    const rodTips = [], RR = rng(65), RODS = [];
    for (let i = 0; i < 16; i++) { const az = i * 2.39996 + RR() * .3, el = -.55 + 1.9 * ((i + .5) / 16) + (RR() - .5) * .15, dir = new T.Vector3(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)), L = 3.4 + RR() * 1.3;
      const side = new T.Vector3(0, 1, 0).cross(dir); if (side.lengthSq() < .01) side.set(1, 0, 0); side.normalize().multiplyScalar(.38); const h = v(TX, TN, HUB), P = t => h.clone().addScaledVector(dir, .35 + (L - .35) * t);
      const pts = [P(0), P(.42).add(side), P(.58).sub(side), P(1)]; for (let j = 0; j < 3; j++) RODS.push([pts[j], pts[j + 1], .1 - .02 * j]); rodTips.push([pts[3], dir]); }
    const rods = inst(RODS, Wst);
    // the lamp at the hub: a glass globe. at night it blinks (about 20 a minute); by day it is dark glass
    const globeOff = inkMat('glass', { tone: .35 }), globe = add(new T.Mesh(new T.SphereGeometry(.34, 16, 12), globeOff), false); globe.position.copy(v(TX, TN, HUB));
    // the tuning hut, and the power line to it from the station's back wall
    box(2.6, 2.1, 2.2, HUT[0], HUT[1], 0, Whut); box(2.9, 2.5, .1, HUT[0], HUT[1], 2.2, Wtin);
    { const dr = new T.Mesh(new T.PlaneGeometry(.8, 1.85), K); dr.position.copy(v(HUT[0] - .3, HUT[1] - 1.06, .95)); dr.rotation.y = Math.PI; scene.add(dr); }
    const pw = new T.InstancedMesh(new T.BoxGeometry(1, .02, .02), K, 10), pwire = (x, n) => { wire(pw, v(Math.min(x + 1.2, 4.6), BN + .05, 3.3), v(HUT[0] - TX + x - .9, HUT[1] - TN + n - 1.05, 2.05), .5, 0, 10); pw.instanceMatrix.needsUpdate = true; }; pwire(TX, TN); add(pw).userData.layer = 'shell';   // (tagged with the building, so the viewer, which puts the building away, puts this away too)

    // ---- THE RIPPLES. One mesh, every ring in it: its points are rewritten each frame while ripples are out (radius, width, level and wobble all change along a ring, which a scale can't do). Both faces, so they show from below
    const NR = LEV.length * PER, VR = (RSEG + 1) * 2, pos = new Float32Array(NR * VR * 3), nor = new Float32Array(NR * VR * 3), idx = [];
    for (let q = 0; q < NR; q++) for (let s = 0; s < RSEG; s++) { const a = q * VR + s * 2, b = a + 2; idx.push(a, b, a + 1, a + 1, b, b + 1, a, a + 1, b, a + 1, b + 1, b); }
    for (let i = 0; i < nor.length; i += 3) nor[i + 1] = 1;
    const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(pos, 3)); rg.setAttribute('normal', new T.BufferAttribute(nor, 3)); rg.setAttribute('uv', new T.BufferAttribute(new Float32Array(NR * VR * 2), 2)); rg.setIndex(idx);
    // the rings give their own light (a dark stuff that glows), so they read the same in any light: pale grain on the night, darker than the day sky. they fade by thinning and breaking, so the grain stays grain
    const waveM = inkMat('plaster', { tone: 0, bare: 1, amb: 0 }); waveM.emissive.setScalar(NIGHT ? num('wavenight', .34) : num('waveday', .1));
    const rip = new T.Mesh(rg, waveM); rip.castShadow = false; rip.userData.noCopy = true; rip.frustumCulled = false; rip.visible = false; scene.add(rip);
    // ---- THE SPARKS: thin ribbons of bare paper (paint), laid square to you, rebuilt each frame while it goes. One mesh, one draw call. Their shapes change 18 times a second, from a stream seeded by the moment, so a still repeats
    const SMAX = 1400, spos = new Float32Array(SMAX * 4 * 3), sidx = []; for (let i = 0; i < SMAX; i++) { const a = i * 4; sidx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3, a, a + 2, a + 1, a + 2, a + 3, a + 1); }
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(spos, 3)); sg.setIndex(sidx); sg.setDrawRange(0, 0);
    const spark = new T.Mesh(sg, LIT); spark.frustumCulled = false; spark.castShadow = false; spark.visible = false; scene.add(spark);
    // ---- THE GLOW (core/glow.js): round the hub lamp (always at night, as it blinks), round the sparks, round a bolt. Hidden by `notower` along with the tower: round the canopy lamp and the lit pump globe too (owner.md 61)
    const gLamp = glow([TX, TN, HUB], 2.4, .8), gSpark = glow([TX, TN, UC], 7, 0), gBolt = glow([TX, TN, HUB], 9, 0);
    const mine = scene.children.slice(c0).filter(o => o !== pw), base = mine.map(o => o.position.clone()), glows = [gLamp, gSpark, gBolt], gbase = glows.map(g => g.at.clone());
    if (NIGHT && TOG) { const cl = k.parts.canopyLamp, pg = k.parts.pumpGlobe; glow(cl || [-6.8, 12, 3.44], 1.6, .75); glow(pg ? [pg[0], pg[1], 2.07] : [-8.2, 11.5, 2.07], .9, .55); }   // where canopy.js and pump.js say the lamp and the lit globe are
    // the light the electricity gives, for real: only at night; in the scene all night at nothing, so it never makes the phone build its shaders again (putting a light in or out does). its shadow is worked out once as each happening starts
    let L = null; if (NIGHT && num('boltlight', 1)) { L = new T.SpotLight(0xffffff, 0, 0, 1.25, .35, 2); L.position.copy(v(TX + 1.4, TN - 1.4, HUB - .3)); L.target.position.copy(v(1, 10, 0));   /* aimed where it always was, the roof and the back lot (x 1, n 10), wherever the tower stands */ L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.camera.near = 1; L.shadow.camera.far = 140; L.shadow.bias = -.002; L.shadow.radius = 2; L.shadow.autoUpdate = false; L.shadow.needsUpdate = true; scene.add(L, L.target); lamp(L, 6); }
    const lbase = L ? L.position.clone() : null;
    // move it, live: x and n are where its middle stands. Everything that is the tower's goes with it: the feet, the lattice, the hut, the lamp, the glows, the rings and sparks (their mesh), the light (it keeps its aim), the power wire's end, what is solid
    st.where = () => [TX + OX, TN + ON];   // where its middle stands now (core/copies.js draws its copy beyond the world's edge)
    st.moveTo = (x, n) => { OX = x - TX; ON = n - TN; const d = new T.Vector3(OX, 0, -ON); mine.forEach((o, i) => o.position.copy(base[i]).add(d)); glows.forEach((g, i) => g.at.copy(gbase[i]).add(d)); if (L) { L.position.copy(lbase).add(d); L.shadow.needsUpdate = true; } pwire(x, n); k.refreshSolid?.(); };
    const PEAK = num('boltl', 1500), EVERY = Math.max(5, num('every', 75)), t0 = performance.now() / 1000, r = rng(53);
    Object.assign(st, { waveM, T, rip, pos, rg, spark, spos, sg, rods, rodTips, Wst, gLamp, gSpark, gBolt, globe, globeOff, L, PEAK, r, kind: null, at: t0 + 15 + Math.max(0, -Math.log(1 - r() * .999) * EVERY * .5), every: EVERY, ring: 12, gap: () => Math.max(20, -Math.log(1 - r() * .999) * st.every), NIGHT, STILL, VIEWER, LIT });
    const hold = num('tfire', 0); if (hold) { st.hold = hold; st.tt = num('tt', hold === 2 ? 1.0 : .03); this.fire(st, hold === 2 ? 'waves' : 'bolt', t0); }
  },
  // THE DIALS (README.md, "Controls"; owner.md 78: "controls to edit tower placement… right there against the ui"). Where it stands is a point on a plan of the lot, dragged with a thumb,
  // with half-metre nudges for the last bit; it can be made to go at once, to check its rings stay in the frame. How often, how wide, how bright are a second group.
  // Not here: height and turning. Height would mean rebuilding the lattice (a stretched tower stretches its hut and footings too), and it is approved as it stands; it is square, so turning it shows almost nothing.
  controls(k) {
    const st = this.st; if (!st || !st.moveTo) return [];
    const { BX0, BX1, FN, BN, NIGHT } = k, now = () => performance.now() / 1000, go = kind => { if (NIGHT && !st.kind && !st.hold && !st.STILL) this.fire(st, kind, now()); };
    // the plan under the dot: the building, the canopy (dashed) and the road's near edge, so he can place the tower against things. Squashed north to south to stay short (judge.md, fix 4)
    const RN = -3.4, plan = (g, w, h, P) => { const r = (x0, x1, n0, n1) => { const [a, b] = P(x0, n1), [c, d] = P(x1, n0); g.strokeRect(a, b, c - a, d - b); };
      r(BX0, BX1, FN, BN); g.setLineDash([2, 2]); r(-2, 7.15, 9, 15.85); g.setLineDash([]);
      const [, ry] = P(0, RN); g.beginPath(); g.moveTo(0, ry); g.lineTo(w, ry); g.stroke(); g.globalAlpha = .35; g.fillRect(0, ry, w, h - ry); g.globalAlpha = 1;
      g.font = '10px "Courier New", monospace'; g.textBaseline = 'middle'; g.textAlign = 'right'; const [sx, sy] = P(BX0 - 1, (FN + BN) / 2); g.fillText('station', sx, sy);
      g.textAlign = 'left'; g.textBaseline = 'bottom'; const [rx] = P(-19.5, 0); g.fillText('road this way', rx, ry - 2); };
    const rel = ([x, n]) => (x === TX && n === TN ? 'as now' : `${+Math.abs(x - TX).toFixed(1)} ${x >= TX ? 'right' : 'left'}, ${+Math.abs(n - TN).toFixed(1)} ${n >= TN ? 'back' : 'nearer'}`);
    return [
      { group: 'tower', label: 'tower', order: 1, dials: [
        { id: 'at', kind: 'pad', label: 'drag the dot to move it', x: [-20, 40], y: [-6, 85], step: .5, value: [TX, TN], height: 90, draw: plan, format: rel, write: rel, read: t => { if (/as now/.test(t)) return [TX, TN]; const a = t.match(/([\d.]+)\s*(left|right)/), b = t.match(/([\d.]+)\s*(back|nearer)/); if (!a && !b) return undefined; return [TX + (a ? (a[2] === 'left' ? -1 : 1) * +a[1] : 0), TN + (b ? (b[2] === 'nearer' ? -1 : 1) * +b[1] : 0)]; }, set: ([x, n]) => st.moveTo(x, n) },   // copied as the panel says it, "25 left, 25 back" (owner.md 83); the old "-14, 73" still loads
        { id: 'nudge', kind: 'buttons', label: 'nudge half a metre', buttons: [['left', [-.5, 0]], ['right', [.5, 0]], ['back', [0, .5]], ['nearer', [0, -.5]]].map(([l, d]) => ({ label: l, run: api => { const v = api.get('tower.at'); api.set('tower.at', [v[0] + d[0], v[1] + d[1]]); } })) },
        ...(NIGHT ? [] : [{ id: 'day-line', kind: 'text', text: 'It only fires at night.' }]),
        ...(!NIGHT ? [] : [{ id: 'fire', kind: 'buttons', label: 'make it go now', buttons: [{ label: 'rings', run: () => go('waves') }, { label: 'a bolt', run: () => go('bolt') }] }]) ] },
      // by day the firing group is left out: nothing fires in daylight (owner.md 84), so its dials would change nothing
      ...(!NIGHT ? [] : [{ group: 'tower-firing', label: 'tower firing', order: 10, note: '', dials: [
        { id: 'every', label: 'how often, on average', min: 20, max: 300, step: 5, value: st.every, format: v => 'every ' + v + ' s', set: v => { st.every = v; if (!st.kind) st.at = Math.min(st.at, now() + st.gap()); } },
        { id: 'rings', label: 'how wide the rings spread', min: 4, max: 30, step: .5, value: st.ring, format: v => v + ' m', set: v => { st.ring = v; } },
        { id: 'ringtone', label: 'how pale the rings are', min: 0, max: 1, step: .01, value: +st.waveM.emissive.r.toFixed(2), format: v => Math.round(v * 100) + ' %', set: v => st.waveM.emissive.setScalar(v) },
        ...(st.L ? [{ id: 'boltlight', label: 'how much a bolt lights', min: 0, max: 5000, step: 50, value: st.PEAK, format: v => v === 0 ? 'none' : String(v), set: v => { st.PEAK = v; } }] : []) ] }]) ];
  },
  fire(st, kind, now) { st.kind = kind; st.start = now; st.seed = 1 + Math.floor(st.r() * 1e6); if (st.L) st.L.shadow.needsUpdate = true; },
  frame(k, you) {
    const st = this.st; if (!st || !st.rip) return; const now = performance.now() / 1000;
    if (st.NIGHT) { const b = st.hold || st.STILL || st.VIEWER ? true : (now % 3) < .9; st.globe.material = b ? st.LIT : st.globeOff; st.gLamp.set(b ? .8 : 0); }
    if (st.hold) { this.show(st, st.tt, you.eye); return; }
    if (st.STILL || st.VIEWER) return;
    if (!st.NIGHT) return;   // owner.md 84: "I also don't want the tower bolts and stuff to fire during the day": by day nothing fires, on its own or from the panel
    if (!st.kind && now >= st.at) this.fire(st, st.r() < .25 ? 'bolt' : 'waves', now);
    if (st.kind) { const t = now - st.start; if (t > 3.6) { st.kind = null; st.rip.visible = st.spark.visible = false; st.rods.material = st.Wst; st.gSpark.set(0); st.gBolt.set(0); if (st.L) st.L.intensity = 0; st.at = now + st.gap(); return; } this.show(st, t, you.eye); }
  },
  // everything that shows t seconds into a happening, seen from E
  show(st, t, E) {
    const b = st.kind === 'bolt', fl = !b ? 0 : t < .07 ? 1 : t < .13 ? 0 : t < .3 ? .6 : 0, tr = t - (b ? .22 : 0);
    let s = (st.seed * 7919 + Math.floor(t * 18) * 104729) % 2147483646 + 1; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;   // this moment's own stream
    const rings = this.ripples(st, tr), life = Math.max(0, Math.min(1, tr / .25)) * Math.max(0, 1 - Math.max(0, tr - 1.1) / 1.3);   // how alive it is: up fast, dying away over the second half
    const P = st.spos; let n = 0; const T = st.T, D = new T.Vector3(), S = new T.Vector3(), M = new T.Vector3(), V = (x, y, z) => new T.Vector3(x, y, z);
    const seg = (a, b2, w) => { if (n >= 1400) return; D.subVectors(b2, a); M.addVectors(a, b2).multiplyScalar(.5); S.subVectors(E, M).cross(D).normalize().multiplyScalar(w / 2); const o = n * 12; [[a, 1], [a, -1], [b2, 1], [b2, -1]].forEach(([p, g], i) => { P[o + i * 3] = p.x + S.x * g; P[o + i * 3 + 1] = p.y + S.y * g; P[o + i * 3 + 2] = p.z + S.z * g; }); n++; };
    const zig = (a, b2, k, j, w, fork) => { let prev = a.clone(); for (let i = 1; i <= k; i++) { const q = V().lerpVectors(a, b2, i / k); if (i < k) q.add(V((R() - .5) * j, (R() - .5) * j * .6, (R() - .5) * j)); seg(prev, q, w * (1 - .5 * i / k)); if (fork && i === 2 && R() < .6) { const d = V().subVectors(b2, a).multiplyScalar(.35); zig(q, q.clone().add(d).add(V((R() - .5) * 2, (R() - .5) * 1.4, (R() - .5) * 2)), 3, j * .6, w * .6, false); } prev = q; } };
    const onRing = (q, a, lift = 0) => { const g = rings[q]; return V(TX + Math.cos(a) * g.rad, g.u + lift, -TN + Math.sin(a) * g.rad); };
    // the starburst lights while it is alive, and its tips throw sparks; at a bolt, bolts radiate from the rods like the title card's (inspo 38)
    const hot = fl > 0 || (life > .05 && R() < .35 + .65 * life); st.rods.material = hot ? st.LIT : st.Wst;
    if (fl > 0) st.rodTips.forEach(([tip, dir]) => { if (R() < .55) zig(tip, tip.clone().addScaledVector(dir, 3.5 + R() * 4).add(V(0, -R() * 1.2, 0)), 4, 1.0, .32, true); });
    else if (life > 0) st.rodTips.forEach(([tip, dir]) => { if (R() < .22 * life) zig(tip, tip.clone().addScaledVector(dir, .6 + R() * 1.4), 3, .45, .1, false); });
    if (life > 0 && R() < .3 + .7 * life) zig(V(TX, HUB - .3, -TN), V(TX + (R() - .5) * .3, HOOPS[2] - 1.6, -TN), 7, .8, .17, true);   // the spark running down through the hoops, writhing (inspo 35)
    const live = rings.map((g, q) => g && g.rad < 8 ? q : -1).filter(q => q >= 0);   // lightning lives in the young rings
    if (live.length && life > 0) {
      for (let i = 0, na = Math.floor(R() * 3 * life + life); i < na; i++) { const q = live[Math.floor(R() * live.length)], g = rings[q], q2 = rings.findIndex((h, w) => h && w !== q && h.rad < 8 && Math.abs(h.lev - g.lev) === 1); if (q2 < 0) continue; const a = R() * 6.283; zig(onRing(q, a), onRing(q2, a + (R() - .5) * .4), 4, .5, .1, false); }   // arcs jumping between levels
      for (let i = 0, nc = Math.floor(R() * 2 * life + .5); i < nc; i++) { const q = live[Math.floor(R() * live.length)], a0 = R() * 6.283, len = .4 + R() * .6; let prev = onRing(q, a0); for (let j = 1; j <= 7; j++) { const p = onRing(q, a0 + len * j / 7, (R() - .5) * .35); seg(prev, p, .09); prev = p; } }   // an arc crawling round a ring
      for (let i = 0, nf = Math.floor(R() * 5 * life); i < nf; i++) { const q = live[Math.floor(R() * live.length)], a = R() * 6.283, p = onRing(q, a), out = V(Math.cos(a), (R() - .3) * .8, Math.sin(a)); zig(p, p.clone().addScaledVector(out, .6 + R() * 1.1), 2, .35, .07, false); }   // little forks thrown off a rim
    }
    st.sg.setDrawRange(0, n * 12); st.sg.attributes.position.needsUpdate = true; st.spark.visible = n > 0;
    const fk = .65 + .35 * R();
    st.gSpark.set(life * fk * .7); st.gBolt.set(fl * .95);
    if (st.L) st.L.intensity = st.PEAK * fl + st.PEAK * .12 * life * fk;
  },
  // the ripples at time t. each level starts in turn (the centre, then one above and one below, then the next two) and sends PER rings outward. a ring eases out from 1 m to about 13 m in 2.3 s (capped at about
  // the station's width in the arrival frame: the director, "subtly"; it was 30 m, across the whole sky); it wobbles, thickens and thins along its length, breaks into pieces as it goes, warps up and down like water, and thins away; its level drifts away from the centre
  ripples(st, t) { const P = st.pos, D = 2.3, out = [];
    LEV.forEach((j, li) => { for (let q = 0; q < PER; q++) { const n = li * PER + q, s = Math.abs(j) * .28 + q * .55, p = (t - s) / D, on = p > 0 && p < 1, e = 1 - Math.pow(1 - Math.max(0, Math.min(1, p)), 2.2), rad = 1 + st.ring * e,
        w = on ? .55 * Math.pow(1 - p, 2.2) * (1 - Math.abs(j) * .12) : 0, u = UC + j * LGAP * (1 + 1.2 * e), base = n * (RSEG + 1) * 6, ph = n * 1.7 + 3.1, brk = .05 + .5 * p * p;
        out.push(on ? { rad, u, lev: j } : null);
        for (let sg = 0; sg <= RSEG; sg++) { const a = sg / RSEG * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a), o = base + sg * 6;
          const wob = 1 + .035 * Math.sin(3 * a + ph + 5 * t) + .02 * Math.sin(7 * a - ph * 2 - 7 * t), thick = .5 + .5 * Math.sin(3 * a + ph * 3 + 4 * t) * Math.sin(2 * a - ph + 2.5 * t), gap = .5 + .5 * Math.sin(4 * a + ph * 5 - 3 * t + Math.sin(9 * a + ph) * .8);
          const R0 = rad * wob, W = gap < brk ? 0 : w * (.25 + 1.2 * thick), du = (.18 + .5 * e) * e * Math.sin(2 * a + ph - 3 * t) + .05 * Math.sin(5 * a + ph * 4 + 6 * t);
          P[o] = TX + c * R0; P[o + 1] = u + du; P[o + 2] = -TN + sn * R0; P[o + 3] = TX + c * (R0 + W); P[o + 4] = u + du; P[o + 5] = -TN + sn * (R0 + W); } } });
    st.rg.attributes.position.needsUpdate = true; st.rip.visible = out.some(Boolean); return out; },
};
