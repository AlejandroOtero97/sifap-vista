/* Sifap: navegación, buscador, filtros y ficha de producto. Sin dependencias. */
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const llano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const slug = s => llano(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const wsp = t => 'https://wa.me/5491131615681?text=' + encodeURIComponent(t);
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TODOS = window.PRODUCTOS, POR_ID = new Map(TODOS.map(p => [p.id, p]));

const RUBROS = [
  { id: 'e', ruta: 'escolar', n: 'Escolar', bajada: 'Témperas, adhesivos, aros, etiquetas y todo lo que hace falta en el aula.', img: 'foto-escolar', pos: '50% 40%' },
  { id: 'o', ruta: 'oficina', n: 'Oficina', bajada: 'Clips, broches, binders y los insumos que no pueden faltar en el escritorio.', img: 'foto-oficina', pos: '50% 22%' },
  { id: 'a', ruta: 'arte', n: 'Arte', bajada: 'Pintura, brillantinas, pompones, cintas y materiales para manualidades.', img: 'foto-arte', pos: '50% 30%' },
  { id: 'b', ruta: 'bijou', n: 'Bijou', bajada: 'Perlas, gemas, dijes y kits para armar pulseras, collares y llaveros.', img: 'foto-llavero', pos: '50% 60%' }];
// id, nombre, color de la muestra, color del texto encima, fondo de la tarjeta
const COLORES = [
  ['rojo', 'Rojo', '#e3202f', '#fff', '#fde3e2'], ['naranja', 'Naranja', '#ff8126', '#0c2230', '#ffe9d9'], ['amarillo', 'Amarillo', '#ffd21f', '#0c2230', '#fff4c4'],
  ['verde', 'Verde', '#168f4e', '#fff', '#ddf2e2'], ['celeste', 'Celeste', '#6cc9f2', '#0c2230', '#dff2fb'], ['azul', 'Azul', '#1c4fc4', '#fff', '#e0e8fb'],
  ['violeta', 'Violeta', '#7d4cc2', '#fff', '#ece3f8'], ['rosa', 'Rosa', '#f0489b', '#0c2230', '#fde2ef'], ['marron', 'Marrón', '#8a5a37', '#fff', '#f1e7de'],
  ['negro', 'Negro', '#1b1f23', '#fff', '#e8eaec'], ['blanco', 'Blanco', '#ffffff', '#0c2230', '#eef1f3'], ['plata', 'Plata', 'linear-gradient(120deg,#9aa4ab,#eef1f3 45%,#a7b0b6)', '#0c2230', '#e9edf0'],
  ['dorado', 'Dorado', 'linear-gradient(120deg,#b98a1d,#f8dd84 45%,#c4952a)', '#0c2230', '#f8efd2'], ['fluo', 'Flúo', 'linear-gradient(135deg,#e6ff2e 33%,#ff4fb0 33% 66%,#3dff8b 66%)', '#0c2230', '#f4fbd0'],
  ['pastel', 'Pastel', 'linear-gradient(135deg,#ffc9de 33%,#c5e8ff 33% 66%,#d5f5cd 66%)', '#0c2230', '#f7e9f5'], ['surtido', 'Surtido', 'conic-gradient(#e3202f,#ffd21f,#168f4e,#6cc9f2,#7d4cc2,#e3202f)', '#0c2230', '']];
const COL = Object.fromEntries(COLORES.map(c => [c[0], c]));
const FAMILIAS = [...new Set(TODOS.map(p => p.f))].sort((a, b) => a.localeCompare(b, 'es'));

/* ---------- Tarjetas ---------- */
const marcar = (t, ps) => {
  if (!ps.length) return esc(t);
  const l = llano(t); if (l.length !== t.length) return esc(t);
  const on = new Uint8Array(t.length);
  for (const w of ps) { const i = l.search(new RegExp('(^|[^a-z0-9])' + w)); if (i > -1) { const a = l.indexOf(w, i); on.fill(1, a, a + w.length); } }
  let h = '', m = 0; for (let i = 0; i < t.length; i++) { if (on[i] !== m) { h += m ? '</mark>' : '<mark>'; m = on[i]; } h += esc(t[i]); } return h + (m ? '</mark>' : '');
};
const foto = (p, prisa) => `<span class="foto${p.foto ? ' llena' : ''}"><img src="img/p/${p.id}.webp" alt="" width="800" height="800" ${prisa ? '' : 'loading="lazy"'} decoding="async"></span>`;
const tarjeta = (p, ps = []) => `<a class="prod" href="#producto-${p.id}" data-id="${p.id}">${foto(p)}<span class="txt">${p.nu ? '<span class="nuevo">Nuevo</span>' : ''}<span class="nom">${marcar(p.n, ps)}</span><span class="fam">${esc(p.f)}</span></span></a>`;

/* ---------- Buscador ---------- */
const SINONIMOS = { plasticola: 'adhesivo vinilico', boligoma: 'adhesivo', voligoma: 'adhesivo', pegamento: 'adhesivo', goma: 'goma', cola: 'adhesivo', chinchetas: 'chinches', gomitas: 'bandas elasticas', elastico: 'elastica', bijouterie: 'bijou', biju: 'bijou', bijuteria: 'bijou', glitter: 'brillantina', purpurina: 'brillantina', mostacillas: 'bijou', cuentas: 'bijou', lienzo: 'bastidor', stickers: 'sifapicons', iman: 'iman', ganchitos: 'clips', carpeta: 'aros', cutter: 'cutter', sacaganchos: 'saca broches', listones: 'cinta', liston: 'cinta', pinza: 'binder' };
const num = s => s.replace(/\bn\s*[º°]\s*(?=\d)/g, 'n'); // "Nº 8", "n°8" y "n8" son lo mismo
const raiz = w => w.length > 4 ? w.replace(/(?<=[^aeiou])es$|s$/, '') : w;
for (const p of TODOS) { p._n = ' ' + num(llano(p.n)).replace(/[^a-z0-9.,]+/g, ' '); p._t = ' ' + num(llano([p.n, p.f, p.ean, p.d, ...p.s.map(x => x.join(' '))].join(' '))).replace(/[^a-z0-9.,]+/g, ' '); }
const VOCAB = [...new Set(TODOS.flatMap(p => llano(p.n + ' ' + p.f).match(/[a-z]{4,}/g) || []))].map(raiz);
const distancia = (a, b) => { // Levenshtein corto, para errores de tipeo
  if (Math.abs(a.length - b.length) > 2) return 9;
  let f = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { let d = f[0]; f[0] = i; for (let j = 1; j <= b.length; j++) { const t = f[j]; f[j] = Math.min(f[j] + 1, f[j - 1] + 1, d + (a[i - 1] !== b[j - 1])); d = t; } }
  return f[b.length];
};
const palabras = q => (num(llano(q)).match(/[a-z0-9]+/g) || []).flatMap(w => (SINONIMOS[w] || w).split(' ')).map(raiz).filter(w => !['de', 'para', 'con', 'el', 'la', 'los', 'las', 'y'].includes(w));
const puntos = (p, ps) => { let s = 0; for (const w of ps) { if (p._n.includes(' ' + w)) s += 10; else if (p._n.includes(w) && w.length > 2) s += 6; else if (p._t.includes(' ' + w)) s += 3; else if (w.length > 3 && p._t.includes(w)) s += 1; else return 0; } return s; };
function buscar(q) {
  let ps = palabras(q); if (!ps.length) return null;
  const correr = () => new Map(TODOS.map(p => [p.id, puntos(p, ps)]).filter(x => x[1]));
  let r = correr(), corregido = '';
  if (!r.size) {
    ps = ps.map(w => { if (w.length < 4 || /\d/.test(w) || VOCAB.includes(w)) return w; let m = w, d = w.length > 6 ? 3 : 2; for (const v of VOCAB) { const x = distancia(w, v); if (x < d) { d = x; m = v; } } return m; });
    r = correr(); if (r.size) corregido = ps.join(' ');
  }
  return { r, ps, corregido };
}

/* ---------- Estado del catálogo ---------- */
const PAGINA = 24;
const limpio = () => ({ q: '', r: '', f: [], c: [], nu: false, de: false, orden: 'rel', n: PAGINA });
let E = limpio(), rutaCat = '', altura = 0, resultado = [], vista = '';
const guardar = () => { try { sessionStorage.sifap = JSON.stringify({ E, rutaCat }); } catch {} };

function filtrar(b, salvo = '') {
  return TODOS.filter(p => (!b || b.r.has(p.id)) && (salvo === 'r' || !E.r || p.r.includes(E.r)) && (salvo === 'f' || !E.f.length || E.f.includes(p.f))
    && (salvo === 'c' || !E.c.length || E.c.some(c => p.c.includes(c))) && (salvo === 'nu' || !E.nu || p.nu) && (salvo === 'de' || !E.de || p.de));
}
const contar = (l, k) => { const m = {}; for (const p of l) for (const v of [].concat(k(p))) m[v] = (m[v] || 0) + 1; return m; };

function dibujar() {
  const b = buscar(E.q), ps = b ? b.ps : [];
  resultado = filtrar(b);
  const pos = new Map(TODOS.map((p, i) => [p.id, i]));
  if (E.orden === 'az') resultado.sort((x, y) => x.n.localeCompare(y.n, 'es', { numeric: true }));
  else if (E.orden === 'nuevo') resultado.sort((x, y) => (y.nu || 0) - (x.nu || 0) || y.id - x.id);
  else resultado.sort((x, y) => (b ? b.r.get(y.id) - b.r.get(x.id) : 0) || RANGO.get(x.id) - RANGO.get(y.id) || pos.get(x.id) - pos.get(y.id));

  const r = RUBROS.find(x => x.id === E.r), una = E.f.length === 1 ? E.f[0] : '';
  $('#cat-titulo').textContent = una || (E.nu && !r ? 'Novedades' : E.de && !r ? 'Productos destacados' : r ? r.n : E.c.length === 1 && !E.f.length ? 'Todo en ' + COL[E.c[0]][1].toLowerCase() : 'Todos los productos');
  $('#cat-bajada').textContent = una ? '' : E.nu && !r ? 'Lo último que sumamos al catálogo.' : r ? r.bajada : 'Más de 500 artículos de librería, arte, oficina y bijou.';
  $('#cat-migas').innerHTML = `<a href="#inicio">Inicio</a> / ${una || r || E.nu || E.de || E.c.length ? '<a href="#productos" data-todo>Productos</a> /' : ''}`;
  const cr = contar(filtrar(b, 'r'), p => [...p.r]), cf = contar(filtrar(b, 'f'), p => p.f), cc = contar(filtrar(b, 'c'), p => p.c);
  const op = (at, v, n, on, k) => `<button class="op" role="checkbox" data-${at}="${esc(v)}" aria-checked="${on}"><i></i>${esc(n)}<small>${k}</small></button>`;
  const foco = document.activeElement?.closest?.('#f-cuerpo button'), clave = foco && [...foco.attributes].find(a => a.name.startsWith('data-'));
  $('#g-r').innerHTML = RUBROS.map(x => op('r', x.id, x.n, E.r === x.id, cr[x.id] || 0)).join('');
  $('#g-c').innerHTML = COLORES.map(c => `<button role="checkbox" data-c="${c[0]}" aria-checked="${E.c.includes(c[0])}" aria-label="${c[1]}" ${cc[c[0]] || E.c.includes(c[0]) ? '' : 'disabled'} title="${c[1]}: ${cc[c[0]] || 0}"><i style="--k:${c[2]}"></i></button>`).join('');
  $('#g-f').innerHTML = FAMILIAS.filter(f => cf[f] || E.f.includes(f)).map(f => op('f', f, f, E.f.includes(f), cf[f] || 0)).join('');
  $('#g-x').innerHTML = op('nu', 1, 'Novedades', E.nu, filtrar(b, 'nu').filter(p => p.nu).length) + op('de', 1, 'Destacados', E.de, filtrar(b, 'de').filter(p => p.de).length);
  if (clave) $$(`#f-cuerpo [${clave.name}]`).find(x => x.getAttribute(clave.name) === clave.value)?.focus({ preventScroll: true });

  const chips = [...(E.q ? [['q', '', `“${E.q}”`]] : []), ...(r ? [['r', r.id, r.n]] : []), ...E.f.map(f => ['f', f, f]), ...E.c.map(c => ['c', c, COL[c][1]]), ...(E.nu ? [['nu', 1, 'Novedades']] : []), ...(E.de ? [['de', 1, 'Destacados']] : [])];
  $('#activos').innerHTML = chips.map(([k, v, n]) => `<button class="chip" data-quitar="${k}" data-v="${esc(v)}" aria-label="Quitar ${esc(n)}">${esc(n)}<svg><use href="#i-x"/></svg></button>`).join('');
  const nf = !!E.r + E.f.length + E.c.length + E.nu + E.de; $('#n-filtros').hidden = !nf; $('#n-filtros').textContent = nf;
  const total = resultado.length, txt = `${total} ${total === 1 ? 'producto' : 'productos'}`;
  $('#cuenta').textContent = b?.corregido ? `${txt} para “${b.corregido}”` : txt;
  $('#ver-resultados').textContent = `Ver ${txt}`;
  if ($('#q') !== document.activeElement) $('#q').value = E.q;
  $('#orden').value = E.orden;
  $('#vacio').hidden = total > 0; $('#wsp-vacio').href = wsp(`¡Hola, equipo de SIFAP! Estoy buscando: ${E.q || 'un producto'}. ¿Lo tienen?`);
  const fuera = !total && b ? b.r.size : 0;
  $('#vacio h2').textContent = fuera ? `No hay “${E.q}” con esos filtros` : 'No encontramos ese producto';
  $('#vacio p').textContent = fuera ? 'Pero sí en el resto del catálogo.' : 'Probá con otra palabra, o consultanos y te ayudamos a encontrarlo.';
  $('#en-todo').hidden = !fuera; $('#en-todo').textContent = `Ver ${fuera} en todo el catálogo`; $('#vacio [data-limpiar]').hidden = !!fuera;
  $('#grilla').innerHTML = resultado.slice(0, E.n).map(p => tarjeta(p, ps)).join('');
  $('#mas-prod').hidden = E.n >= total;
  guardar();
}
function sumar() {
  if (E.n >= resultado.length) return;
  const ps = E.q ? buscar(E.q)?.ps || [] : [];
  $('#grilla').insertAdjacentHTML('beforeend', resultado.slice(E.n, E.n + PAGINA).map(p => tarjeta(p, ps)).join(''));
  E.n += PAGINA; $('#mas-prod').hidden = E.n >= resultado.length; guardar();
}
// Orden recomendado: primero nuevos y destacados, intercalando familias para que se vea la variedad
const RANGO = new Map();
{ const g = {}; for (const p of [...TODOS].sort((a, b) => ((b.nu || 0) * 2 + (b.de || 0)) - ((a.nu || 0) * 2 + (a.de || 0)) || (a.foto || 0) - (b.foto || 0) || b.id - a.id)) { const k = g[p.f] = (g[p.f] || 0) + 1; RANGO.set(p.id, k * 10 + (p.foto ? 25 : 0) - (p.nu ? 4 : 0) - (p.de ? 2 : 0)); } }

// Un cambio a mano deja de corresponder al link de la portada, así que la dirección vuelve a #productos
function cambio(f, arriba = true) {
  f(); E.n = PAGINA; dibujar();
  if (location.hash !== '#productos' && vista === 'productos') { history.replaceState(null, '', '#productos'); rutaCat = 'productos'; guardar(); }
  if (arriba) { const y = $('.barra').offsetTop - $('.top').offsetHeight; if (scrollY > y) scrollTo(0, y); }
}
const alternar = (l, v) => l.includes(v) ? l.filter(x => x !== v) : [...l, v];

/* ---------- Ficha ---------- */
function barras(ean) { // código de barras EAN-13
  if (!/^\d{13}$/.test(ean) || [...ean].reduce((s, d, i) => s + d * (i % 2 ? 3 : 1), 0) % 10) return '';
  const L = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'], P = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'][ean[0]];
  const inv = s => s.replace(/./g, c => 1 - c);
  let s = '101'; for (let i = 0; i < 6; i++) { const l = L[ean[i + 1]]; s += P[i] === 'L' ? l : [...inv(l)].reverse().join(''); } s += '01010'; for (let i = 7; i < 13; i++) s += inv(L[ean[i]]); s += '101';
  return `<svg class="cb" viewBox="0 0 95 34" preserveAspectRatio="none" aria-hidden="true">${[...s].map((c, i) => +c ? `<rect x="${i}" width="1.02" height="34"/>` : '').join('')}</svg>`;
}
// Copia al portapapeles; si el navegador no deja usar la forma moderna, prueba con la clásica
const copiar = t => (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).catch(() => { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); if (!ok) throw 0; });
// Los links para compartir. Si la página se abrió con doble clic, apuntan a la web de Sifap.
// En una carpeta de prueba (cualquiera que no sea la raíz del dominio) le pide a Google que no la muestre
if (location.protocol !== 'file:' && location.pathname.replace('index.html', '') !== '/') document.head.insertAdjacentHTML('beforeend', '<meta name="robots" content="noindex, nofollow">');
const base = () => location.protocol === 'file:' ? 'https://www.sifap.com.ar/' : location.href.split('#')[0];
const enlace = p => base() + '#producto-' + p.id;
function ficha(p) {
  const base = llano(p.n).match(/[a-z]{3,}/g) || [];
  const parecidos = TODOS.filter(x => x.f === p.f && x !== p).map(x => [x, base.filter(w => x._n.includes(w)).length]).sort((a, b) => b[1] - a[1]).slice(0, 12).map(x => x[0]);
  const msj = `¡Hola, equipo de SIFAP! Quiero consultar por este producto: ${p.n}${p.ean ? ` (EAN ${p.ean})` : ''}.`;
  $('#v-producto').innerHTML = `<article class="ficha">
    <p class="migas"><button id="volver"><svg><use href="#i-izq"/></svg>Volver ${desdeRev ? 'a la revista' : 'a productos'}</button></p>
    ${foto(p, 1).replace('alt=""', `alt="${esc(p.n)}"`)}
    <div>${p.nu ? '<span class="nuevo">Nuevo</span>' : ''}
      <p class="migas"><a href="#familia-${slug(p.f)}">${esc(p.f)}</a></p>
      <h1>${esc(p.n)}</h1>${p.d ? `<p class="desc">${esc(p.d)}</p>` : ''}
      ${p.s.length ? `<dl class="datos">${p.s.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>` : '<br>'}
      <p class="botones"><a class="btn cel" href="${esc(wsp(msj))}" target="_blank" rel="noopener"><svg><use href="#i-wsp"/></svg>Consultar por WhatsApp</a><a class="btn linea" href="https://clientes.sifap.com.ar/" target="_blank" rel="noopener">Ver precio en el portal</a></p>
      <div class="comp"><span>Compartir</span><a class="ico" id="comp-wsp" target="_blank" rel="noopener" aria-label="Compartir por WhatsApp" href="https://wa.me/?text=${encodeURIComponent(p.n + ' de Sifap: ' + enlace(p))}"><svg><use href="#i-wsp"/></svg></a><button class="ico" id="comp-link" data-link="${esc(enlace(p))}" aria-label="Copiar el link"><svg><use href="#i-link"/></svg></button>${navigator.share ? `<button class="ico" id="comp-mas" data-n="${esc(p.n)}" data-link="${esc(enlace(p))}" aria-label="Más opciones para compartir"><svg><use href="#i-comp"/></svg></button>` : ''}<small id="comp-ok" role="status"></small></div>
      ${p.ean ? `<div class="ean">${barras(p.ean)}<span>Código EAN<br><span class="nums">${esc(p.ean)}</span></span><button class="btn linea" id="copiar" data-ean="${esc(p.ean)}"><svg><use href="#i-copiar"/></svg><span>Copiar</span></button></div>` : ''}
    </div></article>
    ${parecidos.length ? `<section class="destac"><div class="cab"><h2>Más de ${esc(p.f.toLowerCase())}</h2><a href="#familia-${slug(p.f)}">Ver todo</a></div><div class="riel-caja"><div class="riel" tabindex="0" aria-label="Productos parecidos">${parecidos.map(x => tarjeta(x)).join('')}</div><button class="ico fl izq" data-mover="-1" aria-label="Anteriores"><svg><use href="#i-izq"/></svg></button><button class="ico fl der" data-mover="1" aria-label="Siguientes"><svg><use href="#i-der"/></svg></button></div></section>` : ''}`;
}

/* ---------- Rutas ---------- */
function presets(h) {
  const r = RUBROS.find(x => x.ruta === h); if (r) return { r: r.id };
  if (h === 'productos') return {};
  if (h === 'nuevos') return { nu: true, orden: 'nuevo' };
  if (h === 'destacados') return { de: true };
  if (h.startsWith('color-') && Object.hasOwn(COL, h.slice(6))) return { c: [h.slice(6)] };
  if (h.startsWith('familia-')) { const f = FAMILIAS.find(f => slug(f) === h.slice(8)); if (f) return { f: [f] }; }
}
function mostrar(v) { for (const x of $$('.vista')) x.hidden = x.id !== 'v-' + v; vista = v; }
function ir(primera) {
  const h = location.hash.slice(1) || 'inicio', antes = vista, id = h.startsWith('producto-') ? +h.slice(9) : 0, pre = presets(h);
  if (antes === 'productos') altura = scrollY;
  cerrarMenu(); cerrarFiltros();
  if (h === 'contacto') { if (!antes) mostrar('inicio'); marcarNav('contacto'); requestAnimationFrame(() => $('#pie').scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' })); return; }
  const rev = /^catalogos(?:-(\d+))?$/.exec(h);
  let y = 0, clic;
  const pinta = () => {
    if (id && POR_ID.has(id)) { ficha(POR_ID.get(id)); mostrar('producto'); }
    else if (pre) {
      const vuelve = antes === 'producto' && h === rutaCat;
      mostrar('productos');
      if (!vuelve && !(primera && h === rutaCat)) { E = { ...limpio(), ...pre }; rutaCat = h; if (pendiente) { E.q = pendiente; pendiente = ''; } $('#q').value = E.q; }
      dibujar(); if (vuelve) y = altura;
    } else mostrar(rev ? 'catalogos' : h === 'empresa' ? h : h === 'taller' || h.startsWith('muneco-') ? 'taller' : 'inicio');
    if (rev) Revista.abrir(+rev[1] || 0, hojeo); else window.Revista?.salir();
    if (vista === 'taller') Taller.abrir(h.startsWith('muneco-') ? h.slice(7) : '');
    if (clic) clic.style.viewTransitionName = '';
    scrollTo({ top: y, behavior: 'instant' });
    if (!primera) $('#main').focus({ preventScroll: true });
    document.title = (id && POR_ID.get(id)?.n || (vista === 'productos' ? $('#cat-titulo').textContent : { catalogos: 'Catálogos', empresa: 'Empresa', taller: 'El taller' }[vista])) ? `${id && POR_ID.get(id)?.n || (vista === 'productos' ? $('#cat-titulo').textContent : { catalogos: 'Catálogos', empresa: 'Empresa', taller: 'El taller' }[vista])} | Sifap` : 'Sifap web nueva';
    marcarNav(rev ? 'catalogos' : vista === 'taller' ? 'taller' : h); document.body.dataset.v = vista; document.body.classList.remove('buscando'); ponerPistas();
  };
  if (!primera && !quieto && document.startViewTransition && !document.hidden) {
    if (id && ultimoClic?.isConnected) { clic = ultimoClic; clic.style.viewTransitionName = 'prod'; }
    ultimoClic = null; const t = document.startViewTransition(pinta); t.ready.catch(() => {}); t.finished.catch(() => {});
  } else pinta();
}
let ultimoClic = null, pendiente = '';
const marcarNav = h => $$('#menu .g > a').forEach(a => a.hash === '#' + h ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));

/* ---------- Menú y filtros en el celular ---------- */
const cerrarMenu = () => { $('#menu').classList.remove('abierto'); $('#abrir-menu').setAttribute('aria-expanded', 'false'); };
function cerrarFiltros() { if (!$('#filtros').classList.contains('abierto')) return; $('#filtros').classList.remove('abierto'); $('#telon').hidden = true; document.body.classList.remove('quieto'); $('#abrir-filtros').focus({ preventScroll: true }); }
$('#abrir-menu').onclick = e => { const a = $('#menu').classList.toggle('abierto'); e.currentTarget.setAttribute('aria-expanded', a); };
$('#abrir-filtros').onclick = () => { $('#filtros').classList.add('abierto'); $('#telon').hidden = false; document.body.classList.add('quieto'); $('#cerrar-filtros').focus({ preventScroll: true }); };
for (const s of ['#cerrar-filtros', '#telon', '#ver-resultados']) $(s).onclick = cerrarFiltros;
$('#abrir-busqueda').onclick = () => { document.body.classList.add('buscando'); scrollTo({ top: 0, behavior: 'instant' }); $('#q').focus(); };
$('#cerrar-aviso').onclick = () => { $('#aviso').hidden = true; try { localStorage.aviso = 'dic26'; } catch {} };
try { $('#aviso').hidden = localStorage.aviso === 'dic26'; } catch {}

/* ---------- Menú con desplegables ---------- */
const famDe = id => { const m = {}; for (const p of TODOS) if (p.r.includes(id)) m[p.f] = (m[p.f] || 0) + 1; return Object.keys(m).filter(f => m[f] > 2).sort((a, b) => m[b] - m[a]).slice(0, 12).sort((a, b) => a.localeCompare(b, 'es')); };
$('#menu').innerHTML = `<div class="g"><a href="#nuevos">Novedades</a></div>` + RUBROS.map(r => `<div class="g"><a href="#${r.ruta}">${r.n}</a><button class="ico" aria-label="Ver tipos de ${r.n.toLowerCase()}" aria-expanded="false"><svg><use href="#i-abajo"/></svg></button><div class="panel"><div><p>${r.n}</p><ul>${famDe(r.id).map(f => `<li><a href="#familia-${slug(f)}">${f}</a></li>`).join('')}</ul><a class="todo" href="#${r.ruta}">Ver todo ${r.n.toLowerCase()}</a></div><img src="img/marca/${r.img}.webp" alt="" loading="lazy" style="object-position:${r.pos}"></div></div>`).join('')
  + `<div class="g"><a href="#catalogos">Catálogos</a></div><div class="g oro"><a href="#taller">El taller<i class="globo">Nuevo</i><span class="estrellas" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></a></div><div class="g"><a href="#empresa">Empresa</a></div><div class="g solo"><a href="https://clientes.sifap.com.ar/" target="_blank" rel="noopener">Portal clientes</a></div><div class="g solo"><button class="prueba" data-prueba>Test pantalla de carga</button></div><div class="g solo"><div class="redes" data-redes></div></div>`;
// Redes: van arriba, en el menú del celular y en el pie
const REDES = [['Facebook', 'https://www.facebook.com/SifapArgentina'], ['YouTube', 'https://www.youtube.com/channel/UCmLhmV9EVlHPyrdpNQeRlSA'], ['Instagram', 'https://www.instagram.com/sifap.argentina/'], ['TikTok', 'https://www.tiktok.com/@sifapargentina']];
$$('[data-redes]').forEach(e => e.innerHTML = REDES.map(([n, u]) => `<a class="${n.toLowerCase()}" href="${u}" target="_blank" rel="noopener" aria-label="${n}" title="${n}"><svg><use href="#i-${n.toLowerCase()}"/></svg><span>${n}</span></a>`).join(''));
// PRUEBA: repite la pantalla de carga. Borrar antes de publicar (esta línea, los dos botones "data-prueba" y .prueba en el CSS)
$$('[data-prueba]').forEach(b => b.onclick = () => { cerrarMenu(); verEntrada(); });
$('#menu').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { const a = b.parentElement.classList.toggle('ver'); b.setAttribute('aria-expanded', a); } if (e.target.closest('a')) { cerrarMenu(); $('#menu').classList.add('cerrado'); setTimeout(() => $('#menu').classList.remove('cerrado'), 500); } });

