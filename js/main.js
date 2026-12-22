/* ══════════════════════════════════════════════════════════════
   GENIA ESTUDIO ARTESANAL · lógica de la tienda-landing
   Sin dependencias. Secciones:
     00 Configuración   01 Utilidades      02 Loader          03 Header y menú
     04 Reveal / scroll 05 Catálogo        06 Ficha producto  07 Cotización (carrito)
     08 WhatsApp        09 Arranque        10 (libre)         11 Lupa
   El catálogo vive en js/productos.js (window.GENIA_PRODUCTOS).
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* 00 ── CONFIGURACIÓN ───────────────────────────────────────── */
  var CONFIG = {
    whatsapp: '5213334112709',               // +52 1 33 3411 2709 (solo dígitos, con lada de país)
    sitio: 'https://gina-studio-ten.vercel.app',   // dominio publicado: el mensaje de WhatsApp enlaza a cada pieza (#pieza-id). Si cambia el dominio, cambiarlo aquí
    marca: 'Genia Deco Studio',              // nombre del logo original y de su WhatsApp Business (saludo del mensaje)
    storage: 'genia-cotizacion-v1',          // clave de localStorage de la cotización
    carpetaFotos: 'assets/img/productos/'
  };

  /* 01 ── UTILIDADES ──────────────────────────────────────────── */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var html = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icono(id) { return '<svg class="icon" aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function dos(n) { return (n < 10 ? '0' : '') + n; }

  /* Precios (catálogo 2025-2026, MXN con IVA incluido y redondeados: ver js/productos.js). Cada pieza trae «opciones»
     (medida o presentación con su precio) o un «precioTexto» cuando el catálogo da un rango. «A la medida» siempre se cotiza aparte.
     Sin la palabra «Desde» (pedido de la clienta, 21-dic): la tarjeta muestra la medida más económica CON su precio y debajo
     «Cotiza en otra medida, más grande o más pequeña». */
  var A_MEDIDA = 'A la medida';
  function dinero(n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function tieneOpciones(p) { return !!(p.opciones && p.opciones.length); }
  function sinPrecio(p) { return !tieneOpciones(p) && !/\d/.test(p.precioTexto || ''); }   // gran formato: «Cotiza la medida que deseas»
  function medidasDe(p) { return (tieneOpciones(p) ? p.opciones.map(function (o) { return o.etiqueta; }) : ['Como en la foto']).concat(A_MEDIDA); }
  function medidaInicial(p) { return tieneOpciones(p) ? opcionBase(p).etiqueta : sinPrecio(p) ? A_MEDIDA : medidasDe(p)[0]; }   // gran formato abre en «A la medida» con el campo para escribirla
  function precioDe(p, medida) {
    var o = (p.opciones || []).filter(function (x) { return x.etiqueta === medida; })[0];
    return o ? o.precio : null;
  }
  function opcionBase(p) {                         // la opción más económica: la que muestra la tarjeta y la que abre elegida la ficha
    return p.opciones.reduce(function (a, o) { return o.precio < a.precio ? o : a; });
  }
  function textoPrecio(p) {                        // precio de la tarjeta (sin «Desde»)
    if (tieneOpciones(p)) return dinero(opcionBase(p).precio) + ' MXN';
    if (p.precioTexto) return /\d/.test(p.precioTexto) ? p.precioTexto + ' MXN' : p.precioTexto;
    return 'Precio a cotizar';
  }
  function textoPrecioLinea(p, medida) {           // precio de la medida elegida (cotización y WhatsApp)
    var n = precioDe(p, medida);
    if (n != null) return dinero(n) + ' MXN';
    if (medida === A_MEDIDA) return sinPrecio(p) ? p.precioTexto : 'A cotizar';
    return textoPrecio(p);
  }

  var catalogo = (window.GENIA_PRODUCTOS || []).filter(function (p) { return !p.oculto; });
  var categorias = (window.GENIA_CATEGORIAS || []).filter(function (c) { return catalogo.some(function (p) { return p.categoria === c.id; }); });
  var porId = {}, catPorId = {};
  catalogo.forEach(function (p) { porId[p.id] = p; });
  categorias.forEach(function (c) { catPorId[c.id] = c; });

  /* Fotos: si el archivo aún no existe, el contenedor muestra el recuadro beige con la descripción (.is-empty) */
  function vacio(img) {
    var m = img.closest('.media');
    if (!m) return;
    if (img.classList.contains('media__fondo')) { img.remove(); return; }
    m.classList.add('is-empty'); img.remove();
  }
  document.addEventListener('error', function (e) {
    if (e.target && e.target.tagName === 'IMG') vacio(e.target);
  }, true);
  function revisarFotos(raiz) {
    $$('.media img', raiz).forEach(function (img) {
      if (img.complete && img.naturalWidth === 0) vacio(img);
    });
  }
  function rutaFoto(f) { return CONFIG.carpetaFotos + f; }
  /* Foto de producto: n = índice de la foto.
     Tarjeta (conAlt): la foto se ve COMPLETA (pieza y espacio, sin recortar: pedido de la clienta, 21-dic) sobre un fondo
     difuminado de la misma foto que llena el recuadro; al pasar el cursor aparece «Ver fotos y medidas» (un clic en la foto
     abre la ficha). Sin lupa automática en las tarjetas.
     Ficha (pd__media): foto completa y lupa OPCIONAL: el cliente la activa con un clic o un toque (data-lupa="clic"). Ver · 11. */
  function fotoProducto(p, n, conAlt, clase) {
    var i = n || 0, f = p.fotos[i];
    var ficha = clase === 'pd__media', completa = conAlt || ficha;
    var lupaAttr = ficha ? ' data-lupa="clic"' : '';
    var lupaIco = ficha ? '<span class="media__lupa media__lupa--txt" aria-hidden="true">' + icono('i-lupa') + '<span class="lupa__on">Acercar</span><span class="lupa__off">Alejar</span></span>' : '';
    var foco = function (k) { var v = (p.foco || [])[k]; return v && !completa ? ' style="object-position:' + esc(v) + '"' : ''; };   // encuadre solo donde la foto se recorta
    var fondo = completa ? '<img class="media__fondo" src="' + rutaFoto(f) + '" alt="" aria-hidden="true" loading="lazy" decoding="async">' : '';
    var tag = conAlt && p.etiqueta ? '<span class="media__tag">' + esc(p.etiqueta) + '</span>' : '';
    var cuenta = conAlt && p.fotos.length > 1 ? '<span class="media__count" aria-hidden="true">' + p.fotos.length + ' fotos</span>' : '';
    var ver = conAlt ? '<span class="media__ver" aria-hidden="true">' + (p.fotos.length > 1 ? 'Ver fotos y medidas' : 'Ver medidas y detalles') + '</span>' : '';
    return '<div class="media' + (clase ? ' ' + clase : '') + (completa ? ' media--completa' : '') + (ficha ? ' media--lupa' : '') + '"' + lupaAttr + ' data-foto="' + esc('Foto · ' + p.alt) + '">' + fondo + '<img src="' + rutaFoto(f) +
      '" alt="' + esc(i === 0 ? p.alt : p.nombre + ' · foto ' + (i + 1)) + '" width="900" height="1125" loading="lazy" decoding="async"' + foco(i) + '>' + tag + cuenta + ver + lupaIco + '</div>';
  }

  /* 02 ── LOADER ──────────────────────────────────────────────────
     Escena: solo el logo y el nombre de la marca, centrados. El logo se escribe trazo a trazo (CSS, ver styles.css · 04).
     · Sin porcentaje visible: el progreso interno avanza con el tiempo mínimo y se detiene en 90 % hasta que la página
       termina de cargar; al llegar a 100 % se abre la cortina.
     · Salida: el logo se desvanece y la pantalla se abre en tiras desde el centro.
     Clic, Enter o Esc lo saltan. Visitas repetidas en la sesión: versión rápida (.pl-fast).
     (El tapiz de macramé con física de tela se retiró por ahora; sigue en el historial de git.) */
  function loader(alTerminar) {
    var pre = $('[data-preloader]');
    if (!pre || !html.classList.contains('is-loading')) { alTerminar(); return; }
    var rapido = html.classList.contains('pl-fast');
    var MIN = rapido ? 1900 : 4600;
    try { sessionStorage.setItem('genia-intro', '1'); } catch (e) {}

    var t0 = performance.now(), cargado = document.readyState === 'complete';
    var p = 0, saliendo = false, raf = 0;
    window.addEventListener('load', function () { cargado = true; });
    var tiras = $$('.pl-strips i', pre), cen = (tiras.length - 1) / 2;
    tiras.forEach(function (t, i) { t.style.setProperty('--dl', (Math.abs(i - cen) * 0.05).toFixed(3) + 's'); });

    function cuadro(ahora) {
      var objetivo = Math.min((ahora - t0) / MIN, cargado ? 1 : 0.9);
      p += (objetivo - p) * 0.07; if (objetivo === 1 && 1 - p < 0.004) p = 1;
      if (!saliendo && p === 1) salir();
      if (!saliendo) raf = requestAnimationFrame(cuadro);
    }
    raf = requestAnimationFrame(cuadro);

    function salir() {
      if (saliendo) return; saliendo = true; cancelAnimationFrame(raf);
      pre.classList.add('is-leaving');
      setTimeout(function () { pre.classList.add('is-gone'); html.classList.remove('is-loading'); alTerminar(); }, 640);
      setTimeout(function () { pre.remove(); }, 2300);
    }
    pre.addEventListener('click', salir);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' || e.key === 'Enter') salir(); });
    setTimeout(salir, 11000);   // red de seguridad
  }

  /* 03 ── HEADER Y MENÚ MÓVIL ─────────────────────────────────── */
  function header() {
    var h = $('#header');
    function onScroll() { h.classList.toggle('is-scrolled', window.scrollY > 24); }
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

    var btn = $('#menu-btn');
    function menu(abrir) {
      html.classList.toggle('menu-open', abrir);
      html.classList.toggle('no-scroll', abrir);
      btn.setAttribute('aria-expanded', String(abrir));
      btn.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
    }
    btn.addEventListener('click', function () { menu(!html.classList.contains('menu-open')); });
    $$('#menu a').forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1024) menu(false); });

    // Sección activa en la navegación
    var enlaces = $$('.nav a');
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (items) {
      items.forEach(function (it) {
        if (!it.isIntersecting) return;
        enlaces.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + it.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    enlaces.forEach(function (a) { var s = $(a.getAttribute('href')); if (s) io.observe(s); });
  }

  /* 04 ── REVEAL AL HACER SCROLL ──────────────────────────────── */
  var revealIO = null;
  function reveal(raiz) {
    var els = $$('.reveal:not(.is-in)', raiz);
    if (!('IntersectionObserver' in window) || reduce) { els.forEach(function (e) { e.classList.add('is-in'); }); return; }
    revealIO = revealIO || new IntersectionObserver(function (items) {
      items.forEach(function (it) { if (it.isIntersecting) { it.target.classList.add('is-in'); revealIO.unobserve(it.target); } });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (e) { revealIO.observe(e); });
  }

  /* 05 ── CATÁLOGO EN PESTAÑAS ────────────────────────────────────
     Una pestaña por apartado + "Ver todo" (todas las piezas). Al elegir una pestaña el panel se desvanece,
     cambia y las piezas entran escalonadas. Accesible (tablist/tab/tabpanel, flechas ← →, Inicio/Fin) y con enlace
     directo: #cat-arte-3d, #cat-tejido-intuitivo, #cat-lineal, #cat-decoracion-pared, #cat-gran-formato, #cat-lamparas. */
  var cont = $('[data-catalogo]'), tabs = $('[data-cat-nav]'), catActual = null;
  var TODO = { id: 'todo', nombre: 'Toda la colección',
    intro: 'Las ' + catalogo.length + ' piezas de nuestras ' + categorias.length + ' líneas de arte textil, hechas a mano en Guadalajara.' };
  /* Tarjeta: foto, nombre, medidas y precio de catálogo. Si la pieza tiene varias medidas o presentaciones,
     el botón abre la ficha para elegir (así nunca se agrega una medida que el cliente no escogió). */
  function tarjeta(p, i, conApartado) {
    var meta = [conApartado ? (catPorId[p.categoria] || {}).nombre : '', p.resumen].filter(Boolean).map(esc).join(' · ');
    var elegir = tieneOpciones(p) && p.opciones.length > 1, varias = p.fotos.length > 1;
    return '<article class="card reveal" style="--d:' + ((i % 3) * 0.08).toFixed(2) + 's">' +
      (varias ? sliderTarjeta(p) : '') +
      '<button type="button" class="card__open" data-open="' + esc(p.id) + '" aria-label="Ver ' + esc(p.nombre) + ' · ' + esc(textoPrecio(p)) + '">' +
        (varias ? '' : fotoProducto(p, 0, true)) +
        '<span class="card__name">' + esc(p.nombre) + '</span>' +
        (meta ? '<span class="card__meta">' + meta + '</span>' : '') +
        precioTarjeta(p) +
      '</button>' +
      (elegir
        ? '<button type="button" class="btn btn--ghost card__add" data-open="' + esc(p.id) + '">' + icono('i-plus') + 'Elegir medida y agregar</button>'
        : '<button type="button" class="btn btn--ghost card__add" data-add="' + esc(p.id) + '">' + icono('i-plus') + 'Agregar a mi cotización</button>') +
    '</article>';
  }
  /* Tarjeta con 2 o más fotos (pedido de la clienta, 22-dic: «para deslizar y puedan ver ambas en el mismo recuadro»):
     las fotos se deslizan dentro del recuadro (dedo o trackpad; flechas al pasar el cursor) y los puntos marcan cuál se ve.
     Va FUERA del botón de la tarjeta: dentro de un <button> Safari y Firefox no dejan deslizar ni caben las flechas.
     Un clic o toque en la foto abre la ficha en esa misma foto. Estilos: styles.css · 24. */
  function sliderTarjeta(p) {
    var n = p.fotos.length, nom = esc(p.nombre);
    var slides = p.fotos.map(function (f, i) {
      var r = rutaFoto(f);
      return '<div class="slider__slide" data-open="' + esc(p.id) + '" data-foto-i="' + i + '" role="group" aria-roledescription="foto" aria-label="Foto ' + (i + 1) + ' de ' + n + '">' +
        '<div class="media media--completa" data-foto="' + esc('Foto · ' + p.alt) + '"><img class="media__fondo" src="' + r + '" alt="" aria-hidden="true" loading="lazy" decoding="async">' +
        '<img src="' + r + '" alt="' + esc(i === 0 ? p.alt : p.nombre + ' · foto ' + (i + 1)) + '" width="900" height="900" loading="lazy" decoding="async"></div></div>';
    }).join('');
    var puntos = p.fotos.map(function (f, i) { return '<i' + (i === 0 ? ' class="is-on"' : '') + '></i>'; }).join('');
    return '<div class="slider" data-slider role="region" aria-roledescription="carrusel" aria-label="Fotos de ' + nom + '">' +
      '<div class="slider__track" data-slider-track>' + slides + '</div>' +
      (p.etiqueta ? '<span class="media__tag">' + esc(p.etiqueta) + '</span>' : '') +
      '<button type="button" class="slider__btn slider__btn--prev" data-slider-go="-1" aria-label="Foto anterior de ' + nom + '">' + icono('i-arrow') + '</button>' +
      '<button type="button" class="slider__btn slider__btn--next" data-slider-go="1" aria-label="Foto siguiente de ' + nom + '">' + icono('i-arrow') + '</button>' +
      '<span class="slider__dots" aria-hidden="true">' + puntos + '</span>' +
      '<span class="media__ver" aria-hidden="true">Ver fotos y medidas</span></div>';
  }
  function indiceSlider(track) { return track.clientWidth ? Math.round(track.scrollLeft / track.clientWidth) : 0; }
  function moverSlider(sl, paso) {
    var track = $('[data-slider-track]', sl), n = track.children.length;
    var j = (indiceSlider(track) + paso + n) % n, x = j * track.clientWidth;
    try { track.scrollTo({ left: x, behavior: reduce ? 'auto' : 'smooth' }); } catch (e) { track.scrollLeft = x; }
  }
  function puntosSlider(track) {                     // los puntos siguen a la foto visible (al deslizar o con las flechas)
    var i = indiceSlider(track), sl = track.parentNode;
    $$('.slider__dots i', sl).forEach(function (d, k) { d.classList.toggle('is-on', k === i); });
  }
  /* Las fotos 2, 3… de cada carrusel se piden en cuanto la tarjeta se acerca a la pantalla, para que al deslizar ya estén
     (la carga diferida del navegador no siempre las ve dentro de un recuadro que se desliza de lado) */
  function precargarSliders(raiz) {
    var sl = $$('[data-slider]', raiz);
    function cargar(s) { $$('img', s).forEach(function (img) { img.loading = 'eager'; }); }
    if (!('IntersectionObserver' in window)) { sl.forEach(cargar); return; }
    var io = new IntersectionObserver(function (items) {
      items.forEach(function (it) { if (it.isIntersecting) { cargar(it.target); io.unobserve(it.target); } });
    }, { rootMargin: '300px 0px' });
    sl.forEach(function (s) { io.observe(s); });
  }
  /* Precio de la tarjeta: monto + la medida a la que corresponde, y debajo la invitación a cotizar otra medida */
  function precioTarjeta(p) {
    var o = tieneOpciones(p) ? opcionBase(p) : null;
    var medida = o && p.opciones.length > 1 ? '<small>' + esc(o.etiqueta) + '</small>' : '';   // con una sola medida, el resumen ya la dice
    var cotiza = tieneOpciones(p) || /\d/.test(p.precioTexto || '') ? '<span class="card__cotiza">Cotiza en otra medida, más grande o más pequeña</span>' : '';
    return '<span class="card__precio"><b>' + esc(textoPrecio(p)) + '</b>' + medida + '</span>' + cotiza;
  }
  /* Rejilla de un apartado: todas las piezas seguidas, de 3 en 3 sin huecos (pedido de la clienta, 21-dic: antes los
     subtítulos por grupo dejaban filas de 2 y de 1). El orden del catálogo se respeta. */
  function rejilla(items, todo) {                   // en «Ver todo» cada tarjeta dice también su apartado
    return items.map(function (p, n) { return tarjeta(p, n, todo); }).join('');
  }
  function idDesdeHash() {
    if (location.hash.indexOf('#cat-') !== 0) return null;
    var id = location.hash.slice(5);
    return catPorId[id] || id === 'todo' ? id : null;
  }
  function pintarCatalogo() {
    if (!cont || !tabs) return;
    tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'Apartados de la colección');
    tabs.innerHTML = categorias.concat([TODO]).map(function (c, i) {
      var todo = c.id === 'todo', n = todo ? catalogo.length : catalogo.filter(function (p) { return p.categoria === c.id; }).length;
      return '<button type="button" role="tab" class="cat-nav__a' + (todo ? ' cat-nav__a--todo' : '') + '" id="tab-' + c.id + '" data-cat="' + c.id +
        '" aria-controls="panel-coleccion" aria-selected="false" tabindex="-1">' + (todo ? '' : '<span>' + dos(i + 1) + '</span>') +
        esc(todo ? 'Ver todo' : c.nombre) + '<small>' + n + '</small></button>';
    }).join('');
    cont.id = 'panel-coleccion'; cont.setAttribute('role', 'tabpanel'); cont.setAttribute('tabindex', '-1');
    // Si la barra no cabe (tablet, celular, laptops angostas), un desvanecido en el borde avisa que hay más pestañas
    var barraNav = tabs.closest('.cat-nav');
    function bordesBarra() {
      var fin = tabs.scrollWidth - tabs.clientWidth;
      barraNav.classList.toggle('hay-izq', tabs.scrollLeft > 4);
      barraNav.classList.toggle('hay-der', tabs.scrollLeft < fin - 4);
    }
    tabs.addEventListener('scroll', bordesBarra, { passive: true });
    window.addEventListener('resize', bordesBarra);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(bordesBarra);
    bordesBarra();
    tabs.addEventListener('click', function (e) { var b = e.target.closest('[data-cat]'); if (b) mostrar(b.getAttribute('data-cat'), true); });
    tabs.addEventListener('keydown', function (e) {
      var lista = $$('[role="tab"]', tabs), i = lista.indexOf(document.activeElement), j = -1;
      if (i < 0) return;
      if (e.key === 'ArrowRight') j = (i + 1) % lista.length;
      else if (e.key === 'ArrowLeft') j = (i - 1 + lista.length) % lista.length;
      else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = lista.length - 1;
      if (j < 0) return;
      e.preventDefault(); lista[j].focus(); mostrar(lista[j].getAttribute('data-cat'), true);
    });
    cont.addEventListener('click', function (e) {
      var add = e.target.closest('[data-add]');
      if (add) { var p = porId[add.getAttribute('data-add')]; if (p) { agregar({ p: p, medida: medidaInicial(p), color: OPC.color[0], qty: 1 }); aviso('Agregado a tu cotización · ' + p.ref); } return; }
      var go = e.target.closest('[data-slider-go]');
      if (go) { moverSlider(go.closest('[data-slider]'), +go.getAttribute('data-slider-go')); return; }
      var open = e.target.closest('[data-open]');
      if (open) abrirFicha(open.getAttribute('data-open'), +(open.getAttribute('data-foto-i') || 0));
    });
    var tPuntos = 0;                                   // «scroll» no burbujea: se escucha en captura para todos los carruseles
    cont.addEventListener('scroll', function (e) {
      var t = e.target; if (!t.hasAttribute || !t.hasAttribute('data-slider-track')) return;
      cancelAnimationFrame(tPuntos); tPuntos = requestAnimationFrame(function () { puntosSlider(t); });
    }, true);
    window.addEventListener('hashchange', function () {
      var pz = location.hash.match(/^#pieza-(.+)$/);                       // enlace a una pieza con la página ya abierta
      if (pz && porId[pz[1]]) { abrirFicha(pz[1]); return; }
      var id = idDesdeHash(); if (!id) return;
      mostrar(id, false); $('#coleccion').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    });
    mostrar(idDesdeHash() || (categorias[0] && categorias[0].id), false, true);
  }
  function mostrar(id, porUsuario, inicial) {
    var c = id === 'todo' ? TODO : catPorId[id];
    if (!c || id === catActual) return;
    catActual = id;
    $$('[role="tab"]', tabs).forEach(function (b) {
      var on = b.getAttribute('data-cat') === id;
      b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; b.classList.toggle('is-active', on);
      // Solo desliza la barra si la pestaña elegida no se ve completa (en escritorio no se mueve)
      if (on && (b.offsetLeft < tabs.scrollLeft || b.offsetLeft + b.offsetWidth > tabs.scrollLeft + tabs.clientWidth))
        tabs.scrollTo({ left: b.offsetLeft - 20, behavior: reduce || inicial ? 'auto' : 'smooth' });
    });
    cont.setAttribute('aria-labelledby', 'tab-' + id);
    var todo = id === 'todo', items = todo ? catalogo : catalogo.filter(function (p) { return p.categoria === id; });
    var contenido =
      '<header class="apartado__head' + (todo ? ' apartado__head--todo' : '') + ' reveal">' +
        (todo ? '' : '<span class="apartado__n">' + dos(categorias.indexOf(c) + 1) + '</span>') +
        '<div><h3 class="apartado__t">' + esc(c.nombre) + '</h3><p class="apartado__intro">' + esc(c.intro) + '</p>' +
        '<p class="apartado__iva">Precios en pesos mexicanos con IVA incluido · Personalizables en medida, color y diseño</p></div>' +
        '<span class="apartado__count">' + items.length + (items.length === 1 ? ' pieza' : ' piezas') + '</span></header>' +
      '<div class="grid">' + rejilla(items, todo) + '</div>';
    function pintar() { cont.innerHTML = contenido; revisarFotos(cont); lupa(cont); textos(cont); precargarSliders(cont); }
    if (inicial) { pintar(); return; }                                            // el loader revela la primera vez
    // Si la barra de pestañas está fija y el panel quedó arriba, regresa al inicio del panel
    function alInicio() {
      var barra = tabs.closest('.cat-nav').getBoundingClientRect().bottom, top = cont.getBoundingClientRect().top;
      if (porUsuario && top < barra) window.scrollBy({ top: top - barra - 12, behavior: 'auto' });
    }
    if (reduce) { pintar(); alInicio(); reveal(cont); return; }
    cont.style.minHeight = cont.offsetHeight + 'px';
    cont.classList.add('is-out');
    setTimeout(function () {
      pintar(); alInicio();
      cont.classList.remove('is-out');
      requestAnimationFrame(function () { cont.style.minHeight = ''; reveal(cont); });
    }, 230);
  }

  /* 06 ── FICHA DE PRODUCTO ─────────────────────────────────────
     Medida: las opciones del catálogo, cada una con su precio, y al final «A la medida» (se cotiza).
     El precio grande cambia con la medida elegida. Si el cliente elige «A la medida» o color «Personalizado»,
     aparece un campo para escribir QUÉ medida o QUÉ colores: ese dato viaja a la cotización y al mensaje de WhatsApp. */
  var OPC = { color: ['Como en la foto', 'Personalizado'] };
  var pd = $('#pd'), actual = null, sel = {};
  /* Referencia de cada pieza: GEN-<apartado>-<n> (p. ej. GEN-3D-02, GEN-LA-01). Se puede fijar a mano con "ref" en productos.js */
  var PREFIJO = { 'arte-3d': '3D', 'tejido-intuitivo': 'TI', lineal: 'LI', 'decoracion-pared': 'DP', 'gran-formato': 'GF', lamparas: 'LA' };
  categorias.forEach(function (c) {
    catalogo.filter(function (p) { return p.categoria === c.id; }).forEach(function (p, i) {
      if (!p.ref) p.ref = 'GEN-' + (PREFIJO[c.id] || c.id.slice(0, 2).toUpperCase()) + '-' + dos(i + 1);
    });
  });
  function enlacePieza(p) { return CONFIG.sitio ? CONFIG.sitio.replace(/\/$/, '') + '/#pieza-' + p.id : (p.ig && p.ig.url) || ''; }
  function opciones(nombre, valores, elegido, precio) {
    return valores.map(function (v) {
      var extra = precio ? precio(v) : '';
      return '<label><input type="radio" name="' + nombre + '" value="' + esc(v) + '"' + (v === elegido ? ' checked' : '') + '><span>' + esc(v) +
        (extra ? '<em>' + esc(extra) + '</em>' : '') + '</span></label>';
    }).join('');
  }
  function precioOpcion(v) {
    if (v === A_MEDIDA) return 'Se cotiza';
    var n = precioDe(actual, v); return n != null ? dinero(n) : '';
  }
  function pintarPrecio() {
    var aMedida = sel.medida === A_MEDIDA;
    $('[data-pd-precio]', pd).textContent = textoPrecioLinea(actual, sel.medida);
    $('[data-pd-precio-nota]', pd).textContent = aMedida ? 'Te cotizamos la medida que necesites, sin compromiso'
      : sinPrecio(actual) ? 'Agrégala a tu cotización y dinos la medida: te enviamos el precio por WhatsApp' + (actual.nota ? ' · ' + actual.nota : '')
      : 'IVA incluido · Cotiza en otra medida, más grande o más pequeña' + (actual.nota ? ' · ' + actual.nota : '');
  }
  function verFoto(i) {
    var m = $('[data-pd-media]', pd);
    m.outerHTML = fotoProducto(actual, i, false, 'pd__media').replace('<div class="media', '<div data-pd-media class="media');
    lupa(pd);
    $$('[data-pd-thumb]', pd).forEach(function (b) { b.setAttribute('aria-current', String(+b.getAttribute('data-pd-thumb') === i)); });
    revisarFotos(pd);
  }
  function detallesVisibles() {
    $('[data-det-medida]', pd).hidden = sel.medida !== A_MEDIDA;
    $('[data-det-color]', pd).hidden = sel.color !== OPC.color[1];
  }
  function abrirFicha(id, foto) {
    var p = porId[id]; if (!p || !pd) return;
    var f0 = Math.min(Math.max(foto || 0, 0), p.fotos.length - 1);     // desde un carrusel: abre en la foto que se veía
    actual = p; sel = { medida: medidaInicial(p), color: OPC.color[0], medidaDet: '', colorDet: '', qty: 1 };
    $('[data-pd-cat]', pd).textContent = (catPorId[p.categoria] || {}).nombre || '';
    $('[data-pd-ref]', pd).textContent = 'Ref. ' + p.ref;
    $('[data-pd-name]', pd).textContent = p.nombre;
    if (!reduce) partir($('[data-pd-name]', pd), '', true);
    $('[data-pd-desc]', pd).textContent = p.descripcion;
    var ficha = (p.ficha || []).concat([['Elaboración', 'Hecho a mano en Guadalajara']]);
    $('[data-pd-ficha]', pd).innerHTML = ficha.map(function (f) { return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('');
    $('[data-pd-thumbs]', pd).innerHTML = p.fotos.length > 1 ? p.fotos.map(function (f, i) {
      return '<button type="button" class="pd__thumb" data-pd-thumb="' + i + '" aria-label="Ver foto ' + (i + 1) + '" aria-current="' + (i === 0) + '"><img src="' + rutaFoto(f) + '" alt=""></button>';
    }).join('') : '';
    $('[data-pd-medida-leg]', pd).textContent = tieneOpciones(p) ? (p.opciones.length > 1 ? 'Elige la medida' : 'Medida') : 'Medida';
    $('[data-pd-medidas]', pd).innerHTML = opciones('medida', medidasDe(p), sel.medida, precioOpcion);
    $('[data-pd-colores]', pd).innerHTML = opciones('color', OPC.color, sel.color);
    $('[data-pd-medida-det]', pd).value = ''; $('[data-pd-color-det]', pd).value = '';
    $('[data-pd-qty]', pd).textContent = '1';
    var ig = $('[data-pd-ig]', pd);
    if (p.ig && p.ig.url) { ig.hidden = false; ig.href = p.ig.url; ig.querySelector('span').textContent = 'Ver publicación en Instagram · @' + p.ig.cuenta; } else ig.hidden = true;
    detallesVisibles(); pintarPrecio(); verFoto(f0); actualizarEnlaceFicha();
    abrirDialogo(pd);
  }
  function lineaFicha() { return { p: actual, medida: sel.medida, color: sel.color, medidaDet: sel.medidaDet, colorDet: sel.colorDet, qty: sel.qty }; }
  function actualizarEnlaceFicha() { $('[data-pd-wa]', pd).href = waLink(mensaje([lineaFicha()], datosCliente())); }
  if (pd) {
    pd.addEventListener('change', function (e) {
      if (e.target.name === 'medida') { sel.medida = e.target.value; detallesVisibles(); pintarPrecio(); if (sel.medida === A_MEDIDA) $('[data-pd-medida-det]', pd).focus(); }
      if (e.target.name === 'color') { sel.color = e.target.value; detallesVisibles(); if (sel.color === OPC.color[1]) $('[data-pd-color-det]', pd).focus(); }
      actualizarEnlaceFicha();
    });
    pd.addEventListener('input', function (e) {
      if (e.target.matches('[data-pd-medida-det]')) sel.medidaDet = e.target.value.trim();
      if (e.target.matches('[data-pd-color-det]')) sel.colorDet = e.target.value.trim();
      actualizarEnlaceFicha();
    });
    pd.addEventListener('click', function (e) {
      var th = e.target.closest('[data-pd-thumb]');
      if (th) { verFoto(+th.getAttribute('data-pd-thumb')); return; }
      if (e.target.closest('[data-pd-minus]')) sel.qty = Math.max(1, sel.qty - 1);
      else if (e.target.closest('[data-pd-plus]')) sel.qty = Math.min(20, sel.qty + 1);
      else if (e.target.closest('[data-pd-add]')) {
        agregar(lineaFicha()); cerrarDialogo(pd); aviso('Agregado a tu cotización · ' + actual.ref); return;
      }
      else return;
      $('[data-pd-qty]', pd).textContent = sel.qty; actualizarEnlaceFicha();
    });
  }

  /* 07 ── MI COTIZACIÓN ─────────────────────────────────────────
     Guarda en el navegador la lista y los datos del cliente (si cierra la página, al volver siguen ahí). */
  var cartDlg = $('#cart'), pedido = [], KEY_DATOS = CONFIG.storage + '-datos';
  function cargar() {
    try { pedido = JSON.parse(localStorage.getItem(CONFIG.storage) || '[]'); } catch (e) { pedido = []; }
    pedido = pedido.filter(function (l) { return porId[l.id]; });                 // descarta piezas que ya no existen
    pedido.forEach(function (l) {                                                 // y medidas que ya no están en el catálogo
      var m = medidasDe(porId[l.id]); if (m.indexOf(l.medida) < 0) { l.medida = m[0]; l.k = clave(l); }
    });
    try {
      var d = JSON.parse(localStorage.getItem(KEY_DATOS) || '{}');
      $$('[data-dato]').forEach(function (el) { if (d[el.getAttribute('data-dato')]) el.value = d[el.getAttribute('data-dato')]; });
    } catch (e) {}
  }
  function guardar() { try { localStorage.setItem(CONFIG.storage, JSON.stringify(pedido)); } catch (e) {} }
  function guardarDatos() { try { localStorage.setItem(KEY_DATOS, JSON.stringify(datosCliente())); } catch (e) {} }
  function datosCliente() {
    var d = {}; $$('[data-dato]').forEach(function (el) { d[el.getAttribute('data-dato')] = el.value.trim(); }); return d;
  }
  function clave(l) { return [l.id, l.medida, l.medidaDet || '', l.color, l.colorDet || ''].join('|'); }
  function agregar(it) {
    var nueva = { id: it.p.id, medida: it.medida, color: it.color, medidaDet: it.medidaDet || '', colorDet: it.colorDet || '', qty: it.qty };
    nueva.k = clave(nueva);
    var l = pedido.filter(function (x) { return x.k === nueva.k; })[0];
    if (l) l.qty = Math.min(20, l.qty + nueva.qty); else pedido.push(nueva);
    guardar(); pintarPedido(true);
  }
  function textoMedida(l) { return l.medida === A_MEDIDA ? 'A la medida' + (l.medidaDet ? ' — ' + l.medidaDet : ' (por definir)') : l.medida; }
  function textoColor(l) { return l.color === OPC.color[1] ? 'Personalizado' + (l.colorDet ? ' — ' + l.colorDet : ' (por definir)') : 'Como en la foto'; }
  function lineas() { return pedido.map(function (l) { return { p: porId[l.id], medida: l.medida, color: l.color, medidaDet: l.medidaDet, colorDet: l.colorDet, qty: l.qty }; }); }
  /* Total estimado: suma lo que tiene precio de catálogo; lo que es a la medida o tiene precio en rango queda «a cotizar» */
  function totales(items) {
    var r = { piezas: 0, suma: 0, pendientes: 0 };
    items.forEach(function (it) {
      var n = precioDe(it.p, it.medida); r.piezas += it.qty;
      if (n != null) r.suma += n * it.qty; else r.pendientes += it.qty;
    });
    return r;
  }
  function textoPrecioCant(it) {
    var n = precioDe(it.p, it.medida);
    var txt = n != null && it.qty > 1 ? dinero(n) + ' c/u · ' + dinero(n * it.qty) + ' MXN' : textoPrecioLinea(it.p, it.medida);
    if (n != null && it.p.volumen && it.qty >= it.p.volumen) txt += ' · desde ' + it.p.volumen + ' piezas el precio baja';   // tubos: precio por volumen
    return txt;
  }

  function pintarPedido(rebote) {
    var n = pedido.reduce(function (s, l) { return s + l.qty; }, 0);
    $$('[data-cart-count]').forEach(function (el) { el.textContent = n; });
    var btn = $('.cart-btn'); btn.classList.toggle('has-items', n > 0);
    if (rebote) { btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump'); }
    var cuerpo = $('[data-cart-body]'), pie = $('[data-cart-foot]');
    $('[data-cart-enviado]').hidden = true;
    if (!pedido.length) {
      cuerpo.innerHTML = '<div class="cart__empty"><p>Tu cotización está vacía.<br>Agrega piezas desde la colección y envíala por WhatsApp para confirmar precio y entrega.</p><button type="button" class="btn btn--ghost" data-close-go="#coleccion">Ver colección</button></div>';
      pie.hidden = true; return;
    }
    cuerpo.innerHTML = pedido.map(function (l) {
      var p = porId[l.id];
      return '<div class="line" data-k="' + esc(l.k) + '">' + fotoProducto(p, 0, false).replace('loading="lazy"', '') +
        '<div><p class="line__ref">Ref. ' + esc(p.ref) + '</p><p class="line__name">' + esc(p.nombre) + '</p>' +
        '<p class="line__meta">Medida: ' + esc(textoMedida(l)) + '<br>Color: ' + esc(textoColor(l)) + '</p>' +
        '<p class="line__precio">' + esc(textoPrecioCant({ p: p, medida: l.medida, qty: l.qty })) + '</p>' +
        '<div class="line__row"><div class="qty"><button type="button" data-dec aria-label="Menos">' + icono('i-minus') + '</button><output>' + l.qty + '</output><button type="button" data-inc aria-label="Más">' + icono('i-plus') + '</button></div>' +
        '<button type="button" class="line__rm" data-rm>Quitar</button></div></div></div>';
    }).join('');
    revisarFotos(cuerpo);
    $('[data-cart-piezas]').textContent = n;
    var tt = totales(lineas());
    $('[data-cart-suma]').textContent = tt.suma ? dinero(tt.suma) : 'A cotizar';
    var pend = $('[data-cart-pend]');
    pend.hidden = !(tt.pendientes && tt.suma);
    pend.textContent = '+ ' + tt.pendientes + (tt.pendientes === 1 ? ' pieza a cotizar' : ' piezas a cotizar') + ' (a la medida o con precio según medida)';
    pie.hidden = false; actualizarEnvio();
  }
  function actualizarEnvio() { $('[data-cart-send]').href = waLink(mensaje(lineas(), datosCliente())); }
  if (cartDlg) {
    cartDlg.addEventListener('click', function (e) {
      var go = e.target.closest('[data-close-go]');
      if (go) { cerrarDialogo(cartDlg); return; }
      if (e.target.closest('[data-cart-send]')) {                                // al enviar: confirmación y opción de vaciar
        actualizarEnvio(); guardarDatos(); aviso('Abriendo WhatsApp con tu cotización…');
        setTimeout(function () { $('[data-cart-enviado]').hidden = false; }, 600);
        return;
      }
      var fila = e.target.closest('.line');
      if (fila) {
        var l = pedido.filter(function (x) { return x.k === fila.getAttribute('data-k'); })[0]; if (!l) return;
        if (e.target.closest('[data-inc]')) l.qty = Math.min(20, l.qty + 1);
        else if (e.target.closest('[data-dec]')) l.qty = Math.max(1, l.qty - 1);
        else if (e.target.closest('[data-rm]')) pedido = pedido.filter(function (x) { return x !== l; });
        else return;
        guardar(); pintarPedido();
      }
      if (e.target.closest('[data-cart-clear]')) { pedido = []; guardar(); pintarPedido(); aviso('Lista vacía: puedes empezar una nueva cotización'); }
    });
    cartDlg.addEventListener('input', function () { guardarDatos(); actualizarEnvio(); });
    cartDlg.addEventListener('change', function () { guardarDatos(); actualizarEnvio(); });
  }
  $$('[data-open-cart]').forEach(function (b) { b.addEventListener('click', function () { pintarPedido(); abrirDialogo(cartDlg); }); });
  // Cualquier botón con data-open-pieza (p. ej. «Ver pieza» en la portada) abre la ficha de esa pieza
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-open-pieza]'); if (b) abrirFicha(b.getAttribute('data-open-pieza')); });

  /* Diálogos nativos: foco atrapado y Esc los cierra; aquí se agrega clic en el fondo y bloqueo de scroll */
  function abrirDialogo(d) {
    if (!d) return;
    if (typeof d.showModal === 'function') { if (!d.open) d.showModal(); } else d.setAttribute('open', '');
    html.classList.add('no-scroll');
  }
  function cerrarDialogo(d) {
    if (d.open) { if (typeof d.close === 'function') d.close(); else d.removeAttribute('open'); }
    liberarScroll();
  }
  function liberarScroll() { if (!$('dialog[open]') && !html.classList.contains('menu-open')) html.classList.remove('no-scroll'); }
  $$('dialog').forEach(function (d) {
    d.addEventListener('click', function (e) {
      if (e.target === d || e.target.closest('[data-close]')) cerrarDialogo(d);
      var go = e.target.closest('[data-close-go]');
      if (go) {
        var destino = go.getAttribute('data-close-go'), t = $(destino);
        if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); else location.href = 'index.html' + destino;   // desde galeria.html
      }
    });
    d.addEventListener('close', liberarScroll);
  });

  var toastEl = $('[data-toast]'), toastT;
  function aviso(txt) {
    if (!toastEl) return;
    toastEl.textContent = txt; toastEl.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2200);
  }

  /* 08 ── WHATSAPP ──────────────────────────────────────────────
     Enlace directo api.whatsapp.com (wa.me redirige y corrompe caracteres especiales como los emojis).
     El mensaje usa el formato de WhatsApp (*negritas*) para que se lea de un vistazo. */
  function waLink(texto) { return 'https://api.whatsapp.com/send?phone=' + CONFIG.whatsapp + '&text=' + encodeURIComponent(texto); }
  function mensaje(items, d) {
    d = d || {};
    var t = 'Hola, ' + CONFIG.marca + '.\n';
    if (!items.length) return t + 'Me interesan sus piezas de arte textil. ¿Me pueden dar información y cotización?';
    var total = items.reduce(function (s, it) { return s + it.qty; }, 0);
    t += 'Me gustaría cotizar ' + (total === 1 ? 'esta pieza' : 'estas piezas') + ':\n';
    items.forEach(function (it, i) {
      var link = enlacePieza(it.p);
      t += '\n*' + (i + 1) + '. ' + it.p.nombre + '*\n' +
        'Ref. ' + it.p.ref + ' · Cantidad: ' + it.qty + '\n' +
        'Medida: ' + textoMedida(it) + '\n' +
        'Color: ' + textoColor(it) + '\n' +
        'Precio: ' + (sinPrecio(it.p) ? 'A cotizar' : textoPrecioCant(it)) + '\n' +
        (link ? 'Ver pieza: ' + link + '\n' : '');
    });
    var tt = totales(items);
    if (items.length > 1 || total > 1) t += '\n*Total: ' + total + (total === 1 ? ' pieza' : ' piezas') + '*\n';
    if (tt.suma) t += '*Total estimado: ' + dinero(tt.suma) + ' MXN (IVA incluido)*' + (tt.pendientes ? '\n+ ' + tt.pendientes + (tt.pendientes === 1 ? ' pieza' : ' piezas') + ' a cotizar' : '') + '\n';
    var datos = [['Nombre', d.nombre], ['Ciudad / C.P.', d.ciudad], ['Tipo de espacio', d.espacio], ['Detalles', d.notas]].filter(function (x) { return x[1]; });
    if (datos.length) t += '\n*Mis datos*\n' + datos.map(function (x) { return x[0] + ': ' + x[1]; }).join('\n') + '\n';
    return t + '\n¿Me confirman el precio final, el tiempo de elaboración y el costo de envío? Gracias.';
  }
  var MENSAJES = {
    general: 'Hola, ' + CONFIG.marca + '. Me interesan sus piezas de arte textil. ¿Me pueden dar información y cotización?',
    proyecto: 'Hola, ' + CONFIG.marca + '. Me interesa cotizar una pieza personalizada (medida, color o diseño) para mi espacio (hogar, hotel, oficina o proyecto). Les cuento:',
    materiales: 'Hola, ' + CONFIG.marca + '. Me interesa adquirir materiales (hilos, fibras, cuerdas). ¿Qué tienen disponible y en qué precios?'
  };
  function enlacesWhatsApp() {
    $$('[data-wa]').forEach(function (a) { a.href = waLink(MENSAJES[a.getAttribute('data-wa')] || MENSAJES.general); });
  }

  /* 10 ── (La firma «Genia» gigante del pie se retiró el 21-dic: ahora el pie lleva el símbolo de fondo, solo CSS) */

  /* 11 ── LUPA ───────────────────────────────────────────────────
     En «El estudio», en «A la medida» y en la ficha de cada pieza (ahí solo si el cliente la activa, modo «clic»).
     Cada [data-lupa]: al pasar el cursor, la foto se acerca hacia el punto que señala (CSS .is-lupa escala la foto;
     JS mueve el origen del zoom, --ox/--oy, con un seguimiento suave). Con data-lupa="crece" (la insignia),
     además la insignia crece desde su esquina. Con data-lupa="cursor" (tarjetas) solo responde al cursor, porque
     un toque en la tarjeta abre la ficha, donde la lupa sí funciona con el dedo.
     Táctil: un toque acerca en ese punto · deslizar el dedo recorre la foto · otro toque (o salir de la pantalla) regresa.
     Con data-lupa="clic" (ficha de producto, pedido de la clienta 21-dic: «que si desean hacer zoom pudieran elegirlo»)
     NO se activa sola: un clic o un toque acerca, mover el cursor o el dedo recorre la foto, otro clic aleja.
     lupa(raiz) se puede llamar de nuevo tras dibujar fotos (catálogo, ficha): cada foto se conecta una sola vez. */
  function lupa(raiz) {
    $$('[data-lupa]', raiz).forEach(function (foto) {
      if (foto.lupaLista) return;
      foto.lupaLista = true;
      var modo = foto.getAttribute('data-lupa');
      var marca = modo === 'crece' ? foto.closest('.about__insignia') || foto : foto;   // recibe .is-lupa
      var ox = 50, oy = 50, gx = 50, gy = 50, activa = false, raf = 0, toque = null;
      function cuadro() {
        ox += (gx - ox) * .2; oy += (gy - oy) * .2;
        foto.style.setProperty('--ox', ox.toFixed(2) + '%'); foto.style.setProperty('--oy', oy.toFixed(2) + '%');
        raf = activa || Math.abs(gx - ox) + Math.abs(gy - oy) > .05 ? requestAnimationFrame(cuadro) : 0;
      }
      function apuntar(e) {
        var r = foto.getBoundingClientRect();
        gx = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100));
        gy = Math.max(0, Math.min(100, (e.clientY - r.top) / r.height * 100));
        if (!raf) raf = requestAnimationFrame(cuadro);
      }
      function entrar(e) { activa = true; marca.classList.add('is-lupa'); apuntar(e); }
      function salir() { activa = false; marca.classList.remove('is-lupa'); gx = gy = 50; if (!raf) raf = requestAnimationFrame(cuadro); }
      var clic = modo === 'clic';
      // Cursor
      foto.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && !clic) entrar(e); });
      foto.addEventListener('pointermove', function (e) { if (activa && (e.pointerType === 'mouse' || toque)) apuntar(e); });
      foto.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && activa) salir(); });
      if (clic) foto.addEventListener('click', function (e) { if (activa) salir(); else entrar(e); });   // clic o toque: lo elige el cliente
      if (modo === 'cursor') return;
      // Táctil / lápiz
      foto.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse') return;
        toque = { x: e.clientX, y: e.clientY };
        if (activa) { try { foto.setPointerCapture(e.pointerId); } catch (err) {} }
      });
      foto.addEventListener('pointerup', function (e) {
        if (e.pointerType === 'mouse' || !toque) return;
        var fijo = Math.abs(e.clientX - toque.x) + Math.abs(e.clientY - toque.y) < 10;
        toque = null;
        if (fijo && !clic) { if (activa) salir(); else entrar(e); }
      });
      foto.addEventListener('pointercancel', function () { toque = null; });
      // Si la foto sale de la pantalla con zoom táctil, regresa (no en la ficha: se redibuja al abrirla)
      if (!foto.closest('dialog') && 'IntersectionObserver' in window) new IntersectionObserver(function (it) { if (!it[0].isIntersecting && activa) salir(); }).observe(foto);
    });
  }

  /* 12 ── TEXTO EN MOVIMIENTO ───────────────────────────────────
     Sistema editorial de entradas de texto (CSS · 13). Cada tipo de texto tiene su gesto:
     · Títulos (PARTIR): palabra por palabra, cada una sube desde una línea invisible (las de <em> con un giro caligráfico).
     · Frases clave (SUAVE): palabra por palabra, de desenfocado a nítido.
     · Grupos (ESCALONAR): botones y datos entran en cascada.
     · Botones: al pasar el cursor el texto «rueda» y aparece de nuevo desde abajo.
     Se dispara con la misma entrada al hacer scroll (.reveal → .is-in). Con movimiento reducido no se aplica nada.
     Solo se parte lo que está dentro de un .reveal: si algo falla, el texto queda visible. */
  var PARTIR = '.hero__title, .title, .apartado__t, .step__n, .valores__n';
  var SUAVE = '.quote p, .perso-box .perso, .perso--cierre';
  var ESCALONAR = '.hero__ctas, .hero__facts, .about__facts, .proyectos__ctas, .proyectos__espacios, .steps__cta, .contact__ctas';
  function partir(el, modo, forzar) {
    if (!el || (el.partido && !forzar)) return;
    el.partido = true;
    var i = 0;
    (function recorrer(nodo) {
      Array.prototype.slice.call(nodo.childNodes).forEach(function (n) {
        if (n.nodeType === 1 && n.tagName !== 'BR') { if (!n.classList.contains('eyebrow')) recorrer(n); return; }   // el subtítulo del H1 tiene su propia entrada
        if (n.nodeType !== 3) return;
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (t) {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(' ')); return; }
          var w = document.createElement('span'), a = document.createElement('span');
          w.className = 'w'; a.className = 'w__in'; a.textContent = t;
          a.style.setProperty('--i', Math.min(i++, 14));
          w.appendChild(a); frag.appendChild(w);
        });
        nodo.replaceChild(frag, n);
      });
    })(el);
    el.classList.add('split');
    if (modo) el.classList.add('split--' + modo);
  }
  function rodar(raiz) {
    if (reduce || !window.matchMedia || !matchMedia('(hover: hover)').matches) return;
    $$('.btn', raiz).forEach(function (b) {
      if (b.rueda) return;
      b.rueda = true;
      var t = Array.prototype.filter.call(b.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); }).pop();
      if (!t) return;
      var txt = esc(t.textContent.trim()), r = document.createElement('span');
      r.className = 'rueda';
      r.innerHTML = '<span class="rueda__a">' + txt + '</span><span class="rueda__b" aria-hidden="true">' + txt + '</span>';
      b.replaceChild(r, t);
    });
  }
  function textos(raiz) {
    if (reduce) return;
    $$(PARTIR, raiz).forEach(function (el) { if (el.closest('.reveal')) partir(el); });
    $$(SUAVE, raiz).forEach(function (el) { if (el.closest('.reveal')) partir(el, 'suave'); });
    $$(ESCALONAR, raiz).forEach(function (g) {
      if (!g.classList.contains('reveal')) return;
      g.classList.add('escalonado');
      Array.prototype.forEach.call(g.children, function (h, n) { h.style.setProperty('--n', n); });
    });
    rodar(raiz);
  }
  /* Orden de entrada de los elementos de la ficha y del menú móvil (CSS usa --n) */
  function ordenar(sel) { $$(sel).forEach(function (e, n) { e.style.setProperty('--n', n); }); }

  /* 09 ── ARRANQUE ────────────────────────────────────────────── */
  function init() {
    html.classList.add('js-ready');
    enlacesWhatsApp(); header();
    cargar(); pintarCatalogo(); pintarPedido();
    revisarFotos(document);
    textos(document); ordenar('.pd__info > *'); ordenar('.menu li');
    // El contenido de la portada entra cuando se abre la cortina del loader
    // Al abrirse la cortina del loader entra la portada; un enlace #pieza-<id> abre directamente esa pieza
    loader(function () {
      setTimeout(function () {
        reveal(document);
        var pz = location.hash.match(/^#pieza-(.+)$/);
        if (pz && porId[pz[1]]) abrirFicha(pz[1]);
      }, 260);
    });
    $$('[data-year]').forEach(function (e) { e.textContent = new Date().getFullYear(); });
    lupa();
    // Solo un detalle abierto a la vez en las preguntas frecuentes
    var faq = $('[data-faq]');
    if (faq) faq.addEventListener('toggle', function (e) {
      if (!e.target.open) return;
      $$('details[open]', faq).forEach(function (d) { if (d !== e.target) d.open = false; });
    }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
