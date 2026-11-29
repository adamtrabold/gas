// node frames.js <out dir> [sketches dir] [name ...]  ->  <out dir>/<name>.png
// Still frames of the prototype at true phone density (emulated iPhone 14, its own 3x; software renderer), in the page's own still mode (?still:
// papers loaded, drawn twice, nothing moving). They exist to PROVE A CHANGE OF STRUCTURE CHANGED NO PICTURE: take them before, take them after,
// and compare with `python3 frames-diff.py <before dir> <after dir>` (pixel for pixel). The second argument lets you point it at a kept copy of
// an older `sketches/` folder. Names after that pick frames out of the list. About 10 to 60 s a frame here.
const http = require('http'), fs = require('fs'), path = require('path'); const { chromium, devices } = require('playwright');
const FRAMES = [   // [name, hash, query]
  ['place-day', 'place'], ['place-night', 'place-night'], ['together-day', 'together'], ['together-night', 'together-night'], ['pump-night', 'pump-night'], ['slab-day', 'slab-day'],
  ['view-pump', 'view-pump'], ['view-canopy-night', 'view-canopy-night'], ['together-dots-night', 'together-dots-night'],
  // beyond the nine asked for: the other viewer, the other comparison hashes, the older hands, and a walked stand in the place
  ['view-slab', 'view-slab'], ['together-dots-day', 'together-dots-day'], ['together-dots-night-light', 'together-dots-night-light'], ['stipple-together-dots-day', 'stipple-together-dots-day'],
  ['team-day', 'team-day'], ['team-night', 'team-night'], ['team-lines-together-night', 'team-lines-together-night'], ['team-pump-brush-day', 'team-pump-brush-day'],
  ['place-road-east-night', 'place-night', 'x=-30&n=-6.6&head=-90&pitch=2'], ['place-behind-day', 'place-day', 'x=4&n=40&head=170&pitch=0'],
];
const out = path.resolve(process.argv[2] || 'out'), root = path.resolve(process.argv[3] || path.join(__dirname, '..')), only = process.argv.slice(4);
const types = { '.js': 'text/javascript', '.png': 'image/png', '.html': 'text/html' };
fs.mkdirSync(out, { recursive: true });
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'text/plain' }); r.end(d); }); }).listen(0, async () => {
  const b = await chromium.launch(); let bad = 0;
  for (const [name, hash, q] of FRAMES) { if (only.length && !only.includes(name)) continue;
    const ctx = await b.newContext({ ...devices['iPhone 14'] }), p = await ctx.newPage(), errs = [], t0 = Date.now();
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); });
    try { await p.goto(`http://localhost:${srv.address().port}/place/index.html?still${q ? '&' + q : ''}#${hash}`, { timeout: 120000 }); await p.waitForFunction(() => document.title === 'done', null, { timeout: 600000 });
      await p.screenshot({ path: path.join(out, name + '.png') }); } catch (e) { errs.push(String(e).slice(0, 300)); }
    if (errs.length) bad++; console.log(name.padEnd(30), ((Date.now() - t0) / 1000).toFixed(0).padStart(4) + ' s', errs.length ? 'ERRORS: ' + errs.join(' | ') : 'ok'); await ctx.close(); }
  await b.close(); srv.close(); process.exit(bad ? 1 : 0);
});
