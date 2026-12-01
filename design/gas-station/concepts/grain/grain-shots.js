// Stills for the grain pass (owner.md 77: "I think the grain could be subtler generally"), at true iPhone 14 density (1170 x 1992), nothing overridden.
// Run: node grain-shots.js <choices, comma-separated: now,soft,fine> [only-view] [outdir] [extra-query]  -> <outdir>/grain-<choice>-<view>.png
// Each still is ?still (one frame, nothing moving) with the clouds fixed (?cseed=3). Software rendering is slow: about a minute each; two run at once.
// The choice is a word after the # like the others ('now' = no word: the station as it is).
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium, devices } = require('playwright');
const root = process.env.ROOT || path.join(__dirname, '../../sketches'), choices = (process.argv[2] || 'now').split(','), only = process.argv[3] && process.argv[3] !== 'all' ? process.argv[3] : null, outDir = process.argv[4] || __dirname, extra = process.argv[5] || '';
// [view, the query after ?still&cseed=3, the hash]
const VIEWS = [
  ['arrival-day', '', 'place-day'],
  ['arrival-night', '', 'place-night'],
  ['wall-day', '&x=3&n=12.6&head=-8&pitch=2', 'place-day'],
  ['feet-day', '&x=-3&n=-19&head=10&pitch=-58', 'place-day'],
  ['canopy-night', '&x=6&n=15&head=140&pitch=2', 'place-night'],
];
const SHOTS = []; for (const c of choices) for (const [v, q, h] of VIEWS) SHOTS.push(['grain-' + c + '-' + v, '?still&cseed=3' + q + extra + '#' + (c === 'now' ? '' : c + '-') + h]);
const types = { '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.html': 'text/html', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0].split('#')[0]); fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); }).listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const todo = SHOTS.filter(([n]) => !only || n.endsWith(only));
  const run = async ([name, q]) => {
    const ctx = await b.newContext({ ...devices['iPhone 14'] }), p = await ctx.newPage(); const t0 = Date.now();
    p.on('pageerror', e => console.log('ERR', name, e.message)); p.on('console', m => { if (m.type() === 'error') console.log(name, m.text().slice(0, 400)); });
    await p.goto('http://localhost:' + srv.address().port + '/place/index.html' + q, { waitUntil: 'commit' });
    let ok = false; for (let i = 0; i < 380 && !ok; i++) { await p.waitForTimeout(500); ok = await p.evaluate(() => !!document.querySelector('canvas') && document.title === 'done').catch(() => false); }
    if (!ok) console.log('timeout', name);
    await p.screenshot({ path: path.join(outDir, name + '.png') }); console.log(name, ((Date.now() - t0) / 1000).toFixed(0) + 's'); await ctx.close(); };
  const q = todo.slice(); await Promise.all([0, 1].map(async () => { while (q.length) await run(q.shift()); }));
  await b.close(); srv.close();
});