/* ---------- Portada ---------- */
// Carrusel: los últimos productos subidos, del más nuevo al más viejo.
// tipo "estudio": productos recortados sobre un fondo. tipo "foto": foto real a la derecha y el producto al lado.
const HERO = [
  { t: '¿Querés ser cliente?', p: 'Sumá Sifap a tu librería. Mirá los precios y hacé tu pedido mayorista online, las 24 horas.', b: 'Ir al portal', h: 'https://clientes.sifap.com.ar/', c: 'socio', e: 'cliente',
    b2: 'Escribinos', h2: wsp('¡Hola, equipo de SIFAP! Tengo un comercio y quiero ser cliente. ¿Qué necesito para empezar?') },
  { t: 'Limpia pipas en tres versiones', p: 'Pastel, degradé y dúo metalizado.', b: 'Ver limpia pipas', h: '#familia-limpia-pipas', c: 'cielo', e: 'hero-limpia' },
  { t: 'Kits de pompones', p: 'Pastel, flúo y clásico, con 45 pompones cada uno.', b: 'Ver pompones', h: '#familia-pompones', c: 'durazno', e: 'hero-pompones' },
  { t: 'Palitos color pastel', p: '50 palitos de helado para armar lo que se te ocurra.', b: 'Ver producto', h: '#producto-787', c: 'mesa', foto: 'foto-palitos', n: [787] },
  { t: 'Ojitos expresivos', p: 'Dale vida a tus creaciones.', b: 'Ver producto', h: '#producto-786', c: 'noche', n: [786] },
  { t: 'Charm mix', p: 'Mini figuras de resina para pulseras, llaveros y más.', b: 'Ver producto', h: '#producto-783', c: 'lila', e: 'hero-charm' }];
