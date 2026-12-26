/* Sifap: El taller. Se arman muñequitos con materiales del catálogo. Sin dependencias.
   Todo se dibuja por código: no usa fotos. La mesa mide 1000 x 1000 y cada pieza guarda su lugar en esas medidas.

   MATERIALES une cada color con un producto (id de js/productos.js): para sumar uno, agregá una línea. */
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const azar = (a, b) => a + Math.random() * (b - a), uno = l => l[Math.random() * l.length | 0], TAU = Math.PI * 2;

// clave: [nombre, color, producto, extra]
const MATERIALES = {
  pom: { n: 'Pompones', ayuda: 'Tocá un pompón para sumarlo.', c: {
    rojo: ['Rojo', '#e01f2d', 789], amarillo: ['Amarillo', '#ffc50f', 789], azul: ['Azul', '#1766d6', 789], verde: ['Verde', '#17924a', 789], blanco: ['Blanco', '#f7f5f0', 789],
    fucsia: ['Fucsia flúo', '#ff3a86', 790], naranja: ['Naranja flúo', '#ff6a1f', 790], lima: ['Lima flúo', '#a6e11d', 790],
    rosa: ['Rosa pastel', '#ffafc9', 791], celeste: ['Celeste pastel', '#93d8f4', 791], lila: ['Lila pastel', '#c9a7ea', 791], menta: ['Menta pastel', '#98e0c4', 791], crema: ['Amarillo pastel', '#fff0a3', 791],
    marron: ['Marrón', '#8a5632', 779], arena: ['Arena', '#d8b083', 779], negro: ['Negro', '#25272b', 469], violeta: ['Violeta', '#7a3fc0', 482] } },
  pipa: { n: 'Limpia pipas', ayuda: 'Elegí uno y dibujá sobre la mesa: se dobla como quieras.', dibuja: 1, c: {
    rojo: ['Rojo', '#d81f30', 653], negro: ['Negro', '#26282c', 653], verde: ['Verde', '#2f9a35', 653], amarillo: ['Amarillo', '#f9bd12', 653], blanco: ['Blanco', '#f4f2ee', 653],
    rosa: ['Rosa pastel', '#ffa3c4', 792], celeste: ['Celeste pastel', '#86d2f5', 792], lila: ['Lila pastel', '#bf9be8', 792], menta: ['Menta pastel', '#9be3bd', 792],
    azulplata: ['Azul y plata', '#1c49bd', 784, 'plata'], rojoplata: ['Rojo y plata', '#cf1c33', 784, 'plata'], verdeplata: ['Verde y plata', '#0f7a45', 784, 'plata'],
    sirena: ['Degradé sirena', '#23b7a7', 785, ['#19b59a', '#59b7e8', '#8a5fd0', '#ee4fa8']], atardecer: ['Degradé atardecer', '#ff8f3a', 785, ['#ffcf3a', '#ff8a3a', '#f3478d', '#8a4fd0']] } },
  ojo: { n: 'Ojitos', ayuda: 'Sumá todos los que quieras. Nadie dijo que tenían que ser dos.', c: {
    comun: ['Ojito móvil', '#fff', 500], violeta: ['Expresivo violeta', '#8a45c9', 786, 'pestañas'], celeste: ['Expresivo celeste', '#2f9fe0', 786, 'pestañas'], verde: ['Expresivo verde', '#38a857', 786, 'pestañas'] } },
  palo: { n: 'Palitos', ayuda: 'Tocá un palito y giralo desde la manija.', c: {
    rosa: ['Rosa', '#f7b9cf', 787], celeste: ['Celeste', '#a9dcf0', 787], menta: ['Menta', '#b2e3c6', 787], amarillo: ['Amarillo', '#f8e69b', 787], lila: ['Lila', '#d2bdec', 787], madera: ['Madera', '#e6c594', 75] } },
  perla: { n: 'Perlas', ayuda: 'Para narices, botones, collares y lunares.', c: {
    blanca: ['Blanca', '#f6f1ea', 412], rosa: ['Rosa', '#f6b3c8', 407], celeste: ['Celeste', '#a5d8ee', 411], amarilla: ['Amarilla', '#f7dd7e', 413], fucsia: ['Fucsia', '#e5408f', 423] } },
  disco: { n: 'Lentejuelones', ayuda: 'Brillan. Van bien de escamas, alas o corona.', c: {
    oro: ['Oro', '#e2ae2a', 751], metal: ['Metal', '#b9c3cb', 752], rojo: ['Rojo', '#d61b31', 748], azul: ['Azul', '#1b56cf', 750], verde: ['Verde', '#138f4c', 749], celeste: ['Celeste', '#55c0ee', 773] } },
  brillo: { n: 'Brillantina', ayuda: 'Elegí un color y pasá el dedo para tirar brillantina.', dibuja: 1, c: {
    dorada: ['Dorada', '#eebb33', 270], rosa: ['Rosa', '#ff7fb5', 788], celeste: ['Celeste', '#62c9f5', 87], violeta: ['Violeta', '#9159d8', 126], blanca: ['Blanca perlada', '#ffffff', 85] } } };
const FONDOS = { cielo: ['Celeste', '#8ed5f4', '#d9f3fd'], durazno: ['Durazno', '#f3c8a9', '#ffeede'], lila: ['Lila', '#dbb4e2', '#faeaf8'], sol: ['Amarillo', '#ffcf3f', '#ffe78f'], menta: ['Menta', '#8fd8bb', '#dcf6ea'], pizarra: ['Pizarra', '#23282c', '#4b565d'] };
const color = i => MATERIALES[i.t].c[i.c];

/* ---------- Color y pincel ---------- */
const rgb = h => { h = h.length === 4 ? h.replace(/\w/g, '$&$&') : h; return [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16)); };
const mezcla = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const css = c => `rgb(${c})`;
// 14 tonos de un color, de la sombra a la luz. La sombra se satura en vez de ir al gris.
const tonos = h => { const c = rgb(h), m = Math.max(...c) || 1, osc = c.map(v => Math.pow(v / m, 1.5) * m * .5), T = []; for (let i = 0; i < 14; i++) { const k = i / 13; T.push(css(k < .55 ? mezcla(osc, c, k / .55) : mezcla(c, [255, 255, 255], (k - .55) * 1.15))); } return T; };
const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h || w); return c; };
// Semilla fija: el mismo color da siempre el mismo pompón
const serie = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// Sombra de un dibujo: su silueta, desenfocada
function sombra(c, b) {
  const k = .5, m = b * 3, s = lienzo(c.width * k + m * 2, c.height * k + m * 2), x = s.getContext('2d');
  x.shadowColor = 'rgba(38,26,48,.5)'; x.shadowBlur = b; x.shadowOffsetX = s.width * 2; x.drawImage(c, m - s.width * 2, m, c.width * k, c.height * k);
  return { c: s, m: m / k, k };
}

