<!DOCTYPE html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<title>Sifap: librería, arte y oficina</title>
<meta name="description" content="Sifap: artículos de librería, arte, escolares, de oficina y bijou. Mirá el catálogo completo.">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; media-src 'self';  base-uri 'none'; form-action 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="img/marca/sifap.webp">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gabarito:wght@800;900&family=Reddit+Sans:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="css/estilos.css">
<script src="js/entrada.js"></script>
<link rel="preload" as="image" href="img/marca/cliente-m.webp" media="(max-width:760px)" fetchpriority="high">
<link rel="preload" as="image" href="img/marca/cliente.webp" media="(min-width:760.1px)" fetchpriority="high">
</head>
<body class="espera">
<!-- Pantalla de entrada (js/entrada.js) -->
<div id="entrada" aria-hidden="true"><div class="e-logo"><i class="e-ojo"></i><i class="e-ojo"></i><img src="img/marca/sifap.webp" alt="" width="480" height="323"></div>
<svg class="e-pipa" viewBox="0 0 300 50"><defs><linearGradient id="e-color" gradientUnits="userSpaceOnUse" x1="10" y1="0" x2="290" y2="0"><stop stop-color="#5cc4f0"/><stop offset=".35" stop-color="#ff6fae"/><stop offset=".68" stop-color="#ffc62e"/><stop offset="1" stop-color="#3fc48d"/></linearGradient></defs><g fill="none" stroke="url(#e-color)"><path stroke-width="19" stroke-dasharray="1.3 1.9" opacity=".75" d="M12 25q23-22 46 0t46 0t46 0t46 0t46 0t46 0"/><path stroke-width="9" stroke-linecap="round" d="M12 25q23-22 46 0t46 0t46 0t46 0t46 0t46 0"/></g></svg>
<p></p></div>
<a class="saltar" href="#productos">Ir al catálogo</a>
<p class="aviso" id="aviso"><a href="#catalogos">Ya está el catálogo de diciembre 2026. <b>Hojealo</b></a><button class="ico" id="cerrar-aviso" aria-label="Cerrar aviso"><svg><use href="#i-x"/></svg></button></p>

<header class="top" id="top">
  <div class="fila">
    <button class="ico hamb" id="abrir-menu" aria-label="Menú" aria-expanded="false" aria-controls="menu"><svg><use href="#i-menu"/></svg></button>
    <a class="logo" href="#inicio"><img src="img/marca/sifap.webp" alt="Sifap, ir al inicio" width="480" height="323"></a>
    <nav id="menu" aria-label="Principal"></nav>
    <div class="redes" data-redes></div>
    <button class="ico" id="abrir-busqueda" aria-label="Buscar productos"><svg><use href="#i-lupa"/></svg></button>
    <a class="portal" href="https://clientes.sifap.com.ar/" target="_blank" rel="noopener" aria-label="Portal clientes: hacé tu pedido"><span>¿Sos cliente?<b>Hacé tu pedido</b></span><img src="img/marca/portal-clientes.webp" alt="" width="260" height="260"></a>
  </div>
</header>
<form class="busca" id="busca" role="search">
  <input type="search" id="q" placeholder="¿Qué estás buscando?" aria-label="Buscar productos" autocomplete="off">
  <button aria-label="Buscar"><svg><use href="#i-lupa"/></svg></button>
  <div class="sugiere" id="sugiere" hidden></div>
</form>

<main id="main" tabindex="-1">

