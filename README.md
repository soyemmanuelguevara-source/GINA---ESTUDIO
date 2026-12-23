# Genia Deco Studio · tienda-landing

Sitio estático (HTML + CSS + JS, sin dependencias). La compra se cierra por WhatsApp: no hay pasarela de pago.

## Estructura

```
index.html            página completa (secciones comentadas)
galeria.html          galería de fotos (se abre desde el menú; repite encabezado, menú, pie y cotización de index.html)
css/styles.css        estilos (paleta blanco · beige · negro)
js/productos.js       ← CATÁLOGO: productos, precios, medidas, colores
js/main.js            loader, carrito, ficha de producto, mensaje de WhatsApp
assets/img/           logo (genia-logo*.svg, genia-monograma.svg), favicon.svg, og-image.png
assets/img/hero/      fotos de portada y del estudio
assets/img/productos/ una foto por producto
assets/img/galeria/   fotos de la página de galería
_referencia/          plantilla base original (no se publica)
```

## Cómo editar

- **Productos, precios y apartados:** solo `js/productos.js`. Fuente: «Catálogo Genia deco 25-26.pdf» (catálogo oficial 2025-2026). Precios en MXN **con IVA incluido** (21-dic-2026: precio del catálogo × 1.16, redondeado hacia arriba a la centena; un precio nuevo se escribe ya con IVA): cada pieza trae sus medidas con precio (`opciones`) o un rango (`precioTexto`); en la ficha se elige la medida, la cotización suma un total estimado y lo «a la medida» queda por cotizar por WhatsApp. Fotos en `assets/img/productos/<id>-N.jpg`.
  Piezas a gran formato (22-dic): sin precio, `precioTexto: 'Cotiza la medida que deseas'` (pedido de la clienta); su ficha abre en «A la medida» y el mensaje dice «Precio: A cotizar».
  Excepción (22-dic, decisión del usuario): los precios que la clienta mandó por WhatsApp ese día van tal cual, sin sumar IVA (discos $2,800 c/u, coletas $750 c/u y set de 3 $2,100, espirales 40 cm $1,500).
  Arte textil lineal (23-dic, pedido de la clienta: «que no estén escondidas, sino a la vista»): cada diseño en su propia tarjeta, con las fotos que mandó al inicio del apartado; todos con las medidas y precios del cuadro lineal del catálogo. El «Mandala de discos de yute» va al inicio de Decoración de pared, sin precio («Cotiza la medida que deseas») hasta que la clienta lo dé.
  Piezas con 2 o más fotos (22-dic, pedido de la clienta «para deslizar y puedan ver ambas en el mismo recuadro»): la tarjeta se desliza entre sus fotos (dedo o trackpad; flechas al pasar el cursor; puntos arriba a la derecha). Basta con poner varias fotos en `fotos`. Código: main.js `sliderTarjeta()` · styles.css sección 24.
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
- Si cambia el dominio: reemplazar `gina-studio-ten.vercel.app` en `index.html` (canonical, Open Graph y JSON-LD).
## SEO · aparecer primero al buscar «Genia», «Genia arte textil» y «arte textil»

Ya hecho en el código: título y descripción con «Genia Arte Textil» al inicio; H1 con la marca y «arte textil»
(«Genia · Arte textil contemporáneo · Guadalajara — Tu espacio más lindo, tejido a mano»); datos estructurados
(nombre del sitio «Genia Arte Textil» y sus variantes, negocio en Guadalajara, catálogo de 6 líneas, Instagram);
textos con la marca y las palabras clave; íconos para Google, iPhone y Android; `robots.txt`.

Lo que más pesa y solo se puede hacer al publicar (en este orden):
1. **Dominio propio**, idealmente con la marca: `geniaartetextil.com` / `.mx` (ayuda mucho para «Genia arte textil»).
   Con el dominio: reemplazar `gina-studio-ten.vercel.app` en `index.html`, crear `sitemap.xml` y descomentar la línea `Sitemap:` de `robots.txt`.
2. **Google Search Console**: verificar el dominio, enviar el sitemap y pedir la indexación de la página.
3. **Perfil de Empresa en Google (Google Maps)** del showroom: nombre «Genia Arte Textil», categoría de arte o
   decoración, mismo teléfono, el sitio web, fotos de las piezas y reseñas de clientes. Es lo que más ayuda para
   «arte textil Guadalajara» y para las búsquedas de la marca.
4. **Enlace al sitio en la biografía de @geniastudio y @geniadecoraciontextil** (mismo nombre y teléfono en todos lados).
5. Enlaces desde otros sitios: Pinterest, Facebook, directorios de diseño o decoración, proveedores, hoteles y
   proyectos donde se instalaron piezas.

Expectativa realista: «Genia arte textil» es muy alcanzable en pocas semanas. «Genia» sola compite con otras marcas
del mismo nombre. «Arte textil» a nivel nacional es muy competida: el objetivo realista es «arte textil Guadalajara».

- Logo: los SVG de `assets/img/` están **vectorizados** del logo publicado en Instagram (640 px). Si existe el vector original, reemplázalos
  (y los símbolos `genia-mark`, `genia-script` y `genia-lockup` al inicio de `index.html`).
- Confirmar con la dueña que las fotos corresponden a piezas reales que se venden (varias parecen visualizaciones/renders).