/* ---------- Piezas ---------- */
// Los pompones grandes llevan más pelitos y más cortos, para que todos parezcan del mismo material
const PX = 400, moldes = new Map();
function pintaPom(x, h, e, G) {
  const r = serie(7), T = tonos(h), D = G ? 680 : PX, R = D * .43, F = [], lp = G ? .1 : .17;
  x.translate(D / 2, D / 2); x.lineCap = 'round';
  { const g = x.createRadialGradient(0, 0, R * .8, 0, 0, R); g.addColorStop(0, T[4]); g.addColorStop(1, T[5].replace('rgb(', 'rgba(').replace(')', ',0)')); x.fillStyle = g; x.beginPath(); x.arc(0, 0, R, 0, TAU); x.fill(); }
  for (let i = 0; i < (G ? 5600 : 2300); i++) F.push([Math.pow(r(), .43), r() * TAU]);
  F.sort((a, b) => b[0] - a[0]);
  for (const [q, g] of F) {
    const nx = Math.cos(g) * q, ny = Math.sin(g) * q, nz = Math.sqrt(1 - q * q), luz = nx * -.42 + ny * -.62 + nz * .62, a0 = R * (G ? .87 + r() * .05 : .81 + r() * .06), l = R * lp * (.8 + r() * .7), d = r() * TAU, z = nz * .62;
    x.strokeStyle = T[Math.max(0, Math.min(13, Math.round(5.6 + luz * 5.4 + (r() - .5) * 4.4)))];
    x.lineWidth = 1.1 + r() * 1.8; x.globalAlpha = q > .93 ? .72 : .9;
    const ax = nx * a0, ay = ny * a0, bx = ax + nx * l + Math.cos(d) * l * z, by = ay + ny * l + Math.sin(d) * l * z;
    x.beginPath(); x.moveTo(ax, ay); x.quadraticCurveTo((ax + bx) / 2 + (r() - .5) * 7, (ay + by) / 2 + (r() - .5) * 7, bx, by); x.stroke();
  }
}
function pintaPerla(x, h) {
  const c = PX / 2, R = PX * .44, b = rgb(h), g = x.createRadialGradient(c - R * .35, c - R * .4, R * .04, c, c, R);
  g.addColorStop(0, '#fff'); g.addColorStop(.22, css(mezcla(b, [255, 255, 255], .55))); g.addColorStop(.6, h); g.addColorStop(.9, css(mezcla(b, [70, 50, 90], .38))); g.addColorStop(1, css(mezcla(b, [255, 255, 255], .2)));
  x.fillStyle = g; x.beginPath(); x.arc(c, c, R, 0, TAU); x.fill();
  x.fillStyle = '#ffffffd9'; x.beginPath(); x.ellipse(c - R * .36, c - R * .42, R * .2, R * .12, -.7, 0, TAU); x.fill();
}
function pintaDisco(x, h) {
  const c = PX / 2, R = PX * .45, b = rgb(h), cl = k => css(mezcla(b, [255, 255, 255], k)), os = k => css(mezcla(b, [10, 5, 30], k)); let g;
  if (x.createConicGradient) { g = x.createConicGradient(.5, c, c); [[0, cl(.75)], [.09, h], [.2, os(.4)], [.3, h], [.42, cl(.9)], [.52, h], [.66, os(.45)], [.78, cl(.35)], [.88, os(.15)], [1, cl(.75)]].forEach(s => g.addColorStop(...s)); } else g = h;
  x.fillStyle = g; x.beginPath(); x.arc(c, c, R, 0, TAU); x.arc(c, c, R * .09, 0, TAU, true); x.fill();
  x.lineWidth = PX * .014; x.strokeStyle = cl(.6); x.beginPath(); x.arc(c, c, R - 3, 0, TAU); x.stroke();
  x.strokeStyle = os(.35); x.globalAlpha = .4; for (const k of [.8, .62]) { x.beginPath(); x.arc(c, c, R * k, 0, TAU); x.stroke(); }
}
function pintaPalo(x, h) { // 80 x 500
  const r = serie(3), b = rgb(h), g = x.createLinearGradient(6, 0, 74, 0);
  g.addColorStop(0, css(mezcla(b, [120, 80, 60], .22))); g.addColorStop(.14, h); g.addColorStop(.45, css(mezcla(b, [255, 255, 255], .35))); g.addColorStop(.86, h); g.addColorStop(1, css(mezcla(b, [120, 80, 60], .32)));
  x.fillStyle = g; x.beginPath(); x.moveTo(6, 40); x.arc(40, 40, 34, Math.PI, 0); x.lineTo(74, 460); x.arc(40, 460, 34, 0, Math.PI); x.closePath(); x.fill(); x.clip();
  for (let i = 0; i < 34; i++) { const a = 6 + r() * 68, y = r() * 440, l = 60 + r() * 260; x.strokeStyle = r() > .5 ? css(mezcla(b, [130, 85, 60], .3)) : css(mezcla(b, [255, 255, 255], .5)); x.globalAlpha = .2 + r() * .28; x.lineWidth = .8 + r() * 1.4; x.beginPath(); x.moveTo(a, y); x.bezierCurveTo(a + (r() - .5) * 9, y + l * .3, a + (r() - .5) * 9, y + l * .7, a + (r() - .5) * 5, y + l); x.stroke(); }
}
function pintaOjo(x, h, pestanas) { // solo lo blanco; la pupila se dibuja aparte, porque se mueve
  const c = PX / 2, R = PX * .36;
  if (pestanas) { x.strokeStyle = '#17181c'; x.lineCap = 'round'; for (let i = 0; i < 7; i++) { const g = -2.62 + i * .347, k = 1.16 + Math.sin(i / 6 * Math.PI) * .13; x.lineWidth = 9; x.beginPath(); x.moveTo(c + Math.cos(g) * R * .95, c + Math.sin(g) * R * .95); x.quadraticCurveTo(c + Math.cos(g) * R * 1.12, c + Math.sin(g) * R * 1.12, c + Math.cos(g - (i < 3.5 ? .14 : -.14)) * R * k, c + Math.sin(g - (i < 3.5 ? .14 : -.14)) * R * k); x.stroke(); } }
  const g = x.createRadialGradient(c - R * .3, c - R * .35, R * .1, c, c, R); g.addColorStop(0, '#fff'); g.addColorStop(.78, '#f8fafb'); g.addColorStop(1, '#bcc6cc');
  x.fillStyle = g; x.beginPath(); x.arc(c, c, R, 0, TAU); x.fill(); x.lineWidth = 4; x.strokeStyle = '#8e9aa1'; x.stroke();
}
const PINTA = { pom: pintaPom, perla: pintaPerla, disco: pintaDisco, palo: pintaPalo, ojo: pintaOjo };
function molde(i) {
  const G = i.t === 'pom' && i.s > 118, k = i.t + i.c + G; let m = moldes.get(k);
  if (!m) { const c = i.t === 'palo' ? lienzo(80, 500) : lienzo(G ? 680 : PX), [, h, , e] = color(i); PINTA[i.t](c.getContext('2d'), h, e, G); m = { c, s: sombra(c, 12) }; moldes.set(k, m); }
  return m;
}
// Trazos: los puntos se guardan una vez y no cambian; el dibujo se guarda aparte
const trazos = new Map(), DEN = 1.6;
function repasa(P, paso) { // curva suave por los puntos, con puntos a la misma distancia
  if (P.length < 2) return [[...P[0], 0], [P[0][0] + .1, P[0][1], 0]];
  const Q = [], S = []; for (let i = 0; i < P.length - 1; i++) { const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], d = P[i + 2] || c; for (let j = 0; j < 12; j++) { const t = j / 12, t2 = t * t, t3 = t2 * t; Q.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3))); } }
  Q.push(P.at(-1)); let r = 0;
  for (let i = 1; i < Q.length; i++) { const [ax, ay] = Q[i - 1], dx = Q[i][0] - ax, dy = Q[i][1] - ay, l = Math.hypot(dx, dy); if (!l) continue; const g = Math.atan2(dy, dx); while (r < l) { S.push([ax + dx * r / l, ay + dy * r / l, g]); r += paso; } r -= l; }
  return S.length ? S : [[...P[0], 0]];
}
function trazo(i) {
  let m = trazos.get(i.k); if (m) return m;
  const w = i.w || 26, g = w + 14, xs = i.p.map(p => p[0]), ys = i.p.map(p => p[1]), x0 = Math.min(...xs) - g, y0 = Math.min(...ys) - g, W = Math.max(...xs) + g - x0, H = Math.max(...ys) + g - y0, c = lienzo(W * DEN, H * DEN), x = c.getContext('2d'), r = serie(i.p.length * 31 + 5);
  x.scale(DEN, DEN); x.translate(-x0, -y0); x.lineCap = 'round';
  const [, h, , e] = color(i);
  if (i.t === 'brillo') {
    const T = tonos(h);
    for (const [a, b] of repasa(i.p, 5)) for (let k = 0; k < 4; k++) { const g = r() * TAU, d = Math.sqrt(r()) * w, l = 1.6 + r() * 3.6, px = a + Math.cos(g) * d, py = b + Math.sin(g) * d, z = r() * 3; x.fillStyle = r() > .86 ? '#fff' : T[3 + (r() * 10 | 0)]; x.beginPath(); for (let q = 0; q < 6; q++) x.lineTo(px + Math.cos(z + q * TAU / 6) * l, py + Math.sin(z + q * TAU / 6) * l); x.fill(); }
  } else {
    const S = repasa(i.p, 1.7), n = S.length, P = tonos('#c3ccd4');
    let T = tonos(h); const D = Array.isArray(e) ? e.map(rgb) : 0, base = Array.isArray(e) ? 0 : T;
    const en = k => { if (!D) return base; const v = k / n * (D.length - 1), j = Math.min(D.length - 2, v | 0), q = Math.round((v - j) * 12) / 12, id = j + q; return en[id] ||= tonos('#' + mezcla(D[j], D[j + 1], q).map(z => z.toString(16).padStart(2, '0')).join('')); };
    x.lineWidth = w * .42; x.beginPath(); S.forEach((p, k) => k ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.strokeStyle = T[2]; if (!D) x.stroke();
    // De los bordes al centro: así el medio queda peludo y con luz
    for (const [z0, z1, cuantos] of [[.62, 1, 3], [.2, .7, 3], [-.1, .35, 2]]) S.forEach(([a, b, g], k) => {
      const plata = e === 'plata' && (k * 1.7) % 44 > 24; T = plata ? P : en(k);
      for (let q = 0; q < cuantos; q++) for (const l of [-1, 1]) {
        const nx = -Math.sin(g) * l, ny = Math.cos(g) * l, d0 = w * .5 * Math.max(0, z0 - .35), d1 = w * .5 * (z0 + r() * (z1 - z0)) * 1.12, t = (r() - .5) * 9, luz = (nx * -.45 + ny * -.75) * z1;
        x.strokeStyle = plata && r() > .8 ? '#fff' : T[Math.max(0, Math.min(13, Math.round(7 + luz * 4.6 - z0 * 1.4 + (r() - .5) * 5)))]; x.lineWidth = Math.max(.8, w * .05); x.beginPath(); x.moveTo(a + nx * d0, b + ny * d0); x.lineTo(a + nx * d1 + Math.cos(g) * t, b + ny * d1 + Math.sin(g) * t); x.stroke();
      }
    });
  }
  m = { c, x0, y0, W, H, s: sombra(c, i.t === 'brillo' ? 2 : 9) }; trazos.set(i.k, m);
  if (trazos.size > 160) trazos.delete(trazos.keys().next().value);
  return m;
}
let clave = 0; const nuevaClave = () => Date.now().toString(36) + '-' + clave++;

/* ---------- Dibujar una pieza ----------
   i: {t: material, c: color, x, y, s: tamaño, a: giro} y, si es un trazo, {p: puntos, k: clave, w: ancho} */
const RADIO = { pom: 1 / .43, perla: 1 / .44, disco: 1 / .45, ojo: 1 / .36 };
function sello(x, m, dw, dh, esSombra) { if (esSombra) { const { c, m: g } = m.s, f = dw / m.c.width; x.drawImage(c, -dw / 2 - g * f, -dh / 2 - g * f, dw + g * 2 * f, dh + g * 2 * f); } else x.drawImage(m.c, -dw / 2, -dh / 2, dw, dh); }
function pieza(x, i, v, sinSombra, sinPupila) {
  const e = v?.e ?? 1; if (e <= 0) return;
  const tr = !!i.p, m = tr ? trazo(i) : molde(i), dw = tr ? m.W : i.t === 'palo' ? i.s * .16 : i.s * RADIO[i.t], dh = tr ? m.H : i.t === 'palo' ? i.s : dw, px = i.x + (v?.dx || 0), py = i.y + (v?.dy || 0), alto = Math.min(1, (v?.alto || 0));
  for (const fase of sinSombra ? [0] : [1, 0]) {
    x.save(); x.translate(px + (fase ? 5 + alto * 14 : 0), py + (fase ? 9 + alto * 26 : 0)); x.rotate(i.a || 0); if (tr) x.scale(i.s * e, i.s * e); else x.scale(e * (v?.sx || 1), e * (v?.sy || 1));
    if (fase) x.globalAlpha = .62;
    if (tr) x.translate(m.x0 + m.W / 2, m.y0 + m.H / 2);
    sello(x, m, dw, dh, fase); x.restore();
  }
  if (i.t === 'ojo' && sinPupila !== true) pupila(x, i, v, e, px, py);
}
function pupila(x, i, v, e = 1, px = i.x, py = i.y) {
    const R = i.s * e, [, h, , exp] = color(i), rp = R * (exp ? .62 : .56), q = v?.p || { x: 0, y: 1 }, L = R * .93 - rp, a = px + q.x * L, b = py + q.y * L;
    x.fillStyle = exp ? h : '#101215'; x.beginPath(); x.arc(a, b, rp, 0, TAU); x.fill();
    if (exp) { x.fillStyle = '#ffffff40'; x.beginPath(); x.arc(a, b, rp * .8, .3, 2.6); x.fill(); x.fillStyle = '#101215'; x.beginPath(); x.arc(a, b, rp * .58, 0, TAU); x.fill(); }
    x.fillStyle = '#ffffffe6'; x.beginPath(); x.arc(a - rp * .32, b - rp * .36, rp * .2, 0, TAU); x.fill();
    x.fillStyle = '#ffffff59'; x.beginPath(); x.ellipse(px - R * .38, py - R * .5, R * .3, R * .16, -.6, 0, TAU); x.fill();
}

/* ---------- Fondos ---------- */
function fondo(x, w, h, id) {
  const [, a, b] = FONDOS[id], u = w / 1000, g = x.createRadialGradient(w * .5, h * .42, 0, w * .5, h * .42, Math.hypot(w, h) * .62);
  g.addColorStop(0, b); g.addColorStop(1, a); x.fillStyle = g; x.fillRect(0, 0, w, h); x.save();
  if (id === 'cielo' || id === 'pizarra') { x.strokeStyle = id === 'cielo' ? '#ffffff80' : '#ffffff14'; x.lineWidth = 2 * u; x.beginPath(); for (let k = 25 * u; k < w; k += 50 * u) { x.moveTo(k, 0); x.lineTo(k, h); } for (let k = 25 * u; k < h; k += 50 * u) { x.moveTo(0, k); x.lineTo(w, k); } x.stroke(); }
  if (id === 'durazno') { x.fillStyle = '#ffffff8c'; for (let f = 0, y = 20 * u; y < h + 20; y += 38 * u, f++) for (let k = (f % 2 ? 58 : 20) * u; k < w + 20; k += 76 * u) { x.beginPath(); x.arc(k, y, 8.500 * u, 0, TAU); x.fill(); } }
  if (id === 'lila') { x.fillStyle = '#ffffff40'; for (let k = 0; k < w; k += 116 * u) x.fillRect(k, 0, 58 * u, h); for (let k = 0; k < h; k += 116 * u) x.fillRect(0, k, w, 58 * u); }
  if (id === 'sol') { x.fillStyle = '#ffffff4d'; x.translate(w / 2, h * .55); for (let k = 0; k < 12; k++) { x.rotate(TAU / 12); x.beginPath(); x.moveTo(0, 0); x.lineTo(w * 1.6, -w * .21); x.lineTo(w * 1.6, w * .21); x.fill(); } }
  if (id === 'menta') { x.fillStyle = '#ffffff4d'; x.rotate(-Math.PI / 4); for (let k = -h; k < w + h; k += 92 * u) x.fillRect(k, -w, 40 * u, (w + h) * 2); }
  x.restore();
}
const piso = (x, y, w, noche) => { x.save(); x.translate(500, y); x.scale(1, .13); const g = x.createRadialGradient(0, 0, 0, 0, 0, w); g.addColorStop(0, noche ? '#0009' : 'rgba(60,35,60,.3)'); g.addColorStop(1, '#0000'); x.fillStyle = g; x.fillRect(-w, -w, w * 2, w * 2); x.restore(); };

/* ---------- muñequitos al azar ---------- */
const pom = (x, y, s, c) => ({ t: 'pom', c, x, y, s, a: azar(-.5, .5) }), ojo = (x, y, s, c = 'comun') => ({ t: 'ojo', c, x, y, s, a: 0 }), perla = (x, y, s, c) => ({ t: 'perla', c, x, y, s, a: 0 }), disco = (x, y, s, c) => ({ t: 'disco', c, x, y, s, a: azar(0, 1) });
const palo = (x, y, s, a, c) => ({ t: 'palo', c, x, y, s, a });
// El trazo se centra en su lugar para poder girarlo y agrandarlo después
function pipa(p, c, w = 26, t = 'pipa') { const xs = p.map(q => q[0]), ys = p.map(q => q[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2; return { t, c, k: nuevaClave(), w, p: p.map(q => [Math.round((q[0] - cx) * 10) / 10, Math.round((q[1] - cy) * 10) / 10]), x: cx, y: cy, s: 1, a: 0 }; }
const sonrisa = (x, y, w, c = 'negro') => pipa([[x - w, y - w * .28], [x - w * .55, y + w * .2], [x, y + w * .38], [x + w * .55, y + w * .2], [x + w, y - w * .28]], c, 13);
const lazo = (x, y, g, l, a, c, w) => pipa([[0, 0], [.35, -.5], [.8, -.55], [1, 0], [.8, .55], [.35, .5], [0, 0]].map(([u, v]) => { u *= l; v *= a; return [x + u * Math.cos(g) - v * Math.sin(g), y + u * Math.sin(g) + v * Math.cos(g)]; }), c, w);
const PALETAS = [['rojo', 'azul', 'amarillo', 'verde'], ['rosa', 'celeste', 'lila', 'menta', 'crema'], ['fucsia', 'lima', 'naranja', 'celeste'], ['azul', 'celeste', 'blanco', 'menta'], ['naranja', 'amarillo', 'rojo', 'fucsia'], ['violeta', 'lila', 'rosa', 'fucsia'], ['marron', 'arena', 'crema', 'naranja']];
const PIPAS = Object.keys(MATERIALES.pipa.c), par = (x, y, d, s, c) => [ojo(x - d, y, s, c), ojo(x + d, y, s, c)], miradas = () => uno(['comun', 'comun', 'comun', 'violeta', 'celeste', 'verde']);
const otra = (l, ...no) => uno(l.filter(c => !no.includes(c))) || l[0];
const BICHOS = {
  oruga(P) {
    const n = 5 + (Math.random() * 2 | 0), o = [], c = uno(['negro', 'verde', 'azulplata', 'lila']), h = P[0], hx = 262, hy = 670;
    for (let k = n; k > 0; k--) { const x = 330 + k * (470 / n), y = 800 - Math.sin(k / n * Math.PI * 1.15) * 88, s = 104 - k * 5; for (const d of [-22, 26]) o.push(pipa([[x + d, y + 40], [x + d * 1.5, y + s + 30], [x + d * 1.5 - 20, y + s + 40]], c, 20)); o.push(pom(x, y, s, P[k % P.length])); }
    for (const [d, g] of [[-52, -70], [44, 34]]) o.push(pipa([[hx + d * .6, hy - 90], [hx + d, hy - 190], [hx + g, hy - 262]], c, 20), pom(hx + g, hy - 272, 38, otra(P, h)));
    return [...o, pom(hx, hy, 156, h), ...par(hx, hy - 36, 58, 46, miradas()), perla(hx, hy + 26, 17, 'fucsia'), sonrisa(hx, hy + 66, 50)];
  },
  leon(P) {
    const o = [], c = otra(['amarillo', 'naranja', 'arena', 'crema'], '');
    o.push(pipa([[660, 700], [800, 690], [838, 580], [770, 500]], c === 'naranja' ? 'amarillo' : 'atardecer', 28), pom(764, 480, 56, P[0]));
    for (const x of [392, 612]) o.push(pom(x, 846, 66, c)); o.push(pom(502, 730, 158, c)); for (const x of [442, 562]) o.push(pom(x, 862, 62, c));
    const n = 13; for (let k = 0; k < n; k++) { const g = k / n * TAU; o.push(pom(500 + Math.cos(g) * 188, 420 + Math.sin(g) * 188, 74, P[k % P.length])); }
    o.push(pom(500, 420, 172, c)); for (const l of [-1, 1]) for (const d of [-14, 16]) o.push(pipa([[500 + l * 62, 474 + d * .5], [500 + l * 172, 470 + d * 1.9]], 'blanco', 11));
    return [...o, ...par(500, 384, 62, 48, miradas()), sonrisa(500, 512, 46), pom(500, 462, 32, 'negro')];
  },
  pulpo(P) {
    const o = [], b = P[0], c = uno(PIPAS.filter(k => k !== 'negro' && k !== 'blanco')), v = miradas();
    for (let k = 0; k < 8; k++) { const l = k < 4 ? -1 : 1, j = k % 4, x0 = 500 + l * (34 + j * 48), x1 = 500 + l * (74 + j * 112), y1 = 860 - j * 62; o.push(pipa([[x0, 560], [x0 + l * (18 + j * 34), 690 - j * 22], [x1, y1], [x1 + l * 52, y1 - 26], [x1 + l * 34, y1 - 78]], c, 30), pom(x1 + l * 32, y1 - 84, 30, P[1 + k % (P.length - 1)])); }
    o.push(pom(500, 430, 232, b)); if (Math.random() < .5) for (let k = 0; k < 5; k++) o.push(pom(430 + k * 35, 206 - Math.sin(k / 4 * Math.PI) * 28, 40, P[1 + k % (P.length - 1)]));
    return [...o, ...(Math.random() < .35 ? [ojo(500, 390, 104, uno(['violeta', 'verde', 'celeste']))] : par(500, 400, 88, 66, v)), sonrisa(500, 545, 70)];
  },
  oso(P) {
    const b = uno([...P, 'marron', 'arena']), p = otra([...P, 'blanco', 'crema'], b), o = [];
    for (const l of [-1, 1]) o.push(pom(500 + l * 122, 846, 82, b), pom(500 + l * 122, 846, 40, p), pom(500 + l * 178, 632, 66, b));
    o.push(pom(500, 694, 182, b), pom(500, 716, 112, p));
    for (const l of [-1, 1]) o.push(pom(500 + l * 138, 236, 72, b), pom(500 + l * 138, 240, 38, p));
    o.push(pom(500, 372, 188, b), pom(500, 438, 76, p), ...par(500, 336, 74, 44, miradas()), pom(500, 408, 30, 'negro'), sonrisa(500, 462, 34));
    for (let k = 0; k < 3; k++) o.push(perla(500, 652 + k * 52, 16, uno(['blanca', 'fucsia', 'amarilla'])));
    return o;
  },
  conejo(P) {
    const b = uno([...P, 'blanco']), c = uno(['rosa', 'celeste', 'lila', 'sirena', 'menta']), p = otra([...P, 'rosa', 'crema'], b), o = [];
    for (const l of [-1, 1]) o.push(lazo(500 + l * 62, 330, -Math.PI / 2 + l * .2, 290, 104, c, 34)); o.push(pom(676, 770, 58, p));
    for (const l of [-1, 1]) o.push(pom(500 + l * 104, 856, 74, b), pom(500 + l * 146, 660, 54, b));
    o.push(pom(500, 720, 164, b), pom(500, 740, 96, p), pom(500, 432, 176, b), pom(462, 494, 46, 'blanco'), pom(538, 494, 46, 'blanco'));
    for (const l of [-1, 1]) for (const d of [-12, 14]) o.push(pipa([[500 + l * 74, 492 + d * .4], [500 + l * 184, 484 + d * 2]], 'negro', 9));
    return [...o, palo(500, 546, 84, 0, 'madera'), pom(500, 466, 28, 'fucsia'), ...par(500, 394, 68, 48, miradas())];
  },
  mariposa(P) {
    const a = uno(PIPAS.slice(5)), b = uno(PIPAS.filter(k => k !== a && k !== 'negro')), o = [], d = uno(['oro', 'celeste', 'metal']);
    for (const l of [-1, 1]) { const g = l < 0 ? Math.PI : 0; o.push(lazo(500 + l * 26, 486, g - l * .5, 380, 300, a, 34), lazo(500 + l * 26, 560, g + l * .62, 290, 220, b, 34), lazo(500 + l * 40, 478, g - l * .5, 220, 140, b, 24)); o.push(disco(500 + l * 262, 352, 38, d), disco(500 + l * 176, 672, 28, d)); }
    for (const l of [-1, 1]) o.push(pipa([[500 + l * 22, 280], [500 + l * 48, 190], [500 + l * 104, 142]], 'negro', 18), pom(500 + l * 110, 136, 30, P[0]));
    for (let k = 4; k >= 0; k--) o.push(pom(500, 462 + k * 84, 74 - k * 7, P[k % P.length]));
    return [...o, pom(500, 340, 108, P[0]), ...par(500, 318, 42, 34, miradas()), sonrisa(500, 384, 34)];
  },
  flor(P) {
    const o = [], v = uno(['verde', 'verdeplata', 'menta']), m = ['rosa', 'celeste', 'menta', 'amarillo', 'lila'], p = P[0], c = otra(['amarillo', 'crema', 'naranja', 'blanco'], p);
    o.push(pipa([[500, 380], [488, 520], [508, 640], [500, 760]], v, 34), lazo(500, 640, -.55, 180, 96, v, 26), lazo(496, 676, Math.PI + .5, 180, 96, v, 26));
    for (let k = 0; k < 7; k++) o.push(palo(386 + k * 38, 814, 220, (k - 3) * .045, m[k % 5])); o.push(palo(500, 770, 300, Math.PI / 2, 'madera'), palo(500, 850, 270, Math.PI / 2, 'madera'));
    for (let k = 0; k < 7; k++) { const g = k / 7 * TAU - Math.PI / 2; o.push(pom(500 + Math.cos(g) * 152, 322 + Math.sin(g) * 152, 88, P.length > 4 && k % 2 ? P[1] : p)); }
    return [...o, pom(500, 322, 112, c), ...par(500, 300, 44, 36, miradas()), sonrisa(500, 362, 36), perla(436, 810, 20, 'fucsia'), perla(564, 810, 20, 'celeste')];
  },
  monstruo(P) {
    const b = P[0], c = uno(PIPAS.filter(k => k !== 'blanco')), o = [], n = 1 + (Math.random() * 3 | 0), pelo = uno(PIPAS);
    for (const l of [-1, 1]) o.push(pipa([[500 + l * 80, 700], [500 + l * 92, 850], [500 + l * 150, 872]], c, 34), pipa([[500 + l * 180, 520], [500 + l * 300, 560], [500 + l * 330, 420], [500 + l * 300, 350]], c, 34), pom(500 + l * 298, 334, 48, P[1]), pom(500 + l * 158, 874, 40, P[1]));
    for (let k = -2; k <= 2; k++) o.push(pipa([[500 + k * 34, 320], [500 + k * 56 + 14, 230], [500 + k * 66 - 14, 176], [500 + k * 88, 118]], pelo, 24));
    o.push(pom(500, 520, 256, b)); for (let k = 0; k < 5; k++) o.push(disco(382 + k * 59, 690 + Math.sin(k / 4 * Math.PI) * 34, 24, uno(['oro', 'celeste', 'metal', 'rojo'])));
    const v = miradas(); o.push(...(n === 1 ? [ojo(500, 446, 112, uno(['violeta', 'verde', 'celeste']))] : n === 2 ? [ojo(418, 456, 82, v), ojo(584, 440, 60, v)] : [ojo(500, 402, 66, v), ojo(396, 470, 56, v), ojo(604, 470, 56, v)]));
    o.push(sonrisa(500, 590, 92)); for (const l of [-1, 1]) o.push(palo(500 + l * 38, 628, 58, 0, 'madera'));
    return o;
  },
  pollo(P) {
    const b = uno(['amarillo', 'crema', ...P.slice(0, 2)]), c = uno(['atardecer', 'rojo', 'amarillo']), o = [], a = otra(P, b);
    for (const l of [-1, 1]) o.push(pipa([[500 + l * 62, 740], [500 + l * 66, 846]], c, 24), ...[-1, 0, 1].map(k => pipa([[500 + l * 66, 842], [500 + l * 66 + k * 46, 880]], c, 20)));
    for (const l of [-1, 1]) o.push(lazo(500 + l * 176, 600, l < 0 ? Math.PI - .35 : .35, 190, 150, uno(['sirena', 'atardecer', 'celeste', 'rosa']), 32));
    for (const k of [-1, 0, 1]) o.push(pom(500 + k * 46, 208 - (k ? 0 : 34), 42, a));
    return [...o, pom(500, 620, 216, b), pom(500, 372, 166, b), ...par(500, 338, 72, 56, miradas()), pom(478, 432, 30, 'naranja'), pom(522, 432, 30, 'naranja'), pom(500, 452, 28, 'naranja'), ...[-2, -1, 0, 1, 2].map(k => perla(500 + k * 46, 528 - Math.abs(k) * 11, 21, uno(['blanca', 'fucsia', 'celeste'])))];
  } };
const NOMBRES = { oruga: ['Trenci', 'Churru', 'Rulo'], leon: ['Mele', 'Rugi', 'Pompo'], pulpo: ['Ocho', 'Tenta', 'Pulpi'], oso: ['Felpu', 'Osi', 'Mimo'], conejo: ['Oreji', 'Pompo', 'Salti'], mariposa: ['Ala', 'Brilli', 'Vola'], flor: ['Pétalo', 'Mace', 'Flori'], monstruo: ['Susti', 'Pelu', 'Gruñi'], pollo: ['Cresti', 'Plumi', 'Pío'] };
let mazo = [];
function bichoNuevo() {
  if (!mazo.length) mazo = Object.keys(BICHOS).sort(() => Math.random() - .5);
  const t = mazo.pop(), P = [...uno(PALETAS)].sort(() => Math.random() - .5);
  return { items: BICHOS[t](P), nombre: uno(NOMBRES[t]) + uno(['lín', 'nita', 'tín', 'cho', 'lete', 'món', 'pín', 'rulo']), fondo: uno(Object.keys(FONDOS).filter(f => f !== 'pizarra')), tipo: t };
}

/* ---------- Escena animada ---------- */
const rebote = t => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
class Escena {
  constructor(cv, op) { Object.assign(this, { cv, x: cv.getContext('2d'), items: [], vida: new WeakMap(), visible: false, sucia: true, u: 0, salto: 0 }, op); new ResizeObserver(() => { this.medir(); this.pedir(); }).observe(cv); new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; this.pedir(); }).observe(cv); this.medir(); }
  medir() { const w = this.cv.clientWidth; if (!w) return; const p = Math.round(w * Math.min(2, devicePixelRatio || 1) * (this.q || 1)); if (this.cv.width !== p) this.cv.width = this.cv.height = p; this.sucia = true; }
  v(i) { let v = this.vida.get(i); if (!v) this.vida.set(i, v = { p: { x: 0, y: .9, vx: 0, vy: 0 } }); return v; }
  poner(items, armar) { this.items = items; const t = performance.now(); if (armar && !quieto) items.forEach((i, k) => { const v = this.v(i); v.nace = t + 60 + k * Math.min(55, 1500 / items.length); v.dex = azar(-160, 160); v.dey = -azar(260, 520); }); this.pedir(); }
  pedir() { this.sucia = true; if (!this.pide) this.pide = requestAnimationFrame(t => this.cuadro(t)); }
  cuadro(t) {
    this.pide = 0; if (!this.visible || !this.cv.width) return;
    // Si el equipo no da abasto, se dibuja con menos resolución
    if (t - this.u > 30 && t - this.u < 600) { if (++this.lento > 14 && (this.q || 1) > .45) { this.q = (this.q || 1) * .72; this.lento = 0; this.medir(); } } else this.lento = Math.max(0, (this.lento || 0) - 1);
    const dt = Math.min(2.4, (t - this.u) / 16.7 || 1); this.u = t; let sigue = this.respira && !quieto;
    for (const i of this.items) {
      const v = this.v(i);
      if (v.nace) { const k = (t - v.nace) / 520; if (k >= 1) { v.nace = 0; v.e = 1; v.dx = v.dy = v.alto = 0; v.pega = t; v.p.vy = .25; } else { const q = Math.max(0, k), s = 1 - q; v.e = k <= 0 ? 0 : Math.min(1.12, rebote(q)); v.dx = v.dex * s * s * s; v.dy = v.dey * s * s * s; v.alto = s; } sigue = true; }
      if (v.pega) { const k = (t - v.pega) / 420; if (k >= 1) { v.pega = 0; v.sx = v.sy = 1; } else { const q = Math.sin(k * 11) * (1 - k) * .1; v.sx = 1 + q; v.sy = 1 - q; } sigue = true; }
      if (i.t === 'ojo') { // la pupila cae, choca contra el borde y se sacude al mover la pieza
        const p = v.p, m = this.mira; let gx = 0, gy = .034; v.mira = true;
        if (m) { const dx = m.x - i.x, dy = m.y - i.y, l = Math.hypot(dx, dy) || 1, f = Math.min(1, l / 150); gx = (dx / l * f - p.x) * .05; gy = (dy / l * f - p.y) * .05; }
        else if (!this.respira && p.y > .96 && Math.abs(p.vx) + Math.abs(p.vy) < .012) { p.x *= .9; p.vx = p.vy = 0; if (Math.abs(p.x) < .01) { p.x = 0; v.mira = false; continue; } sigue = true; continue; }
        p.vx = (p.vx + gx * dt) * .93; p.vy = (p.vy + gy * dt) * .93; p.x += p.vx * dt; p.y += p.vy * dt;
        const l = Math.hypot(p.x, p.y); if (l > 1) { const nx = p.x / l, ny = p.y / l, d = p.vx * nx + p.vy * ny; p.x = nx; p.y = ny; if (d > 0) { p.vx -= nx * d * 1.5; p.vy -= ny * d * 1.5; } if (!m) p.vx -= p.x * .02; }
        sigue ||= !quieto; if (quieto) { p.x = 0; p.y = .9; v.mira = false; }
      }
    }
    this.pintar(this.x, this.cv.width, t); if (sigue) this.pedir();
  }
  // Lo que está quieto se dibuja una sola vez en una capa y se reusa. Solo se redibuja lo que se mueve.
  capa(k, l, w) {
    const c = this[k] ||= { cv: lienzo(1), f: [] }, f = [w + (k === 'abajo' && this.fondo || ''), ...l.map(i => { const p = this.v(i).p; return i.t + i.c + (i.k || '') + [i.x, i.y, i.s, i.a] + (i.t === 'ojo' && !this.respira ? [p.x.toFixed(2), p.y.toFixed(2)] : ''); })];
    let n = 0; while (n < c.f.length && c.f[n] === f[n]) n++;
    const x = c.cv.getContext('2d');
    if (n < c.f.length || !c.f.length) { n = 1; if (c.cv.width !== w) c.cv.width = c.cv.height = w; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, w, w); if (k === 'abajo' && this.fondo) fondo(x, w, w, this.fondo); }
    x.setTransform(w / 1000, 0, 0, w / 1000, 0, 0); for (let j = n - 1; j < l.length; j++) pieza(x, l[j], { p: this.v(l[j]).p }, false, this.respira);
    c.f = f; return c.cv;
  }
  pintar(x, w, t) {
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, w, w); x.scale(w / 1000, w / 1000);
    if (this.respira) { const s = quieto ? 0 : Math.sin(t / 620) * .009; let y = 0; if (this.salto) { const k = (t - this.salto) / 620; if (k >= 1) this.salto = 0; else y = -Math.sin(k * Math.PI) * 74; } piso(x, 892, 390 + y * 1.4); x.translate(500, 890 + y); x.scale(1 - s, 1 + s); x.translate(-500, -890); }
    const l = this.items, mueve = i => { const v = this.v(i); return v.nace || v.pega || i === this.enMano || v.mira && !this.respira; };
    let a = 0, b = l.length; while (a < b && !mueve(l[a])) a++; while (b > a && !mueve(l[b - 1])) b--;
    x.drawImage(this.capa('abajo', l.slice(0, a), w), 0, 0, 1000, 1000);
    for (let j = a; j < b; j++) pieza(x, l[j], this.v(l[j]));
    if (b < l.length) x.drawImage(this.capa('arriba', l.slice(b), w), 0, 0, 1000, 1000);
    if (this.respira) l.forEach((i, j) => { if (i.t === 'ojo' && (j < a || j >= b)) pupila(x, i, this.v(i)); });
    this.encima?.(x, w / 1000);
  }
  brinca() { if (quieto) return; this.salto = performance.now(); for (const i of this.items) if (i.t === 'ojo') { const p = this.v(i).p; p.vx += azar(-.3, .3); p.vy -= .35; } this.pedir(); }
}