const afuera = h => h[0] === '#' ? '' : ' target="_blank" rel="noopener"';
// Cada lámina baja sus fotos recién cuando le toca (carga): la portada abre con una sola
const difiere = (h, i) => i ? h.replace(/<(img|source)([^>]*?) (src|srcset)=/g, '<$1$2 data-$3=') : h;
const carga = i => $$('.lam')[i % HERO.length].querySelectorAll('[data-src],[data-srcset]').forEach(e => { for (const a of ['srcset', 'src']) if (e.dataset[a]) { e[a] = e.dataset[a]; e.removeAttribute('data-' + a); } });
$('#laminas').innerHTML = HERO.map((s, i) => difiere(`<article class="lam ${s.c}" aria-hidden="${!!i}">${s.foto ? `<img class="fondo" src="img/marca/${s.foto}.webp" alt="">` : ''}<div class="objs ${s.e ? 'compo' : 'n1'}">${s.e ? `<picture><source media="(max-width:760px)" srcset="img/marca/${s.e}-m.webp"><img src="img/marca/${s.e}.webp" alt=""${i ? '' : ' fetchpriority="high"'}></picture>` : ''}${s.c === 'socio' ? '<img class="sello" src="img/marca/portal-grande.webp" alt="">' : ''}${s.c === 'noche' ? '<i class="ojo"></i><i class="ojo"></i>' : ''}${(s.n || []).map(n => `<img src="img/marca/n-${n}.webp" alt="" loading="lazy">`).join('')}</div><div class="dice"><h2>${s.t}</h2><p>${s.p}</p><p class="botones"><a class="btn cel" href="${s.h}"${afuera(s.h)}>${s.b}</a>${s.b2 ? `<a class="btn borde" href="${esc(s.h2)}"${afuera(s.h2)}>${s.b2}</a>` : ''}</p></div></article>`, i)).join('');
$('#puntos').innerHTML = HERO.map((s, i) => `<button data-lam="${i}" aria-label="${esc(s.t)}"></button>`).join('');
let lam = 0, corre = !quieto, encima = false;
function lamina(i) {
  lam = (i + HERO.length) % HERO.length; carga(lam); if (document.readyState === 'complete') carga(lam + 1);
  $$('.lam').forEach((x, k) => { x.classList.toggle('on', k === lam); x.setAttribute('aria-hidden', k !== lam); x.inert = k !== lam; });
  $$('#puntos button').forEach((x, k) => x.setAttribute('aria-current', k === lam));
  $('#hero').dataset.c = HERO[lam].c;
}
const pausa = v => { corre = v; $('#pausa').setAttribute('aria-label', v ? 'Pausar' : 'Reproducir'); $('#pausa use').setAttribute('href', v ? '#i-pausa' : '#i-play'); };
$('#pausa').onclick = () => { pausa(!corre); if (corre) { encima = false; $('#pausa').blur(); lamina(lam + 1); } };
$('#hero').addEventListener('click', e => { const b = e.target.closest('[data-lam],[data-paso]'); if (b) { pausa(false); lamina(b.dataset.lam ? +b.dataset.lam : lam + +b.dataset.paso); } });
$('#hero').onpointerenter = e => encima = e.pointerType === 'mouse'; $('#hero').onpointerleave = () => encima = false;
{ let x0; const s = $('#hero'); s.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true }); s.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 45) { pausa(false); lamina(lam - Math.sign(d)); } }); }
// Los ojos de la lámina de ojitos siguen al mouse
if (!quieto) $('#hero').addEventListener('pointermove', e => $('#hero').dataset.c === 'noche' && $$('.ojo').forEach(o => {
  const r = o.getBoundingClientRect(), x = e.clientX - r.x - r.width / 2, y = e.clientY - r.y - r.height / 2, k = Math.min(1, Math.hypot(x, y) / 160), g = Math.atan2(y, x);
  o.style.setProperty('--x', Math.cos(g) * k * 38 + '%'); o.style.setProperty('--y', Math.sin(g) * k * 38 + '%');
}));
addEventListener('load', () => setTimeout(() => carga(lam + 1), 1500));
// Primero la foto del carrusel; las demás bajan cuando esa llegó, si la persona se mueve o a los 4 segundos
{ const ya = () => document.body.classList.remove('espera'), f = $('.lam picture img');
  if (f.complete || (location.hash.slice(1) || 'inicio') !== 'inicio') ya(); else { f.onload = f.onerror = ya; setTimeout(ya, 4000); for (const e of ['scroll', 'hashchange']) addEventListener(e, ya, { once: true, passive: true }); } }