<!-- INICIO -->
<div class="vista" id="v-inicio">
  <section class="hero" id="hero" aria-roledescription="carrusel" aria-label="Productos nuevos">
    <div id="laminas"></div>
    <button class="ico fl izq" data-paso="-1" aria-label="Anterior"><svg><use href="#i-izq"/></svg></button>
    <button class="ico fl der" data-paso="1" aria-label="Siguiente"><svg><use href="#i-der"/></svg></button>
    <div class="puntos"><span id="puntos"></span><button class="ico" id="pausa" aria-label="Pausar"><svg><use href="#i-pausa"/></svg></button></div>
  </section>

  <section class="atajos" id="atajos" aria-label="Categorías"></section>

  <!-- Videos en los celulares -->
  <section class="celus" id="celus">
    <div class="celus-txt"><h2>Mirá lo que podés crear</h2><p>Lentejuelón y témpera sólida, en manos de los que saben. Tocá un video para activar el sonido o pausarlo.</p><p class="botones"><a class="btn negro" href="#familia-lentejuelas">Ver lentejuelones</a><a class="btn linea" href="#familia-temperas">Ver témperas</a></p></div>
    <div class="escena">
      <i class="aro"></i>
      <img class="suelto s1" src="img/marca/v-748.webp" alt="" loading="lazy"><img class="suelto s2" src="img/marca/v-751.webp" alt="" loading="lazy"><img class="suelto s3" src="img/marca/v-temperas.webp" alt="" loading="lazy">
      <div class="celu c1"><div class="pantalla vid" data-son data-src="video/lentejuelon.mp4" data-nom="Un cuadro hecho con lentejuelón"><img src="img/marca/video-lentejuelon.webp" alt="" loading="lazy"><p><b>Lentejuelón</b>Un cuadro, disco por disco</p></div></div>
      <div class="celu c2"><div class="pantalla vid" data-src="video/tempera-vertical.mp4" data-nom="Dibujo pintado con témpera sólida"><img src="img/marca/video-tempera-v.webp" alt="" loading="lazy"><p><b>Témpera sólida</b>Pintar sin ensuciar</p></div></div>
    </div>
  </section>

  <!-- Invitación al taller: el muñequito se arma solo, por código (js/taller.js) -->
  <section class="invita" id="invita" data-f="cielo" aria-label="El taller">
    <div class="invita-txt">
      <h2>Ahora te toca a vos</h2>
      <p>Este muñequito se armó solo, con materiales del catálogo. En el taller podés hacer el tuyo y compartirlo.</p>
      <p class="botones"><a class="btn negro" id="invita-armar" href="#taller">Armar mi muñequito</a><button class="btn linea" id="invita-otro"><svg><use href="#i-mezcla"/></svg>Que salga otro</button><button class="btn linea" id="invita-compartir"><svg><use href="#i-comp"/></svg>Compartir</button></p>
    </div>
    <div class="invita-mesa"><canvas id="invita-lienzo" role="img" aria-label="Un muñequito armado con materiales de Sifap"></canvas></div>
    <div class="invita-ficha"><p>Te presento a <b id="invita-nom"></b>. Lleva:</p><div id="invita-lleva"></div></div>
  </section>

  <section class="cuadri">
    <img src="img/marca/sifap.webp" alt="" width="480" height="323">
    <h2>Desde 1940 hacemos cosas que se usan todos los días. Donde estés, te acompañamos para…</h2>
    <div class="tarjetas" id="tarjetas"></div>
  </section>

  <section class="cajon">
    <h2>Metimos la mano en el cajón</h2>
    <p>Mirá lo que salió. Revolvé de nuevo y aparecen otros.</p>
    <div class="mano" id="cajon"></div>
    <p class="botones"><button class="btn cel" id="revolver"><svg><use href="#i-mezcla"/></svg>Revolver el cajón</button><a class="btn borde" href="#productos">Ver todo el catálogo</a></p>
  </section>
</div>

