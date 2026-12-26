/* Sifap: pantalla de entrada. Aparece una vez por visita, solo al entrar por la portada.
   Dura poco más de un segundo; con internet lenta espera la foto del carrusel, hasta 3 segundos y medio. */
(() => {
  const FRASES = ['Abriendo la cartuchera', 'Peinando los pompones', 'Desenredando los limpia pipas', 'Despertando a los ojitos', 'Contando los clips'];
  const MINIMO = 1500, MAXIMO = 3500, raiz = document.documentElement;
  let frase = Math.floor(Math.random() * FRASES.length), reloj = 0, cierre = 0, t0 = 0;

  function salir() { if (!reloj) return; clearInterval(reloj); reloj = 0; raiz.classList.add('sale'); cierre = setTimeout(() => raiz.classList.remove('entra', 'sale'), 650); }
  function mostrar() {
    clearInterval(reloj); clearTimeout(cierre); raiz.classList.remove('entra', 'sale'); void raiz.offsetWidth; // así la animación arranca de cero
    frase = (frase + 1) % FRASES.length; raiz.style.setProperty('--frase', '"' + FRASES[frase] + '"');
    raiz.classList.add('entra'); t0 = performance.now();
    // body.espera se va cuando ya bajó la foto del carrusel (js/app.js)
    reloj = setInterval(() => { const t = performance.now() - t0; if (t > MAXIMO || (t > MINIMO && document.body && !document.body.classList.contains('espera'))) salir(); }, 80);
  }
  addEventListener('pointerdown', salir); addEventListener('keydown', salir);

  // PRUEBA: botón "Test pantalla de carga" (js/app.js). Borrar antes de publicar.
  window.verEntrada = () => { mostrar(); if (location.hash && location.hash !== '#inicio') location.hash = '#inicio'; scrollTo({ top: 0, behavior: 'instant' }); };

  let vista = false;
  try { vista = !!sessionStorage.getItem('sifap-entrada'); sessionStorage.setItem('sifap-entrada', '1'); } catch {}
  if (!vista && ['', '#', '#inicio'].includes(location.hash) && !matchMedia('(prefers-reduced-motion:reduce)').matches) mostrar();
})();
