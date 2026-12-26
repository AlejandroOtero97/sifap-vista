const L = require('./lib.js'), { suave } = L;
const T = {
  async v_home(b) { const p = await L.pagina(b); await abre(p, ''); await L.graba(p, 'v_home', 165, i => L.baja(p, 3600 * suave((i - 75) / 90))); },
  async v_prod(b) { const p = await L.pagina(b); await abre(p, 'productos.php'); await L.graba(p, 'v_prod', 105, i => L.baja(p, 1500 * suave((i - 25) / 75))); },
  async v_ficha(b) { const p = await L.pagina(b); await abre(p, 'producto.php?t=0&c=0&id=444'); await L.graba(p, 'v_ficha', 75, i => L.baja(p, 0)); },
  async v_emp(b) { const p = await L.pagina(b); await abre(p, 'empresa.html'); await L.graba(p, 'v_emp', 105, i => L.baja(p, 3300 * suave((i - 18) / 85))); },
  async v_movil(b) { const p = await L.pagina(b, { w: 390, h: 844, dpr: 2, movil: true }); await abre(p, ''); await L.graba(p, 'v_movil', 195, i => L.baja(p, 18700 * Math.max(0, i - 25) / 170)); }
};
async function abre(p, u) {
  await p.goto(L.VIEJA + u, { waitUntil: 'load', timeout: 60000 });
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 700) { await L.baja(p, y); await p.waitForTimeout(40); await p.clock.runFor(200); }
  await p.clock.runFor(1500); await L.baja(p, 0); await p.waitForTimeout(1200); await p.clock.runFor(500);
  // Lo que ya entró al bajar queda puesto
  await p.evaluate(() => document.getAnimations().forEach(a => { try { if (a.effect.getComputedTiming().iterations !== Infinity) a.finish(); } catch {} }));
}
(async () => { const b = await L.navegador(); await Promise.all(process.argv.slice(2).map(n => T[n](b).catch(e => console.log(n, e.message.slice(0, 300))))); await b.close(); })();