<!-- CATÁLOGO -->
<div class="vista" id="v-productos" hidden>
  <div class="cat-top"><p class="migas" id="cat-migas"></p><h1 id="cat-titulo">Productos</h1><p id="cat-bajada"></p></div>
  <div class="barra"><button class="solo-movil" id="abrir-filtros"><svg><use href="#i-filtro"/></svg>Filtros<b id="n-filtros" hidden></b></button><div id="activos"></div><p><span id="cuenta" aria-live="polite"></span><label><span>ordenados por</span><select id="orden" aria-label="Ordenar"><option value="rel">Recomendados</option><option value="nuevo">Más nuevos</option><option value="az">De la A a la Z</option></select></label></p></div>
  <div class="cat">
    <aside class="filtros" id="filtros" aria-label="Filtros">
      <div class="f-cab"><h2>Filtros</h2><button class="ico" id="cerrar-filtros" aria-label="Cerrar filtros"><svg><use href="#i-x"/></svg></button></div>
      <div id="f-cuerpo">
        <details open><summary>Categoría<svg><use href="#i-abajo"/></svg></summary><div id="g-r"></div></details>
        <details open><summary>Color<svg><use href="#i-abajo"/></svg></summary><div id="g-c" class="muestras"></div></details>
        <details open><summary>Tipo de producto<svg><use href="#i-abajo"/></svg></summary><div id="g-f"></div></details>
        <details open><summary>Selección<svg><use href="#i-abajo"/></svg></summary><div id="g-x"></div></details>
        <button class="btn linea" data-limpiar>Limpiar filtros</button>
      </div>
      <div class="f-pie"><button class="btn linea" data-limpiar>Limpiar</button><button class="btn negro" id="ver-resultados">Ver productos</button></div>
    </aside>
    <div class="lista">
      <div class="grilla" id="grilla"></div>
      <div class="vacio" id="vacio" hidden><h2></h2><p></p><button class="btn negro" id="en-todo" hidden></button><button class="btn negro" data-limpiar>Ver todo el catálogo</button> <a class="btn linea" id="wsp-vacio" target="_blank" rel="noopener">Consultar por WhatsApp</a></div>
      <button class="btn linea mas-prod" id="mas-prod">Ver más productos</button>
    </div>
  </div>
</div>

<!-- PRODUCTO -->
<div class="vista" id="v-producto" hidden></div>

<!-- CATÁLOGOS PDF -->
<div class="vista" id="v-catalogos" hidden>
  <section class="cuadri rev" id="revista" aria-label="Revista del catálogo">
    <div class="rev-cab"><h1>Catálogo diciembre 2026</h1><div id="rev-secc" class="rev-secc"></div></div>
    <div class="rev-mesa">
      <p id="rev-espera"><img src="img/marca/catalogo.webp" loading="lazy" alt="" width="637" height="900">Abriendo la revista…</p>
      <div id="rev-caja"><div id="libro"></div></div>
      <button class="ico fl izq" id="rev-ant" aria-label="Página anterior"><svg><use href="#i-izq"/></svg></button>
      <button class="ico fl der" id="rev-sig" aria-label="Página siguiente"><svg><use href="#i-der"/></svg></button>
      <div class="rev-panel" id="rev-panel" hidden><div><input type="search" id="rev-q" placeholder="Buscar en la revista" aria-label="Buscar en la revista" autocomplete="off"><button class="ico" id="rev-cerrar" aria-label="Cerrar"><svg><use href="#i-x"/></svg></button></div><p id="rev-res" aria-live="polite"></p><div class="rev-minis" id="rev-minis"></div></div>
    </div>
    <div class="rev-barra">
      <button id="rev-pag" aria-expanded="false" aria-controls="rev-panel"><svg><use href="#i-lupa"/></svg><span>Buscar y ver páginas</span></button>
      <label><input id="rev-num" inputmode="numeric" aria-label="Ir a la página" autocomplete="off"><span id="rev-tot"></span></label>
      <button id="rev-zoom" aria-label="Agrandar la página"><svg><use href="#i-zoom"/></svg><span>Agrandar</span></button>
      <button id="rev-full" aria-label="Pantalla completa"><svg><use href="#i-full"/></svg><span>Pantalla completa</span></button>
      <a id="rev-pdf" href="https://www.sifap.com.ar/Catalogo2026_Diciembre.pdf" target="_blank" rel="noopener" aria-label="Descargar PDF"><svg><use href="#i-bajar"/></svg><span>Descargar PDF</span></a>
    </div>
    <div class="rev-lupa" id="rev-lupa" hidden><button class="btn negro"><svg><use href="#i-x"/></svg>Cerrar</button><div></div></div>
  </section>
  <section class="destac" id="rev-prods" hidden><div class="cab"><h2>En estas páginas</h2></div><div class="riel-caja"><div class="riel" tabindex="0" aria-label="Productos de estas páginas"></div><button class="ico fl izq" data-mover="-1" aria-label="Anteriores"><svg><use href="#i-izq"/></svg></button><button class="ico fl der" data-mover="1" aria-label="Siguientes"><svg><use href="#i-der"/></svg></button></div></section>
  <section class="banda"><h2>Catálogos anteriores</h2><div class="pdfs" id="pdfs"></div></section>
