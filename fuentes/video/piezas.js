// Cada pieza de un muñequito, suelta y con fondo transparente, para que salga volando de su producto
const L = require('./lib.js');
(async () => {
  const b = await L.navegador(), p = await L.pagina(b, { dpr: 1 }); await p.goto(L.NUEVA, { waitUntil: 'load' }); await p.waitForTimeout(500); await p.clock.runFor(1500);
  const r = await p.evaluate(() => {
    const { pieza, BICHOS } = Taller._; let s = 5; Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const I = BICHOS.monstruo(['rojo', 'amarillo']), out = [], E = 1.1;
    let k = 0; const ojos = I.filter(i => i.t === 'ojo'); const c1 = I.filter(i => i.t !== 'ojo'); const cuerpo = c1;
    const pone = [...c1.slice(0, -3), { ...ojos[0], x: 412, y: 452, s: 84, c: 'verde' }, { ...ojos[0], x: 590, y: 446, s: 66, c: 'verde' }, ...c1.slice(-3)];
    for (const i of pone) {
      if (i.t === 'pipa') i.c = i.w === 13 ? 'negro' : 'sirena'; if (i.t === 'disco') i.c = 'oro';
      const c = document.createElement('canvas'); c.width = c.height = 1100; const x = c.getContext('2d'); x.scale(E, E); pieza(x, i, { p: { x: .1, y: -.05 } });
      const d = x.getImageData(0, 0, 1100, 1100).data; let a = 1100, z = 0, u = 1100, v = 0; for (let y = 0; y < 1100; y++) for (let q = 0; q < 1100; q++) if (d[(y * 1100 + q) * 4 + 3] > 2) { a = Math.min(a, q); z = Math.max(z, q); u = Math.min(u, y); v = Math.max(v, y); }
      const o = document.createElement('canvas'); o.width = z - a + 1; o.height = v - u + 1; o.getContext('2d').drawImage(c, -a, -u); out.push({ t: i.t, x: a / E, y: u / E, w: o.width / E, h: o.height / E, d: o.toDataURL() });
    } return out;
  });
  require('fs').writeFileSync(L.D + 'piezas-datos.js', 'const PIEZAS = ' + JSON.stringify(r)); console.log(r.map(q => q.t).join(' ')); await b.close();
})();
