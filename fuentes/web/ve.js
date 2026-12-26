// Prueba la versión del link (carpeta de pub.py) y busca cualquier foto rota en todas las páginas
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const U = 'file://' + process.argv[2] + 'index.html', b = await chromium.launch(), er = [];
  await Promise.all([[1440, 900], [390, 844]].map(async ([w, h]) => {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    p.on('requestfailed', r => /^file/.test(r.url()) && !/mp4/.test(r.url()) && er.push('falta ' + r.url())); p.on('pageerror', e => er.push(e.message));
    for (const r of ['#empresa', '#inicio', '#catalogos', '#escolar', '#producto-444', '#taller']) {
      await p.goto(U + r); await p.waitForTimeout(500);
      const alto = await p.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < Math.min(alto, 7500); y += h * .9) { await p.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), y); await p.waitForTimeout(110); }
      await p.waitForTimeout(500);
      const m = await p.evaluate(() => [...document.images].filter(i => i.complete && !i.naturalWidth && i.offsetWidth).map(i => i.getAttribute('src')));
      if (m.length) er.push(w + r + ' ' + m);
      if (r === '#empresa') {
        await p.locator('.emp-fin').scrollIntoViewIfNeeded(); await p.waitForTimeout(500); await p.locator('.emp-fin').screenshot({ path: `/tmp/ve${w}.png` });
        await p.locator('.capitulo').nth(1).evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await p.waitForTimeout(900); await p.screenshot({ path: `/tmp/vf${w}.png` });
      }
    }
  }));
  console.log(er); await b.close();
})();