</div>

<!-- TALLER -->
<div class="vista" id="v-taller" hidden>
  <div class="t-cab"><h1>El taller</h1><p>Armá tu muñequito con materiales del catálogo. Después guardate la foto o compartilo.</p></div>
  <p class="t-recibido" id="t-recibido" hidden>Te mandaron a <b></b>. Cambiale lo que quieras, o tocá Vaciar y armá el tuyo.</p>
  <div class="taller">
    <div class="t-mesa" id="t-mesa">
      <canvas id="t-lienzo" tabindex="0" role="application" aria-label="Mesa de trabajo. Con N pasás de una pieza a otra, con las flechas la movés, con más y menos cambiás el tamaño y con Suprimir la borrás."></canvas>
      <p id="t-vacia" hidden>Elegí un material y empezá</p>
      <div class="t-sel" id="t-sel" role="group" aria-label="Pieza elegida"><button class="ico" data-h="menos" aria-label="Más chico" title="Más chico" disabled><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button><button class="ico" data-h="mas" aria-label="Más grande" title="Más grande" disabled><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button><button class="ico" data-h="girar" aria-label="Girar" title="Girar" disabled><svg viewBox="0 0 24 24"><path d="M19 12a7 7 0 1 1-2.200-5.100M19 3v4.500h-4.500"/></svg></button><button class="ico" data-h="frente" aria-label="Traer adelante" title="Traer adelante" disabled><svg viewBox="0 0 24 24"><path d="M12 4v11m-5-6 5-5 5 5M5 20h14"/></svg></button><button class="ico" data-h="fondo" aria-label="Mandar atrás" title="Mandar atrás" disabled><svg viewBox="0 0 24 24"><path d="M12 20V9m-5 6 5 5 5-5M5 4h14"/></svg></button><button class="ico" data-h="copia" aria-label="Duplicar" title="Duplicar" disabled><svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4V4h11v1"/></svg></button><button class="ico" data-h="borrar" aria-label="Borrar" title="Borrar" disabled><svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3m-9 0 1 13h10l1-13M10 11v5m4-5v5"/></svg></button></div>
    </div>
    <div class="t-bandeja">
      <div class="t-mats" id="t-mats" role="group" aria-label="Materiales"></div>
      <p class="t-ayuda"><span id="t-ayuda" aria-live="polite"></span><button class="btn linea" id="t-mover" hidden>Listo, mover piezas</button></p>
      <div class="t-cols" id="t-cols" role="group" aria-label="Colores"></div>
      <div class="t-pie"><span>Fondo</span><div class="t-fondos" id="t-fondos"></div></div>
      <div class="t-acc"><button class="btn linea" id="t-deshacer" disabled><svg viewBox="0 0 24 24"><path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/></svg>Deshacer</button><button class="btn linea" id="t-vaciar">Vaciar</button><button class="btn linea" id="t-azar"><svg><use href="#i-mezcla"/></svg>Sorprendeme</button><button class="btn cel" id="t-guardar">Guardar o compartir</button></div>
    </div>
  </div>
  <section class="cajon" id="t-usa" hidden><h2>Con esto lo hiciste</h2><p>Los materiales que usaste, listos para buscar en tu librería.</p><div class="mano" id="t-prods"></div></section>
</div>

