// Renders riff-*.svg and quiet-*.svg to PNG at phone width (390 css px, 3x), as ../interior/render.js does.
const { chromium } = require('playwright');
const fs = require('fs');
const DIR = '/home/user/gas/design/gas-station/concepts/building/';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 });
  const pg = await ctx.newPage();
  for (const f of fs.readdirSync(DIR).filter(f => /^((riff|quiet|tri|a|b)-\d|base)\.svg$/.test(f))) {
    const svg = fs.readFileSync(DIR + f, 'utf8');
    await pg.setContent(`<html><body style="margin:0;background:#fff"><img src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}" style="width:390px;display:block"></body></html>`);
    await pg.waitForTimeout(150);
    await (await pg.$('img')).screenshot({ path: DIR + f.replace('.svg', '.png') });
    console.log(f);
  }
  await b.close();
})();