/* ---------- Materiales usados ---------- */
let app; // lo que comparte app.js
function usados(items) { const m = new Map(); for (const i of items) { const [n, h, id] = color(i), p = app.POR_ID.get(id); if (!p) continue; const u = m.get(id) || { p, n: 0, h: [], i }; u.n++; if (!u.h.includes(h)) u.h.push(h); m.set(id, u); } return [...m.values()].sort((a, b) => b.n - a.n); }

/* ---------- Portada ---------- */
let portada, actual, proximo;
const rato = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 1500 }) : f => setTimeout(f, 50);
function prepara(b) { const l = [...b.items]; const paso = () => { let i; while ((i = l.shift())) { const n = moldes.size + trazos.size; i.p ? trazo(i) : molde(i); if (moldes.size + trazos.size > n) break; } if (l.length) rato(paso); }; rato(paso); return b; }
function otroBicho() {
  actual = proximo || bichoNuevo(); setTimeout(() => proximo = prepara(bichoNuevo()), 2200); proximo = null; portada.poner(actual.items, true); const s = $('#invita'); s.dataset.f = actual.fondo;
  $('#invita-nom').textContent = actual.nombre;
  $('#invita-lleva').innerHTML = usados(actual.items).slice(0, 5).map(u => `<a href="#producto-${u.p.id}"><i style="background:${u.h.length > 1 ? `linear-gradient(135deg,${u.h.slice(0, 3).map((h, k, l) => `${h} ${k / l.length * 100}% ${(k + 1) / l.length * 100}%`)})` : u.h[0]}"></i>${app.esc(u.p.n)}</a>`).join('');
}

