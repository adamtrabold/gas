// THE GLOBES (owner.md 90, 92, 93). 90: "I took some inspo pictures of some globes on an old building that I was thinking would be cool to add to this gas station" (inspo/41, 42, 43).
// 92: "i kinda want globes on the left and right corners of the building and the canopy. i want them to feel liek references to the tarot and masonic symbolism as well as the era's aesthetic"
// (inspo/44: pairs of columns, each topped by a globe, one celestial with stars, one terrestrial, brass and leafy capitals; inspo/45: the High Priestess between a black pillar and a white one,
// a crescent moon at her feet). 93: "i dont like the flagpole drop that": the flagpole is gone, entirely. concepts/globes/options-3.md says what each piece refers to.
//
// THE IDEA: two pairs of pillars, each pair DARK ON THE LEFT AND PALE ON THE RIGHT as you face it (the card's order). Nothing is copied: no letters, no emblem, no card art.
//   building  the front corners of the building: two fluted square pylons from the ground to 2.8 m over the roof edge (photos 41, 43, kept from the last round; raised 1.9 m after
//             judge-3, so from the road the building's pale globe stands over the canopy's instead of beside it as a pair of eyes: see BU). The west one is clad in
//             black glazed tile (PROPOSED: black glazed terracotta and black structural glass are of the era), the east one is the building's plaster. Each ends in a brass band and a crown
//             of points (PROPOSED: the card's lotus capitals as a deco zigzag), and carries a globe.
//   canopy    the canopy's two front corners: a short fluted pylon, 1.3 m over the roof edge, the building's pylon in small (its band and crown sized to the smaller globe), dark on the west,
//             plaster on the east, a smaller globe of the same pair on each. (Not a stepped plinth: a ball on steps read as a head on shoulders, judge-3.)
//   THE GLOBES  dark one: celestial. Black painted glass with a ring of pale studs for stars and a narrow brass band round it on the tilt of the sun's path, held in a brass crescent
//             (two crescents crossed, horns up: the moon at the Priestess's feet, and the horns of her crown round the disc). PROPOSED.
//             pale one: terrestrial. Frosted glass, held by a brass meridian ring on a tilted axis and an equator ring, as a desk globe is (photo 44). PROPOSED.
//   none      nothing is shown: the picture is the one before, pixel for pixel (checked, day and night: options-3.md).
// THE LIGHT: by day off. At night the power is still on: the pale globe burns (its glass is the light, flat paper white like the other bulbs, the rings dark across it, with a glow from
// core/glow.js) and the dark globe's stars burn as pin points through the black glass. By default the building's pair is on and the canopy's pair is dead (bulbs die; a lot all lit would read
// "open"). "how many burn" in the panel changes that; it counts only the globes on show, in HEADS' order (so with "canopy only" and one burning, the canopy's pale globe burns). NO NEW LIGHT: a three.js light would change every shader program and cost every pixel on his phone, so nothing is lit by a globe; only the glow.
// COST: all four heads and their bodies are one mesh per stuff (six by day, at most eight at night); the buttons and the burning only change which run of each mesh is drawn. Bodies and brass throw shadows, the glass does not. Hidden places cost nothing.
// Not copied beyond the world's edge (core/copies.js copies a fixed list of layers; adding 'globes' to it is a core edit, not made).
// Address, for the team's stills only: ?globes=both|building|canopy|none (the starting place), ?globelit=n (0 to 4).
const PLACES = ['none', 'both', 'building', 'canopy'];
const DEFAULT = 'both';                 // the place shown on arrival
const D0 = .6, DC = .45;                // globe diameters as built, metres: the building's pair, the canopy's (judged against the pylons; photo 44's globes are big for their columns)
const GLOW = [1.7, .8];                 // the halo's radius (m, for a .6 m globe) and strength round a burning globe: as the last round's, a touch bigger with the bigger globe
// the four heads: [x, n, u of the head's foot, which (0 dark, 1 pale), site]. In the order they burn by default (the first burns first): the building's pale globe, its dark globe's stars, then the canopy's
const CROOF = 4.4, CPY = 1.3;           // the canopy's roof edge (canopy.js C.top) and how far its pylons stand over it, crown included
const BU = 7.2;                         // the foot of the building's globes: 2.8 m over its roof edge. judge-3 asked for 1.2 m more than round 3's 5.3 with the canopy's globe where it was; the canopy's
                                        // new pylons lift its globe .7 m, so the building's goes up 1.9 m to keep the 1.2 m between them that makes the two pale globes a stack from the road, not eyes
