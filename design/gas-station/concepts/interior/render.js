const { chromium } = require('playwright');
const fs = require('fs');
const DIR = '/home/user/gas/design/gas-station/concepts/interior/';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 });
  const pg = await ctx.newPage();
  for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.svg'))) {
    const svg = fs.readFileSync(DIR + f, 'utf8');
    await pg.setContent(`<html><body style="margin:0;background:#fff"><img src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}" style="width:390px;display:block"></body></html>`);
    await pg.waitForTimeout(150);
    const el = await pg.$('img');
    await el.screenshot({ path: DIR + f.replace('.svg', '.png') });
    console.log(f);
  }
  await b.close();
})();
