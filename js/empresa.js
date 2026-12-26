/* Sifap: página Empresa.
   Un solo alambre cuenta la historia: escribe 1940, se dobla en cada etapa y termina en un clip.
   Al final, un imán que junta clips de verdad (bueno, dibujados). */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches, entre = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- El alambre ---------- */
const flor = (() => { // cinco pétalos y el tallo con su hoja
  let d = 'M120 0V96'; const g = (x, y, a) => [120 + x * Math.cos(a) - y * Math.sin(a), 96 + x * Math.sin(a) + y * Math.cos(a)].map(n => n.toFixed(1)).join(' ');
  for (let i = 0; i < 5; i++) { const a = i * Math.PI * .4 + Math.PI; d += `C${g(-62, -88, a + Math.PI)} ${g(62, -88, a + Math.PI)} 120 96`; }
  return d + 'V196C150 150 190 158 196 164C186 196 150 206 120 200V260';
})();
const FIGURAS = {
  anio: ['0 0 760 340', 'M-1500 250H100V50L62 90L100 50V250H310V105A55 55 0 1 0 200 105A55 55 0 0 0 310 105V250H460V50L362 182H502H460V250H600C548 250 536 200 536 150C536 98 554 50 600 50C646 50 664 98 664 150C664 200 652 250 600 250H690C742 250 742 306 690 306H420C392 306 380 316 380 341'],
  pluma: ['0 0 240 260', 'M120 0V26H98C89 26 85 31 85 40V92C62 112 58 140 78 168C96 192 113 208 120 234C127 208 144 192 162 168C182 140 178 112 155 92V40C155 31 151 26 142 26H120V120A11 11 0 1 1 119.900 120V260'],
  chinche: ['0 0 240 260', 'M120 0V48C76 48 46 70 42 104H198C194 70 164 48 120 48V260'],
  aro: ['0 0 240 260', 'M120 0V40A80 80 0 1 0 120 200A80 80 0 1 0 120 40A80 80 0 1 0 120 200V260'],
  flor: ['0 0 240 260', flor],
  clip: ['0 0 240 260', 'M120 0C120 34 172 30 172 78V188A52 52 0 0 1 68 188V88A37 37 0 0 1 142 88V178A22 22 0 0 1 98 178V104']
};
for (const e of $$('[data-alambre]')) {
  const [vb, d] = FIGURAS[e.dataset.alambre];
  e.innerHTML = `<svg viewBox="${vb}" aria-hidden="true">${['s', 'b', 'm', 'l'].map(c => `<path class="${c}" pathLength="1" d="${d}"/>`).join('')}</svg>`;
}
const tramos = $$('#hilo .tramo,#hilo [data-alambre],#imanes .tramo,#imanes [data-alambre]'), anio = $('#anio');
let t0 = 0, pedido = 0;
const viva = () => !$('#v-empresa').hidden;
function sigue() {
  pedido = 0; if (!viva()) return;
  const y = innerHeight * .66;
  if (quieto) { anio.style.setProperty('--a', 1); tramos.forEach(e => e.style.setProperty('--a', 1)); return; }
  const k = entre((performance.now() - t0) / 2600, 0, 1), s = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
  anio.style.setProperty('--a', s.toFixed(4)); if (k < 1) pide();
  for (const e of tramos) { const r = e.getBoundingClientRect(); e.style.setProperty('--a', entre((y - r.top) / (r.height || 1), 0, 1).toFixed(4)); }
}
const pide = () => pedido ||= requestAnimationFrame(sigue);
addEventListener('scroll', pide, { passive: true }); addEventListener('resize', pide);
if (!quieto) { const o = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('ve'); o.unobserve(e.target); } }), { rootMargin: '0px 0px -14% 0px' }); $$('#hilo .aparece').forEach(e => { e.classList.add('oculto'); o.observe(e); }); }

