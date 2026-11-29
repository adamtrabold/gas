// node surf-hold.js  ->  does the grain stay on the world as you move? (the surface grain, owner.md 49, against the screen grain, #…-screen)
// At true iPhone 14 density (the Playwright descriptor, nothing overridden). For fixed points of the world (open ground in bands of distance, and the
// station's front wall square on), the ink at each point is read from the frame exactly where the point lands (between pixels, no box), before and
// after a small move. "change" is the mean change of ink at a point (read over a 3 x 3 pixel patch) and "alike" (r) how alike the two readings are over all points:
// 1 means every point kept its grain, 0 that the grain at each point is new. A grain fixed to the screen scores about 0 on any move; one on the world near 1.
// Moves: one frame of a slow walk (3 cm forward), one of tracking (3 cm sideways), a slight turn (0.3 degrees), a stride (0.5 m forward), and a
// 20-frame walk at 1.8 m/s (3 cm a frame, about what 60 frames a second makes of a brisk walk): the mean per-frame flip, the shimmer you'd see.
const http = require('http'), fs = require('fs'), path = require('path'); const { chromium, devices } = require('playwright');
const root = path.join(__dirname, '..'), types = { '.js': 'text/javascript', '.png': 'image/png', '.html': 'text/html' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'text/plain' }); r.end(d); }); }).listen(0, async () => {
  const b = await chromium.launch(), say = (...a) => console.log(...a);
  // [label, hash, stand [x, n, head, pitch], points: 'ground' bands or 'wall']
  const CASES = [['ground, night', 'place-night', [-1, -21, 0, -12], 'ground'], ['ground, day', 'place-day', [-1, -21, 0, -12], 'ground'], ['front wall, night, 5 m', 'place-night', [4.5, 11, 0, 4], 'wall']];
  for (const look of ['surface', 'screen']) for (const [label, hash, st, kind] of CASES) {
    const ctx = await b.newContext({ ...devices['iPhone 14'] }), p = await ctx.newPage(); p.on('pageerror', e => say('ERR', e.message));
    await p.goto(`http://localhost:${srv.address().port}/place/index.html?still&body=0#${hash}${look === 'screen' ? '-screen' : ''}`, { timeout: 120000 }); await p.waitForFunction(() => document.title === 'done', null, { timeout: 600000 });
    const res = await p.evaluate(([st, kind]) => {
      const cv = document.querySelector('canvas'), g = document.createElement('canvas'); g.width = cv.width; g.height = cv.height; const x = g.getContext('2d', { willReadFrequently: true }), W = cv.width, H = cv.height, d = W / innerWidth;
      const grab = () => { x.drawImage(cv, 0, 0); return x.getImageData(0, 0, W, H).data; };
      const ink = (a, X, Y) => 1 - Math.max(0, Math.min(1, (a[(Y * W + X) * 4] - 20) / 216));
      const bx = (a, X, Y) => { let t = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) t += ink(a, X + i, Y + j); return t / 9; };   // a 3 x 3 pixel patch: a third of a point on his phone, about what the eye can part
      const read = (pts) => { const a = grab(); return pts.map(([px, n, u]) => { const [sx, sy] = window.proj(px, n, u), fx = sx * d - .5, fy = sy * d - .5, X = Math.floor(fx), Y = Math.floor(fy), uu = fx - X, ww = fy - Y; if (X < 1 || Y < 1 || X > W - 3 || Y > H - 3) return -1; return (bx(a, X, Y) * (1 - uu) + bx(a, X + 1, Y) * uu) * (1 - ww) + (bx(a, X, Y + 1) * (1 - uu) + bx(a, X + 1, Y + 1) * uu) * ww; }); };
      let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, sets = {};
      const [x0, n0, h0, p0] = st, hd = h0 * Math.PI / 180, fw = [Math.sin(hd), Math.cos(hd)], rt = [Math.cos(hd), -Math.sin(hd)];
      if (kind === 'ground') for (const [a, bb] of [[3, 5], [5, 9], [9, 16]]) { const pts = []; for (let i = 0; i < 4000; i++) { const dd = a + (bb - a) * rnd(), sd = (rnd() - .5) * dd * .5; pts.push([x0 + fw[0] * dd + rt[0] * sd, n0 + fw[1] * dd + rt[1] * sd, .0065]); } sets[`${a}-${bb} m`] = pts; }
      else { const pts = []; for (let i = 0; i < 4000; i++) pts.push([3 + 3 * rnd(), 15.999, .4 + 2.6 * rnd()]); sets['wall'] = pts; }
      const at = (dx, dn, dh) => { window.shot(x0 + rt[0] * dx + fw[0] * dn, n0 + rt[1] * dx + fw[1] * dn, h0 + dh, p0); }, out = {};
      const cmp = (A, B) => { let m = 0, t = 0, sa = 0, sb = 0, sab = 0, saa = 0, sbb = 0, ch = 0; for (let i = 0; i < A.length; i++) { if (A[i] < 0 || B[i] < 0) continue; m++; t += A[i]; sa += A[i]; sb += B[i]; sab += A[i] * B[i]; saa += A[i] * A[i]; sbb += B[i] * B[i]; ch += Math.abs(A[i] - B[i]); } const cov = sab / m - sa * sb / m / m, r = cov / Math.sqrt(Math.max(1e-9, (saa / m - (sa / m) ** 2) * (sbb / m - (sb / m) ** 2))); return [100 * ch / Math.max(m, 1), 100 * t / Math.max(m, 1), r]; };   // [mean change of ink at a point, %; ink, %; how alike the two readings are, 1 the same grain, 0 unrelated]
      const keys = Object.keys(sets), all = keys.flatMap(k => sets[k]), N = sets[keys[0]].length, split = R => Object.fromEntries(keys.map((k, i) => [k, R.slice(i * N, i * N + N)]));
      const frame = (dx, dn, dh) => { at(dx, dn, dh); return split(read(all)); };
      const A = frame(0, 0, 0), S = frame(0, 0, 0), F = frame(0, .03, 0), Sd = frame(.03, 0, 0), Tn = frame(0, 0, .3), St = frame(0, .5, 0), WK = [A]; for (let i = 1; i <= 8; i++) WK.push(frame(0, .03 * i, 0));
      for (const k of keys) { const r = { ink: cmp(A[k], A[k])[1], still: cmp(A[k], S[k]), fwd: cmp(A[k], F[k]), side: cmp(A[k], Sd[k]), turn: cmp(A[k], Tn[k]), stride: cmp(A[k], St[k]) }; let sum = 0, rs = 0; for (let i = 1; i <= 8; i++) { const c = cmp(WK[i - 1][k], WK[i][k]); sum += c[0]; rs += c[2]; } r.walk = [sum / 8, 0, rs / 8]; out[k] = r; }
      return out; }, [st, kind]);
    say(`\n${look.padEnd(8)} ${label}`); for (const [k, r] of Object.entries(res)) { const f = c => `${c[0].toFixed(1)}% r ${c[2].toFixed(2)}`; say(`  ${k.padEnd(9)} ink ${r.ink.toFixed(0)}% | change, alike: still ${f(r.still)} | 3 cm fwd ${f(r.fwd)} | 3 cm side ${f(r.side)} | turn .3deg ${f(r.turn)} | 0.5 m ${f(r.stride)} | walking, per frame ${f(r.walk)}`); }
    await ctx.close(); }
  await b.close(); srv.close(); });
