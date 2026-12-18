// THE GLOBES (owner.md 90, 92, 93, 96, 97, 105; 110 took them off the building and canopy: off by default, see DEFAULT). 90: "I took some inspo pictures of some globes on an old building that I was thinking would be cool to add to this gas station" (inspo/41, 42, 43).
// 92: "i kinda want globes on the left and right corners of the building and the canopy. i want them to feel liek references to the tarot and masonic symbolism as well as the era's aesthetic"
// 93: "i dont like the flagpole drop that". 96: "i want size adjustment again -- too tall. also i want to align them on the canopy with the canopy pillars". 97: "them reading as eyes is not a problem imo".
// 105: "I'm thinking like this I think but I'm not sold on globe style yet. It should be simpler like in my inspo and the polar should match the other pillars or vice verse." (his settings:
// building pillars 0.8 m, canopy pillars 0.5 m: now the defaults). concepts/globes/options-4.md says what changed and why.
//
// THE IDEA (round 4): his photos, plainly. A milk-glass globe in a thin dark cage (an equator ring and two meridians, as on 41 and 43) on a short neck and cup, on a round steel post.
//   THE POSTS are the canopy's own posts (canopy.js: round steel, .32 m, a plinth, two ring collars, rusted), so the four globe pillars and the two canopy posts are one family:
//   building  a free-standing post at each front corner of the building, just off the corner, from the ground to 0.8 m over the roof edge. Its plinth and its two collars are the canopy posts'
//             (same sizes, same heights: 2.7 m and 3.0 m), so from the road the collars of all four posts run on one line. A third collar caps it under the globe.
//   canopy    the canopy's posts carry on up through its roof, 0.5 m over it: a low ring where the post comes out of the roof (the plinth again, small), the shaft, the cap collar, the globe.
//   THE PAIR  (92; inspo/45's black and white pillars, kept as the lightest touch): by day all four globes are the same milk glass. At night the east (right) globe of a pair burns and the west one
//             stays dark, so each pair is a lit pillar and a dark one. PROPOSED. Dropped from round 3: the black glass, the crescents, the desk-globe rings, the crowns, the stars, the fluted pylons.
//   none      nothing is shown: the picture is the one before, pixel for pixel.
// THE LIGHT: by day off. At night a burning globe's glass is the light (flat paper white like the other bulbs, the cage dark across it), with a glow from core/glow.js. By default one burns: the
// building's east globe. "how many burn" goes east before west (the building's east, the canopy's east, the building's west, the canopy's west), counting only the globes on show.
// NO NEW LIGHT and no new shader: the post, the cage and the glass are inks the place already draws with (steel, glass) and the lit glass is the stock white.
// COST: all four heads and their posts are one mesh per stuff: three by day (post, cage, glass), four at night (lit glass). Which heads show and which burn is set by each mesh's index list,
// rewritten when a button changes, never by building again. Posts and cages throw shadows, the glass does not. Hidden places cost nothing.
// Not copied beyond the world's edge (core/copies.js copies a fixed list of layers; adding 'globes' to it is a core edit, not made).
// Address, for the team's stills only: ?globes=both|building|canopy|none (the starting place), ?globelit=n (0 to 4).
const PLACES = ['none', 'both', 'building', 'canopy'];
const DEFAULT = 'none';                 // the place shown on arrival. owner.md 110: "I actually decided I don't like the globes let's instead make them the top of the gas pumps":
                                        // the ball now tops the pumps (pump.js); here nothing shows unless the panel's "globes: where" puts them back. Kept, not retired, so his dials and stills still work
