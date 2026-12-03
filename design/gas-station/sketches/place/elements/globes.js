// THE GLOBES (owner.md 90): "I have a couple of items for the outside. I took some inspo pictures of some globes on an old building that I was thinking would be cool to add to this gas station".
// His three photos (inspo/41, 42, 43; third-party, nothing identifying copied): a streamline building with frosted globe lamps in open metal cages on top of fluted square pylons at its corners,
// a slanted flagpole with a ball top beside a pylon, and one caged globe on a black post. concepts/globes/options.md says what each option takes from which photo; research.md the real light.
//
// THREE PLACES, chosen by buttons in the panel ("globes: where"), and none:
//   corners  two fluted pylons at the building's front corners, rising a metre over the roof edge, a caged globe on each; an empty slanted flagpole by the west one (photos 41, 43).
//            The pylons on THIS building are PROPOSED: the photos' building is not a gas station.
//   canopy   (off the buttons, director: reached only by ?globes=canopy; code kept) the same caged globes on short fluted plinths on the canopy's two front corners (PROPOSED: the photos have no canopy).
//   posts    two caged globes on black posts at the lot's front edge, either side of the drive in under the canopy (photo 42; the pair and the places are PROPOSED).
//   none     nothing is shown: the picture is the one before, pixel for pixel (checked, day and night).
// THE LIGHT (a design call; research.md): by day the globes are off, frosted glass in the sun. At night the power is still on, so a globe burns: its glass is the light (flat paper white, as the other bulbs),
// with a soft glow round it (core/glow.js). In the lit globe's bowl, the dark of dead moths, seen through the frosting (PROPOSED, but every old globe has it). By default ONE of the two burns and the other
// is dead (a bulb gone, the glass whole): bulbs die one at a time, and a matched lit pair would read "open", which this place is not. "how many are lit" in the panel changes that.
// NO NEW LIGHT. A three.js light would change every shader program and cost every pixel on his phone (the 60 fps budget, concepts/fps/phone-3.txt). So the globe throws no light on the wall or
// the pylon: what it does is only the glow. This is the one way it is less than real light; options.md names it.
// COST: every part of one stuff in one mesh; the globes, cages and moths are instanced (one draw each however many); a glow is two draws. Only the pylons, posts and flagpole throw shadows (the
// globes are small). Hidden places cost nothing. Not copied beyond the world's edge (core/copies.js copies a fixed list of layers; adding 'globes' to it is a core edit, not made).
// Address, for the team's stills only: ?globes=corners|canopy|posts|none (the starting place), ?globelit=n.
const PLACES = ['none', 'corners', 'canopy', 'posts'];
const DEFAULT = 'none';            // the place shown on arrival. 'none' leaves the station as it was; the director picks a place before it becomes the default
const D0 = .45, GLOW = [1.6, .8];   // GLOW: the halo's radius (m) and strength round a burning globe: less than the 300 W drive light's (1.8, .9), more than a bare bulb's
const _D0 = D0;                    // a globe's diameter as built (photos: about 18 inches), metres
const SITES = {
  // [x, n, u of the head's foot], in the order they light (the first burns first)
  corners: { heads: [[-11, 16, 5.4], [7, 16, 5.4]], base: 0, lit: 1, cap: .25 },   // cap: how far below the head's foot the shaft stops
  canopy: { heads: [[-1.75, 9.25, 5.2], [6.9, 9.25, 5.2]], base: 4.4, lit: 1, cap: .2 },
  posts: { heads: [[-2.6, -1.1, 3.75], [5.0, -1.1, 3.75]], base: 0, lit: 1, cap: .55 },
};
export default {
  name: 'globes',
  shownIn: ['place'],
  solid: k => k.PLACE && START(k) === 'posts' ? SITES.posts.heads.map(([x, n]) => [x, n, .25]) : [],
  view: { study: 'place', hide: ['road', 'env', 'tower', 'boulders', 'middle', 'tumbleweed', 'streetlights'], orbit: [-11, 4.6, -16, 9, 3, 30, .5, .05] },
  build(k) {
    if (!k.PLACE) return;
    const { T, scene, Q, num, inkMat, glow, Wm, Wt, LIT, NIGHT } = k;
    const R = D0 / 2;
    // ---- THE STUFFS, shared by every place: plaster (the building's own), dark painted steel (caps, cages, posts), pale metal (the flagpole), frosted glass dark and lit, the moths
    const M = { plaster: Wm, dark: inkMat('steel', { tone: .3, fine: .6, round: [.6, .3], rust: .5 }), post: inkMat('steel', { tone: .3, vert: true, round: [.45, 3.5], fine: .6, rust: .5 }), pale: inkMat('steel', { tone: .92, round: [.12, 3], fine: .6 }), glass: inkMat('glass', { tone: .86, fine: .5, round: [1.4, .7] }),
      moths: inkMat('glass', { tone: .42, fine: .5, round: [1.4, .3] }), lit: LIT };
    // geometry helpers: x, n, u in metres (three's y is up, its z is -n)
    const at = (g, x, n, u) => g.translate(x, u, -n);
    const box = (G, w, d, h, x, n, u) => G.push(at(new T.BoxGeometry(w, h, d), x, n, u + h / 2));
    const cyl = (G, r0, r1, h, x, n, u, seg = 20) => G.push(at(new T.CylinderGeometry(r0, r1, h, seg), x, n, u + h / 2));
    const tube = (G, pts, rad, seg = 16) => G.push(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(([x, n, u]) => new T.Vector3(x, u, -n))), seg, rad, 6, false));
    const ring = (G, rad, tub, u) => G.push(new T.TorusGeometry(rad, tub, 6, 40).rotateX(Math.PI / 2).translate(0, u, 0));
    // ---- THE HEAD, in its own frame (foot at 0): a fitter, a cup, the globe sitting in it, an open cage of six ribs with two rings (photo 42; 41 and 43 the same, seen from further)
    const CU = .17, GC = CU + R * .82;   // the cup's rim, the globe's middle
    // the cage is a BASKET that stands off the glass (photos 42, 43): its ribs swell out from the cup to a middle ring a hand's width clear of the globe, then flare to a top ring wider than the glass there
    const ribR = th => R * (1.13 + .2 * Math.pow((143 - th) / 96, 2));   // the rib's distance from the globe's middle at polar angle th (degrees): 1.13 R low down, 1.33 R at the top ring
    const ribP = (a, th) => { const r = ribR(th), t = th * Math.PI / 180; return [Math.cos(a) * Math.sin(t) * r, Math.sin(a) * Math.sin(t) * r, GC + Math.cos(t) * r]; };
    const cage = []; cyl(cage, .045, .06, .1, 0, 0, 0); cyl(cage, .1, .05, .07, 0, 0, .1, 24);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, pts = [[Math.cos(a) * .095, Math.sin(a) * .095, CU - .005]]; for (let j = 0; j <= 8; j++) pts.push(ribP(a, 143 - j * 12)); tube(cage, pts, .009, 12); }
    for (const th of [90, 47]) { const [rx, , rz] = ribP(0, th); ring(cage, rx, th === 47 ? .012 : .01, rz); }
    const headG = { cage: merge(T, cage), globe: new T.SphereGeometry(R, 28, 18).translate(0, GC, 0), moths: new T.SphereGeometry(R * 1.006, 28, 5, 0, Math.PI * 2, Math.PI * .7, Math.PI * .3).translate(0, GC, 0) };
    // ---- THE BODIES: what each place stands on, built from its base (so height is a stretch of the shaft and a lift of the top)
    const bodies = {
      corners(G, x, n, H) {   // a fluted square pylon: plinth, shaft, two ribs on each face, a stepped dark cap (photos 41, 43)
        box(G.shaft, .86, .86, .5, x, n, 0); box(G.shaft, .64, .64, H - .25, x, n, 0);
        for (const s of [-1, 1]) for (const o of [-.13, .13]) { box(G.shaft, .055, .04, H - 1.05, x + o, n + s * .34, .55); box(G.shaft, .04, .055, H - 1.05, x + s * .34, n + o, .55); }
        box(G.top, .82, .82, .13, x, n, H - .25 - H); box(G.top, .68, .68, .12, x, n, H - .12 - H);
      },
      canopy(G, x, n, H) {    // a short fluted plinth standing on the roof's corner (PROPOSED)
        box(G.shaft, .5, .5, H - .2, x, n, 0); for (const s of [-1, 1]) { box(G.shaft, .04, .035, H - .4, x - .1 * s, n - .26, .1); box(G.shaft, .04, .035, H - .4, x - .1 * s, n + .26, .1); box(G.shaft, .035, .04, H - .4, x - .26, n - .1 * s, .1); box(G.shaft, .035, .04, H - .4, x + .26, n - .1 * s, .1); }
        box(G.top, .62, .62, .1, x, n, -.2); box(G.top, .5, .5, .1, x, n, -.1);
      },
      posts(G, x, n, H) {     // a black round post: a foot, the shaft, a collar near the top, a neck (photo 42)
        cyl(G.shaft, .15, .17, .38, x, n, 0); cyl(G.shaft, .065, .075, H - .55, x, n, 0);
        cyl(G.top, .1, .1, .07, x, n, -.6); cyl(G.top, .12, .12, .1, x, n, -.53); cyl(G.top, .09, .11, .06, x, n, -.43); cyl(G.top, .05, .05, .37, x, n, -.37);
      },
    };
    const st = this.st = { places: {}, size: D0, dh: 0, lit: null, NIGHT, place: START(k), T3: T };
    for (const name of PLACES.slice(1)) {
      const S = SITES[name], grp = new T.Group(), G = { shaft: [], top: [] }, base = S.base, H = S.heads[0][2] - base;
      S.heads.forEach(([x, n]) => bodies[name](G, x, n, H));
      const shaftMat = name === 'posts' ? M.post : M.plaster;
      const shaft = new T.Mesh(merge(T, G.shaft), shaftMat); shaft.position.y = base; shaft.castShadow = shaft.receiveShadow = true;
      const top = new T.Mesh(merge(T, G.top), M.dark); top.position.y = base + H; top.castShadow = top.receiveShadow = true; grp.add(shaft, top);
      // the empty flagpole by the west pylon (photos 41, 43): a pale pole on a pale triangular plate (point down) on the front wall about two thirds up, leaning 30 degrees out over the bays and away from the pylon, a ball on top, its rope down to a cleat. No flag
      if (name === 'corners') { const F = [], fx = -10.05, fn = 15.98, fu = 3.0, L = 6.2, lean = 30 * Math.PI / 180, az = 40 * Math.PI / 180;   // az: which way it leans, 0 straight out from the wall, 90 along it (away from the pylon)
        const dx = Math.sin(lean) * Math.sin(az), dn = -Math.sin(lean) * Math.cos(az), du = Math.cos(lean), px = fx, pn = fn - .075, pu = fu + .12;   // the pole's foot stands a hand off the wall on the plate's top
        const tx = px + dx * L, tn = pn + dn * L, tu = pu + du * L;
        const pole = new T.CylinderGeometry(.034, .06, L, 12); pole.translate(0, L / 2, 0); pole.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(dx, du, -dn).normalize())); F.push(at(pole, px, pn, pu));
        F.push(at(new T.SphereGeometry(.085, 14, 10), tx, tn, tu + .07));
        // the plate: a flat triangle, wide at the top, point down, hard on the wall, with a short sleeve the pole's foot sits in
        const tri = new T.Shape(); tri.moveTo(-.3, 0); tri.lineTo(.3, 0); tri.lineTo(0, -.56); tri.closePath(); F.push(at(new T.ExtrudeGeometry(tri, { depth: .05, bevelEnabled: false }), fx, fn, fu + .1));
        cyl(F, .07, .07, .16, px, pn, pu - .08, 12);
        tube(F, [[tx, tn, tu], [(tx + px) / 2, (tn + pn) / 2 - .05, (tu + 1.6) / 2], [fx + .3, fn - .03, 1.6]], .006, 20);   // (the rope hangs nearly straight: it is tied off)
        const fm = new T.Mesh(merge(T, F), M.pale); fm.castShadow = fm.receiveShadow = true; grp.add(fm);
        const br = []; box(br, .06, .05, .12, fx + .3, fn - .03, 1.55); const bm = new T.Mesh(merge(T, br), M.dark); bm.castShadow = bm.receiveShadow = true; grp.add(bm); }
      // the heads: instanced, so two globes or ten are one draw each. Lit ones and dead ones are two meshes of the same globe
      const N = S.heads.length, I = key => { const m = new T.InstancedMesh(headG[key === 'lit' || key === 'dead' ? 'globe' : key], key === 'lit' ? M.lit : key === 'dead' ? M.glass : key === 'moths' ? M.moths : M.dark, N); m.receiveShadow = true; m.castShadow = false; m.frustumCulled = false; grp.add(m); return m; };
      const P = { S, grp, shaft, top, H, base, cage: I('cage'), lit: I('lit'), dead: I('dead'), moths: I('moths'), glows: [] };
      if (NIGHT) P.glows = S.heads.map(([x, n, u]) => { const p = k.v(x, n, u + GC); return { p, g: glow(p, GLOW[0], 0) }; });
      grp.visible = false; scene.add(grp); st.places[name] = P;
    }
    st.lit = Q.has('globelit') ? Math.round(num('globelit', 1)) : null;
    if (NIGHT) M.moths.emissive.setScalar(.22);   // the moths in the bowl: dark, but lit from inside through the glass
    st.GC = GC; st.R = R; st.show = place => this.show(place);
    this.show(st.place);
  },
  // put the chosen place up and lay out its heads (size, height, how many lit). Changes positions, visibility and one glow strength each: nothing is rebuilt
  show(place) {
    const st = this.st; if (!st) return; st.place = place;
    const o = new this.st.T3.Object3D();
    for (const [name, P] of Object.entries(st.places)) {
      const on = name === place; P.grp.visible = on;
      const s = st.size / D0, H = P.H + st.dh, lit = on && st.NIGHT ? Math.min(P.S.heads.length, Math.max(0, st.lit ?? P.S.lit)) : 0;
      P.shaft.scale.y = (H - P.S.cap) / (P.H - P.S.cap); P.top.position.y = P.base + H;
      let iL = 0, iD = 0;
      P.S.heads.forEach(([x, n], i) => { o.position.set(x, P.base + H, -n); o.scale.setScalar(s); o.updateMatrix(); P.cage.setMatrixAt(i, o.matrix);
        const isLit = i < lit; (isLit ? P.lit : P.dead).setMatrixAt(isLit ? iL++ : iD++, o.matrix);
        // the moths only in a burning globe (in a dead one, too dark to see by night; by day they show faintly in every globe)
        const ms = isLit || !st.NIGHT ? s : 0; o.scale.setScalar(ms); o.updateMatrix(); P.moths.setMatrixAt(i, o.matrix);
        const gl = P.glows[i]; if (gl) { gl.p.set(x, P.base + H + st.GC * s, -n); gl.g.mesh.material.uniforms.size.value = GLOW[0] * s; gl.g.set(on && isLit ? GLOW[1] : 0); } });
      P.lit.count = iL; P.dead.count = iD; P.lit.visible = iL > 0; P.dead.visible = iD > 0;
      [P.cage, P.lit, P.dead, P.moths].forEach(m => { m.instanceMatrix.needsUpdate = true; });
    }
  },
  // THE DIALS (README.md, "Controls"): where they stand (buttons), and by degree: how big, how high, how many burn at night
  controls(k) {
    const st = this.st; if (!st) return [];
    const dials = [
      { id: 'where', kind: 'choice', label: 'globes: where', options: [{ value: 'none', label: 'none' }, { value: 'corners', label: 'building corners' }]   /* posts held back by the director (concepts/globes/judge-2.md); still reachable by ?globes=posts */, value: st.place, set: v => this.show(v) },
      { id: 'size', label: 'globes: how big', min: .25, max: .9, step: .01, value: D0, format: v => Math.round(v * 100) + ' cm across', set: v => { st.size = v; this.show(st.place); } },
      { id: 'height', label: 'globes: how high', min: -1.5, max: 2.5, step: .05, value: 0, format: v => v === 0 ? 'as built' : (v > 0 ? '+' : '') + v.toFixed(2) + ' m', set: v => { st.dh = v; this.show(st.place); } },
    ];
    if (st.NIGHT) dials.push({ id: 'lit', label: 'globes: how many are lit', min: 0, max: 2, step: 1, value: st.lit ?? 1, format: v => v === 0 ? 'none' : v === 1 ? 'one' : 'both', set: v => { st.lit = v; this.show(st.place); } });
    return [{ group: 'globes', label: 'globes', order: 13, dials }];
  },
};
const START = k => { const q = k.Q.get('globes'); return PLACES.includes(q) ? q : DEFAULT; };

// many geometries of one stuff into one (position, normal, uv)
function merge(T, gs) { const q = gs.map(g => g.index ? g.toNonIndexed() : g), g = new T.BufferGeometry();
  ['position', 'normal', 'uv'].forEach(a => { const n = q.reduce((s, x) => s + x.attributes[a].array.length, 0), arr = new Float32Array(n); let o = 0; q.forEach(x => { arr.set(x.attributes[a].array, o); o += x.attributes[a].array.length; }); g.setAttribute(a, new T.BufferAttribute(arr, a === 'uv' ? 2 : 3)); });
  return g; }