<!-- EMPRESA -->
<div class="vista" id="v-empresa" hidden>
  <section class="emp-ini"><div><h1>Todo empezó con una pluma</h1><p>En 1940, las plumas para escribir se importaban. Nosotros empezamos a fabricarlas en Argentina. Seguí el alambre y mirá en qué se fue convirtiendo.</p></div>
    <div class="anio" id="anio" data-alambre="anio" role="img" aria-label="1940, escrito con un alambre"></div></section>
  <section class="hilo" id="hilo">
    <div class="capitulo">
      <div class="cap-txt aparece"><b>1940</b><h2>Plumas argentinas</h2><p>Nacimos como SIFAP S.H. y nuestro nombre decía exactamente lo que hacíamos. Fue el primer producto: plumas para estilográficas, que hasta ese momento venían de afuera.</p></div>
      <div class="cap-hilo"><i class="tramo"></i><div data-alambre="pluma"></div><i class="tramo"></i></div>
      <p class="sigla aparece" aria-label="Sociedad Industrial Fabricante Argentina de Plumas"><span><b>S</b>ociedad</span><span><b>I</b>ndustrial</span><span><b>F</b>abricante</span><span><b>A</b>rgentina</span><span>de <b>P</b>lumas</span></p>
    </div>
    <div class="capitulo">
      <div class="cap-txt aparece"><b>Los años siguientes</b><h2>Del tintero al escritorio</h2><p>Sumamos lapiceras estilográficas, chinches y hasta algunos juguetes. Año a año completamos la línea de oficina, y la marca se hizo un lugar en los escritorios de todo el país.</p></div>
      <div class="cap-hilo"><i class="tramo"></i><div data-alambre="chinche"></div><i class="tramo"></i></div>
      <div class="cap-vis aparece"><img class="cap-foto" src="img/marca/foto-oficina.webp" alt="Un escritorio con productos Sifap" width="797" height="1058" loading="lazy"><a class="ficha-m" href="#producto-656"><img src="img/p/656.webp" alt="" width="800" height="800" loading="lazy"><span>Chinches forradas</span></a><a class="ficha-m" href="#producto-240"><img src="img/p/240.webp" alt="" width="800" height="800" loading="lazy"><span>Aprieta papel</span></a></div>
    </div>
    <div class="capitulo">
      <div class="cap-txt aparece"><b>Fines de los 90</b><h2>Entramos al aula</h2><p>Llegaron los aros para carpeta, la arcilla, el papel glasé, las reglas, las acuarelas, los pinceles y la témpera sólida.</p></div>
      <div class="cap-hilo"><i class="tramo"></i><div data-alambre="aro"></div><i class="tramo"></i></div>
      <div class="cap-vis aparece"><img class="cap-foto" src="img/marca/foto-escolar.webp" alt="Chicos haciendo la tarea" width="797" height="829" loading="lazy"><a class="ficha-m" href="#producto-435"><img src="img/p/435.webp" alt="" width="800" height="800" loading="lazy"><span>Aros de color</span></a><a class="ficha-m" href="#producto-380"><img src="img/p/380.webp" alt="" width="800" height="800" loading="lazy"><span>Témpera sólida</span></a></div>
    </div>
    <div class="capitulo">
      <div class="cap-txt aparece"><b>Hoy</b><h2>Un catálogo para crear</h2><p>Arte, manualidades y bijou, además de todo lo de siempre. Ya son más de 500 productos.</p></div>
      <div class="cap-hilo"><i class="tramo"></i><div data-alambre="flor"></div><i class="tramo"></i></div>
      <div class="cap-vis aparece"><img class="cap-foto" src="img/marca/foto-manos.webp" alt="Manualidad con pompones y limpia pipas" width="797" height="801" loading="lazy"><a class="ficha-m" href="#producto-783"><img src="img/p/783.webp" alt="" width="800" height="800" loading="lazy"><span>Charm mix</span></a><a class="ficha-m" href="#producto-672"><img src="img/p/672.webp" alt="" width="800" height="800" loading="lazy"><span>Acuarela Pinta &amp; Crea</span></a></div>
    </div>
  </section>
  <section class="imanes" id="imanes">
    <canvas id="iman-lienzo" aria-hidden="true"></canvas>
    <div class="cap-hilo"><i class="tramo"></i><div data-alambre="clip"></div></div>
    <div id="iman-texto"><h2>La única fábrica de clips del país</h2><p>Metálicos, forrados y plásticos, en todas las variedades y tamaños.</p><p class="botones"><a class="btn negro" href="#familia-clips">Ver todos los clips</a></p></div>
  </section>
  <section class="emp-fin"><img src="img/marca/libreria.webp" alt="Productos Sifap" width="1300" height="898" loading="lazy"><div><h2>Falta tu librería</h2><p>Mirá los precios y hacé tu pedido mayorista online, las 24 horas. O escribinos y te ayudamos a empezar.</p><p class="botones"><a class="btn cel" href="https://clientes.sifap.com.ar/" target="_blank" rel="noopener">Ir al portal</a><a class="btn linea" id="emp-wsp" target="_blank" rel="noopener"><svg><use href="#i-wsp"/></svg>Escribinos</a></p></div></section>
  <section class="banda pagos"><div><h2>Pagá con Mercado Pago</h2><p>Los clientes también pueden abonar sus facturas con Mercado Pago.</p></div><p class="botones"><a class="btn negro" href="https://www.mercadopago.com.ar/ayuda/como-pagar-proveedores_4557" target="_blank" rel="noopener">Instructivo online</a><a class="btn linea" href="https://www.sifap.com.ar/Pago_Proveedores_MP.pdf" target="_blank" rel="noopener">Instructivo en PDF</a></p></section>
  <section class="banda legales"><h2>Legales</h2>