const BH0 = BU - CROOF;                 // how far the building's pylons stand over its roof edge as built (2.8 m): the dial's default
// the canopy's support posts, x and n, as canopy.js C.posts (west, east; its roof is over them): each canopy pylon stands directly above one (owner.md 96). canopy.js does not export them, so they are copied: change both together
const CPOSTS = [[-1.3, 9.7], [6.3, 9.7]];
// u is not fixed any more: the height dials move it (see st.u)
const HEADS = [[7, 16, BU, 1, 'building'], [-11, 16, BU, 0, 'building'], [CPOSTS[1][0], CPOSTS[1][1], CROOF + CPY, 1, 'canopy'], [CPOSTS[0][0], CPOSTS[0][1], CROOF + CPY, 0, 'canopy']];
const LIT0 = 2;
export default {
  name: 'globes',
  shownIn: ['place'],
  solid: () => [],
  view: { study: 'place', hide: ['road', 'env', 'tower', 'boulders', 'middle', 'tumbleweed', 'streetlights'], orbit: [-2, 4.6, -16, 9, 3, 30, .5, .05] },
  build(k) {
    if (!k.PLACE) return;
    const { T, scene, Q, num, inkMat, glow, Wm, LIT, NIGHT } = k;
    // ---- THE STUFFS: plaster (the building's own), black glazed tile, brass, frosted glass, black painted glass, the stars (pale studs; at night the stock white, as the other bulbs)
    const M = { plaster: Wm, black: inkMat('steel', { tone: .2, vert: true, fine: .6, round: [.6, 4] }), brass: inkMat('steel', { tone: .62, fine: .5, round: [.5, .3], rust: .4 }),
      glass: inkMat('glass', { tone: .86, fine: .5, round: [1.4, .7] }), ink: inkMat('glass', { tone: .16, fine: .5, round: [1.4, .7] }), stud: inkMat('glass', { tone: .95, fine: .5 }), lit: LIT };
    const at = (g, x, n, u) => g.translate(x, u, -n);
    const box = (G, w, d, h, x, n, u) => G.push(at(new T.BoxGeometry(w, h, d), x, n, u + h / 2));
    const cyl = (G, r0, r1, h, x, n, u, seg = 16) => G.push(at(new T.CylinderGeometry(r0, r1, h, seg), x, n, u + h / 2));
    // ---- THE HEADS, in their own frame (foot at 0, globe radius D0/2 at size 1): a stem and cup, then the globe and what holds it
    const R = D0 / 2, CU = .12, GC = CU + R * .86, tilt = 23.5 * Math.PI / 180;
    const torus = (rad, tube, rot) => { const g = new T.TorusGeometry(rad, tube, 5, 40); rot(g); return g.translate(0, GC, 0); };
    const stem = G => { cyl(G, .04, .06, .08, 0, 0, 0, 12); cyl(G, .11, .05, .06, 0, 0, .07, 16); };
    // dark: the crescent, two of them crossed, horns up: an outer circle round the globe's middle, less an inner one raised, so it is thick under the globe and thins to horns above its middle
    const crescent = () => { const Ro = R * 1.4, Ri = R * 1.2, d = R * .45, yh = (Ro * Ro - Ri * Ri + d * d) / (2 * d), xh = Math.sqrt(Ro * Ro - yh * yh), a0 = Math.atan2(yh, xh), b0 = Math.atan2(yh - d, xh), sh = new T.Shape();
      const N = 28; for (let i = 0; i <= N; i++) { const a = a0 - (Math.PI + 2 * a0) * i / N; const p = [Math.cos(a) * Ro, Math.sin(a) * Ro]; i ? sh.lineTo(...p) : sh.moveTo(...p); }   // the outer edge, right horn down round to the left horn
      for (let i = 0; i <= N; i++) { const b = Math.PI - b0 + (Math.PI + 2 * b0) * i / N; sh.lineTo(Math.cos(b) * Ri, d + Math.sin(b) * Ri); }   // the inner edge, back underneath
      return new T.ExtrudeGeometry(sh, { depth: .03, bevelEnabled: false, curveSegments: 1 }).translate(0, 0, -.015); };
    const HD = [{ brass: [], ink: [], star: [] }, { brass: [], glass: [] }];   // [dark, pale]
    const [DK, PL] = HD;
    stem(DK.brass); stem(PL.brass);
    DK.brass.push(crescent().translate(0, GC, 0), crescent().rotateY(Math.PI / 2).translate(0, GC, 0));   // crossed square: one faces the road, one faces along it, so from the road and from the lot both read as a crescent
    DK.brass.push(torus(R * 1.012, .012, g => g.rotateX(Math.PI / 2).rotateZ(tilt).rotateY(.6)));   // the band of the sun's path, on the tilt, hugging the glass
    DK.ink.push(new T.SphereGeometry(R, 24, 16).translate(0, GC, 0));
    // the stars: pale studs set in the black glass, scattered (fixed: the same sky on every globe), none low down where the crescent is thick
    { let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 22; i++) { const z = -.55 + rnd() * 1.5, a = rnd() * Math.PI * 2, r = Math.sqrt(1 - Math.min(1, z * z)), sz = .018 + rnd() * .016;
        DK.star.push(new T.OctahedronGeometry(sz, 0).translate(Math.cos(a) * r * R * 1.005, GC + Math.min(z, .98) * R, Math.sin(a) * r * R * 1.005)); } }
    // pale: the meridian ring through the poles on the tilted axis, turned to show as an ellipse from the road, and the equator; the axis through both
    PL.brass.push(torus(R * 1.12, .014, g => g.rotateY(Math.PI / 2 - .7).rotateZ(tilt)), torus(R * 1.03, .01, g => g.rotateX(Math.PI / 2).rotateZ(tilt).rotateY(-.7)));
    { const ax = new T.CylinderGeometry(.012, .012, R * 2.5, 6); ax.rotateZ(tilt).rotateY(-.7); PL.brass.push(ax.translate(0, GC, 0)); }
    PL.glass.push(new T.SphereGeometry(R, 24, 16).translate(0, GC, 0));
    const HG = HD.map(h => Object.fromEntries(Object.entries(h).map(([key, gs]) => [key, merge(T, gs)])));   // each head's parts, one geometry per stuff, kept to copy from
    // ---- THE BODIES, each head's own: what it stands on
    const body = (x, n, u, s, G, B) => {
      if (s === 'building') {   // a fluted pylon: plinth, shaft, two flutes a face (photos 41, 43), a brass band, a core and a crown of twelve points round it (PROPOSED)
        const top = u - .3;
        box(G, .86, .86, .5, x, n, 0); box(G, .64, .64, top - .1, x, n, 0);
        for (const sd of [-1, 1]) for (const o of [-.13, .13]) { box(G, .055, .04, top - 1.0, x + o, n + sd * .34, .55); box(G, .04, .055, top - 1.0, x + sd * .34, n + o, .55); }
        box(B, .76, .76, .08, x, n, top - .1); box(G, .46, .46, .32, x, n, top - .02);
        for (const sd of [-1, 1]) for (const o of [-.22, 0, .22]) for (const ax of [0, 1]) {   // the points: square pyramids standing on the band's edge, three a face
          const g = new T.ConeGeometry(.12, .26, 4).rotateY(Math.PI / 4);
          B.push(ax ? at(g, x + sd * .3, n + o, top + .11) : at(g, x + o, n + sd * .3, top + .11)); }
        cyl(B, .1, .13, .06, x, n, u - .06);
      } else {   // the canopy's: the same pylon in small on the roof edge. A .36 m shaft on a low base course, two flutes a face; the band, core and crown at the smaller globe's size (DC/D0)
        const b = CROOF, c = DC / D0, top = u - .3 * c, w = .36, h = w / 2;
        box(G, .46, .46, .1, x, n, b); box(G, w, w, top - .1 * c - b, x, n, b);
        if (top - b - .42 > .05) for (const sd of [-1, 1]) for (const o of [-.075, .075]) { box(G, .032, .025, top - b - .42, x + o, n + sd * (h + .01), b + .2); box(G, .025, .032, top - b - .42, x + sd * (h + .01), n + o, b + .2); }   // (no flutes on a stub)
        box(B, .46, .46, .08 * c, x, n, top - .1 * c); box(G, .46 * c, .46 * c, .32 * c, x, n, top - .02 * c);
        for (const sd of [-1, 1]) for (const o of [-.15, 0, .15]) for (const ax of [0, 1]) {
          const g = new T.ConeGeometry(.12 * c, .26 * c, 4).rotateY(Math.PI / 4), e = .225;
          B.push(ax ? at(g, x + sd * e, n + o, top + .11 * c) : at(g, x + o, n + sd * e, top + .11 * c)); }
        cyl(B, .1 * c, .13 * c, .06 * c, x, n, u - .06 * c);
      } };
    const st = this.st = { NIGHT, place: START(k), size: 1, hb: BH0, hc: CPY, lit: Q.has('globelit') ? Math.round(num('globelit', LIT0)) : LIT0, GC };
    // ONE MESH PER STUFF for all four heads and their bodies, laid out head by head in HEADS' order (the building's first). Which heads show, and which burn, is then a run of each mesh
    // (its draw range): the places and the burning order are both runs from one end, so their overlap is always one run. Six meshes by day, at most eight at night, however many heads
    const KEYS = ['black', 'plaster', 'brass', 'ink', 'star', 'glass'];
    const grp = new T.Group(); scene.add(grp); st.grp = grp;
    const mk = (mat, shadow) => { const m = new T.Mesh(new T.BufferGeometry(), mat); m.castShadow = shadow; m.receiveShadow = true; m.frustumCulled = false; m.visible = false; grp.add(m); return m; };
    st.mesh = { black: mk(M.black, true), plaster: mk(M.plaster, true), brass: mk(M.brass, true), ink: mk(M.ink, false),
      starLit: mk(M.lit, false), starDead: mk(M.stud, false), glassLit: mk(M.lit, false), glassDead: mk(M.glass, false) };
    // lay out (again, when "how big" changes): each head's body, then its parts scaled about its foot. Records each head's run [first vertex, count] in each stuff
    st.u = (s) => s === 'canopy' ? CROOF + st.hc : BU + (st.hb - BH0);   // the foot of a head's globe: its pylon's top, by the height dials
    st.layout = () => {
      const G = Object.fromEntries(KEYS.map(key => [key, []])), run = HEADS.map(() => ({})), o = new T.Matrix4(), vtx = gs => gs.reduce((c, g) => c + (g.index ? g.index.count : g.attributes.position.count), 0);
      HEADS.forEach(([x, n, , pale, s], i) => {
        const u = st.u(s), start = Object.fromEntries(Object.keys(G).map(key => [key, vtx(G[key])]));
        body(x, n, u, s, pale ? G.plaster : G.black, G.brass);
        const sc = st.size * (s === 'canopy' ? DC / D0 : 1); o.compose(new T.Vector3(x, u, -n), new T.Quaternion(), new T.Vector3(sc, sc, sc));
        for (const [key, g] of Object.entries(HG[pale])) G[key].push(g.clone().applyMatrix4(o));
        for (const key of Object.keys(G)) run[i][key] = [start[key], vtx(G[key]) - start[key]];
      });
      const geo = Object.fromEntries(Object.entries(G).map(([key, gs]) => [key, merge(T, gs)]));
      for (const [name, m] of Object.entries(st.mesh)) { const key = name.replace(/Lit|Dead/, ''); m.geometry.dispose(); m.geometry = name.endsWith('Dead') ? geo[key].clone() : geo[key]; m.key = key; }   // (lit and dead each have their own copy: a run belongs to a geometry)
      st.run = run;
    };
    st.layout();
    st.glows = NIGHT ? HEADS.map(([x, n, , pale, s]) => pale ? glow(k.v(x, n, st.u(s) + GC), GLOW[0], 0) : null) : [];
    this.show(st.place);
  },
  // put the chosen place up and say which heads burn: sets each mesh's run and each glow's strength. Nothing is rebuilt
  show(place) {
    const st = this.st; if (!st) return; st.place = place;
    const on = i => place === 'both' || place === HEADS[i][4], shown = HEADS.map((h, i) => i).filter(on), lit = i => st.NIGHT && shown.indexOf(i) < st.lit;   // the count runs over the heads on show only
    const want = { black: on, plaster: on, brass: on, ink: on, starLit: i => on(i) && lit(i), starDead: i => on(i) && !lit(i), glassLit: i => on(i) && lit(i), glassDead: i => on(i) && !lit(i) };
    for (const [name, m] of Object.entries(st.mesh)) {
      let a = Infinity, b = -Infinity;
      HEADS.forEach((h, i) => { const [s, c] = st.run[i][m.key]; if (c && want[name](i)) { a = Math.min(a, s); b = Math.max(b, s + c); } });
      m.visible = b > a; m.geometry.setDrawRange(m.visible ? a : 0, m.visible ? b - a : 0);
    }
    HEADS.forEach(([x, n, , pale, s], i) => { const g = st.glows[i]; if (!g) return; const u = st.u(s), sc = st.size * (s === 'canopy' ? DC / D0 : 1);
      g.at.set(x, u + st.GC * sc, -n); g.mesh.material.uniforms.size.value = GLOW[0] * sc; g.set(on(i) && lit(i) ? GLOW[1] : 0); });
  },
  // THE DIALS (README.md, "Controls"): where (buttons), how big, and at night how many burn
  controls(k) {
    const st = this.st; if (!st) return [];
    const dials = [
      { id: 'where', kind: 'choice', label: 'globes: where', options: [{ value: 'none', label: 'none' }, { value: 'both', label: 'building and canopy' }, { value: 'building', label: 'building only' }, { value: 'canopy', label: 'canopy only' }], value: st.place, set: v => this.show(v) },
      { id: 'size', label: 'globes: how big', min: .5, max: 1.6, step: .01, value: 1, format: v => Math.round(v * D0 * 100) + ' cm across', set: v => { st.size = v; st.layout(); this.show(st.place); } },
      { id: 'bheight', label: 'building pillars: how tall', min: .8, max: 4, step: .05, value: BH0, format: v => v.toFixed(1) + ' m', set: v => { st.hb = v; st.layout(); this.show(st.place); } },
      { id: 'cheight', label: 'canopy pillars: how tall', min: .4, max: 2, step: .05, value: CPY, format: v => v.toFixed(1) + ' m', set: v => { st.hc = v; st.layout(); this.show(st.place); } },
    ];
    if (st.NIGHT) dials.push({ id: 'lit', label: 'globes: how many burn', min: 0, max: 4, step: 1, value: st.lit, format: v => (st.place === 'both' ? ['none', 'the pale one', 'the building\'s pair', 'and the canopy\'s pale one', 'all four'] : ['none', 'the pale one', 'the pair', 'the pair', 'the pair'])[v], set: v => { st.lit = v; this.show(st.place); } });
    return [{ group: 'globes', label: 'globes', order: 13, dials }];
  },
};
const START = k => { const q = k.Q.get('globes'); return PLACES.includes(q) ? q : DEFAULT; };

// many geometries of one stuff into one (position, normal, uv)
function merge(T, gs) { const q = gs.map(g => g.index ? g.toNonIndexed() : g), g = new T.BufferGeometry();
  ['position', 'normal', 'uv'].forEach(a => { const n = q.reduce((s, x) => s + x.attributes[a].array.length, 0), arr = new Float32Array(n); let o = 0; q.forEach(x => { arr.set(x.attributes[a].array, o); o += x.attributes[a].array.length; }); g.setAttribute(a, new T.BufferAttribute(arr, a === 'uv' ? 2 : 3)); });
  return g; }