setInterval(() => { if (corre && !encima && vista === 'inicio' && !document.hidden && scrollY < 500 && !$('#hero').contains(document.activeElement)) lamina(lam + 1); }, 5500);

$('#atajos').innerHTML = [['Novedades', '#nuevos', 'foto-palitos', '20% 50%'], ...RUBROS.map(r => [r.n, '#' + r.ruta, r.img, r.pos]), ['Témpera sólida', '#familia-temperas', 'foto-temperas', '50% 50%'], ['Cintas de tela', '#familia-cintas-de-tela', 'cintas', '50% 12%'], ['Pompones', '#familia-pompones', 'foto-manos', '55% 55%']]
  .map(a => `<a href="${a[1]}"><img src="img/marca/${a[2]}.webp" alt="" style="object-position:${a[3]}"><span>${a[0]}</span></a>`).join('');
$('#tarjetas').innerHTML = [['Aprender jugando', 'Útiles para el aula', '#escolar', 'foto-escolar', '45% 40%'], ['Trabajar en orden', 'Insumos de oficina', '#oficina', 'foto-oficina', '50% 20%'], ['Pintar sin límites', 'Témperas y acuarelas', '#arte', 'foto-arte', '40% 30%'], ['Crear algo propio', 'Perlas, dijes y kits', '#bijou', 'foto-perlas', '50% 60%']]
  .map(a => `<a href="${a[2]}"><img src="img/marca/${a[3]}.webp" alt="" loading="lazy" style="object-position:${a[4]}"><span><b>${a[0]}</b>${a[1]}</span></a>`).join('');