/* ---------- El muñequito adentro de un link ----------
   Se guarda todo en la dirección (#muneco-...), así no hace falta ninguna base de datos.
   Orden de los datos: versión, fondo, largo del nombre, nombre y las piezas. CLAVES fija el número de cada color:
   para no romper links viejos, los materiales o colores nuevos van siempre al final de esta lista. */
const CLAVES = 'pom:rojo,amarillo,azul,verde,blanco,fucsia,naranja,lima,rosa,celeste,lila,menta,crema,marron,arena,negro,violeta|pipa:rojo,negro,verde,amarillo,blanco,rosa,celeste,lila,menta,azulplata,rojoplata,verdeplata,sirena,atardecer|ojo:comun,violeta,celeste,verde|palo:rosa,celeste,menta,amarillo,lila,madera|perla:blanca,rosa,celeste,amarilla,fucsia|disco:oro,metal,rojo,azul,verde,celeste|brillo:dorada,rosa,celeste,violeta,blanca'.split('|').flatMap(g => { const [t, l] = g.split(':'); return l.split(',').map(k => t + ':' + k); });
const CF = ['cielo', 'durazno', 'lila', 'sol', 'menta', 'pizarra'];
function menosPuntos(P, tol) { // saca los puntos que casi no cambian la forma
  if (P.length < 3) return P; const a = P[0], b = P.at(-1), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6; let m = 0, k = 0;
  for (let j = 1; j < P.length - 1; j++) { const d = l < 1 ? Math.hypot(P[j][0] - a[0], P[j][1] - a[1]) : Math.abs((b[0] - a[0]) * (a[1] - P[j][1]) - (a[0] - P[j][0]) * (b[1] - a[1])) / l; if (d > m) { m = d; k = j; } }
  return m > tol ? [...menosPuntos(P.slice(0, k + 1), tol).slice(0, -1), ...menosPuntos(P.slice(k), tol)] : [a, b];
}
function aLink(items, f, nom, tol = 2.5) {
  const B = [1, Math.max(0, CF.indexOf(f))], u = v => { v = Math.max(0, Math.round(v)); while (v > 127) { B.push(v & 127 | 128); v >>>= 7; } B.push(v); }, z = v => { v = Math.round(v); u(v < 0 ? -v * 2 - 1 : v * 2); }, n = new TextEncoder().encode(nom);
  u(n.length); B.push(...n); u(items.length);
  for (const i of items) {
    B.push(CLAVES.indexOf(i.t + ':' + i.c)); u(i.x); u(i.y); u(i.p ? i.s * 100 : i.s); B.push(Math.round(((i.a || 0) % TAU + TAU) % TAU / TAU * 256) % 256);
    if (i.p) { const P = menosPuntos(i.p, tol); u(i.w || 26); u(P.length); let x = 0, y = 0; for (const [a, b] of P) { const p = Math.round(a), q = Math.round(b); z(p - x); z(q - y); x = p; y = q; } }
  }
  const s = btoa(B.map(b => String.fromCharCode(b)).join('')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return s.length > 3500 && tol < 30 ? aLink(items, f, nom, tol * 1.7) : s;
}
function deLink(s) {
  try {
    const B = Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)); let k = 0;
    const b = () => { if (k >= B.length) throw 0; return B[k++]; }, u = () => { let v = 0, d = 0, x; do { x = b(); v |= (x & 127) << d; d += 7; } while (x & 128 && d < 28); return v; }, z = () => { const v = u(); return v & 1 ? -(v + 1) / 2 : v / 2; };
    if (b() !== 1) return null; const fondo = CF[b()] || 'cielo', l = Math.min(96, u()), nombre = new TextDecoder().decode(B.slice(k, k + l)).slice(0, 24); k += l; const n = u(), items = []; if (n > 400) return null;
    for (let j = 0; j < n; j++) {
      const [t, c] = (CLAVES[b()] || '').split(':'), i = { t, c, x: Math.min(1000, u()), y: Math.min(1000, u()), s: u(), a: b() / 256 * TAU }; if (!MATERIALES[t]?.c[c]) return null;
      if (MATERIALES[t].dibuja) { i.s = Math.max(.25, Math.min(3, i.s / 100)); i.w = Math.max(6, Math.min(60, u())); i.k = nuevaClave(); i.p = []; const m = u(); if (!m || m > 400) return null; let x = 0, y = 0; for (let q = 0; q < m; q++) { x = Math.max(-1000, Math.min(1000, x + z())); y = Math.max(-1000, Math.min(1000, y + z())); i.p.push([x, y]); } } else i.s = Math.max(10, Math.min(900, i.s));
      items.push(i);
    }
    return items.length ? { items, fondo, nombre } : null;
  } catch { return null; }
}

