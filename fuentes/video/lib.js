// Grabación cuadro por cuadro: el reloj de la página avanza 1/30 s por captura, así nada va a los saltos
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs'), path = require('path');
const D = '/home/user/video/', N = D + 'npm/', FPS = 30, DT = 1000 / FPS;
const NUEVA = 'file:///home/user/sifap-web/index.html', VIEJA = 'https://www.sifap.com.ar/';
async function navegador() { return chromium.launch({ proxy: { server: process.env.HTTPS_PROXY, bypass: '<-loopback>' }, args: ['--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required'] }); }
async function pagina(b, { w = 1600, h = 900, dpr = 1.5, movil = false, reloj = true } = {}) {
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, isMobile: movil, hasTouch: movil, locale: 'es-AR' }), p = await c.newPage();
  await c.route(/code\.jquery\.com/, r => r.fulfill({ path: N + 'jquery/package/dist/jquery.slim.min.js', contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' } }));
  await c.route(/kit\.fontawesome/, r => r.fulfill({ body: '', contentType: 'text/javascript' }));
  await c.route(/cdnjs\.cloudflare\.com\/.*font-awesome/, r => { const m = /webfonts\/([^?]+)/.exec(r.request().url()); return r.fulfill(m ? { path: N + 'fa/package/webfonts/' + m[1], headers: { 'access-control-allow-origin': '*' } } : { path: N + 'fa/package/css/all.min.css', contentType: 'text/css', headers: { 'access-control-allow-origin': '*' } }); });
  // Este Chromium no trae H.264: mismos videos, en VP9
  await c.route(/\.mp4/, r => { const n = r.request().url().split('/').pop().replace('.mp4', '.webm'); return fs.existsSync(D + 'webm/' + n) ? r.fulfill({ path: D + 'webm/' + n, contentType: 'video/webm' }) : r.abort(); });
  await p.addInitScript(() => { document.startViewTransition = undefined; });
  if (reloj) await p.clock.install({ time: new Date('2026-12-28T10:00:00') });
  p.on('pageerror', e => console.log('ERR', e.message.slice(0, 200)));
  return p;
}
// Avanza un cuadro: temporizadores, requestAnimationFrame, animaciones CSS y videos
async function avanza(p, dt = DT) {
  await p.clock.runFor(dt);
  await p.evaluate(async dt => {
    const v = window.__an ||= new WeakSet();
    for (const a of document.getAnimations()) { if (!v.has(a)) { v.add(a); a.pause(); a.currentTime = 0; } if (a.playState === 'paused') { const f = a.effect?.getComputedTiming().endTime ?? 1e9, t = (a.currentTime || 0) + dt; if (t >= f && f !== Infinity) a.finish(); else a.currentTime = t; } }
    const V = [...document.querySelectorAll('video')].filter(v => { const r = v.getBoundingClientRect(); return v.dataset.anda !== '0' && r.width && r.bottom > -50 && r.top < innerHeight + 50 && v.readyState > 1; });
    await Promise.all(V.map(v => new Promise(k => { v.pause(); v.__t = ((v.__t ?? 0) + dt / 1000) % (v.duration || 1); v.onseeked = k; v.currentTime = v.__t; performance; Promise.resolve().then(() => 0); const c = new MessageChannel(); let n = 0; c.port1.onmessage = () => ++n > 4000 ? k() : c.port2.postMessage(0); c.port2.postMessage(0); })));
  }, dt);
}
// graba(p, nombre, cuadros, async i => {...}) guarda clips/nombre/0000.jpg
async function graba(p, nombre, n, haz = () => {}) {
  const d = D + 'clips/' + nombre + '/'; fs.mkdirSync(d, { recursive: true });
  const t0 = Date.now();
  for (let i = 0; i < n; i++) { await haz(i, i / FPS); await avanza(p); await p.screenshot({ path: d + String(i).padStart(4, '0') + '.jpg', type: 'jpeg', quality: 90, scale: 'device' }); }
  for (const f of fs.readdirSync(d)) if (parseInt(f) >= n) fs.renameSync(d + f, D + 'sobra-' + nombre + f);
  console.log(nombre, n, ((Date.now() - t0) / n | 0) + 'ms');
}
const suave = t => t <= 0 ? 0 : t >= 1 ? 1 : t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const baja = (p, y) => p.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), y);
module.exports = { D, FPS, DT, NUEVA, VIEJA, navegador, pagina, avanza, graba, suave, baja, fs };
