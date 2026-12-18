// ELEMENT 1, THE PUMP, two of them (elements.md 1). They stand on the island in front of the office (core/plan.js: PUMPS, IN), under the canopy; `oldbuilding` puts them back at the west end.
const OLD = /oldbuilding/i.test(location.hash + location.search);
let globeAt = null;
// a pump you can walk up to: plinth, body with a round shoulder, a clock-face dial each side, a counter window, seams and rivets, a hose looped to its nozzle, a globe on a neck
export default {
  name: 'pump',
  layer: 'pumps',
  shownIn: ['pump', 'slab', 'together', 'place'],
  view: { study: 'pump', hide: [], orbit: OLD ? [-8.2, 1.06, -11.5, 5.4, 1.7, 10, .55, .1] : [2.0, 1.06, -12, 5.4, 1.7, 10, .55, .1] },
  solid: k => k.VIEW === 'pump' ? [[k.PX, k.IN, .75]] : k.PUMPS.map(x => [x, k.IN, .75]),
  build(k) {
    const { T, Q, TEAM, TALL, SOLO, PICK, NN, CANLIT, GR, TAU, NIGHT, LIT, SUN, inkMat, v, K, things, box, plane, thing, mark, rod, IN, PUMPS } = k;
    // the pump's body is rounded in plan (a squared-off oval) so the light turns across it; dome: the shoulder that closes it
    const supG = (a, b, h, dome) => { const g = dome ? new T.SphereGeometry(1, 56, 14, 0, TAU, 0, Math.PI / 2) : new T.CylinderGeometry(1, 1, h, 72, 1, true), P = g.attributes.position, Nn = g.attributes.normal;
      for (let i = 0; i < P.count; i++) { const X = P.getX(i), Z = P.getZ(i), rho = Math.hypot(X, Z), th = Math.atan2(Z, X), c = Math.cos(th), s = Math.sin(th), x = a * Math.sign(c) * Math.sqrt(Math.abs(c)), z = b * Math.sign(s) * Math.sqrt(Math.abs(s));
        let nx = Math.sign(c) * Math.abs(x / a) ** 3 / a, nz = Math.sign(s) * Math.abs(z / b) ** 3 / b; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
        if (dome) { const y = P.getY(i); P.setXYZ(i, x * rho, y * h, z * rho); const m = Math.hypot(nx * rho, y, nz * rho) || 1; Nn.setXYZ(i, nx * rho / m, y / m, nz * rho / m); } else { P.setX(i, x); P.setZ(i, z); Nn.setXYZ(i, nx, 0, nz); } }
      const cols = dome ? 57 : 73, rows = P.count / cols, U = g.attributes.uv; let fr = null;                        // uv.x is the true distance round the form, so dots and paper lie evenly on the flat faces and round the corners
      for (let r = rows - 1; r >= 0; r--) { const s = [0]; for (let c = 1; c < cols; c++) { const i = r * cols + c; s.push(s[c - 1] + Math.hypot(P.getX(i) - P.getX(i - 1), P.getY(i) - P.getY(i - 1), P.getZ(i) - P.getZ(i - 1))); } if (s[cols - 1] > 1e-6 && (!dome || !fr)) fr = s.map(q => q / s[cols - 1]); for (let c = 0; c < cols; c++) U.setX(r * cols + c, fr[c]); }
      return g; };
    const perim = (a, b) => { let s = 0, px = a, pz = 0; for (let i = 1; i <= 400; i++) { const th = i / 400 * TAU, c = Math.cos(th), sn = Math.sin(th), x = a * Math.sign(c) * Math.sqrt(Math.abs(c)), z = b * Math.sign(sn) * Math.sqrt(Math.abs(sn)); s += Math.hypot(x - px, z - pz); px = x; pz = z; } return s; };
    // lettering and faces are flat paint on small canvases, worn. The pump's parts are the list's (elements.md 1) and nothing else: globe, grade plate, number window, badge, notice, hose, nozzle, dark base. No dial.
    // PROPOSED brand names for the owner to pick from: LLANO, CALICHE, BAJADA, TULAROSA (two web searches found no fuel brand by any of them; not a trademark search)
    const cv = (w, h, draw, lit = false) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = g.strokeStyle = '#000'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = g.lineCap = 'round'; draw(g, w, h); const tx = new T.CanvasTexture(c); tx.colorSpace = T.NoColorSpace; tx.anisotropy = 8; const m = new T.MeshBasicMaterial({ map: tx }); if (NN && (lit === 2 || (!lit && !CANLIT))) m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', 'gl_FragColor.rgb=1.-gl_FragColor.rgb;'); }; return m; };
    let ws = 5; const wr = () => (ws = (ws * 16807) % 2147483647) / 2147483647;
    const worn = (g, w, h, n, r = 2.2) => { g.fillStyle = '#fff'; for (let i = 0; i < n; i++) { const s = r * (.4 + wr() * wr() * 3); g.beginPath(); g.ellipse(wr() * w, wr() * h, s * (1 + wr()), s, wr() * 3, 0, 7); g.fill(); } g.fillStyle = '#000'; };   // paint gone in flecks
    const dust = (g, w, h, n) => { for (let i = 0; i < n; i++) g.fillRect(wr() * w, wr() * h, 1.5 + wr() * 2, 1.5 + wr() * 2); };
    // THE GLOBE'S FACE (owner.md 110): painted straight onto the ball, a roundel each side, the way the one-piece globes of the era carried their brand. Paint only: the canvas is clear
    // where there is no paint, so the glass shows between the letters. ink: '#000' on the pale ball, '#fff' on the dark one. at night a dead globe's pale paint goes dark with it (as cv)
    const capM = (brand, cracked, ink, dead) => { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = g.strokeStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = g.lineCap = 'round';
      g.lineWidth = 20; g.beginPath(); g.arc(256, 256, 238, 0, 7); g.stroke(); g.lineWidth = 5; g.beginPath(); g.arc(256, 256, 206, 0, 7); g.stroke();
      g.lineWidth = 10; g.beginPath(); g.arc(256, 190, 60, Math.PI, 0); g.stroke(); for (let i = 1; i < 8; i++) { const a = Math.PI + i * Math.PI / 8; g.beginPath(); g.moveTo(256 + Math.cos(a) * 76, 190 + Math.sin(a) * 76); g.lineTo(256 + Math.cos(a) * 108, 190 + Math.sin(a) * 108); g.stroke(); } g.fillRect(100, 190, 312, 10);   // a low sun on a flat horizon
      g.font = 'italic bold 112px "DejaVu Serif",serif'; g.fillText(brand, 256, 286, 340); g.font = 'bold 36px "DejaVu Sans",sans-serif'; g.fillText('G A S O L I N E', 256, 372);
      g.globalCompositeOperation = 'destination-out'; worn(g, 512, 512, 90); g.globalCompositeOperation = 'source-over';   // the paint gone in flecks: the glass shows through
      if (cracked) { g.lineWidth = 5; g.beginPath(); g.moveTo(420, 40); [[380, 120], [396, 170], [340, 250], [352, 300], [300, 360], [318, 420], [280, 500]].forEach(q => g.lineTo(q[0], q[1])); g.moveTo(340, 250); g.lineTo(250, 236); g.lineTo(200, 262); g.stroke(); }
      const tx = new T.CanvasTexture(c); tx.colorSpace = T.NoColorSpace; tx.anisotropy = 8; const m = new T.MeshBasicMaterial({ map: tx, alphaTest: .5 });
      if (NN && dead && ink === '#fff') m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', 'gl_FragColor.rgb=1.-gl_FragColor.rgb;'); }; return m; };
    // a cap of the ball, A from its pole, facing +z (south, the road); its uv laid flat across it so the roundel is not stretched round the curve
    const capG = (r, A) => { const g = new T.SphereGeometry(r, 28, 7, 0, TAU, 0, A).rotateX(Math.PI / 2), P = g.attributes.position, U = g.attributes.uv, k = .47 / (r * Math.sin(A)); for (let i = 0; i < P.count; i++) U.setXY(i, .5 + P.getX(i) * k, .5 + P.getY(i) * k); return g; };
    // PAINTED LIGHT (owner.md 18 D: a thing keeps its own shading at every hour; 111: one pump light, one dark, like the two pillars). The pair's bodies and balls are flat paint, the one MeshBasic
    // program the page's plates already use, with their turn into shade painted in: f(x, y) gives how much ink (0 paper, 1 black) at each texel; dots: stippled, as the hand (18 B3), else smooth
    const paint = (W, Hh, f, dots, sd = 1) => { const c = document.createElement('canvas'); c.width = W; c.height = Hh; const g = c.getContext('2d'), im = g.createImageData(W, Hh), d = im.data; let r = Math.floor(sd * 9301 + 49297);
      const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
      for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { const k = Math.min(1, Math.max(0, f(x / W, y / Hh))), o = (y * W + x) * 4, val = dots ? (rnd() < k ? 0 : 255) : Math.round(255 * (1 - k)); d[o] = d[o + 1] = d[o + 2] = val; d[o + 3] = 255; }
      g.putImageData(im, 0, 0); const tx = new T.CanvasTexture(c); tx.colorSpace = T.NoColorSpace; tx.anisotropy = 8; const m = new T.MeshBasicMaterial({ map: tx });
      if (NN && !CANLIT) m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', 'gl_FragColor.rgb=1.-gl_FragColor.rgb;'); }; return m; };
    const SUNF = new T.Vector3(SUN.x, 0, SUN.z).normalize();   // the day's sun, flat: which side of a pump is the lit edge, kept at every hour
    // a value noise for rust and stains, seeded per pump
    const vn = (x, y, sx, sy) => { const h = (i, j) => { const q = Math.sin(i * 127.1 + j * 311.7 + sx * 7.3 + sy * 3.1) * 43758.5453; return q - Math.floor(q); }, i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), w = fy * fy * (3 - 2 * fy);
      return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - w) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * w; };
    // THE BODY's paint, round the form: uv.x is the distance round (supG), so each column's facing is read off the geometry. light: paper on the lit edge, no darker than a third ink on the far one,
    // its low rust dark patches; dark: solid ink, a few paper dots of sheen on the lit edge, its rust paler patches coming up from the base, its stains (the rust shows as rust does on black paint)
    const bodyM = (geo, Hm, dark, rust, stain, seed) => { const U = geo.attributes.uv, Nn = geo.attributes.normal, col = []; for (let i = 0; i < U.count && (i === 0 || U.getX(i) > U.getX(i - 1)); i++) col.push([U.getX(i), Nn.getX(i) * SUNF.x + Nn.getZ(i) * SUNF.z]);
      const face = x => { let j = 1; while (j < col.length - 1 && col[j][0] < x) j++; const [x0, d0] = col[j - 1], [x1, d1] = col[j]; return d0 + (d1 - d0) * Math.min(1, Math.max(0, (x - x0) / Math.max(x1 - x0, 1e-6))); };
      const cache = []; for (let i = 0; i < 512; i++) cache.push(face(i / 512));
      return paint(512, 256, (x, y) => { const d = cache[Math.floor(x * 512)], hgt = (1 - y) * Hm + .16, low = Math.min(1, Math.max(0, 1.1 - hgt * 1.6 / Math.max(rust, .01))), pat = vn(x * 18 + seed[0], y * 6 + seed[1], 1, 2) * .6 + vn(x * 47, y * 16, 3, seed[0]) * .4;
        const hard = rust > .5 && pat > .66 - low * .2 && low > .3, soft = rust > .5 && pat > .38 ? low * low : 0, st = stain > .5 && vn(x * 6 + 3, y * 2.2, seed[1], 5) > .62;   // as the ink's rust (core/look.js): hard patches and a softer bloom, up from the base
        if (dark) return hard ? .45 : (st ? .86 : 1 - .32 * Math.max(0, d) ** 4) - .3 * soft;
        return hard ? .85 : .02 + .31 * ((1 - d) / 2) ** 1.3 + .35 * soft; }, true, 1 + seed[0] * 3); };
    // THE BALL'S GLASS, painted the same way, smooth (glass, not paint). milk glass: palest high up, greying toward the cup. dark glass: near black, with a pale crescent on the shoulder that faces the
    // road and the sun's side, wide enough to hold at arrival, so the ball is a dark round against the dark windows and not a hole. at night the dead one keeps a faint rim toward the lit globe and the drive light
    const ballM = (dark, night) => { const L = new T.Vector3(-.35, 1, .55).normalize(), E = new T.Vector3(1, .15, .35).normalize(), q = new T.Vector3();
      return paint(256, 128, (x, y) => { const ph = x * TAU, th = y * Math.PI; q.set(-Math.cos(ph) * Math.sin(th), Math.cos(th), Math.sin(ph) * Math.sin(th));
        if (!dark) return y * .22;
        if (night) return 1 - .5 * Math.min(1, Math.max(0, (q.dot(E) - .6) / .15));
        return .97 - .75 * Math.min(1, Math.max(0, (q.dot(L) - .74) / .1)); }, false); };
    // the neck and the cup the ball sits in, one turned piece
    const neckG = r => new T.LatheGeometry([[0, 0], [.055, 0], [.05, .02], [.045, .08], [r * .42, .12], [r * .5, .135], [r * .46, .14]].map(q => new T.Vector2(q[0], q[1])), 20);
    const plateM = txt => cv(512, 160, (g, w, h) => { g.lineWidth = 14; g.beginPath(); g.roundRect(10, 10, w - 20, h - 20, 34); g.stroke(); g.font = 'bold 84px "DejaVu Serif",serif'; g.fillText(txt.split('').join(' '), w / 2, h / 2 + 4, 420); worn(g, w, h, 40); });
    const windowM = tall => cv(384, tall ? 640 : 480, (g, w, h) => { g.lineWidth = 16; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 18); g.stroke();
      [['THIS SALE', '0 0 4 7'], ['GALLONS', '0 3 1'], ['PRICE PER GALLON', '1 9']].forEach(([a, b], i) => { const y = h * (.2 + i * .28), d = b.split(' '), bw = 52; g.font = 'bold 28px "DejaVu Sans",sans-serif'; g.fillText(a, w / 2, y - 42, w - 60);
        d.forEach((ch, k) => { const X = w / 2 + (k - (d.length - 1) / 2) * (bw + 8); g.lineWidth = 5; g.strokeRect(X - bw / 2, y - 22, bw, 64); g.font = 'bold 52px "Courier 10 Pitch","DejaVu Sans Mono",monospace'; g.fillText(ch, X, y + 12); }); }); dust(g, w, h, 260); });
    const badgeM = brand => cv(384, 512, (g, w, h) => { g.lineWidth = 16; g.beginPath(); g.ellipse(w / 2, h / 2, w / 2 - 12, h / 2 - 12, 0, 0, 7); g.stroke(); g.lineWidth = 5; g.beginPath(); g.ellipse(w / 2, h / 2, w / 2 - 34, h / 2 - 34, 0, 0, 7); g.stroke(); g.font = 'italic bold 86px "DejaVu Serif",serif'; g.fillText(brand, w / 2, h / 2 - 16, 270); g.font = 'bold 30px "DejaVu Sans",sans-serif'; g.fillText('HI-TEST', w / 2, h / 2 + 66); g.fillText('· · ·', w / 2, h / 2 - 112); worn(g, w, h, 110, 3); });
    const noteM = () => cv(256, 256, (g, w, h) => { g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12); g.font = 'bold 30px "DejaVu Sans",sans-serif'; ['NO SMOKING', 'STOP MOTOR', 'CONTAINS', 'LEAD'].forEach((t, i) => g.fillText(t, w / 2, 48 + i * 54, 220)); worn(g, w, h, 60); });
    const knobM = cv(128, 128, g => { g.beginPath(); g.arc(64, 64, 58, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(64, 64, 40, 0, 7); g.fill(); g.fillStyle = '#000'; g.beginPath(); g.arc(64, 64, 22, 0, 7); g.fill(); });
    // two shapes, both from his photographs: the short round-shouldered one [Route 66] and the tall stepped one [1934]. which he wants is not answered, so both stand here
    // s: which side the hose hangs (1 east, -1 west). In his Route 66 photo the two are the same pump turned to face each other, hoses inward, one grade each
    // wr: how this one has worn [where its rust and stains fall (a shift of every pattern on it), how high the rust has climbed, how much the paint has faded (higher: paler), stained or not]
    const pump = (name, x, tall, brand, grade, s = 1, cracked = false, wr = [[0, 0], 1, .56, 0], dark = false) => thing(name, x, IN, g => { const seed = wr[0];
      const Wbase = inkMat('steel', { tone: dark ? .1 : .22, vert: true, round: [perim(.345, .25), .16], fine: .6, thing: 1, rust: wr[1], seed }), Wrim = inkMat('steel', { tone: .7, round: [1.7, .15], fine: .6, thing: 1, seed }), Wh = inkMat('rubber', { tone: .34, round: [2.6, .12], thing: 1, fine: .6, seed }), Wt2 = inkMat('steel', { tone: .35, thing: 1, fine: .6, seed }); const n = IN, a = tall ? .25 : .31, b = tall ? .2 : .215, H = tall ? 1.72 : 1.36, B = .16, per = perim(a, b), z0 = .14 + B;
      const put = (m, px, pn, pu, ry = 0) => { m.position.copy(v(px, pn, pu)); m.rotation.y = ry; g.add(m); return m; }, ink = m => { m.castShadow = true; m.receiveShadow = !PICK || !!GR; return m; };
      const bodyG = supG(a, b, H, 0), Wbody = bodyM(bodyG, H, dark, wr[1], wr[3], seed), Wtop = paint(64, 64, () => dark ? 1 : .08, true, 7);   // the pair's paint (111): see bodyM
      ink(put(new T.Mesh(supG(a + .035, b + .035, B, 0), Wbase), x, n, .14 + B / 2)); ink(put(new T.Mesh(bodyG, Wbody), x, n, z0 + H / 2)); let top = z0 + H;
      if (tall) { ink(put(new T.Mesh(supG(a, b, .05, 1), Wtop), x, n, top)); ink(put(new T.Mesh(supG(a * .72, b * .8, .15, 0), Wbody), x, n, top + .075)); top += .15; ink(put(new T.Mesh(supG(a * .72, b * .8, .06, 1), Wtop), x, n, top)); top += .04; }
      else { ink(put(new T.Mesh(supG(a, b, .055, 1), Wtop), x, n, top)); top += .045; }   // his Route 66 pump is nearly flat on top, with a rounded edge
      // THE GLOBE (owner.md 110, 111): the globes' milk-glass ball (globes.js, round 4) brought down onto the pump's neck, no cage. the dark pump's ball is dark glass. one burns at night: the pale one
      ink(put(new T.Mesh(neckG(tall ? .2 : .22), Wtop), x, n, top)); const gr = tall ? .2 : .22, gz = top + .1 + gr * .95, burns = !dark && NIGHT;
      ink(put(new T.Mesh(new T.SphereGeometry(gr, 24, 14), burns ? LIT : ballM(dark, NIGHT)), x, n, gz)).castShadow = !burns;
      [1, -1].forEach(sd => { const f = n - sd * (b + .004), ry = sd > 0 ? 0 : Math.PI, P = (w, h, u, m, dx = 0) => plane(w, h, x + sd * dx, f, z0 + u, m, g, ry);
        put(new T.Mesh(capG(gr * 1.004, 1.05), capM(brand, sd > 0 && cracked, dark ? '#fff' : '#000', !burns)), x, n, gz, ry);
        if (tall) { P(.19, .065, H - .1, plateM(brand), -.105); P(.19, .065, H - .1, plateM(grade), .105); P(.24, .4, H - .46, windowM(true)); P(.2, .27, H - 1.0, badgeM(brand)); P(.12, .12, H - 1.36, noteM()); }
        else { P(.42, .13, H - .13, plateM(grade)); put(new T.Mesh(new T.CircleGeometry(.038, 24), knobM), x, f, z0 + H - .3, ry); P(.3, .375, H - .62, windowM(false)); P(.1, .1, H - 1.0, noteM(), -.17); }
        [.02, H - .02].forEach(u => P(1.4 * a, .01, u, K)); });
      // hose and nozzle [Route 66]: the hose leaves the side high up, hangs in one long loop nearly to the island and comes back up to the nozzle, which hangs by its spout in a boot on the side
      const e = x + s * a, X = d => e + s * d, hz = z0 + H * .86, zb = z0 + H * .7, nf = n - .1, nb = n + .07, tube = (pts, r, m, seg = 24) => { const t = ink(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q => v(...q))), seg, r, 10), m)); g.add(t); return t; };
      tube([[X(-.02), nb, hz], [X(.06), nb, hz + .01], [X(.105), nb, hz - .07], [X(.11), nb, z0 + .6], [X(.115), nb - .03, z0 + .17], [X(.15), (nb + nf) / 2, z0 + .035], [X(.2), nf + .01, z0 + .17], [X(.2), nf, zb - .55], [X(.165), nf, zb - .33]], .019, Wh, 72);
      ink(box(.06, .07, .07, X(.01), nb, hz - .035, Wt2, g));                                                                                    // where the hose leaves the cabinet
      tube([[X(.168), nf, zb - .35], [X(.15), nf, zb - .22], [X(.14), nf, zb - .12]], .03, Wt2, 8);                                               // the nozzle's grip
      tube([[X(.14), nf, zb - .13], [X(.135), nf, zb - .03], [X(.105), nf, zb + .045], [X(.03), nf, zb + .03]], .016, Wt2, 16);                   // its spout, hooked into the boot
      tube([[X(.165), nf, zb - .32], [X(.235), nf, zb - .3], [X(.235), nf, zb - .17], [X(.15), nf, zb - .13]], .007, Wt2, 16);                    // the trigger guard
      ink(box(.07, .09, .1, X(.02), nf, zb - .03, Wt2, g));                                                                                       // the boot
      mark(g, x - .31, IN - .26, .9, .05, 1.3); mark(g, x + .1, IN - .26, 1.72, .5, .05); mark(g, x + .2, IN - .26, .5, .05, .7); if (!dark) globeAt = [x, n, gz]; });
    // two pumps. NOT ANSWERED whether they are the same or one of each. What is here: the same short pump twice, as in his Route 66 photo, turned to face each other, HI-TEST and REGULAR, one globe cracked.
    // LLANO is a stand-in name: he will supply the brands (owner.md 18)
    pump('pumpW', PUMPS[0], false, 'LLANO', 'HI-TEST', 1, true, [[3.7, 1.9], 1.45, .4, 1], true); pump('pumpE', PUMPS[1], TALL, TALL ? 'CALICHE' : 'LLANO', 'REGULAR', -1, false, [[11.3, 7.1], .7, .9, 0]);   // the same model, worn separately (owner.md 23): the west one rustier, stained, its globe cracked; the east one paler, its rust lower
    // the pump alone (#pump): the other one is put away
    if (!TEAM || SOLO) { if (SOLO) things[TALL ? 'pumpW' : 'pumpE'].visible = false; if (Q.has('one')) things.pumpE.visible = false; }
    k.parts.pumpGlobe = globeAt;   // where the lit globe is, for anything that glows with it
  }
};