Taller.iniciar({ POR_ID, tarjeta, esc, base, copiar });
// Cajón: 8 productos al azar, de familias distintas y sin repetir hasta que hayan salido casi todos
let salidos = new Set();
function revolver() {
  if (TODOS.length - salidos.size < 100) salidos = new Set();
  const l = TODOS.filter(p => !salidos.has(p.id)), fam = new Set(), mano = [];
  while (mano.length < 8 && l.length) {
    const [p] = l.splice(Math.random() * l.length | 0, 1);
    if (!fam.has(p.f)) { fam.add(p.f); salidos.add(p.id); mano.push(p); }
  }
  $('#cajon').innerHTML = mano.map(p => tarjeta(p)).join('');
}
revolver();
$('#revolver').onclick = () => {
  revolver();
  if (!quieto) $$('#cajon .prod').forEach((x, i) => x.animate([{ opacity: 0, transform: `translateY(26px) rotate(${i % 2 ? 4 : -4}deg)` }, { opacity: 1, transform: 'none' }], { duration: 380, delay: i * 45, easing: 'cubic-bezier(.2,1.3,.4,1)', fill: 'backwards' }));
};
for (const id of ['#wsp-pie', '#wsp-flota']) $(id).href = wsp('¡Hola, equipo de SIFAP! Vine desde su sitio web y me gustaría realizar una consulta. ¿Me podrían asesorar?');
const oMas = new IntersectionObserver(([e]) => { if (e.isIntersecting && vista === 'productos') sumar(); }, { rootMargin: '700px' }); oMas.observe($('#mas-prod'));

