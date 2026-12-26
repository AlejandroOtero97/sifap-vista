/* Sifap: revista del catálogo. Se carga recién al entrar a la sección Catálogos. */
'use strict';
{
// Para cambiar de catálogo: corré herramientas/revista.py con el PDF nuevo y actualizá estas líneas.
const REVISTA = {
  carpeta: 'revista/2026-12', pdf: 'https://www.sifap.com.ar/Catalogo2026_Diciembre.pdf',
  secciones: [['Novedades', 3], ['Escolar', 15], ['Oficina', 26], ['Arte', 51], ['Crear', 68], ['Exhibidores', 85]]
};
const $ = s => document.querySelector(s);
const llano = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const traer = src => new Promise((si, no) => { const s = document.createElement('script'); s.src = src; s.onload = si; s.onerror = no; document.head.append(s); });
let libro, D, N = 0, act = 0, carga, zoom = 1, alCambiar = () => {};

const doble = () => libro.getOrientation() === 'landscape';
const visibles = () => !doble() || act === 0 || act >= N - 1 ? [act] : act % 2 ? [act, act + 1].filter(i => i < N) : [act - 1, act];
const img = i => `${REVISTA.carpeta}/${i + 1}.webp`;
const mini = i => `background-image:url(${REVISTA.carpeta}/miniaturas.webp);background-size:1000% ${Math.ceil(N / 10) * 100}%;background-position:${i % 10 / 9 * 100}% ${(i / 10 | 0) / (Math.ceil(N / 10) - 1) * 100}%`;

// Solo se bajan las páginas cercanas a la que se está mirando
function cargarCerca() {
  for (let i = Math.max(0, act - 3); i < Math.min(N, act + 6); i++) {
    const im = $('#libro').querySelectorAll('.hoja')[i]?.querySelector('img'); if (im && !im.src) im.src = img(i);
  }
}
function pintar() {
  const v = visibles(), a = v[0] + 1, b = v[v.length - 1] + 1;
  cargarCerca();
  $('#rev-num').value = a === b ? a : `${a}-${b}`; $('#rev-tot').textContent = `de ${N}`;
  $('#rev-ant').disabled = a === 1; $('#rev-sig').disabled = b === N;
  $('#rev-caja').classList.toggle('tapa', doble() && act === 0); $('#rev-caja').classList.toggle('contratapa', doble() && act >= N - 1);
  let s = -1; REVISTA.secciones.forEach((x, i) => { if (b >= x[1]) s = i; });
  document.querySelectorAll('#rev-secc button').forEach((x, i) => { x.setAttribute('aria-current', i === s); if (i === s) x.parentElement.scrollTo({ left: x.offsetLeft - 60, behavior: 'smooth' }); });
  document.querySelectorAll('#rev-minis button').forEach(x => x.setAttribute('aria-current', v.includes(+x.dataset.p)));
  $('#rev-prods').dataset.n = v.reduce((t, i) => t + D.paginas[i].z.length, 0);
  alCambiar(a, [...new Set(v.flatMap(i => D.paginas[i].z.map(z => z[0])))]);
}
function irA(p, saltar) { // p empieza en 1
  p = Math.min(N, Math.max(1, p | 0)) - 1; if (visibles().includes(p)) return;
  if (saltar || Math.abs(p - act) > 2) { libro.turnToPage(p); act = libro.getCurrentPageIndex(); pintar(); } else p > act ? libro.flipNext() : libro.flipPrev();
}

/* ---------- Páginas y buscador ---------- */
function buscarPag() {
  const q = llano($('#rev-q').value).match(/[a-z0-9]+/g) || [];
  let n = 0; const raiz = w => w.length > 4 ? w.replace(/(es|s)$/, '') : w;
  document.querySelectorAll('#rev-minis button').forEach(b => { const t = ' ' + D.paginas[b.dataset.p].t, ok = q.every(w => t.includes((w.length < 3 ? ' ' : '') + raiz(w))); b.hidden = !ok; n += ok; });
  $('#rev-res').textContent = q.length ? n ? `${n} ${n === 1 ? 'página' : 'páginas'}` : 'No aparece en este catálogo. Probá con otra palabra.' : '';
}
function panel(v) { $('#rev-panel').hidden = !v; $('#rev-pag').setAttribute('aria-expanded', v); if (v) { $('#rev-minis [aria-current=true]')?.scrollIntoView({ block: 'nearest' }); if (matchMedia('(hover:hover)').matches) $('#rev-q').focus(); } }

/* ---------- Lupa: la página en grande, para leer la letra chica ---------- */
function lupa(v, fx = .5, fy = .2) {
  const z = $('#rev-lupa'); if (!v) { if (!z.hidden) { z.hidden = true; $('#rev-zoom').focus({ preventScroll: true }); } return; }
  z.querySelector('div').innerHTML = visibles().map(i => `<img src="${img(i)}" alt="Página ${i + 1}" width="${D.ancho}" height="${D.alto}" draggable="false">`).join('');
  z.hidden = false; const d = z.querySelector('div'); d.scrollLeft = d.scrollWidth * fx - d.clientWidth / 2; d.scrollTop = d.scrollHeight * fy - d.clientHeight / 2; z.querySelector('button').focus();
}

/* ---------- Pantalla completa ---------- */
const grande = () => $('#revista').classList.contains('grande');
function pantalla(v) {
  $('#revista').classList.toggle('grande', v); document.body.classList.toggle('quieto', v);
  const b = $('#rev-full'); b.querySelector('span').textContent = v ? 'Salir' : 'Pantalla completa'; b.setAttribute('aria-label', v ? 'Salir de pantalla completa' : 'Pantalla completa'); b.querySelector('use').setAttribute('href', v ? '#i-x' : '#i-full');
  if (v) $('#revista').requestFullscreen?.().catch(() => {}); else if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  setTimeout(acomodar, 60);
}
function acomodar() { if (libro && $('#libro').offsetParent !== null) { libro.update(); act = libro.getCurrentPageIndex(); pintar(); } }

function armar() {
  D = window.REVISTA_DATOS; N = D.paginas.length;
  const P = new Map(window.PRODUCTOS.map(p => [p.id, p.n])), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  $('#libro').innerHTML = D.paginas.map((p, i) => `<div class="hoja" ${i === 0 || i === N - 1 ? 'data-density="hard"' : ''}><div class="cara" style="${mini(i)}"><img alt="Página ${i + 1}" draggable="false">${p.z.map(z => `<a href="#producto-${z[0]}" title="${esc(P.get(z[0]) || '')}" aria-label="${esc(P.get(z[0]) || '')}" style="left:${z[1]}%;top:${z[2]}%;width:${z[3]}%;height:${z[4]}%"></a>`).join('')}</div></div>`).join('');
  $('#rev-secc').innerHTML = REVISTA.secciones.map(s => `<button data-p="${s[1]}">${s[0]}</button>`).join('');
  $('#rev-minis').innerHTML = D.paginas.map((p, i) => `<button data-p="${i}" aria-label="Ir a la página ${i + 1}"><i style="${mini(i)}"></i>${i + 1}</button>`).join('');
  $('#rev-pdf').href = REVISTA.pdf;
  libro = new St.PageFlip($('#libro'), { width: D.ancho / 3, height: D.alto / 3, size: 'stretch', minWidth: 300, maxWidth: 1000, minHeight: 300, maxHeight: 1500, showCover: true, usePortrait: true, maxShadowOpacity: .35, flippingTime: 750, mobileScrollSupport: true, swipeDistance: 25, startPage: act });
  libro.loadFromHTML($('#libro').querySelectorAll('.hoja'));
  libro.on('flip', e => { act = e.data; pintar(); }); libro.on('changeOrientation', () => setTimeout(acomodar, 30));

  // Con el dedo manejamos el gesto acá: la librería se confunde de lado si el arrastre es lento
  { let t0; const c = $('#rev-caja');
    c.addEventListener('touchstart', e => { e.stopPropagation(); t0 = e.touches.length === 1 ? e.touches[0] : null; }, { capture: true, passive: true });
    c.addEventListener('touchend', e => { if (!t0) return; const f = e.changedTouches[0], x = f.clientX - t0.clientX, y = f.clientY - t0.clientY; t0 = null; if (Math.abs(x) > 35 && Math.abs(x) > Math.abs(y) * 1.3) x < 0 ? libro.flipNext() : libro.flipPrev(); }, { passive: true }); }
  $('#rev-ant').onclick = () => libro.flipPrev(); $('#rev-sig').onclick = () => libro.flipNext();
  $('#rev-secc').onclick = e => { const b = e.target.closest('button'); if (b) irA(+b.dataset.p, true); };
  $('#rev-num').onfocus = e => e.target.select();
  $('#rev-num').onchange = e => { const n = parseInt(e.target.value, 10); if (n) irA(n, true); pintar(); e.target.blur(); };
  $('#rev-pag').onclick = () => panel($('#rev-panel').hidden); $('#rev-cerrar').onclick = () => { panel(false); $('#rev-pag').focus({ preventScroll: true }); };
  $('#rev-q').oninput = buscarPag;
  $('#rev-minis').onclick = e => { const b = e.target.closest('button'); if (b) { irA(+b.dataset.p + 1, true); panel(false); } };
  $('#rev-zoom').onclick = () => lupa(true); $('#rev-lupa button').onclick = () => lupa(false);
  $('#rev-full').onclick = () => pantalla(!grande());
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && grande()) pantalla(false); });
  { let g; const d = $('#rev-lupa div'); // arrastrar con el mouse; con el dedo se desplaza solo
    d.onpointerdown = e => { if (e.pointerType === 'mouse') { g = [e.clientX + d.scrollLeft, e.clientY + d.scrollTop]; d.setPointerCapture(e.pointerId); } };
    d.onpointermove = e => { if (g) { d.scrollLeft = g[0] - e.clientX; d.scrollTop = g[1] - e.clientY; } }; d.onpointerup = d.onpointercancel = () => g = null; }
  addEventListener('keydown', e => {
    if ($('#v-catalogos').hidden) return;
    if (e.key === 'Escape') { if (!$('#rev-lupa').hidden) lupa(false); else if (!$('#rev-panel').hidden) panel(false); else if (grande()) pantalla(false); return; }
    if (/INPUT|SELECT/.test(document.activeElement.tagName) || !$('#rev-lupa').hidden) return;
    if (e.key === 'ArrowRight') libro.flipNext(); if (e.key === 'ArrowLeft') libro.flipPrev();
  });
  $('#revista').classList.add('lista'); act = libro.getCurrentPageIndex(); pintar();
}

window.Revista = {
  abrir(p, f) {
    alCambiar = f; if (libro) { acomodar(); if (p) irA(p, true); return; }
    if (p) act = p - 1;
    carga ??= Promise.all([traer('js/externo/page-flip.js'), traer(REVISTA.carpeta + '/datos.js')]).then(armar, () => { carga = null; $('#rev-espera').innerHTML = `No pudimos cargar la revista. <a href="${REVISTA.pdf}" target="_blank" rel="noopener">Abrila en PDF</a>`; });
  },
  salir() { if (libro) { panel(false); lupa(false); if (grande()) pantalla(false); } }
};
}
