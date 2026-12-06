# Sitio de CARANT

Sitio estático para GitHub Pages con el dominio carant.com.mx.

## Estructura
- `index.html`: página de inicio.
- `guias/g-01.html`, `g-02.html`…: una página por guía.
- `guias/plantilla.html`: copia de la G-01 para usar como base de las guías nuevas (no se indexa en Google).
- `css/sitio.css`: estilos compartidos (colores, encabezado, botones, pie, WhatsApp).
- `css/inicio.css` y `css/guia.css`: estilos propios de cada tipo de página.
- `js/sitio.js`: código compartido (número de WhatsApp, año del pie, animaciones de entrada).
- `js/inicio.js` y `js/guia.js`: código propio de cada tipo de página.
- `img/`: logo, ícono, imagen para compartir (`og-carant.png`) y capturas de modelos (`img/modelos/`).
- `404.html`, `sitemap.xml`, `robots.txt`, `CNAME`: archivos para GitHub Pages y Google.

## Cambios frecuentes
- **Número de WhatsApp:** `js/sitio.js`, constante `WA`.
- **Fichas de servicio:** `js/inicio.js`, arreglo `F`.
- **Agregar una guía:** copiar `guias/plantilla.html` como `g-0N.html`, cambiar título, descripción, URL y contenido; enlazarla en la sección Guías de `index.html` y agregarla a `sitemap.xml`.