// Revista: al pasar de página se actualiza la dirección (para compartirla) y los productos de abajo
function hojeo(pag, ids) {
  if (vista !== 'catalogos') return;
  history.replaceState(null, '', pag > 1 ? '#catalogos-' + pag : '#catalogos');
  const l = ids.map(i => POR_ID.get(i)).filter(Boolean), s = $('#rev-prods');
  s.hidden = !l.length; s.querySelector('.riel').innerHTML = l.map(p => tarjeta(p)).join(''); s.querySelector('.riel').scrollLeft = 0; ponerPistas();
}
const PDF = [['Noviembre 2026', 'Catalogo2026_Noviembre'], ['Septiembre 2026', 'Catalogo2026_Septiembre'], ['Junio y julio 2026', 'Catalogo2026_Junio_Julio'], ['Enero y febrero 2026', 'Catalogo2026_Enero_Febrero'], ['Octubre 2025', 'Catalogo2025_Octubre'], ['Junio y julio 2025', 'Catalogo2025_Junio_Julio'], ['Abril y mayo 2025', 'Catalogo2025_Abril_Mayo'], ['Enero y febrero 2025', 'SIFAP_catalogo2025_Enero_Febrero'], ['Mayo y junio 2024', 'SIFAP_catalogo2024_mayo_junio'], ['Noviembre 2023', 'SIFAP_catalogo2023_Noviembre'], ['Septiembre 2023', 'SIFAP_catalogo2023_Septiembre'], ['Agosto 2023', 'SIFAP_catalogo2023_Agosto']];
$('#pdfs').innerHTML = PDF.map(p => `<a href="https://www.sifap.com.ar/${p[1]}.pdf" target="_blank" rel="noopener">${p[0]}<span>PDF</span></a>`).join('');

