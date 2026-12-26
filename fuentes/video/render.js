// node render.js desde hasta paso carpeta
const { chromium } = require('/opt/node22/lib/node_modules/playwright'), fs = require('fs');
(async () => {
  const [a, z, k, d] = [+process.argv[2], +process.argv[3], +process.argv[4] || 1, process.argv[5] || 'cuadros3']; fs.mkdirSync(d, { recursive: true });
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file:///home/user/video/escena.html'); const t = Date.now(); let n = 0;
  for (let f = a; f < Math.min(z, 3705); f += k) { await p.evaluate(f => dibuja(f), f).catch(e => console.log(f, e.message.slice(0, 200))); await p.screenshot({ path: `${d}/${String(f).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 93 }); n++; }
  console.log(a, z, ((Date.now() - t) / n | 0) + 'ms'); await b.close();
})();
