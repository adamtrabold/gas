// Does the grain hold still on things as you move? For each grain choice: fixed points on the ground (a 60 x 60 grid), read at the pixel they land on,
// before and after a small move. Reports the mean change of ink at a point (0..1) and the share of points that flip between ink and paper.
// Run: node grain-move.js now,finegrain,softgrain     (ROOT=<sketches folder> to serve another copy)
const http = require('http'), fs = require('fs'), path = require('path'); const { chromium, devices } = require('playwright');
const root = process.env.ROOT || path.join(__dirname, '../../sketches'), choices = (process.argv[2] || 'now').split(',');
const types = { '.js': 'text/javascript', '.png': 'image/png', '.html': 'text/html' };
// [label, hour, patch centre x, n, grid step m, where you stand: distance back (m), eye pitch auto]
const CASES = [['near ground, day, 3.5 m', 'day', -.7, -17.5, .01, 3.5], ['near ground, night, 3.5 m', 'night', -.7, -17.5, .01, 3.5], ['ground 15 m off, day', 'day', -.7, -6, .03, 15]];
const MOVES = [['7 cm forward', 0, .07, 0], ['7 cm sideways', .07, 0, 0], ['turn 0.5 deg', 0, 0, .5], ['50 cm forward', 0, .5, 0]];
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'text/plain' }); r.end(d); }); }).listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const run = async c => { const out = [];
    for (const hour of ['day', 'night']) {
      const ctx = await b.newContext({ ...devices['iPhone 14'] }), p = await ctx.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
      await p.goto('http://localhost:' + srv.address().port + '/place/index.html?still&cseed=3&body=0#' + (c === 'now' ? '' : c + '-') + 'place-' + hour, { waitUntil: 'commit' });
      let ok = false; for (let i = 0; i < 400 && !ok; i++) { await p.waitForTimeout(500); ok = await p.evaluate(() => document.title === 'done').catch(() => false); }
      for (const [label, hr, cx, cn, st, back] of CASES) { if (hr !== hour) continue;
        const rd = (dx, dn, dh) => p.evaluate(([cx, cn, st, back, dx, dn, dh]) => { const pitch = -Math.atan2(1.65, back) * 180 / Math.PI; window.shot(cx + dx, cn - back + dn, dh, pitch);
          const cv = document.querySelector('canvas'), W = cv.width, H = cv.height, s = W / innerWidth, k = document.createElement('canvas'); k.width = W; k.height = H; const g = k.getContext('2d'); g.drawImage(cv, 0, 0); const a = g.getImageData(0, 0, W, H).data, o = [];
          for (let i = 0; i < 60; i++) for (let j = 0; j < 60; j++) { const [X, Y] = window.proj(cx - .3 + i * st * 1, cn - .3 * st / .01 + j * st, .004).map(v => Math.round(v * s - .5)); o.push(X < 0 || Y < 0 || X >= W || Y >= H ? -1 : Math.max(0, Math.min(1, (236 - a[(Y * W + X) * 4]) / 216))); } return o; }, [cx, cn, st, back, dx, dn, dh]);
        const A = await rd(0, 0, 0); const mean = A.filter(x => x >= 0).reduce((s, x) => s + x, 0) / A.filter(x => x >= 0).length;
        const row = [label + ` (${(mean * 100).toFixed(0)}% ink)`];
        for (const [ml, dx, dn, dh] of MOVES) { const B = await rd(dx, dn, dh); let s = 0, f = 0, m = 0; for (let i = 0; i < A.length; i++) { if (A[i] < 0 || B[i] < 0) continue; m++; s += Math.abs(A[i] - B[i]); if ((A[i] > .5) !== (B[i] > .5) && Math.abs(A[i] - B[i]) > .35) f++; } row.push(`${ml}: change ${(s / m).toFixed(3)} flip ${(100 * f / m).toFixed(1)}%`); }
        out.push(row.join(' | ')); }
      await ctx.close(); }
    console.log('\n' + c + '\n  ' + out.join('\n  ')); };
  await Promise.all(choices.map(run)); await b.close(); srv.close(); });