<!--LEGALES-->
  </section>
</div>
</main>


<footer id="pie">
  <div class="pie-in">
    <div><h2>Contacto</h2><p><a class="btn verde" id="wsp-pie" target="_blank" rel="noopener"><svg><use href="#i-wsp"/></svg>Escribir por WhatsApp</a></p><p>+54 9 11 3161-5681, líneas rotativas<br><a href="mailto:ventas@sifap.com.ar">ventas@sifap.com.ar</a></p></div>
    <div><h2>Dónde estamos</h2><p><a href="https://www.google.com/maps/search/?api=1&query=Mendoza+4840+CABA" target="_blank" rel="noopener">Mendoza 4840 (C1431CIH)</a><br>Ciudad Autónoma de Buenos Aires<br>Lunes a viernes de 9:00 a 16:30</p></div>
    <div><h2>Sifap</h2><ul><li><a href="#empresa">Empresa</a></li><li><a href="#catalogos">Catálogos en PDF</a></li><li><a href="#taller">El taller</a></li><li><a href="https://clientes.sifap.com.ar/" target="_blank" rel="noopener">Portal clientes</a></li><li><a href="https://sifap.substack.com/subscribe" target="_blank" rel="noopener">Novedades por email</a></li></ul></div>
    <div><h2>Seguinos</h2><div class="redes con-nombre" data-redes></div></div>
  </div>
  <p class="copy">© 2026 Sifap. Todos los derechos reservados.</p>
</footer>
<a class="flota" id="wsp-flota" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp"><svg><use href="#i-wsp"/></svg></a>
<div class="telon" id="telon" hidden></div>
<dialog class="t-hoja" id="t-hoja" aria-label="Guardar la foto">
  <button class="ico" id="t-cerrar" aria-label="Cerrar"><svg><use href="#i-x"/></svg></button>
  <img id="t-imagen" alt="La foto de tu muñequito" width="1080" height="1350">
  <div><label for="t-nombre">¿Cómo se llama?</label><input id="t-nombre" maxlength="24" placeholder="Ponele un nombre" autocomplete="off">
  <div class="t-lista" id="t-lista" role="group" aria-label="Qué se comparte"><button data-l="1" aria-pressed="true">Con materiales</button><button data-l="0" aria-pressed="false">Sin materiales</button></div>
  <a class="btn verde" id="t-wsp" target="_blank" rel="noopener"><svg><use href="#i-wsp"/></svg>Compartir por WhatsApp</a><button class="btn negro" id="t-compartir" hidden><svg><use href="#i-comp"/></svg>Compartir la foto</button>
  <div class="t-dos"><a class="btn linea" id="t-bajar" download><svg><use href="#i-bajar"/></svg>Descargar</a><button class="btn linea" id="t-copiar"><svg><use href="#i-link"/></svg>Copiar link</button></div>
  <p id="t-ok" role="status"></p>
  <p>El link abre tu muñequito en el taller, para que lo vean o le cambien algo.</p></div>
</dialog>

