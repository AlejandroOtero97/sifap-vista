# Sifap: web nueva

Rediseño de la web de Sifap, fábrica argentina de artículos de librería, arte y oficina.

**Ver la página: https://alejandrootero97.github.io/sifap-vista/**

- Catálogo de 503 productos con buscador y filtros por rubro, tipo y color. Sin precios: están en el portal de clientes.
- Revista de 86 páginas para hojear. Al tocar un producto se abre su ficha.
- El taller: un juego para armar muñequitos con los productos de Sifap y compartirlos.
- Versión para celular.

Es un sitio estático: no necesita base de datos ni instalación. También se abre con doble clic en `index.html`.

## Qué hay en cada lugar

- `promocion/`: el video de presentación (Full HD y liviano para WhatsApp) y las imágenes de antes y después. No va al hosting.
- `fuentes/`: la plantilla de `index.html`, las herramientas y los archivos con los que se hizo el video. No va al hosting.
- `index.html`: no se edita a mano, se arma desde `fuentes/web/index.tpl` con `python3 fuentes/web/armar.py`. Portada, catálogo, empresa y catálogos en PDF.
- `css/estilos.css`: los colores de la marca están en las primeras líneas.
- `js/app.js`: buscador, filtros, ficha de producto y portada. Los carteles del carrusel están en la lista `HERO`.
- `js/revista.js` y `revista/`: la revista del catálogo.
- `js/taller.js`: El taller, donde se arman los muñequitos con materiales del catálogo. La lista `MATERIALES`, arriba de todo, une cada color con su producto. Los links para compartir (`#muneco-...`) llevan el dibujo adentro: si sumás colores, agregalos también al final de `CLAVES`.
- `js/entrada.js`: la pantalla de entrada. Las frases y la duración están arriba de todo.
- `js/empresa.js`: la página Empresa, con el alambre que se dibuja al bajar y el imán con clips.
- `js/videos.js` y `video/`: los videos de la portada, en los celulares.
- `js/productos.js`: los 503 productos, uno por línea. Para corregir uno, buscalo por su `id`.
- `img/p/`: foto de cada producto, con el `id` como nombre.
- `img/marca/`: logo, fotos de ambiente y productos recortados del carrusel.


## Agregar un producto

1. La foto va en `img/p/`, cuadrada, en `.webp` y con el número del producto como nombre.
2. Los datos van en una línea nueva de `js/productos.js`.
3. En el hosting se suben solo esos dos archivos.

## Cómo se trabaja

- Cada cambio terminado y probado se sube a `main` con una descripción corta. El link de arriba se actualiza solo en unos minutos.
- La web real de Sifap **no** cambia hasta que se actualiza el hosting.
- Este repositorio es público: nunca subir bases de datos, contraseñas ni datos de clientes.
- Fuera de la raíz de un dominio, la página le pide a Google que no la muestre. En `sifap.com.ar` sí aparece.

Los productos salieron de la web actual el 25/12/2026. Los PDF siguen apuntando a sifap.com.ar: tienen que quedar en `public_html` (ver abajo).

## Cambiar el catálogo de la revista

1. `python3 fuentes/web/revista.py Catalogo2027_Enero.pdf 2027-01 "Catálogo enero 2027"`. Crea `revista/2027-01/`.
2. En `js/revista.js`, arriba de todo, cambiá la carpeta, el link del PDF y la página donde empieza cada sección.
3. En `fuentes/web/index.tpl`, cambiá el título de la revista y el aviso de arriba, y corré `python3 fuentes/web/armar.py`.

## Seguridad

- La página no tiene base de datos ni código en el servidor: son archivos fijos, así que por acá no hay nada que consultar ni inyectar.
- `index.html` lleva una política (Content-Security-Policy) que solo deja correr los scripts propios.
- `.htaccess` bloquea el listado de carpetas y los archivos internos en servidores Apache o LiteSpeed. Probalo en el hosting antes de publicar.
- Nunca subas a este repositorio el `.sql`, contraseñas ni datos de clientes. `.gitignore` ya excluye los `.sql`, `.env` y `.zip`.

## Ponerla en el hosting actual (cPanel), sin tocar el dominio

1. **Copia de seguridad.** En cPanel, "Copia de seguridad": descargá el directorio principal y también cada base de datos (el `.sql` no está adentro de `public_html`). Descargá todo y comprobá que el zip abra antes de seguir.
2. **Mirar qué hay.** Fijate si alguna carpeta de `public_html` es de otro subdominio u otro sistema (cPanel > Dominios muestra la carpeta de cada uno). Esas no se mueven. Tampoco `.well-known` ni `cgi-bin`. Activá "Mostrar archivos ocultos".
3. **Probar sin que nadie lo note.** Subí la página (todo menos `fuentes/`, `promocion/`, `README.md` y `.nojekyll`) como `public_html/nueva` y abrila en `sifap.com.ar/nueva/`. La página vieja sigue andando.
4. **El cambio.** Creá la carpeta `web-vieja` al lado de `public_html` (no adentro) y mové ahí lo viejo. Después mové a `public_html` todo lo de `nueva`, incluido `.htaccess`. Si el `.htaccess` viejo tiene un bloque de PHP puesto por cPanel, copialo al final del nuevo.
5. **Los PDF.** Volvé a copiar a `public_html` los PDF de catálogos y `Pago_Proveedores_MP.pdf`, con el mismo nombre. La página los usa.
6. **Revisar.** Portada, un producto, un PDF, el portal, el WhatsApp y un link viejo, por ejemplo `sifap.com.ar/producto.php?id=444`, que tiene que abrir la témpera sólida pastel en la nueva.

Para volver atrás: se mueven las carpetas al revés. No borres `web-vieja` ni la base de datos hasta que pasen unas semanas.

No toques el dominio, la zona DNS ni las cuentas de correo: el portal de clientes y los mails dependen de eso.