const D0 = .6, DC = .45;                // globe diameters as built, metres: the building's pair, the canopy's
const GLOW = [1.7, .8];                 // the halo's radius (m, for a .6 m globe) and strength round a burning globe
const ROOF = 4.4;                       // the roof edge of the building and the canopy alike (building.js W.top, canopy.js C.top)
const BH0 = .8, CH0 = .5;               // how far the pillars stand over the roof edge, to the globe's foot: the building's, the canopy's (owner.md 105, his settings)
// the canopy's posts, as canopy.js C.posts (west, east). canopy.js does not export them, so they are copied: change both together
const CPOSTS = [[-1.3, 9.7], [6.3, 9.7]];
const OFF = .34;                        // the building's posts stand this far off its front corners (x -11 and 7, n 16), out and forward, clear of the 0.15 m eave
// the heads: [x, n, pale (east: burns first), site], laid out building west, building east, canopy east, canopy west, so that every place and every count of burning globes is a run
const HEADS = [[-11 - OFF, 16 - OFF, 0, 'building'], [7 + OFF, 16 - OFF, 1, 'building'], [CPOSTS[1][0], CPOSTS[1][1], 1, 'canopy'], [CPOSTS[0][0], CPOSTS[0][1], 0, 'canopy']];
const BURN = [1, 2, 0, 3];              // the order they burn in: east before west, the building first
const LIT0 = 1;
// the canopy post's parts (canopy.js): shaft radius, plinth [radius, height], collars [radius, height, foot]
const P = { r: .16, plinth: [.26, .3], collars: [[.26, .14, 2.7], [.3, .14, 3.0]] };
export default {
  name: 'globes',
  shownIn: ['place'],
  solid: () => [],
  view: { study: 'place', hide: ['road', 'env', 'tower', 'boulders', 'middle', 'tumbleweed', 'streetlights'], orbit: [-2, 4.6, -16, 9, 3, 30, .5, .05] },
  build(k) {
    if (!k.PLACE) return;
    const { T, scene, Q, num, inkMat, glow, LIT, NIGHT } = k;
    // ---- THE STUFFS: the canopy posts' rusted steel (canopy.js Wpost, the same settings), a dark painted steel for the cage, neck and cup, milk glass
    const M = { post: inkMat('steel', { tone: .8, vert: true, round: [1.0, 3.5], fine: .6, thing: 1, rust: 1 }), cage: inkMat('steel', { tone: .2, fine: .5, round: [.5, .3] }),
      glass: inkMat('glass', { tone: .88, fine: .5, round: [1.4, .7] }), lit: LIT };
    const cyl = (G, r0, r1, h, x, n, u, seg = 20, open = false) => G.push(new T.CylinderGeometry(r0, r1, h, seg, 1, open).translate(x, u + h / 2, -n));
    // ---- THE HEAD, in its own frame (foot at 0, globe radius D0/2 at size 1): a neck and a cup, the globe, its cage
    const R = D0 / 2, CU = .13, GC = CU + R * .9;
    const torus = (rad, rot) => { const g = new T.TorusGeometry(rad, .011, 4, 28); rot(g); return g.translate(0, GC, 0); };
    const HC = [];                                                                       // the cage, neck and cup
    cyl(HC, .045, .06, .07, 0, 0, 0, 10); cyl(HC, .12, .05, .07, 0, 0, .06, 12);         // neck, then the cup the globe sits in
    HC.push(torus(R * 1.015, g => g.rotateX(Math.PI / 2)));                              // the equator
    HC.push(torus(R * 1.015, g => g.rotateY(Math.PI / 4)), torus(R * 1.015, g => g.rotateY(-Math.PI / 4)));   // two meridians, crossed square, turned 45 degrees: four ribs seen from any side
    const HG = { cage: merge(T, HC), glass: merge(T, [new T.SphereGeometry(R, 20, 14).translate(0, GC, 0)]) };
    // ---- THE POSTS: the canopy's post, carried on (canopy) or stood up again by the building's corner; both end in a cap collar under the head
    const post = (x, n, u, s, G) => {
      if (s === 'building') {
        cyl(G, P.plinth[0], P.plinth[0], P.plinth[1], x, n, 0);
        cyl(G, P.r, P.r, u - .1 - P.plinth[1], x, n, P.plinth[1], 20, true);
        for (const [r, h, f] of P.collars) cyl(G, r, r, h, x, n, f);
      } else {   // out of the canopy's roof: a low ring (the plinth, small), the shaft
        cyl(G, .22, .22, .08, x, n, ROOF);
        cyl(G, P.r, P.r, Math.max(.01, u - .1 - ROOF - .08), x, n, ROOF + .08, 20, true);
      }
      cyl(G, .22, .22, .1, x, n, u - .1);   // the cap collar
    };
    const st = this.st = { NIGHT, place: START(k), size: 1, hb: BH0, hc: CH0, lit: Q.has('globelit') ? Math.round(num('globelit', LIT0)) : LIT0, GC };
    st.u = s => ROOF + (s === 'canopy' ? st.hc : st.hb);   // the foot of a head's globe: its post's top, by the height dials
    st.sc = s => st.size * (s === 'canopy' ? DC / D0 : 1);
    // ONE MESH PER STUFF for all four heads and posts. Each holds every head's triangles; which are drawn is its index list, rewritten by show()
    const grp = new T.Group(); scene.add(grp); st.grp = grp;
    const mk = (mat, key, shadow) => { const m = new T.Mesh(new T.BufferGeometry(), mat); m.key = key; m.castShadow = shadow; m.receiveShadow = true; m.frustumCulled = false; m.visible = false; grp.add(m); return m; };
    st.mesh = { post: mk(M.post, 'post', true), cage: mk(M.cage, 'cage', true), glassLit: mk(M.lit, 'glass', false), glassDead: mk(M.glass, 'glass', false) };
    st.layout = () => {
      const G = { post: [], cage: [], glass: [] }, run = HEADS.map(() => ({})), o = new T.Matrix4(), vtx = gs => gs.reduce((c, g) => c + (g.index ? g.index.count : g.attributes.position.count), 0);
      HEADS.forEach(([x, n, , s], i) => {
        const u = st.u(s), start = Object.fromEntries(Object.keys(G).map(key => [key, vtx(G[key])])), sc = st.sc(s);
        post(x, n, u, s, G.post);
        o.compose(new T.Vector3(x, u, -n), new T.Quaternion(), new T.Vector3(sc, sc, sc));
        for (const [key, g] of Object.entries(HG)) G[key].push(g.clone().applyMatrix4(o));
        for (const key of Object.keys(G)) run[i][key] = [start[key], vtx(G[key]) - start[key]];
      });
      const geo = Object.fromEntries(Object.entries(G).map(([key, gs]) => [key, merge(T, gs)]));
      for (const m of Object.values(st.mesh)) {   // each mesh its own geometry over the shared vertices, with an index list as long as all of them
        const g = new T.BufferGeometry(), src = geo[m.key]; for (const a of ['position', 'normal', 'uv']) g.setAttribute(a, src.attributes[a]);
        const N = src.attributes.position.count; g.setIndex(new T.BufferAttribute(N > 65535 ? new Uint32Array(N) : new Uint16Array(N), 1));
        m.geometry.dispose(); m.geometry = g; }
      st.run = run;
    };
    st.layout();
    st.glows = NIGHT ? HEADS.map(([x, n, , s]) => glow(k.v(x, n, st.u(s) + GC), GLOW[0], 0)) : [];
    this.show(st.place);
  },
  // put the chosen place up and say which heads burn: sets each mesh's index list and each glow's strength. Nothing is rebuilt
  show(place) {
    const st = this.st; if (!st) return; st.place = place;
    const on = i => place === 'both' || place === HEADS[i][3], burnN = BURN.filter(on).slice(0, st.NIGHT ? st.lit : 0), lit = i => burnN.includes(i);   // the count runs over the heads on show only
    const want = { post: on, cage: on, glassLit: i => on(i) && lit(i), glassDead: i => on(i) && !lit(i) };
    for (const [name, m] of Object.entries(st.mesh)) {
      const ix = m.geometry.index, a = ix.array; let c = 0;
      HEADS.forEach((h, i) => { if (!want[name](i)) return; const [s, n] = st.run[i][m.key]; for (let j = 0; j < n; j++) a[c++] = s + j; });
      ix.needsUpdate = true; m.geometry.setDrawRange(0, c); m.visible = c > 0;
    }
    HEADS.forEach(([x, n, , s], i) => { const g = st.glows[i]; if (!g) return; const sc = st.sc(s);
      g.at.set(x, st.u(s) + st.GC * sc, -n); g.mesh.material.uniforms.size.value = GLOW[0] * sc; g.set(on(i) && lit(i) ? GLOW[1] : 0); });
  },
  // THE DIALS (README.md, "Controls"): where (buttons), how big, how tall, and at night how many burn
  controls(k) {
    const st = this.st; if (!st) return [];
    const relay = () => { st.layout(); this.show(st.place); };
    const dials = [
      { id: 'where', kind: 'choice', label: 'globes: where', options: [{ value: 'none', label: 'none' }, { value: 'both', label: 'building and canopy' }, { value: 'building', label: 'building only' }, { value: 'canopy', label: 'canopy only' }], value: st.place, set: v => this.show(v) },
      { id: 'size', label: 'globes: how big', min: .5, max: 1.6, step: .01, value: 1, format: v => Math.round(v * D0 * 100) + ' cm across', set: v => { st.size = v; relay(); } },
      { id: 'bheight', label: 'building pillars: how tall', min: .4, max: 4, step: .05, value: BH0, format: v => v.toFixed(1) + ' m', set: v => { st.hb = v; relay(); } },
      { id: 'cheight', label: 'canopy pillars: how tall', min: .3, max: 2, step: .05, value: CH0, format: v => v.toFixed(1) + ' m', set: v => { st.hc = v; relay(); } },
    ];
    if (st.NIGHT) dials.push({ id: 'lit', label: 'globes: how many burn', min: 0, max: 4, step: 1, value: st.lit, format: v => (st.place === 'both' ? ['none', 'one', 'two', 'three', 'all four'] : ['none', 'one', 'the pair', 'the pair', 'the pair'])[v], set: v => { st.lit = v; this.show(st.place); } });
    return [{ group: 'globes', label: 'globes', order: 13, dials }];
  },
};
const START = k => { const q = k.Q.get('globes'); return PLACES.includes(q) ? q : DEFAULT; };

// many geometries of one stuff into one (position, normal, uv)
function merge(T, gs) { const q = gs.map(g => g.index ? g.toNonIndexed() : g), g = new T.BufferGeometry();
  ['position', 'normal', 'uv'].forEach(a => { const n = q.reduce((s, x) => s + x.attributes[a].array.length, 0), arr = new Float32Array(n); let o = 0; q.forEach(x => { arr.set(x.attributes[a].array, o); o += x.attributes[a].array.length; }); g.setAttribute(a, new T.BufferAttribute(arr, a === 'uv' ? 2 : 3)); });
  return g; }