/* ---------- Mesa de trabajo ---------- */
let mesa, sel = null, tacho = [], mat = 'pom', pincel = '', dib = null, listo = false, nombre = '';
const copia = l => l.map(i => ({ ...i })), foto = () => ({ i: copia(mesa.items), f: mesa.fondo });
const anota = () => { tacho.push(foto()); if (tacho.length > 80) tacho.shift(); };
const guarda = () => { if (location.hash.startsWith('#muneco-')) history.replaceState(null, '', '#taller'); $('#t-recibido').hidden = true; try { localStorage.taller = JSON.stringify({ i: mesa.items, f: mesa.fondo, n: nombre }); } catch {} };
function sano(d) { // lo guardado puede estar roto o ser de otra versión
  if (!d || !Array.isArray(d.i) || d.i.length > 400) return null; const n = v => Number.isFinite(v);
  const i = d.i.filter(o => o && MATERIALES[o.t] && Object.hasOwn(MATERIALES[o.t].c, o.c) && n(o.x) && n(o.y) && n(o.s) && n(o.a) && (MATERIALES[o.t].dibuja ? Array.isArray(o.p) && o.p.length && o.p.every(q => n(q?.[0]) && n(q?.[1])) && o.k : !o.p));
  return { i, f: Object.hasOwn(FONDOS, d.f) ? d.f : 'cielo', n: typeof d.n === 'string' ? d.n.slice(0, 24) : '' };
}
function cambio(sinGuardar) { if (sinGuardar !== true) guarda(); mesa.pedir(); barra(); const u = usados(mesa.items); $('#t-usa').hidden = !u.length; $('#t-prods').innerHTML = u.map(x => app.tarjeta(x.p)).join(''); $('#t-vacia').hidden = !!mesa.items.length || !!dib; }
function barra() { $$('#t-sel button').forEach(b => b.disabled = !sel); $('#t-deshacer').disabled = !tacho.length; $('#t-guardar').disabled = $('#t-vaciar').disabled = !mesa.items.length; }
const elige = i => { sel = i; barra(); mesa.pedir(); };
const medio = i => i.p ? Math.max(trazo(i).W, trazo(i).H) / 2 * i.s : i.t === 'palo' ? i.s / 2 : i.s * (i.t === 'ojo' ? 1.1 : 1);
const mango = i => { const g = (i.a || 0) + Math.PI / 4, d = Math.min(medio(i) + 34, 460); let x = i.x + Math.cos(g) * d, y = i.y + Math.sin(g) * d; return [Math.max(34, Math.min(966, x)), Math.max(34, Math.min(966, y))]; };
function toca(i, x, y) {
  const c = Math.cos(-(i.a || 0)), s = Math.sin(-(i.a || 0)), dx = x - i.x, dy = y - i.y, u = dx * c - dy * s, v = dx * s + dy * c;
  if (i.p) return i.p.some((p, k) => { const q = i.p[k + 1] || p, a = u / i.s, b = v / i.s, ex = q[0] - p[0], ey = q[1] - p[1], t = Math.max(0, Math.min(1, ((a - p[0]) * ex + (b - p[1]) * ey) / (ex * ex + ey * ey || 1))); return Math.hypot(a - p[0] - ex * t, b - p[1] - ey * t) < (i.w || 26) * .6 + 12 / i.s; });
  if (i.t === 'palo') return Math.abs(u) < i.s * .08 + 12 && Math.abs(v) < i.s / 2 + 8;
  return Math.hypot(u, v) < Math.max(i.s, 24);
}
const TAM = { pom: 96, ojo: 52, palo: 320, perla: 30, disco: 52 };
function suma(t, c, x = azar(400, 600), y = azar(380, 580)) { anota(); const i = { t, c, x, y, s: TAM[t], a: t === 'palo' ? azar(-.4, .4) : 0 }; mesa.items.push(i); const v = mesa.v(i); if (quieto) v.e = 1; else { v.nace = performance.now(); v.dex = 0; v.dey = -140; } elige(i); cambio(); return i; }
function encima(x) { // selección y trazo en curso
  if (dib?.p.length) { x.lineCap = x.lineJoin = 'round'; x.strokeStyle = color(dib)[1]; x.globalAlpha = dib.t === 'brillo' ? .45 : 1; x.lineWidth = dib.t === 'brillo' ? 44 : 24; x.beginPath(); dib.p.forEach((p, k) => k ? x.lineTo(...p) : x.moveTo(...p)); if (dib.p.length < 2) x.lineTo(dib.p[0][0] + .1, dib.p[0][1]); x.stroke(); x.globalAlpha = 1; }
  if (!sel || !mesa.items.includes(sel) || dib) return;
  const m = medio(sel) + 14, [a, b] = mango(sel); x.save(); x.lineWidth = 3; x.setLineDash([11, 9]);
  for (const [c, d] of [['#fff', 0], ['#0a6f9f', 10]]) { x.strokeStyle = c; x.lineDashOffset = d; x.beginPath(); x.arc(sel.x, sel.y, m, 0, TAU); x.stroke(); }
  x.setLineDash([]); x.fillStyle = '#0a6f9f'; x.strokeStyle = '#fff'; x.lineWidth = 4; x.beginPath(); x.arc(a, b, 26, 0, TAU); x.fill(); x.stroke();
  x.lineWidth = 4.5; x.beginPath(); x.arc(a, b, 11, -2.4, 1.6); x.stroke(); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(a - 17, b - 3); x.lineTo(a - 13, b - 17); x.lineTo(a - 2, b - 7); x.fill(); x.restore();
}
function bandeja() {
  const M = MATERIALES[mat]; $$('#t-mats button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === mat));
  $('#t-ayuda').textContent = M.ayuda; $('#t-cols').innerHTML = Object.entries(M.c).map(([k, c]) => `<button data-c="${k}" aria-label="${c[0]}" title="${c[0]}"${M.dibuja ? ` aria-pressed="${pincel === k}"` : ''}><canvas width="112" height="112"></canvas></button>`).join('');
  $$('#t-cols button').forEach(b => { const x = b.firstChild.getContext('2d'), c = b.dataset.c; x.scale(1.12, 1.12); muestra(x, mat, c); });
  $('#t-mover').hidden = !pincel; $('#t-mesa').classList.toggle('dibuja', !!pincel);
}
const FIRMA = [[-32, 20], [-22, -16], [-6, -20], [2, 8], [16, 14], [30, -20]];
function muestra(x, t, c) { pieza(x, MATERIALES[t].dibuja ? { t, c, k: 'muestra' + t + c, w: t === 'brillo' ? 15 : 21, p: FIRMA, x: 50, y: 50, s: 1, a: 0 } : { t, c, x: 50, y: t === 'ojo' ? 54 : 50, s: { pom: 38, ojo: 31, palo: 96, perla: 26, disco: 34 }[t], a: t === 'palo' ? .7 : 0 }); }

function montar() {
  if (listo) return; listo = true;
  const cv = $('#t-lienzo'); mesa = new Escena(cv, { fondo: 'cielo', encima });
  let d = null; try { d = sano(JSON.parse(localStorage.taller)); } catch {}
  if (d?.i.length) { mesa.fondo = d.f; nombre = d.n; mesa.poner(d.i); }
  $('#t-mats').innerHTML = Object.entries(MATERIALES).map(([k, m]) => `<button data-m="${k}"><canvas width="112" height="112"></canvas>${m.n}</button>`).join('');
  $$('#t-mats button').forEach(b => { const x = b.firstChild.getContext('2d'); x.scale(1.12, 1.12); muestra(x, b.dataset.m, { pom: 'fucsia', pipa: 'sirena', ojo: 'comun', palo: 'menta', perla: 'rosa', disco: 'oro', brillo: 'dorada' }[b.dataset.m]); });
  $('#t-fondos').innerHTML = Object.entries(FONDOS).map(([k, f]) => `<button data-f="${k}" aria-label="Fondo ${f[0].toLowerCase()}" title="${f[0]}" style="background:radial-gradient(${f[2]},${f[1]})"></button>`).join('');
  const marcaFondo = () => $$('#t-fondos button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === mesa.fondo));
  $('#t-mats').onclick = e => { const b = e.target.closest('button'); if (!b) return; mat = b.dataset.m; pincel = MATERIALES[mat].dibuja ? Object.keys(MATERIALES[mat].c)[mat === 'pipa' ? 12 : 0] : ''; if (pincel) elige(null); bandeja(); };
  $('#t-fondos').onclick = e => { const b = e.target.closest('button'); if (!b) return; anota(); mesa.fondo = b.dataset.f; marcaFondo(); cambio(); };
  $('#t-mover').onclick = () => { pincel = ''; bandeja(); };
  // Con el mouse también se puede arrastrar desde la bandeja
  let trae = null, arrastro = false;
  $('#t-cols').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (arrastro) { arrastro = false; return; } if (MATERIALES[mat].dibuja) { pincel = b.dataset.c; elige(null); $$('#t-cols button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#t-mover').hidden = false; $('#t-mesa').classList.add('dibuja'); } else suma(mat, b.dataset.c); };
  $('#t-cols').onpointerdown = e => { arrastro = false; const b = e.target.closest('button'); if (b && e.pointerType === 'mouse' && !e.button && !MATERIALES[mat].dibuja) { trae = { c: b.dataset.c, x: e.clientX, y: e.clientY }; e.preventDefault(); } };
  addEventListener('pointermove', e => { if (!trae) return; if (!trae.i) { if (Math.hypot(e.clientX - trae.x, e.clientY - trae.y) < 8) return; arrastro = true; const [x, y] = punto(e); trae.i = suma(mat, trae.c, x, y); const v = mesa.v(trae.i); v.nace = 0; v.e = 1; v.dx = v.dy = v.alto = 0; mesa.enMano = trae.i; } [trae.i.x, trae.i.y] = punto(e); mesa.pedir(); });
  addEventListener('pointerup', () => { if (trae) mesa.enMano = null; if (trae?.i) { const i = trae.i; if (i.x < 0 || i.y < 0 || i.x > 1000 || i.y > 1000) { mesa.items = mesa.items.filter(o => o !== i); tacho.pop(); elige(null); } else mesa.v(i).pega = performance.now(); cambio(); } trae = null; });

  const punto = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 1000, (e.clientY - r.top) / r.height * 1000]; };
  const dedos = new Map(); let gesto = null;
  const abre = () => { mesa.enMano = sel; if (!gesto.nota) { anota(); gesto.nota = 1; barra(); } };
  cv.onpointerdown = e => {
    if (e.button) return; const [x, y] = punto(e); dedos.set(e.pointerId, [x, y]); try { cv.setPointerCapture(e.pointerId); } catch {}
    cv.focus({ preventScroll: true });
    if (dedos.size === 2) { if (dib) { dib = null; mesa.pedir(); } const [a, b] = [...dedos.values()]; gesto = sel && { m: 'pellizco', d: Math.hypot(a[0] - b[0], a[1] - b[1]), g: Math.atan2(b[1] - a[1], b[0] - a[0]), s: sel.s, a: sel.a, nota: gesto?.nota }; return; }
    if (dedos.size > 2) return;
    if (pincel) { dib = { t: mat, c: pincel, p: [[x, y]] }; $('#t-vacia').hidden = true; mesa.pedir(); return; }
    if (sel) { const [a, b] = mango(sel), r = 1000 / cv.clientWidth * 26; if (Math.hypot(a - x, b - y) < Math.max(34, r)) { gesto = { m: 'gira', d: Math.hypot(x - sel.x, y - sel.y) || 1, g: Math.atan2(y - sel.y, x - sel.x), s: sel.s, a: sel.a }; return; } }
    const i = [...mesa.items].reverse().find(o => toca(o, x, y)) || null; elige(i); gesto = i && { m: 'mueve', x: x - i.x, y: y - i.y };
  };
  cv.onpointermove = e => {
    const [x, y] = punto(e); if (!dedos.has(e.pointerId)) { if (e.pointerType === 'mouse') cv.style.cursor = pincel ? 'crosshair' : sel && Math.hypot(mango(sel)[0] - x, mango(sel)[1] - y) < 34 ? 'grab' : mesa.items.some(o => toca(o, x, y)) ? 'move' : 'default'; return; }
    dedos.set(e.pointerId, [x, y]);
    if (dib) { const u = dib.p.at(-1); if (Math.hypot(u[0] - x, u[1] - y) > 14 && dib.p.length < 400) dib.p.push([x, y]); mesa.pedir(); return; }
    if (!gesto || !sel) return;
    if (gesto.m === 'mueve') { const nx = Math.max(0, Math.min(1000, x - gesto.x)), ny = Math.max(0, Math.min(1000, y - gesto.y)); if (!gesto.nota && Math.hypot(nx - sel.x, ny - sel.y) < 4) return; abre(); if (sel.t === 'ojo') { const p = mesa.v(sel).p; p.vx -= (nx - sel.x) / sel.s * .22; p.vy -= (ny - sel.y) / sel.s * .22; } sel.x = nx; sel.y = ny; }
    else { abre(); let d, g; if (gesto.m === 'gira') { d = Math.hypot(x - sel.x, y - sel.y); g = Math.atan2(y - sel.y, x - sel.x); } else { const [a, b] = [...dedos.values()]; if (!b) return; d = Math.hypot(a[0] - b[0], a[1] - b[1]); g = Math.atan2(b[1] - a[1], b[0] - a[0]); } tam(sel, gesto.s * d / (gesto.d || 1)); if (sel.t !== 'ojo') sel.a = gesto.a + g - gesto.g; }
    mesa.pedir();
  };
  cv.onpointerup = cv.onpointercancel = e => {
    if (!dedos.delete(e.pointerId)) return;
    if (dib) { const h = dib; dib = null; if (h.p.length > 1 || h.t === 'brillo') { anota(); mesa.items.push(pipa(h.p, h.c, h.t === 'brillo' ? 24 : 26, h.t)); } cambio(); return; }
    mesa.enMano = null;
    if (gesto?.nota) { if (gesto.m === 'mueve' && sel) mesa.v(sel).pega = performance.now(); cambio(); } gesto = null;
  };
  const LIM = { pom: [22, 330], ojo: [16, 200], palo: [60, 900], perla: [10, 150], disco: [16, 220], pipa: [.25, 3], brillo: [.25, 3] };
  const tam = (i, s) => i.s = Math.max(LIM[i.t][0], Math.min(LIM[i.t][1], s));
  const borra = () => { if (!sel) return; anota(); mesa.items = mesa.items.filter(i => i !== sel); elige(null); cambio(); };
  const vuelve = () => { const f = tacho.pop(); if (!f) return; mesa.items = f.i; mesa.fondo = f.f; elige(null); marcaFondo(); cambio(); };
  const con = f => () => { if (sel) { anota(); f(sel); cambio(); } };
  const HACE = { mas: con(i => tam(i, i.s * 1.15)), menos: con(i => tam(i, i.s / 1.15)), girar: con(i => i.a += Math.PI / 12), frente: con(i => mesa.items = [...mesa.items.filter(o => o !== i), i]), fondo: con(i => mesa.items = [i, ...mesa.items.filter(o => o !== i)]), copia: con(i => { const n = { ...i, x: Math.min(980, i.x + 46), y: Math.min(980, i.y + 30) }; mesa.items.push(n); elige(n); }), borrar: borra };
  $('#t-sel').onclick = e => HACE[e.target.closest('button')?.dataset.h]?.();
  cv.onkeydown = e => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key], k = e.key.toLowerCase(); if ((e.ctrlKey || e.metaKey) && k === 'z') vuelve(); else if (e.ctrlKey || e.metaKey || e.altKey) return; else if (e.key === 'Delete' || e.key === 'Backspace') borra(); else if (e.key === 'Escape') elige(null); else if (m && sel) con(i => { const p = e.shiftKey ? 40 : 10; i.x = Math.max(0, Math.min(1000, i.x + m[0] * p)); i.y = Math.max(0, Math.min(1000, i.y + m[1] * p)); })(); else if (k === '+') HACE.mas(); else if (k === '-') HACE.menos(); else if (k === 'n' && mesa.items.length) elige(mesa.items[(mesa.items.indexOf(sel) + 1) % mesa.items.length]); else return; e.preventDefault(); };
  $('#t-deshacer').onclick = vuelve;
  $('#t-vaciar').onclick = () => { anota(); mesa.items = []; nombre = ''; elige(null); cambio(); };
  $('#t-azar').onclick = () => { if (mesa.items.length) anota(); trae_(bichoNuevo()); };
  const trae_ = (b, recibido) => { mesa.fondo = b.fondo; nombre = b.nombre; elige(null); pincel = ''; bandeja(); mesa.poner(copia(b.items), true); marcaFondo(); cambio(recibido); };
  montar.trae = trae_;
  $('#t-guardar').onclick = () => { if (!mesa.items.length) return; elige(null); lamina({ get items() { return mesa.items; }, get fondo() { return mesa.fondo; }, get nombre() { return nombre; }, set nombre(v) { nombre = v; guarda(); }, escena: mesa }); };
  marcaFondo(); bandeja(); cambio(true);
}