/* ---------- El imán ---------- */
const caja = $('#imanes'), cv = $('#iman-lienzo'), x = cv.getContext('2d'), COLORES = [0, 0, 0, 0, '#d8232f', '#1f6fd0', '#1f9d55', '#ffc21f', '#ec3f93', '#5cc4f0'];
let W = 0, H = 0, q = 1, clips = [], sprites = {}, iman = { x: 0, y: 0, on: false }, ultimo = -1e9, corre = 0, seVe = false;
const TRAZO = new Path2D('M9 -26V20A9.500 9.500 0 0 1 -10 20V-22A7.500 7.500 0 0 1 5 -22V14A5 5 0 0 1 -5 14V-14');
function sprite(c) {
  if (sprites[c]) return sprites[c];
  const s = document.createElement('canvas'), k = q * 1.5; s.width = 34 * k; s.height = 72 * k; const g = s.getContext('2d'); g.scale(k, k); g.translate(17, 34); g.lineCap = g.lineJoin = 'round';
  const t = (col, w, dx = 0, dy = 0) => { g.save(); g.translate(dx, dy); g.strokeStyle = col; g.lineWidth = w; g.stroke(TRAZO); g.restore(); };
  t('#1c202326', 3.2, 1.2, 2); t(c || '#7d8a92', 3); if (!c) t('#c3ccd1', 1.900, -.2, -.2); t(c ? '#ffffff80' : '#ffffffe6', .8, -.6, -.6);
  return sprites[c] = s;
}
function medir() {
  const r = caja.getBoundingClientRect(); if (!r.width) return;
  W = r.width; H = r.height; q = Math.min(2, devicePixelRatio || 1); cv.width = W * q; cv.height = H * q; sprites = {};
  // Los clips se acomodan alrededor del texto, sin taparlo
  const t = $('#iman-texto').getBoundingClientRect(), a = { x0: t.left - r.left - 34, x1: t.right - r.left + 34, y0: t.top - r.top - 34, y1: t.bottom - r.top + 34 }, n = entre(W * H / 9500, 46, 130) | 0; clips = [];
  for (let i = 0, v = 0; i < n && v < 4000; v++) {
    const hx = 24 + Math.random() * (W - 48), hy = 70 + Math.random() * (H - 130);
    if (hx > a.x0 && hx < a.x1 && hy > a.y0 && hy < a.y1 || Math.abs(hx - W / 2) < 85 && hy < a.y0 || clips.some(c => Math.hypot(c.hx - hx, c.hy - hy) < 40)) continue;
    const ha = Math.random() * 6.283; clips.push({ hx, hy, ha, x: hx, y: hy, a: ha, vx: 0, vy: 0, c: COLORES[Math.random() * COLORES.length | 0], t: .8 + Math.random() * .35, sa: Math.random() * Math.PI, sr: 26 + Math.random() * 66, g: false }); i++;
  }
  dibuja();
}
function dibuja() {
  x.setTransform(q, 0, 0, q, 0, 0); x.clearRect(0, 0, W, H);
  const uno = c => { const s = sprite(c.c); x.save(); x.translate(c.x, c.y); x.rotate(c.a); x.scale(c.t, c.t); x.drawImage(s, -17, -34, 34, 72); x.restore(); };
  for (const c of clips) if (!c.g) uno(c);
  if (iman.on) { // el imán: una herradura roja con las puntas de metal
    x.save(); x.translate(iman.x, iman.y); x.lineCap = 'butt'; x.lineWidth = 21;
    x.strokeStyle = '#1c202322'; x.beginPath(); x.moveTo(-21, 28); x.lineTo(-21, -8); x.arc(3, -8, 24, Math.PI, 0); x.lineTo(27, 28); x.stroke();
    x.strokeStyle = '#d8232f'; x.beginPath(); x.moveTo(-24, 14); x.lineTo(-24, -12); x.arc(0, -12, 24, Math.PI, 0); x.lineTo(24, 14); x.stroke();
    x.lineWidth = 4; x.strokeStyle = '#ffffff70'; x.beginPath(); x.arc(0, -12, 28, Math.PI * 1.08, Math.PI * 1.6); x.stroke();
    x.fillStyle = '#dfe5e8'; x.fillRect(-34.500, 12, 21, 13); x.fillRect(13.500, 12, 21, 13); x.fillStyle = '#ffffffc0'; x.fillRect(-32, 12, 4, 13); x.fillRect(16, 12, 4, 13); x.restore();
  }
  for (const c of clips) if (c.g) uno(c);
}
function paso(t) {
  corre = 0; if (!seVe || !viva()) return;
  if (t - ultimo > 2500) { const s = t / 1000; iman.x = W * (.5 + .4 * Math.sin(s * .55)); iman.y = H * (.5 + .34 * Math.sin(s * 1.1 + .6)); iman.on = true; } // solo, hasta que alguien lo agarra
  let juntos = clips.reduce((n, c) => n + c.g, 0);
  for (const c of clips) {
    const d = Math.hypot(c.x - iman.x, c.y - iman.y - 24);
    if (!c.g && iman.on && d < 125 && juntos < 34) { c.g = true; juntos++; c.t0 = t; } else if (c.g && (!iman.on || t - c.t0 > 5200 + c.sr * 30)) c.g = false;
    const tx = c.g ? iman.x + Math.cos(c.sa) * c.sr * .95 : c.hx, ty = c.g ? iman.y + 26 + Math.sin(c.sa) * c.sr : c.hy, k = c.g ? .11 : .018, f = c.g ? .7 : .86;
    c.vx = (c.vx + (tx - c.x) * k) * f; c.vy = (c.vy + (ty - c.y) * k) * f; c.x += c.vx; c.y += c.vy;
    const ta = c.g ? c.sa - Math.PI / 2 + c.vx * .02 : c.ha; let da = (ta - c.a) % 6.283; if (da > 3.142) da -= 6.283; if (da < -3.142) da += 6.283; c.a += da * (c.g ? .16 : .05);
  }
  dibuja(); corre = requestAnimationFrame(paso);
}
const mueve = e => { const r = caja.getBoundingClientRect(); iman.x = e.clientX - r.left; iman.y = e.clientY - r.top; iman.on = true; ultimo = performance.now() + (e.pointerType === 'mouse' ? 1e9 : 0); };
if (!quieto) {
  caja.addEventListener('pointermove', mueve); caja.addEventListener('pointerdown', mueve); caja.addEventListener('pointerleave', () => { iman.on = false; ultimo = performance.now(); });
  new IntersectionObserver(l => { seVe = l[0].isIntersecting; if (seVe && !corre) corre = requestAnimationFrame(paso); }).observe(caja);
}
let ancho = 0; new ResizeObserver(() => { if (caja.offsetWidth && caja.offsetWidth !== ancho) { ancho = caja.offsetWidth; medir(); } }).observe(caja);

/* ---------- Al abrir la página ---------- */
$('#emp-wsp').href = $('#wsp-pie').href;
new MutationObserver(() => { if (viva()) { t0 = performance.now(); pide(); } }).observe($('#v-empresa'), { attributes: true, attributeFilter: ['hidden'] });
if (viva()) { t0 = performance.now() + (document.documentElement.classList.contains('entra') ? 1500 : 0); pide(); }
})();
