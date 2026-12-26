const L = require('./lib.js'), { suave, baja } = L;
// Página nueva lista para grabar: azar fijo, cursor dibujado y sin el botón de prueba
async function abre(b, h, o = {}) {
  const p = await L.pagina(b, o); if (o.dpr) p.o = o;
  await p.addInitScript(({ s, visto, video }) => {
    let a = s; Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    if (video) Object.defineProperty(HTMLMediaElement.prototype, 'paused', { get: () => false });
    if (visto) try { sessionStorage.setItem('sifap-entrada', '1'); } catch {}
    addEventListener('DOMContentLoaded', () => { const e = document.createElement('style'); e.textContent = '[data-prueba]{display:none!important}html{scrollbar-width:none}::-webkit-scrollbar{display:none}#raton{position:fixed;left:0;top:0;z-index:9999;pointer-events:none;width:34px;height:34px;display:none;filter:drop-shadow(0 3px 4px #0006)}'; document.head.append(e);
      const r = document.createElement('div'); r.id = 'raton'; r.innerHTML = '<svg viewBox="0 0 24 24" style="width:34px;height:34px;stroke:#fff;stroke-width:1.6;fill:#111"><path d="M4 2l15 12.200-6.600.8 3.700 7-3 1.500-3.600-7.100L4.500 21z"/></svg>'; document.body.append(r); });
  }, { s: o.semilla || 7, visto: o.visto !== false, video: !!process.env.VIDEO });
  if (o.visto === false) await p.clock.pauseAt(new Date('2026-12-28T10:00:05'));
  await p.goto(L.NUEVA + h, { waitUntil: 'load' }); await p.waitForTimeout(500); await p.evaluate(() => document.fonts.ready); if (o.visto !== false) await p.clock.pauseAt(new Date(await p.evaluate(() => Date.now()) + 400)); return p;
}
const ms = (p, t) => p.clock.runFor(t);
let ult = new WeakMap();
async function raton(p, x, y, ver = true) { ult.set(p, [x, y]); await p.mouse.move(x, y); await p.evaluate(([x, y, v]) => { const r = document.querySelector('#raton'); (document.querySelector('dialog[open]') || document.body).append(r); r.style.display = v ? 'block' : 'none'; r.style.transform = `translate(${x - 5}px,${y - 3}px)`; }, [x, y, ver]); }
// Recorrido con cuadros clave: [[cuadro, x, y], ...]
const via = (K, i) => { let a = K[0], b = K[0]; for (const k of K) { if (k[0] <= i) a = k; b = k; if (k[0] > i) break; } if (a === b || i >= b[0]) return [b[1], b[2]]; const t = suave((i - a[0]) / (b[0] - a[0])); return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
const centro = async (p, s, n = 0) => { const r = await p.locator(s).nth(n).boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; };
const carga = p => p.evaluate(() => Promise.all([...document.images].filter(i => { const r = i.getBoundingClientRect(); return r.bottom > -900 && r.top < innerHeight + 900 && i.getAttribute('src'); }).map(i => { i.loading = 'eager'; return i.decode().catch(() => {}); })));

const T = {
  async n_entrada(b) { const p = await abre(b, '', { visto: false, semilla: 3 }); await L.graba(p, 'n_entrada', 110); },
  async n_hero(b) {
    const p = await abre(b, ''); await ms(p, 1600); for (let i = 0; i < 6; i++) { await p.locator('#puntos button').nth(i).evaluate(e => e.click()); await ms(p, 300); await carga(p); } await p.locator('#puntos button').nth(0).evaluate(e => e.click()); await ms(p, 1200); await L.avanza(p, 1200);
    const orden = [1, 2, 4, 5];
    await L.graba(p, 'n_hero', 240, async i => { if (i % 60 === 0) await p.locator('#puntos button').nth(orden[i / 60]).evaluate(e => e.click()); if (i >= 120 && i < 180) { const a = (i - 120) / 60 * 9; await raton(p, 960 + 420 * Math.sin(a), 430 + 190 * Math.sin(a * 1.7)); } else await raton(p, 1500, 800, false); });
  },
  async n_buscar(b) {
    const p = await abre(b, ''); await ms(p, 1500); const [x, y] = await centro(p, '#q'), W = 'limpia pipas';
    await L.graba(p, 'n_buscar', 105, async i => { await raton(p, ...via([[0, 1250, 700], [14, x - 200, y]], i)); if (i === 15) await p.click('#q', { position: { x: 60, y: 20 } }); if (i >= 20 && i < 20 + W.length * 3 && (i - 20) % 3 === 0) await p.keyboard.type(W[(i - 20) / 3]); if (i > 26 && i % 6 === 0) await carga(p); });
  },
  async n_color(b) {
    const p = await abre(b, '#productos'); await ms(p, 1200); await carga(p); const n = await p.locator('#f-cuerpo [data-c]').count(), C = await p.locator('#f-cuerpo [data-c]').evaluateAll(l => l.map(e => e.dataset.c)); console.log('colores', n, C.join());
    const sel = c => `#f-cuerpo [data-c="${c}"]`, elegidos = ['rojo', 'amarillo', 'violeta'].filter(c => C.includes(c)), usa = elegidos.length > 1 ? elegidos : C.slice(1, 4); await p.locator(sel(usa[0])).scrollIntoViewIfNeeded(); await baja(p, 0); await ms(p, 200);
    const q = []; for (const c of usa) q.push(await centro(p, sel(c))); console.log(q);
    await L.graba(p, 'n_color', 135, async i => { const k = Math.min(2, i / 42 | 0), m = q[Math.min(k, q.length - 1)]; const a = k ? q[Math.min(k, q.length - 1) - (k && q.length > k ? 1 : 0)] : [900, 600]; await raton(p, ...via([[k * 42, a[0], a[1]], [k * 42 + 13, m[0], m[1]]], i)); if (i % 42 === 15 && i < 126 && usa[k]) { if (k) await p.locator(sel(usa[k - 1])).evaluate(e => e.click()); await p.locator(sel(usa[k])).evaluate(e => e.click()); await ms(p, 200); await carga(p); } });
  },
  async n_ficha(b) {
    const p = await abre(b, '#producto-444'); await ms(p, 900); await carga(p); await p.evaluate(() => { navigator.clipboard.writeText = () => Promise.resolve(); });
    const c = await centro(p, '#comp-link'), e = await centro(p, '#copiar'); console.log('ficha', c, e);
    await L.graba(p, 'n_ficha', 180, async i => { await raton(p, ...via([[0, 1200, 860], [40, 1200, 860], [58, ...c], [95, ...c], [115, ...e]], i)); if (i === 62) await p.locator('#comp-link').click(); if (i === 119) await p.locator('#copiar').click(); });
  },
  async n_revista(b) {
    const p = await abre(b, '#catalogos'); await p.waitForTimeout(1500); for (let i = 0; i < 20; i++) { await ms(p, 100); await p.waitForTimeout(40); } await carga(p); await p.evaluate(() => document.querySelector('.rev-mesa').scrollIntoView({ block: 'center', behavior: 'instant' })); await ms(p, 300);
    await L.graba(p, 'n_revista', 135, async i => { if (i % 38 === 6) { await p.locator('#rev-sig').evaluate(e => e.click()); await p.waitForTimeout(60); await carga(p); } });
  },
  async n_movil(b) {
    const p = await abre(b, '', { w: 390, h: 844, dpr: 2, movil: true, semilla: 21 }); await ms(p, 1500); const H = await p.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y < H; y += 700) { await baja(p, y); await ms(p, 200); await carga(p); } await baja(p, 0); await ms(p, 1500);
    const inv = await p.evaluate(() => document.querySelector('#invita').offsetTop), cel = await p.evaluate(() => document.querySelector('.escena').getBoundingClientRect().top + scrollY); console.log('movil', H, inv, cel);
    await L.graba(p, 'n_movil', 195, i => baja(p, via([[0, 0, 0], [28, 0, 0], [52, 0, cel - 180], [82, 0, cel - 180], [106, 0, inv + 40], [140, 0, inv + 40], [180, 0, inv + 1500]], i)[1]));
  },
  async n_celus(b) {
    const p = await abre(b, ''); await ms(p, 1500); await p.evaluate(() => document.querySelector('#celus').scrollIntoView({ block: 'center', behavior: 'instant' })); await ms(p, 400); await carga(p); await p.waitForTimeout(900); await ms(p, 400); await p.waitForTimeout(500);
    await L.graba(p, 'n_celus', 105, i => raton(p, ...via([[0, 900, 700], [100, 1420, 260]], i), false));
  },
  async n_cajon(b) {
    const p = await abre(b, '', { semilla: 11 }); await ms(p, 1500); await p.evaluate(() => document.querySelector('.cajon').scrollIntoView({ block: 'start', behavior: 'instant' })); await p.evaluate(() => scrollBy(0, -60)); await ms(p, 400); await carga(p); const c = await centro(p, '#revolver'); console.log('cajon', c);
    await L.graba(p, 'n_cajon', 75, async i => { await raton(p, ...via([[0, 900, 860], [10, ...c]], i)); if (i === 13 || i === 44) { await p.locator('#revolver').evaluate(e => e.click()); await carga(p); } if (i % 5 === 0) await carga(p); });
  },
  async n_emp(b) {
    const p = await abre(b, '', { semilla: 5 }); await ms(p, 1500); await p.evaluate(() => { document.querySelector('.aviso')?.remove(); location.hash = '#empresa'; }); await p.waitForTimeout(100); await ms(p, 50); await carga(p);
    const y = await p.evaluate(() => { const f = s => document.querySelector(s).getBoundingClientRect(); return [f('.emp-ini').top, ...[...document.querySelectorAll('.capitulo')].map(e => e.getBoundingClientRect().top), f('#imanes').bottom - innerHeight].map(v => v + scrollY); }); console.log('empresa', y);
    // Todas las fotos cargadas antes de bajar
    await p.evaluate(() => Promise.all([...document.querySelectorAll('#v-empresa img')].map(i => { i.loading = 'eager'; return i.decode().catch(() => {}); })));
    const K = [[0, 0, 90], [82, 0, 90], [104, 0, y[1] - 160], [132, 0, y[1] - 40], [152, 0, y[2] - 130], [178, 0, y[2] - 50], [198, 0, y[3] - 130], [220, 0, y[3] - 50], [240, 0, y[4] - 130], [262, 0, y[4] - 50], [292, 0, y[5] - 40], [390, 0, y[5] - 30]];
    await L.graba(p, 'n_emp', 390, async i => { await baja(p, via(K, i)[1]); if (i > 296) { const a = (i - 296) / 94; await raton(p, 300 + 1000 * (.5 - .5 * Math.cos(a * 6.28)), 640 + 150 * Math.sin(a * 12.5), false); } });
  },
  async n_arma(b) {
    const p = await abre(b, '', { semilla: 77 }); await ms(p, 1500); await p.evaluate(() => document.querySelector('#invita').scrollIntoView({ block: 'center', behavior: 'instant' })); await ms(p, 200); await ms(p, 2500);
    await p.locator('#invita-otro').evaluate(e => e.click());
    await L.graba(p, 'n_arma', 105, i => raton(p, 1100 + 260 * Math.sin(i / 11), 420 + 160 * Math.cos(i / 15), false));
  },
  async n_varios(b) {
    const p = await abre(b, '', { semilla: 42 }); await ms(p, 1500); await p.evaluate(() => document.querySelector('#invita').scrollIntoView({ block: 'center', behavior: 'instant' })); await ms(p, 2500);
    await L.graba(p, 'n_varios', 16, async i => { await p.locator('#invita-otro').evaluate(e => e.click()); await ms(p, 3600); });
  },
  async n_taller(b) {
    const p = await abre(b, '#taller', { semilla: +process.env.SEM || 9 }); await ms(p, 3500); await baja(p, 0); await p.evaluate(() => { document.querySelector('.aviso')?.remove(); document.querySelector('.taller').scrollIntoView({ block: 'center', behavior: 'instant' }); }); await ms(p, 200);
    const r = await p.locator('#t-lienzo').boundingBox(), m = await centro(p, '#t-mats [data-m="pipa"]'); console.log('taller', r, m);
    let c; const X = v => r.x + v / 1000 * r.width, Y = v => r.y + v / 1000 * r.height;
    // Un garabato de limpia pipas a la derecha y otro a la izquierda
    const lazo = (cx, s) => t => [cx + s * (t * 150 + 50 * Math.sin(t * 19)), 820 - 520 * t + 45 * Math.cos(t * 19)];
    const A = lazo(800, 1), B = lazo(200, -1);
    await L.graba(p, 'n_taller', 150, async i => {
      if (i <= 12) return raton(p, ...via([[0, 900, 500], [11, ...m]], i));
      if (i === 13) { await p.locator('#t-mats [data-m="pipa"]').click(); c = await centro(p, '#t-cols button', 12); return; }
      if (i <= 24) return raton(p, ...via([[13, ...m], [23, ...c]], i));
      if (i === 25) return p.locator('#t-cols button').nth(12).click();
      const q = i < 86 ? [A, 38, 84] : [B, 98, 144], [f, a, z] = q;
      if (i < a) { const [x, y] = f(0), o = i < 86 ? c : [X(A(1)[0]), Y(A(1)[1])]; return raton(p, ...via([[i < 86 ? 25 : 86, ...o], [a - 1, X(x), Y(y)]], i)); }
      if (i === a) await p.mouse.down();
      if (i <= z) { const n = 4; for (let k = 1; k <= n; k++) { const [x, y] = f((i - a - 1 + k / n + .001) / (z - a)); await raton(p, X(x), Y(y)); } }
      if (i === z) await p.mouse.up();
    });
    const g = await centro(p, '#t-guardar');
    await L.graba(p, 'n_foto', 90, async i => { if (i <= 14) await raton(p, ...via([[0, X(B(1)[0]), Y(B(1)[1])], [13, ...g]], i)); if (i === 16) { await p.locator('#t-guardar').click(); await p.waitForTimeout(900); } if (i === 20) { await p.fill('#t-nombre', ''); c = await centro(p, '#t-nombre'); } if (i > 16 && i < 60) await raton(p, ...via([[17, ...g], [30, c[0] + 60, c[1] + 40]], i)); if (i >= 24 && i < 48 && (i - 24) % 4 === 0) await p.locator('#t-nombre').pressSequentially('Pompin'[(i - 24) / 4]); if (i === 58) { await p.waitForTimeout(800); c = await centro(p, '#t-wsp'); } if (i > 60) await raton(p, ...via([[60, ...ult.get(p)], [76, ...c]], i)); });
  },
  async n_filtros(b) {
    const p = await abre(b, '#productos'); await ms(p, 1200); await carga(p); await baja(p, 0);
    await p.addStyleTag({ content: '#aro{position:fixed;z-index:9000;pointer-events:none;border:6px solid #ffc62e;border-radius:14px;box-shadow:0 0 0 3000px #0b10132e}#combo{position:fixed;z-index:9001;pointer-events:none;background:#fff;border:1px solid #8b9499;box-shadow:0 12px 26px #0004;font-size:16px;line-height:1}#combo div{padding:10px 14px;white-space:nowrap}#combo .si{background:#1a73e8;color:#fff}.panel img{opacity:1!important}' });
    const aro = (s, i, a, z) => p.evaluate(([s, v]) => { let e = document.querySelector('#aro'); if (!v) return e?.remove(); if (!e) { e = document.createElement('div'); e.id = 'aro'; document.body.append(e); } const r = document.querySelector(s).getBoundingClientRect(), m = 10 + 26 * (1 - v); e.style.cssText = `left:${r.left - m}px;top:${r.top - m}px;width:${r.width + 2 * m}px;height:${Math.min(r.height, innerHeight - r.top - 30) + 2 * m}px;opacity:${v}`; }, [s, i < a || i >= z ? 0 : Math.min(1, (i - a + 1) / 7, (z - i) / 5)]);
    const combo = k => p.evaluate(k => { document.querySelector('#combo')?.remove(); if (k === null) return; const o = document.querySelector('#orden'), r = o.getBoundingClientRect(), d = document.createElement('div'); d.id = 'combo'; d.style.cssText = `left:${r.left}px;top:${r.bottom + 2}px;min-width:${r.width}px`; [...o.options].forEach((x, j) => { const e = document.createElement('div'); e.textContent = x.text; if (j === k) e.className = 'si'; d.append(e); }); document.body.append(d); }, k);
    const G = n => p.locator('#menu .g').nth(n).locator('a').first().boundingBox().then(r => [r.x + r.width / 2, r.y + r.height / 2]);
    const g = [await G(1), await G(2), await G(3)]; for (const q of g) { await p.mouse.move(...q); await ms(p, 300); await L.avanza(p, 400); await carga(p); } await p.mouse.move(800, 800); await ms(p, 300); await L.avanza(p, 400);
    let c, o, t, y1, k0, K; const col = n => `#g-c [data-c="${n}"]`;
    await L.graba(p, 'n_filtros', 315, async i => {
      if (i < 75) { if (i === 58) c = await centro(p, '#menu .g:nth-child(4) .todo'); return i < 58 ? raton(p, ...via([[0, 700, 420], [12, ...g[0]], [26, ...g[0]], [31, ...g[1]], [41, ...g[1]], [46, ...g[2]], [57, ...g[2]]], i)) : i < 72 ? raton(p, ...via([[58, ...g[2]], [70, ...c]], i)) : i === 72 ? (await p.mouse.click(...c), await carga(p)) : 0; }
      if (i === 75) { await baja(p, 0); await carga(p); k0 = ult.get(p); c = await centro(p, '#g-r button'); c[0] -= 60; o = await centro(p, '#orden'); }
      if (i < 120) { await aro('#f-cuerpo details:nth-of-type(1)', i, 78, 112); if (i <= 95) await raton(p, ...via([[75, ...k0], [94, ...c]], i)); if (i === 98) { await p.mouse.click(...c); await carga(p); } return; }
      if (i < 195) {
        await aro('.barra p', i, 122, 148); const op = n => [o[0] - 10, o[1] + 40 + 36 * n];
        await raton(p, ...via([[120, ...c], [134, ...o], [138, ...o], [147, ...op(1)], [154, ...op(1)], [162, ...o], [167, ...o], [177, ...op(2)], [194, ...op(2)]], i));
        if (i >= 137 && i < 151) await combo(i < 144 ? 0 : 1); if (i === 151) { await combo(null); await p.selectOption('#orden', 'nuevo'); await carga(p); }
        if (i >= 166 && i < 181) await combo(i < 174 ? 1 : 2); if (i === 181) { await combo(null); await p.selectOption('#orden', 'az'); await carga(p); } return;
      }
      if (i === 195) { k0 = ult.get(p); y1 = await p.evaluate(() => document.querySelector('#f-cuerpo details:nth-of-type(3)').getBoundingClientRect().top + scrollY - 190); }
      if (i < 243) { await baja(p, y1 * suave((i - 195) / 16)); if (i % 5 === 0) await carga(p); await aro('#f-cuerpo details:nth-of-type(3)', i, 207, 236); if (i === 208) { K = await p.locator('#g-f button').evaluateAll(l => Math.max(0, l.findIndex(b => /Cartuch|Marcador|Lápi|Témpera|Tijera|Pegament|Adhesiv/.test(b.textContent)))); t = await centro(p, '#g-f button', K); t[0] -= 60; } if (i >= 208 && i <= 222) await raton(p, ...via([[208, ...k0], [221, ...t]], i)); if (i === 224) { await p.mouse.click(...t); await carga(p); } return; }
      if (i === 243) { for (const q of ['#g-f', '#g-r']) await p.locator(q + ' button').evaluateAll(l => l.find(b => b.getAttribute('aria-checked') === 'true' || b.getAttribute('aria-pressed') === 'true')?.click()); y1 = await p.evaluate(() => scrollY); }
      await baja(p, y1 * (1 - suave((i - 243) / 12))); if (i === 256) { await carga(p); c = await centro(p, col('rojo')); o = await centro(p, col('amarillo')); t = await centro(p, col('violeta')); }
      if (i < 256) return; await aro('#f-cuerpo details:nth-of-type(2)', i, 256, 280);
      await raton(p, ...via([[256, ...ult.get(p)], [264, ...c], [274, ...c], [280, ...o], [292, ...o], [298, ...t]], i));
      for (const [f, n, a] of [[267, 'rojo'], [283, 'amarillo', 'rojo'], [300, 'violeta', 'amarillo']]) if (i === f) { if (a) await p.locator(col(a)).evaluate(e => e.click()); await p.locator(col(n)).evaluate(e => e.click()); await ms(p, 100); await carga(p); }
    });
  },
  async n_catalogo(b) {
    const p = await abre(b, '#catalogos', { dpr: 3 }); await p.waitForTimeout(1500); for (let i = 0; i < 20; i++) { await ms(p, 100); await p.waitForTimeout(40); } await carga(p); await p.evaluate(() => document.querySelector('.rev-mesa').scrollIntoView({ block: 'center', behavior: 'instant' })); await ms(p, 300);
    for (let k = 0; k < 2; k++) { await p.locator('#rev-sig').evaluate(e => e.click()); await p.waitForTimeout(60); for (let j = 0; j < 40; j++) await ms(p, 40); await carga(p); }
    for (let k = 0; k < 45; k++) await L.avanza(p); await p.addStyleTag({ content: '.zz{position:fixed;z-index:9000;pointer-events:none;border:5px solid #ffc62e;border-radius:10px}' });
    const Z = await p.evaluate(() => [...document.querySelectorAll('#libro a[href^="#producto"]')].map(a => { const r = a.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, t: a.title, v: a.checkVisibility() && document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === a }; }).filter(z => z.v && z.w > 5)); console.log(JSON.stringify(Z));
    const z = Z.find(z => /pastel/i.test(z.t) && z.x > 800) || Z[0], c = [z.x + z.w / 2, z.y + z.h / 2];
    await L.graba(p, 'n_catalogo', 135, async i => {
      await p.evaluate(([Z, i, e]) => { document.querySelectorAll('.zz').forEach(x => x.remove()); if (i >= 62) return; Z.forEach((z, k) => { const v = Math.min(1, Math.max(0, (i - 6 - k * 2) / 6)), el = z.t === e.t && z.x === e.x, q = el ? 1 : Math.max(0, 1 - Math.max(0, i - 34) / 8); if (v * q <= 0) return; const d = document.createElement('div'); d.className = 'zz'; const m = 4 + 16 * (1 - v) + (el && i > 34 ? 3 * Math.sin(i / 3) : 0); d.style.cssText = `left:${z.x - m}px;top:${z.y - m}px;width:${z.w + 2 * m}px;height:${z.h + 2 * m}px;opacity:${v * q}`; document.body.append(d); }); }, [Z, i, z]);
      if (i < 66) await raton(p, ...via([[14, 700, 800], [44, z.x + z.w * .9, z.y + z.h * .95]], i)); if (i === 62) { await p.mouse.click(...c); await p.waitForTimeout(400); await carga(p); }
      if (i > 66) await raton(p, ...via([[66, ...c], [100, c[0] - 120, c[1] + 120]], i), i < 90);
    });
  },
  async n_lista(b) {
    const p = await abre(b, '#taller', { semilla: 9 }); await ms(p, 3500); await p.evaluate(() => { document.querySelector('.aviso')?.remove(); document.querySelector('.taller').scrollIntoView({ block: 'center', behavior: 'instant' }); }); await ms(p, 200); await carga(p);
    const y0 = await p.evaluate(() => scrollY), y1 = await p.evaluate(() => scrollY + document.querySelector('#t-usa').getBoundingClientRect().top - 190); let c;
    await L.graba(p, 'n_lista', 120, async i => {
      if (i <= 34) { await baja(p, y0 + (y1 - y0) * suave(i / 34)); if (i % 6 === 0) await carga(p); }
      if (i === 35) c = await centro(p, '#t-prods .prod');
      if (i > 35 && i <= 60) await raton(p, ...via([[36, 1100, 760], [58, ...c]], i));
      if (i === 66) { await p.mouse.click(...c); await p.waitForTimeout(400); await carga(p); }
    });
  },
};
(async () => { const b = await L.navegador(); for (const n of process.argv.slice(2)) await T[n](b).catch(e => console.log('FALLA', n, e.message.slice(0, 400))); await b.close(); })();
