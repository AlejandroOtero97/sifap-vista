/* Sifap: videos de la portada. */
'use strict';
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const ico = n => `<svg><use href="#i-${n}"/></svg>`;

/* ---------- Videos: se bajan recién al acercarse, arrancan sin sonido y suena uno solo a la vez ---------- */
const mirar = new IntersectionObserver(es => es.forEach(({ target: c, isIntersecting: ve }) => {
  const v = c.querySelector('video'); c.ve = ve;
  if (ve && !c.frenado) v.play().catch(() => {}); if (!ve) { v.pause(); callar(c); }
}), { threshold: .25 });
function callar(c) { const v = c.querySelector('video'); if (v) v.muted = true; pinta(c); }
function pinta(c) {
  const v = c.querySelector('video'), son = c.dataset.son !== undefined, b = c.querySelector('.v-son');
  if (b) { b.innerHTML = ico(v.muted ? 'mudo' : 'son') + `<span>${v.muted ? 'Activar sonido' : 'Silenciar'}</span>`; b.setAttribute('aria-label', `${v.muted ? 'Activar sonido' : 'Silenciar'}: ${c.dataset.nom}`); }
  const p = c.querySelector('.v-pausa'); p.innerHTML = ico(v.paused ? 'play' : 'pausa'); p.setAttribute('aria-label', `${v.paused ? 'Reproducir' : 'Pausar'}: ${c.dataset.nom}`);
  c.classList.toggle('parado', v.paused);
}
for (const c of $$('.vid')) {
  const v = document.createElement('video'), son = c.dataset.son !== undefined;
  v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none'; v.src = c.dataset.src; v.tabIndex = -1; v.setAttribute('aria-label', c.dataset.nom);
  c.querySelector('img').after(v); c.frenado = quieto;
  c.insertAdjacentHTML('beforeend', `<i class="v-barra"></i><button class="v-pausa"></button>${son ? '<button class="v-son"></button>' : ''}`);
  const parar = () => { c.frenado = !v.paused; v.paused ? v.play().catch(() => {}) : v.pause(); };
  const sonar = () => { if (v.muted) { $$('.vid').forEach(o => o !== c && callar(o)); v.muted = false; c.frenado = false; if (v.paused) v.play().catch(() => {}); } else v.muted = true; pinta(c); };
  c.onclick = e => { if (e.target.closest('a')) return; if (e.target.closest('.v-pausa')) parar(); else if (son && (!v.paused || e.target.closest('.v-son'))) sonar(); else parar(); };
  v.onplaying = () => { c.classList.add('anda'); pinta(c); }; v.onpause = v.onplay = () => pinta(c);
  v.ontimeupdate = () => c.style.setProperty('--t', v.currentTime / v.duration || 0);
  pinta(c); mirar.observe(c);
}

/* ---------- Los celulares siguen apenas al mouse ---------- */
if (!quieto) $('.escena').addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--x', ((e.clientX - r.left) / r.width - .5).toFixed(3)); e.currentTarget.style.setProperty('--y', ((e.clientY - r.top) / r.height - .5).toFixed(3)); });
}