<svg width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true">
  <symbol id="i-lupa" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></symbol>
  <symbol id="i-zoom" viewBox="0 0 24 24"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14m5 12 5 5M11 8v6m-3-3h6"/></symbol>
  <symbol id="i-full" viewBox="0 0 24 24"><path d="M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5"/></symbol>
  <symbol id="i-bajar" viewBox="0 0 24 24"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></symbol>
  <symbol id="i-link" viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 6 0l3-3a4.2 4.2 0 0 0-6-6l-1 1m2 4a4 4 0 0 0-6 0l-3 3a4.2 4.2 0 0 0 6 6l1-1"/></symbol>
  <symbol id="i-comp" viewBox="0 0 24 24"><path d="M12 15V3m-4 4 4-4 4 4M6 11H5v10h14V11h-1"/></symbol>
  <symbol id="i-mudo" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zm13 1 4 4m0-4-4 4"/></symbol>
  <symbol id="i-son" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zm13-.5a5 5 0 0 1 0 7M19.500 6a8.500 8.500 0 0 1 0 12"/></symbol>
  <symbol id="i-abajo" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h18"/></symbol>
  <symbol id="i-x" viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19"/></symbol>
  <symbol id="i-izq" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></symbol>
  <symbol id="i-der" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></symbol>
  <symbol id="i-filtro" viewBox="0 0 24 24"><path d="M3 8h9m6 0h3M3 16h3m6 0h9"/><circle cx="15" cy="8" r="3"/><circle cx="9" cy="16" r="3"/></symbol>
  <symbol id="i-pausa" viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></symbol>
  <symbol id="i-play" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></symbol>
  <symbol id="i-mezcla" viewBox="0 0 24 24"><path d="M3 7h3.500c5 0 6 10 11 10H21M3 17h3.500c1.700 0 2.900-1.100 3.900-2.600M13.600 9.600c1-1.500 2.200-2.600 3.900-2.600H21m-3-3 3 3-3 3m0 4 3 3-3 3"/></symbol>
  <symbol id="i-copiar" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4V4h11v1"/></symbol>
  <symbol id="i-facebook" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M14 8.500V6.800c0-.8.3-1.300 1.400-1.300H17V2.200C16.600 2.100 15.600 2 14.500 2 12 2 10.300 3.500 10.300 6.300v2.200H7.500V12h2.800v10H14V12h2.700l.5-3.500z"/></symbol>
  <symbol id="i-youtube" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" fill-rule="evenodd" d="M22.500 7.200a2.800 2.800 0 0 0-2-2C18.800 4.700 12 4.700 12 4.700s-6.800 0-8.500.5a2.800 2.800 0 0 0-2 2C1 9 1 12 1 12s0 3 .5 4.800a2.800 2.800 0 0 0 2 2c1.700.5 8.500.5 8.500.5s6.800 0 8.500-.5a2.800 2.800 0 0 0 2-2C23 15 23 12 23 12s0-3-.5-4.800zM9.800 15.300V8.700l5.700 3.300z"/></symbol>
  <symbol id="i-instagram" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5.200"/><circle cx="12" cy="12" r="4.200"/></g><circle cx="17.200" cy="6.800" r="1.300" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-tiktok" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M16.500 2H13v13.400a2.700 2.700 0 1 1-2.700-2.700c.3 0 .5 0 .8.1V9.200a6.300 6.300 0 1 0 5.400 6.200V8.600a7.600 7.600 0 0 0 4.500 1.500V6.600A4.500 4.500 0 0 1 16.500 2z"/></symbol>
  <symbol id="i-wsp" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91A9.92 9.92 0 0 0 12.04 2zm0 18.02a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.35c0-4.54 3.7-8.24 8.25-8.24a8.22 8.22 0 0 1 8.24 8.25c0 4.55-3.7 8.2-8.24 8.2zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.17.24-.64.8-.78.97-.14.17-.29.19-.53.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.48-1.39-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.84-.86 2.04 0 1.2.88 2.36 1 2.53.12.17 1.74 2.65 4.2 3.72.59.25 1.05.4 1.41.51.59.19 1.13.16 1.55.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.1-.23-.16-.48-.28z"/></symbol>
</svg>
<script src="js/productos.js"></script>
<script src="js/revista.js"></script>
<script src="js/taller-logo.js"></script>
<script src="js/taller.js"></script>
<script src="js/app.js?v=2"></script>
<script src="js/videos.js"></script>
<script src="js/empresa.js"></script>
</body>
</html>