/* ---------- Lámina para guardar y compartir ---------- */
// d: lo que se comparte, {items, fondo, nombre, escena}. Puede venir de la mesa o de la portada.
let d, conLista = true, turno = 0;
function lamina(que) {
  d = que; $('#t-nombre').value = d.nombre; $('#t-ok').textContent = ''; const [, a, b] = FONDOS[d.fondo], h = $('#t-hoja'), p = d.fondo === 'pizarra';
  h.style.setProperty('--f1', p ? '#cfd6da' : a); h.style.setProperty('--f2', p ? '#eef1f3' : b); h.showModal(); pintaLamina();
}
async function pintaLamina() {
  // El link va primero: así se puede compartir aunque la foto todavía se esté armando
  const yo = ++turno, nom = d.nombre.trim(), cod = aLink(d.items, d.fondo, nom), l = usados(d.items); lamina.link = app.base() + (cod.length > 6000 ? '#taller' : '#muneco-' + cod); // un link larguísimo no entra en un mensaje
  lamina.texto = `¡Mirá! Te presento a ${nom || 'mi muñequito'}, lo armé en el taller de Sifap.${conLista ? `\n\nLo hice con:\n${l.map(u => '- ' + u.p.n).join('\n')}\n\n` : ' '}Miralo y armá el tuyo: ${lamina.link}`;
  $('#t-wsp').href = 'https://wa.me/?text=' + encodeURIComponent(lamina.texto); $$('#t-lista button').forEach(b => b.setAttribute('aria-pressed', (b.dataset.l === '1') === conLista));
  const W = 1080, H = 1350, alto = conLista ? 920 : 1130, k = conLista ? .9 : 1.08, c = lienzo(W, H), x = c.getContext('2d'), logo = new Image(); logo.src = window.SIFAP_LOGO;
  try { await Promise.all([logo.decode(), document.fonts.load('900 90px Gabarito'), document.fonts.load('600 30px "Reddit Sans"')]); } catch {} if (yo !== turno) return;
  fondo(x, W, H, d.fondo); x.save(); x.beginPath(); x.rect(0, 0, W, alto); x.clip(); x.translate((W - 1000 * k) / 2, conLista ? 6 : 24); x.scale(k, k); for (const i of d.items) pieza(x, i, { p: d.escena.v(i).p }); x.restore();
  // Franja con el logo y el nombre
  x.fillStyle = '#fff'; x.fillRect(0, alto, W, H - alto); const y = alto + (conLista ? 6 : 32); x.drawImage(logo, 56, y, 232, 156);
  x.fillStyle = '#1c2023'; x.textBaseline = 'alphabetic'; const t = (nom || 'Mi muñequito').toUpperCase(); let n = 92; do x.font = `900 ${n}px Gabarito, "Arial Black", sans-serif`; while (x.measureText(t).width > 690 && (n -= 3) > 30);
  x.fillText(t, 332, y + 84); x.font = '600 31px "Reddit Sans", sans-serif'; x.fillStyle = '#0a6f9f'; x.fillText('Hecho en el taller de Sifap  ·  sifap.com.ar', 334, y + 138);
  if (conLista) { // hasta 6 materiales, cada uno con su muestra dibujada
    const y0 = alto + 172, v = l.length > 6 ? l.slice(0, 5) : l, filas = Math.ceil(Math.min(6, l.length) / 2); x.fillStyle = FONDOS[d.fondo][d.fondo === 'pizarra' ? 2 : 1]; x.globalAlpha = d.fondo === 'pizarra' ? .16 : .38; x.fillRect(0, y0, W, H - y0); x.globalAlpha = 1;
    x.font = '600 30px "Reddit Sans", sans-serif'; x.textBaseline = 'middle'; const paso = Math.min(84, (H - y0 - 16) / filas), m = y0 + (H - y0 - paso * filas) / 2;
    const donde = j => [50 + (j % 2) * 500, m + (j >> 1) * paso + paso / 2];
    v.forEach((u, j) => { const [a, b] = donde(j); x.save(); x.translate(a, b - 36); x.scale(.72, .72); muestra(x, u.i.t, u.i.c); x.restore(); x.fillStyle = '#1c2023'; let q = u.p.n; if (x.measureText(q).width > 390) { while (x.measureText(q + '…').width > 390) q = q.slice(0, -1); q = q.trim() + '…'; } x.fillText(q, a + 88, b); });
    if (l.length > 6) { const [a, b] = donde(5); x.fillStyle = '#1c2023'; x.fillText(`y ${l.length - 5} materiales más`, a + 88, b); }
  }
  const u = c.toDataURL('image/jpeg', .92), a = $('#t-bajar'); $('#t-imagen').src = u; a.href = u; a.download = (nom.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '') || 'mi-munequito') + '-sifap.jpg';
  const s = atob(u.split(',')[1]), b = new Uint8Array(s.length); for (let k = 0; k < s.length; k++) b[k] = s.charCodeAt(k); lamina.f = new File([b], a.download, { type: 'image/jpeg' });
  let p = false; try { p = !!navigator.canShare?.({ files: [lamina.f] }); } catch {} $('#t-compartir').hidden = !p;
}
function ventana() {
  $('#t-nombre').oninput = e => { d.nombre = e.target.value; clearTimeout(lamina.t); lamina.t = setTimeout(pintaLamina, 250); };
  $('#t-lista').onclick = e => { const b = e.target.closest('button'); if (b) { conLista = b.dataset.l === '1'; pintaLamina(); } };
  $('#t-cerrar').onclick = () => $('#t-hoja').close(); $('#t-hoja').onclick = e => { if (e.target === e.currentTarget) e.currentTarget.close(); };
  $('#t-compartir').onclick = async () => { try { await navigator.share({ files: [lamina.f], text: lamina.texto }); } catch {} };
  $('#t-copiar').onclick = () => app.copiar(lamina.link).then(() => $('#t-ok').textContent = 'Link copiado', () => $('#t-ok').textContent = 'No se pudo copiar');
}

