# Genia Estudio Artesanal · tienda-landing

Sitio estático (HTML + CSS + JS, sin dependencias). La compra se cierra por WhatsApp: no hay pasarela de pago.

## Estructura

```
index.html            página completa (secciones comentadas)
css/styles.css        estilos (paleta blanco · beige · negro)
js/productos.js       ← CATÁLOGO: productos, precios, medidas, colores
js/main.js            loader, carrito, ficha de producto, mensaje de WhatsApp
assets/img/           logo (genia-logo*.svg, genia-monograma.svg), favicon.svg, og-image.png
assets/img/hero/      fotos de portada y del estudio
assets/img/productos/ una foto por producto
_referencia/          plantilla base original (no se publica)
```

## Cómo editar

- **Productos y apartados:** solo `js/productos.js`. Sin precios: cada pieza se cotiza por WhatsApp (medida/color "como en la foto" o "a la medida/personalizado").
  Los 20 productos salen de las 24 publicaciones públicas más recientes de @geniadecoraciontextil y @geniastudio
  (textos originales en `_referencia/instagram-publicaciones.json`). Ninguna foto se repite en la página.
- **Fotos:** salen de las publicaciones públicas de Instagram (versión embed, 1080–1440 px), optimizadas a ≤1100 px.
  Para reemplazarlas, guarda el archivo con el mismo nombre (el de `foto:` en el catálogo) en `assets/img/productos/`.
  Portada: `assets/img/hero/hero-principal.jpg`, `hero-detalle.jpg`, `estudio.jpg`. Si un archivo falta, la tienda muestra un recuadro beige
  con la descripción de la foto. Recomendado para producción: JPG/WebP vertical 4:5 (≈1200×1500 px), menos de 300 KB.
- **Número de WhatsApp:** constante `CONFIG.whatsapp` en `js/main.js` (y los `href="https://wa.me/…"` de `index.html`,
  que sirven de respaldo si el JS no carga).
- **Colores:** variables al inicio de `css/styles.css` (`--beige`, `--bone`, `--ink`…).

## Antes de publicar

- Confirmar los textos marcados como PENDIENTE en `index.html` (tiempos, envíos, formas de pago).
- Para sumar más productos (Instagram solo muestra 12 publicaciones por cuenta sin sesión): exportar la cuenta
  (Configuración → Tu actividad → Descargar tu información) y agregar las piezas en `js/productos.js`.
- Con dominio definido: agregar `canonical`, `og:url` y `og:image` (1200×630) en el `<head>`, y `url` en el JSON-LD.
- Logo: los SVG de `assets/img/` están **vectorizados** del logo publicado en Instagram (640 px). Si existe el vector original, reemplázalos
  (y los símbolos `genia-mark`, `genia-script` y `genia-lockup` al inicio de `index.html`).
- Confirmar con la dueña que las fotos corresponden a piezas reales que se venden (varias parecen visualizaciones/renders).
