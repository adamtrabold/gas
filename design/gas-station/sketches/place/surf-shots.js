// node surf-shots.js <out dir> <name> <query> <hash> [<name> <query> <hash> ...]  ->  <out dir>/<name>.png
// Stills at true iPhone 14 density (the Playwright descriptor, nothing overridden), in the page's still mode, for the surface grain's evidence
// (concepts/stills/surf-*). The query is the stand and dials (x=..&n=..&head=..&pitch=..), "-" for none; the hash is the route (place-night, place-day-screen ...).
// Also prints, for each frame, what share of the picture is bare paper and what share solid ink (the day's "blinding highlights" are measured with it).
const http = require('http'), fs = require('fs'), path = require('path'); const { chromium, devices } = require('playwright');
const out = path.resolve(process.argv[2]), list = process.argv.slice(3), root = path.join(__dirname, '..'), types = { '.js': 'text/javascript', '.png': 'image/png', '.html': 'text/html' };
fs.mkdirSync(out, { recursive: true });
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'text/plain' }); r.end(d); }); }).listen(0, async () => {
  const b = await chromium.launch(); let bad = 0;
  for (let i = 0; i < list.length; i += 3) { const [name, q, hash] = list.slice(i, i + 3), ctx = await b.newContext({ ...devices['iPhone 14'] }), p = await ctx.newPage(), errs = [], t0 = Date.now();
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 400)); });
    try { await p.goto(`http://localhost:${srv.address().port}/place/index.html?still${q && q !== '-' ? '&' + q : ''}#${hash}`, { timeout: 120000 }); await p.waitForFunction(() => document.title === 'done', null, { timeout: 600000 });
      await p.screenshot({ path: path.join(out, name + '.png') });
      const st = await p.evaluate(() => { const c = document.querySelector('canvas'), g = document.createElement('canvas'); g.width = c.width; g.height = c.height; const x = g.getContext('2d'); x.drawImage(c, 0, 0); const a = x.getImageData(0, 0, c.width, c.height).data; let w = 0, k = 0, n = a.length / 4; for (let i = 0; i < a.length; i += 4) { if (a[i] > 200) w++; else if (a[i] < 60) k++; } return { paper: w / n, ink: k / n, cost: window.cost(), stat: window.stat() }; });
      console.log(name.padEnd(28), ((Date.now() - t0) / 1000).toFixed(0).padStart(4) + ' s', 'paper ' + (100 * st.paper).toFixed(1) + '%', 'ink ' + (100 * st.ink).toFixed(1) + '%', 'calls ' + st.cost.calls, 'drawn at ' + st.stat.drawnAt, st.stat.moonHead != null ? 'moon ' + st.stat.moonHead + '/' + st.stat.moonEl : '', errs.length ? 'ERRORS: ' + errs.join(' | ') : 'ok');
    } catch (e) { errs.push(String(e).slice(0, 300)); console.log(name, 'FAILED', errs.join(' | ')); }
    if (errs.length) bad++; await ctx.close(); }
  await b.close(); srv.close(); process.exit(bad ? 1 : 0);
});