// Todo lo que se desliza hacia el costado muestra una barrita, y la primera vez también la palabra
const pistas = new WeakSet(), alto = new ResizeObserver(l => l.forEach(e => e.target._pista?.()));
function pista(el) {
  if (pistas.has(el)) return; pistas.add(el);
  const d = document.createElement('div'); d.className = 'pista'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = '<i><b></b></i><span>Deslizá<svg><use href="#i-der"/></svg></span>';
  (el.closest('.riel-caja') || el).after(d);
  const b = d.querySelector('b');
  el._pista = () => { const t = el.scrollWidth, v = el.clientWidth, m = t - v; d.hidden = m < 8; if (d.hidden) return; b.style.width = v / t * 100 + '%'; b.style.left = el.scrollLeft / t * 100 + '%'; if (el.scrollLeft > 30) d.classList.add('ya'); };
  el.addEventListener('scroll', el._pista, { passive: true }); alto.observe(el); el._pista();
}
const ponerPistas = () => $$('.riel, .tarjetas, .atajos, .rev-secc, .t-mats').forEach(e => { pista(e); e._pista(); });

/* ---------- Eventos ---------- */
$('#f-cuerpo').onclick = e => {
  const d = e.target.closest('button')?.dataset; if (!d) return;
  if (d.limpiar !== undefined) return; cambio(() => { if (d.r) E.r = E.r === d.r ? '' : d.r; if (d.nu) E.nu = !E.nu; if (d.de) E.de = !E.de; if (d.c) E.c = alternar(E.c, d.c); if (d.f) E.f = alternar(E.f, d.f); }, !$('#filtros').classList.contains('abierto'));
};
$('#activos').onclick = e => { const d = e.target.closest('button')?.dataset; if (d) cambio(() => { if (d.quitar === 'q') { E.q = ''; $('#q').value = ''; } else if (d.quitar === 'f' || d.quitar === 'c') E[d.quitar] = E[d.quitar].filter(x => x !== d.v); else E[d.quitar] = d.quitar === 'r' ? '' : false; }); };
$('#orden').onchange = e => cambio(() => E.orden = e.target.value);
$('#mas-prod').onclick = sumar;
$('#en-todo').onclick = () => cambio(() => E = { ...limpio(), q: E.q });
// Buscador: en el catálogo filtra mientras escribís; en el resto del sitio sugiere productos
const cerrarSug = () => { $('#sugiere').hidden = true; };
function sugerir() {
  const q = $('#q').value.trim(), b = q.length > 1 && buscar(q); if (!b) return cerrarSug();
  const l = TODOS.filter(p => b.r.has(p.id)).sort((x, y) => b.r.get(y.id) - b.r.get(x.id) || (y.nu || 0) - (x.nu || 0));
  $('#sugiere').innerHTML = l.slice(0, 6).map(p => `<a href="#producto-${p.id}">${foto(p, 1)}<span>${marcar(p.n, b.ps)}</span></a>`).join('') + (l.length ? `<button class="todo">Ver ${l.length === 1 ? 'el resultado' : `los ${l.length} resultados`}</button>` : `<p>No encontramos “${esc(q)}”. Probá con otra palabra.</p>`);
  $('#sugiere').hidden = false;
}
let espera; $('#q').oninput = () => { clearTimeout(espera); espera = setTimeout(() => vista === 'productos' ? cambio(() => E.q = $('#q').value.trim(), false) : sugerir(), 130); };
$('#busca').onsubmit = e => { e.preventDefault(); clearTimeout(espera); cerrarSug(); $('#q').blur(); if (vista === 'productos') { cambio(() => E.q = $('#q').value.trim()); return; } pendiente = $('#q').value.trim(); rutaCat = ''; if (location.hash === '#productos') ir(); else location.hash = 'productos'; };
document.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('[data-limpiar]')) { $('#q').value = ''; cambio(() => E = limpio()); }
  if (!t.closest('#busca') || t.closest('#sugiere a')) cerrarSug();
  const a = t.closest('a.prod'); if (a) ultimoClic = a.querySelector('.foto');
  if (t.closest('[data-todo]') && location.hash === '#productos') { if (vista === 'productos') cambio(() => E = limpio()); }
  if (t.closest('[data-todo]')) rutaCat = '';
  const l = t.closest('a[href="#contacto"]'); if (l && location.hash === '#contacto') { cerrarMenu(); $('#pie').scrollIntoView(); }
  if (t.closest('#volver')) { if (desdeRev || rutaCat && desdeCat) history.back(); else location.hash = rutaCat || 'productos'; }
  const c = t.closest('#copiar'); if (c) { const s = c.querySelector('span'); copiar(c.dataset.ean).then(() => s.textContent = 'Copiado', () => s.textContent = 'No se pudo'); setTimeout(() => s.textContent = 'Copiar', 1800); }
  const k = t.closest('#comp-link'); if (k) copiar(k.dataset.link).then(() => $('#comp-ok').textContent = 'Link copiado', () => $('#comp-ok').textContent = 'No se pudo copiar');
  const mas = t.closest('#comp-mas'); if (mas) navigator.share({ title: mas.dataset.n, url: mas.dataset.link }).catch(() => {});
  const m = t.closest('[data-mover]'); if (m) m.parentElement.querySelector('.riel').scrollBy({ left: m.dataset.mover * m.parentElement.clientWidth * .8, behavior: quieto ? 'auto' : 'smooth' });
});
addEventListener('keydown', e => {
  if (e.key === 'Escape') { cerrarFiltros(); cerrarMenu(); cerrarSug(); }
  if (e.key === '/' && !/INPUT|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); $('#abrir-busqueda').click(); }
});
let desdeCat = false, desdeRev = false; addEventListener('hashchange', () => { desdeCat = vista === 'productos'; desdeRev = vista === 'catalogos'; ir(); });
try { const g = JSON.parse(sessionStorage.sifap); if (g?.E) { E = { ...limpio(), ...g.E }; rutaCat = g.rutaCat; } } catch {}
history.scrollRestoration = 'manual'; ir(true); lamina(0); pausa(corre); ponerPistas();
}