window.Taller = {
  iniciar(a) {
    app = a; const cv = $('#invita-lienzo'); if (!cv) return; portada = new Escena(cv, { respira: true });
    ventana(); otroBicho(); $('#invita-otro').onclick = otroBicho;
    $('#invita-compartir').onclick = () => { const b = actual; lamina({ items: b.items, fondo: b.fondo, escena: portada, get nombre() { return b.nombre; }, set nombre(v) { b.nombre = v; if (b === actual) $('#invita-nom').textContent = v.trim() || 'mi muñequito'; } }); };
    cv.onclick = () => portada.brinca();
    $('#invita').addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = cv.getBoundingClientRect(); portada.mira = { x: (e.clientX - r.left) / r.width * 1000, y: (e.clientY - r.top) / r.height * 1000 }; }); $('#invita').onpointerleave = () => portada.mira = null;
    // Al llegar a la sección, el muñequito se arma delante de la persona
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); portada.poner(actual.items, true); } }, { threshold: .35 }).observe(cv);
    $('#invita-armar').onclick = () => { this.lleva = true; };
  },
  abrir(link) {
    montar(); const b = link && deLink(link);
    if (b) { anota(); montar.trae(b, true); $('#t-recibido').hidden = false; $('#t-recibido b').textContent = b.nombre || 'un muñequito'; mesa.medir(); return; }
    if (this.lleva && actual) { if (mesa.items.length) anota(); montar.trae(actual); } else if (!mesa.items.length && !tacho.length) montar.trae(actual || bichoNuevo()); this.lleva = false; mesa.medir(); mesa.pedir();
  },
  _: { aLink, deLink, CLAVES, MATERIALES, bichoNuevo, BICHOS, PALETAS, pieza, fondo, piso, estado: () => ({ mesa, sel, tacho, nombre }) } };
}
