/* ══════════════════════════════════════════════════════════════
   GENIA ESTUDIO ARTESANAL · lógica de la tienda-landing
   Sin dependencias. Secciones:
     00 Configuración   01 Utilidades      02 Loader          03 Header y menú
     04 Reveal / scroll 05 Catálogo        06 Ficha producto  07 Cotización (carrito)
     08 WhatsApp        09 Arranque        10 Firma del pie
   El catálogo vive en js/productos.js (window.GENIA_PRODUCTOS).
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* 00 ── CONFIGURACIÓN ───────────────────────────────────────── */
  var CONFIG = {
    whatsapp: '5213334112709',               // +52 1 33 3411 2709 (solo dígitos, con lada de país)
    sitio: '',                               // PENDIENTE: dominio (ej. 'https://geniaestudio.mx'); con él, el mensaje enlaza a cada pieza en la página
    marca: 'Genia Estudio Artesanal',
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

  var catalogo = (window.GENIA_PRODUCTOS || []).filter(function (p) { return !p.oculto; });
  var categorias = (window.GENIA_CATEGORIAS || []).filter(function (c) { return catalogo.some(function (p) { return p.categoria === c.id; }); });
  var porId = {}, catPorId = {};
  catalogo.forEach(function (p) { porId[p.id] = p; });
  categorias.forEach(function (c) { catPorId[c.id] = c; });

  /* Fotos: si el archivo aún no existe, el contenedor muestra el recuadro beige con la descripción (.is-empty) */
  function vacio(img) {
    var m = img.closest('.media');
    if (!m) return;
    if (img.classList.contains('media__alt')) { img.remove(); return; }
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
  /* Foto de producto: n = índice de la foto; con "conAlt" se agrega la 2.ª foto para el cambio al pasar el cursor */
  function fotoProducto(p, n, conAlt, clase) {
    var i = n || 0, f = p.fotos[i];
    var alt = conAlt && p.fotos.length > 1 && !p.enPortada ? '<img class="media__alt" src="' + rutaFoto(p.fotos[1]) + '" alt="" loading="lazy" decoding="async">' : '';
    var tag = conAlt && p.etiqueta ? '<span class="media__tag">' + esc(p.etiqueta) + '</span>' : '';
    var cuenta = conAlt && p.fotos.length > 1 && !p.enPortada ? '<span class="media__count" aria-hidden="true">' + p.fotos.length + ' fotos</span>' : '';
    return '<div class="media' + (clase ? ' ' + clase : '') + '" data-foto="' + esc('Foto · ' + p.alt) + '"><img src="' + rutaFoto(f) +
      '" alt="' + esc(i === 0 ? p.alt : p.nombre + ' · foto ' + (i + 1)) + '" width="900" height="1125" loading="lazy" decoding="async">' + alt + tag + cuenta + '</div>';
  }

  /* 02 ── LOADER ──────────────────────────────────────────────────
     Escena: el logo se escribe trazo a trazo (CSS) y, debajo, se anuda un tapiz de macramé colgado en la pared (canvas).
     · Construcción real: cada cuerda es UN hilo continuo que baja en diagonal atravesando los nudos cuadrados
       (red de rombos en "V") y termina en fleco: cuerda torcida arriba, fibras peinadas abajo, corte parejo.
       Barra de madera con veta, nudos de alondra, clavo e hilo de colgar, sombra sobre la pared y luz de ambiente.
     · Física verlet con paso fijo (60 Hz, igual en cualquier pantalla), arranca ya en reposo. El cursor/dedo roza la
       tela; se puede agarrar y jalar (con límite) y al soltarla rebota.
     · Progreso de carga = el tapiz anudándose fila por fila; al final caen los flecos.
     · Salida: el tapiz se descuelga y cae; la pantalla se abre en tiras desde el centro.
     Clic fuera del tejido, Enter o Esc lo saltan. Visitas repetidas en la sesión: versión rápida (.pl-fast). */
  function loader(alTerminar) {
    var pre = $('[data-preloader]');
    if (!pre || !html.classList.contains('is-loading')) { alTerminar(); return; }
    var rapido = html.classList.contains('pl-fast');
    var MIN = rapido ? 1900 : 4700;
    try { sessionStorage.setItem('genia-intro', '1'); } catch (e) {}

    var t0 = performance.now(), cargado = document.readyState === 'complete';
    var p = 0, saliendo = false, fin = false, raf = 0, tSalida = 0;
    window.addEventListener('load', function () { cargado = true; });
    var pct = $('[data-pl-pct]', pre), hint = $('[data-pl-hint]', pre);
    var tactil = matchMedia('(pointer: coarse)').matches;
    if (hint) hint.textContent = tactil ? 'Arrastra el tejido con el dedo' : 'Toma el tejido y arrástralo';
    var tiras = $$('.pl-strips i', pre), cen = (tiras.length - 1) / 2;
    tiras.forEach(function (t, i) { t.style.setProperty('--dl', (Math.abs(i - cen) * 0.05).toFixed(3) + 's'); });

    // ── Materiales: algodón natural y madera, con sombra cálida sobre la pared beige
    var C = {
      medio: '#B39771', cuerda: '#CDB48D', oscuro: '#866A4A', luz: 'rgba(255,248,236,.8)', fibra: '#DCCAA9',
      sombra: 'rgba(72,50,28,.13)', m1: '#A8825A', m2: '#76573B', m3: '#4A3523'
    };
    var cv = $('[data-threads]', pre), ctx = cv.getContext('2d');
    var W, H, sx, sy, y0, ancho, PASO;
    var P, L, nodos, cuerdas, fila0, anclas, barra, vetas;

    function punto(x, y, fijo) { var q = { x: x, y: y, px: x, py: y, rx: x, ry: y, fijo: !!fijo }; P.push(q); return q; }
    function lazo(a, b, tipo, k) { L.push({ a: a, b: b, len: Math.hypot(b.x - a.x, b.y - a.y), tipo: tipo, k: k == null ? 1 : k }); }

    function construir() {
      P = []; L = []; nodos = []; cuerdas = []; fila0 = []; anclas = []; vetas = [];
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var movil = W < 700;
      var cols = movil ? 7 : 10, filas = movil ? 6 : 6;
      y0 = H * (movil ? 0.47 : 0.44);
      var disp = H * 0.875 - y0 - 26;                                            // alto disponible hasta el borde inferior
      sx = Math.min((movil ? W * 0.8 : Math.min(W * 0.42, 600)) / cols, disp * 0.56 / filas / 0.74);
      sy = sx * 0.74; ancho = sx * cols;
      var mitad = ancho / 2, izq = W / 2 - mitad + sx / 2;
      PASO = 0.6 / filas;
      barra = { x1: izq - sx * 0.8, x2: izq + (cols - 1) * sx + sx * 0.8, y: y0, dy: 0 };
      for (var v = 0; v < 6; v++) vetas.push({ y: (Math.random() - 0.5) * 7, a: Math.random() * 0.25, b: 0.45 + Math.random() * 0.5, al: 0.07 + Math.random() * 0.1 });

      // Nudos (red de rombos en "V")
      var g = [];
      function en(r, c) { return (g[r] && g[r][c]) || null; }
      for (var r = 0; r <= filas; r++) {
        g[r] = [];
        var n = r % 2 ? cols - 1 : cols;
        for (var c = 0; c < n; c++) {
          var x = izq + (c + (r % 2) * 0.5) * sx;
          var prof = filas - Math.abs(x - W / 2) / mitad * (filas - 2.3);
          var tienePadre = r === 0 || (r % 2 ? (en(r - 1, c) || en(r - 1, c + 1)) : (en(r - 1, c - 1) || en(r - 1, c)));
          if ((r > 0 && r > prof) || !tienePadre) continue;
          var q = punto(x, y0 + 26 + r * sy, r === 0);
          q.r = r; q.c = c; q.rev = 0.02 + r * PASO;
          g[r][c] = q; nodos.push(q); if (r === 0) fila0.push(q);
        }
      }
      function hijo(q, d) { return q.r % 2 ? en(q.r + 1, d < 0 ? q.c : q.c + 1) : en(q.r + 1, d < 0 ? q.c - 1 : q.c); }
      function padre(q, d) { if (q.r === 0) return null; return q.r % 2 ? en(q.r - 1, d > 0 ? q.c : q.c + 1) : en(q.r - 1, d > 0 ? q.c - 1 : q.c); }
      nodos.forEach(function (q) { [-1, 1].forEach(function (d) { var h = hijo(q, d); if (h) lazo(q, h, 'red'); }); });
      g.forEach(function (f) { for (var c = 0; c < f.length - 1; c++) if (f[c] && f[c + 1]) lazo(f[c], f[c + 1], 'est', 0.8); });
      for (r = 0; r + 2 <= filas; r++) g[r].forEach(function (q, c) { if (q && g[r + 2][c]) lazo(q, g[r + 2][c], 'est', 0.5); });

      // Cuerdas continuas: nacen en la barra (o en un nudo del borde) y bajan en diagonal hasta el fleco
      var orilla = y0 + 26 + 2.6 * sy + disp * 0.2, centro = y0 + 26 + filas * sy + disp * 0.36;   // corte del fleco en "V"
      var dobladillo = function (x) { var xn = Math.min(1, Math.abs(x - W / 2) / mitad); return orilla + (centro - orilla) * Math.pow(1 - xn, 1.15); };
      nodos.forEach(function (q) {
        [-1, 1].forEach(function (d) {
          if (!(q.r === 0 || (!padre(q, d) && hijo(q, d)))) return;
          var pts = [], revs = [];
          if (q.r === 0) { var a = punto(q.x + d * sx * 0.075, y0 + 2, true); anclas.push(a); lazo(a, q, 'red'); pts.push(a); revs.push(0); }
          var cur = q; pts.push(cur); revs.push(cur.rev);
          for (var h = hijo(cur, d); h; h = hijo(cur, d)) { pts.push(h); revs.push(h.rev); cur = h; }
          var largo = Math.max(sy * 1.3, dobladillo(cur.x + d * sx * 0.15) - cur.y);
          var nseg = Math.max(6, Math.round(largo / (sy * 0.34))), seg = largo / nseg, ini = pts.length;
          for (var i = 1; i <= nseg; i++) {
            var fp = punto(cur.x + d * Math.min(i, 2) * sx * 0.06, cur.y + i * seg, false); fp.fleco = true;
            lazo(pts[pts.length - 1], fp, 'fleco');
            if (i >= 2) lazo(pts[pts.length - 2], fp, 'flex', 0.5);                 // rigidez: el fleco no se enreda
            pts.push(fp); revs.push(cur.rev + PASO * 0.7 + (i / nseg) * 0.2);
          }
          cuerdas.push({ pts: pts, revs: revs, ini: ini, cuenta: cuerdas.length % 4 === 1 && Math.abs(cur.x - W / 2) < mitad * 0.75 });
        });
      });
      for (var s = 0; s < 220; s++) paso(s * 16.67, true);                         // arranca ya colgado, en reposo
      P.forEach(function (q) { q.rx = q.x; q.ry = q.y; });                         // esa caída es su forma de reposo
    }

    // ── Puntero
    var mx = -1e4, my = -1e4, vx = 0, vy = 0, agarre = null, abajo = null, movido = 0;
    function cercano(x, y, rad) {
      var mejor = null, md = rad * rad;
      for (var i = 0; i < P.length; i++) { var q = P[i]; if (q.fijo) continue; var d = (q.x - x) * (q.x - x) + (q.y - y) * (q.y - y); if (d < md) { md = d; mejor = q; } }
      return mejor;
    }
    pre.addEventListener('pointerdown', function (e) {
      mx = e.clientX; my = e.clientY; abajo = { x: mx, y: my }; movido = 0;
      agarre = saliendo ? null : cercano(mx, my, 40); if (agarre) pre.classList.add('is-grabbing');
    });
    pre.addEventListener('pointermove', function (e) {
      if (mx > -999) { vx = vx * 0.6 + (e.clientX - mx) * 0.4; vy = vy * 0.6 + (e.clientY - my) * 0.4; }
      if (abajo) movido += Math.abs(e.clientX - mx) + Math.abs(e.clientY - my);
      mx = e.clientX; my = e.clientY;
      if (!tactil && !agarre) pre.classList.toggle('is-over', !!cercano(mx, my, 40));
    });
    function soltar(e) {
      if (!agarre && abajo && movido < 8) salir();
      agarre = null; abajo = null; pre.classList.remove('is-grabbing');
      if (e && e.pointerType !== 'mouse') { mx = my = -1e4; vx = vy = 0; }
    }
    pre.addEventListener('pointerup', soltar);
    pre.addEventListener('pointercancel', soltar);
    pre.addEventListener('pointerleave', function () { if (!agarre) { mx = my = -1e4; vx = vy = 0; } });

    // ── Física (verlet, paso fijo)
    function paso(t, quieto) {
      var grav = saliendo ? 0.75 : 0.28, R = 72, hayPuntero = !quieto && !agarre && mx > -999;
      for (var i = 0; i < P.length; i++) {
        var q = P[i];
        if (q.fijo || q === agarre) continue;
        var ux = (q.x - q.px) * 0.966, uy = (q.y - q.py) * 0.966;
        q.px = q.x; q.py = q.y;
        if (!quieto && !saliendo) {                                               // memoria de forma: la tela recupera su caída
          var mem = q.fleco ? 0.013 : 0.014; q.x += (q.rx - q.x) * mem; q.y += (q.ry - q.y) * mem * 0.6;
        }
        q.x += ux + (Math.sin(t * 0.0009 + q.ry * 0.02) * 0.012 + Math.sin(t * 0.0021 + q.rx * 0.013) * 0.007) * (q.fleco ? 2.2 : 1);
        q.y += uy + grav;
        if (hayPuntero) {
          var dx = q.x - mx, dy = q.y - my, d2 = dx * dx + dy * dy;
          if (d2 < R * R) { var d = Math.sqrt(d2) || 1, f = (1 - d / R) * (1 - d / R) * (q.fleco ? 0.7 : 1); q.x += vx * f * 0.2 + dx / d * f * 0.5; q.y += vy * f * 0.1 + dy / d * f * 0.22; }
        }
      }
      if (agarre && !quieto) {                                                    // jalar con límite: la tela no se rompe
        var tx = agarre.rx + Math.max(-140, Math.min(140, mx - agarre.rx));
        var ty = agarre.ry + Math.max(-60, Math.min(150, my - agarre.ry));
        agarre.px = agarre.x; agarre.py = agarre.y;
        agarre.x += (tx - agarre.x) * 0.22; agarre.y += (ty - agarre.y) * 0.22;
      }
      for (var it = 0; it < 8; it++) {
        for (var j = 0; j < L.length; j++) {
          var l = L[j], a = l.a, b = l.b, ex = b.x - a.x, ey = b.y - a.y, dd = Math.sqrt(ex * ex + ey * ey) || 0.001;
          if (l.tipo === 'fleco' && dd < l.len) continue;
          var df = (dd - l.len) / dd * 0.5 * l.k;
          if (l.tipo === 'red' && dd < l.len) df *= 0.4;
          var ox = ex * df, oy = ey * df;
          var am = !(a.fijo || a === agarre), bm = !(b.fijo || b === agarre);
          if (am && bm) { a.x += ox; a.y += oy; b.x -= ox; b.y -= oy; }
          else if (am) { a.x += 2 * ox; a.y += 2 * oy; }
          else if (bm) { b.x -= 2 * ox; b.y -= 2 * oy; }
        }
      }
      if (saliendo && anclas.length) { var s = 0; anclas.forEach(function (q) { s += q.y; }); barra.dy = s / anclas.length - (y0 + 2); }
      vx *= 0.9; vy *= 0.9;
    }

    // ── Dibujo
    function desplazar(arr, o) {                                                  // curva paralela (o = distancia; puede variar por punto)
      var out = [];
      for (var i = 0; i < arr.length; i++) {
        var a = arr[Math.max(0, i - 1)], b = arr[Math.min(arr.length - 1, i + 1)];
        var tx = b.x - a.x, ty = b.y - a.y, l = Math.hypot(tx, ty) || 1, oo = typeof o === 'function' ? o(i, arr.length) : o;
        out.push({ x: arr[i].x - ty / l * oo, y: arr[i].y + tx / l * oo });
      }
      return out;
    }
    function trazo(arr) {                                                         // curva suave por los puntos
      if (arr.length < 2) return;
      ctx.beginPath(); ctx.moveTo(arr[0].x, arr[0].y);
      for (var i = 1; i < arr.length - 1; i++) ctx.quadraticCurveTo(arr[i].x, arr[i].y, (arr[i].x + arr[i + 1].x) / 2, (arr[i].y + arr[i + 1].y) / 2);
      ctx.lineTo(arr[arr.length - 1].x, arr[arr.length - 1].y); ctx.stroke();
    }
    function visibles(cu) {                                                       // parte ya "anudada" de la cuerda
      var out = [], pts = cu.pts, rv = cu.revs;
      for (var i = 0; i < pts.length; i++) {
        if (rv[i] <= p) { out.push(pts[i]); continue; }
        if (i > 0) { var a = pts[i - 1], b = pts[i], f = (p - rv[i - 1]) / (rv[i] - rv[i - 1]); out.push({ x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f }); }
        break;
      }
      return out;
    }
    function partes(cu) {
      var v = visibles(cu), corte = cu.ini + Math.round((cu.pts.length - cu.ini) * 0.4);
      return { soga: v.slice(0, Math.min(v.length, corte + 1)), fibras: v.length > corte ? v.slice(corte) : [] };
    }
    var SEP, GR;
    function soga(arr, sombra) {                                                  // par de cuerdas de algodón torcido
      [-SEP, SEP].forEach(function (o) {
        var A = desplazar(arr, o);
        if (sombra) { ctx.lineWidth = GR + 2; ctx.strokeStyle = C.sombra; trazo(A); return; }
        ctx.lineWidth = GR; ctx.strokeStyle = C.medio; trazo(A);
        ctx.save(); ctx.translate(-GR * 0.14, -GR * 0.16); ctx.lineWidth = GR * 0.55; ctx.strokeStyle = C.cuerda; trazo(A); ctx.restore();
        ctx.setLineDash([GR * 0.75, GR * 0.95]); ctx.lineWidth = GR * 0.26; ctx.strokeStyle = C.luz; trazo(A); ctx.setLineDash([]);
      });
    }
    function fibras(arr, sombra) {                                                // fleco peinado: fibras que se abren
      if (arr.length < 2) return;
      var F = 11;
      for (var k = 0; k < F; k++) {
        var t = (k / (F - 1) - 0.5) * 2;
        var A = desplazar(arr, function (i, n) { var pr = i / (n - 1); return t * (SEP * 1.4 + Math.pow(pr, 1.15) * sx * 0.15) + Math.sin(i * 1.9 + k * 2.3) * 0.45 * pr; });
        if (sombra) { ctx.lineWidth = 1.6; ctx.strokeStyle = 'rgba(72,50,28,.06)'; }
        else { ctx.lineWidth = k % 3 === 1 ? 1.1 : 0.85; ctx.strokeStyle = k % 2 ? C.fibra : C.cuerda; }
        trazo(A);
      }
    }
    function nudo(q, s, sombra) {                                                 // nudo cuadrado con relieve
      var kw = sx * 0.17, kh = sx * 0.21;
      ctx.save(); ctx.translate(q.x + (sombra ? 3 : 0), q.y + (sombra ? 6 : 0)); ctx.rotate(Math.max(-0.35, Math.min(0.35, (q.x - q.rx) * 0.01))); ctx.scale(s, s);
      if (sombra) { ctx.fillStyle = C.sombra; ctx.beginPath(); ctx.ellipse(0, 0, kw * 1.05, kh, 0, 0, 6.2832); ctx.fill(); ctx.restore(); return; }
      [-1, 1].forEach(function (lado) {                                            // dos lazos laterales
        var gl = ctx.createRadialGradient(lado * kw * 0.35, -kh * 0.3, 0.5, lado * kw * 0.45, 0, kw * 0.8);
        gl.addColorStop(0, '#F1E5CF'); gl.addColorStop(0.6, C.cuerda); gl.addColorStop(1, C.oscuro);
        ctx.fillStyle = gl; ctx.beginPath(); ctx.ellipse(lado * kw * 0.46, kh * 0.05, kw * 0.6, kh * 0.6, lado * 0.25, 0, 6.2832); ctx.fill();
      });
      var gc = ctx.createLinearGradient(-kw * 0.4, 0, kw * 0.4, 0);               // cuerpo central
      gc.addColorStop(0, C.medio); gc.addColorStop(0.45, '#E9DBC1'); gc.addColorStop(1, C.oscuro);
      ctx.fillStyle = gc; ctx.beginPath(); ctx.ellipse(0, 0, kw * 0.38, kh * 0.98, 0, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = 'rgba(74,53,35,.5)'; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(-kw * 0.36, -kh * 0.28); ctx.quadraticCurveTo(0, -kh * 0.12, kw * 0.36, -kh * 0.28);
      ctx.moveTo(-kw * 0.36, kh * 0.22); ctx.quadraticCurveTo(0, kh * 0.4, kw * 0.36, kh * 0.22); ctx.stroke();
      ctx.restore();
    }
    function esfera(x, y, r, sombra) {                                            // cuenta o remate de madera
      if (sombra) { ctx.fillStyle = C.sombra; ctx.beginPath(); ctx.arc(x + 3, y + 6, r, 0, 6.2832); ctx.fill(); return; }
      var gr = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.08, x, y, r);
      gr.addColorStop(0, '#D7B088'); gr.addColorStop(0.55, C.m1); gr.addColorStop(1, C.m3);
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    }
    function dibujar() {
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.globalAlpha = saliendo ? Math.max(0, 1 - Math.max(0, tSalida - 0.15) * 2.2) : 1;
      SEP = sx * 0.042; GR = Math.max(2.2, sx * 0.05);
      var by = barra.y + barra.dy, cxm = W / 2;
      // luz de ambiente sobre la pared
      var luz = ctx.createRadialGradient(cxm, by + sy * 3, 10, cxm, by + sy * 3, ancho * 0.95);
      luz.addColorStop(0, 'rgba(255,251,244,.42)'); luz.addColorStop(1, 'rgba(255,251,244,0)');
      ctx.fillStyle = luz; ctx.fillRect(0, 0, W, H);
      // clavo e hilo de colgar
      if (!saliendo) {
        var ny = by - sx * 1.05;
        ctx.strokeStyle = C.sombra; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(barra.x1 + 16 + 3, by + 5); ctx.lineTo(cxm + 3, ny + 6); ctx.lineTo(barra.x2 - 16 + 3, by + 5); ctx.stroke();
        ctx.strokeStyle = C.oscuro; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(barra.x1 + 16, by - 1); ctx.lineTo(cxm, ny); ctx.lineTo(barra.x2 - 16, by - 1); ctx.stroke();
        ctx.fillStyle = 'rgba(40,30,20,.25)'; ctx.beginPath(); ctx.arc(cxm + 2, ny + 3, 3.6, 0, 6.2832); ctx.fill();
        var gn = ctx.createRadialGradient(cxm - 1, ny - 1, 0.3, cxm, ny, 3.4); gn.addColorStop(0, '#9a9088'); gn.addColorStop(1, '#2c2621');
        ctx.fillStyle = gn; ctx.beginPath(); ctx.arc(cxm, ny, 3.4, 0, 6.2832); ctx.fill();
      }
      var vis = cuerdas.map(partes);
      // sombras sobre la pared (desplazadas, sin desenfoque: ligeras)
      ctx.save(); ctx.translate(3, 6);
      vis.forEach(function (v) { soga(v.soga, true); fibras(v.fibras, true); });
      ctx.restore();
      ctx.fillStyle = C.sombra; ctx.beginPath(); ctx.roundRect(barra.x1 + 3, by - 4, barra.x2 - barra.x1, 14, 7); ctx.fill();
      nodos.forEach(function (q) { var k = Math.max(0, Math.min(1, (p - q.rev) / 0.05)); if (k > 0) nudo(q, k, true); });
      // barra de madera
      var gm = ctx.createLinearGradient(0, by - 7, 0, by + 7);
      gm.addColorStop(0, '#B68D62'); gm.addColorStop(0.35, C.m1); gm.addColorStop(0.7, C.m2); gm.addColorStop(1, C.m3);
      ctx.fillStyle = gm; ctx.beginPath(); ctx.roundRect(barra.x1, by - 7, barra.x2 - barra.x1, 14, 7); ctx.fill();
      vetas.forEach(function (v) {
        ctx.strokeStyle = 'rgba(40,26,14,' + v.al + ')'; ctx.lineWidth = 0.8;
        var l = barra.x2 - barra.x1;
        ctx.beginPath(); ctx.moveTo(barra.x1 + l * v.a, by + v.y); ctx.bezierCurveTo(barra.x1 + l * (v.a + 0.15), by + v.y - 1.2, barra.x1 + l * (v.b - 0.15), by + v.y + 1.2, barra.x1 + l * v.b, by + v.y); ctx.stroke();
      });
      ctx.strokeStyle = 'rgba(255,240,220,.28)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(barra.x1 + 9, by - 3.5); ctx.lineTo(barra.x2 - 9, by - 3.5); ctx.stroke();
      // cuerdas, flecos y cuentas
      vis.forEach(function (v) { soga(v.soga, false); });
      vis.forEach(function (v) { fibras(v.fibras, false); });
      cuerdas.forEach(function (cu, i) {
        if (!cu.cuenta) return;
        var b = cu.pts[cu.ini + 1]; if (!b || cu.revs[cu.ini + 1] > p) return;
        esfera(b.x, b.y, sx * 0.12, true); esfera(b.x, b.y, sx * 0.12, false);
      });
      // nudos (aparecen con un pequeño rebote al cerrarse)
      nodos.forEach(function (q) {
        var k = Math.max(0, Math.min(1, (p - q.rev) / 0.05));
        if (k > 0) nudo(q, k < 1 ? 0.6 + 0.4 * k + Math.sin(k * Math.PI) * 0.25 : 1, false);
      });
      // nudos de alondra que abrazan la barra y remates
      fila0.forEach(function (q) {
        var w = sx * 0.2, h = 19;
        var gw = ctx.createLinearGradient(q.x - w / 2, 0, q.x + w / 2, 0);
        gw.addColorStop(0, C.medio); gw.addColorStop(0.45, '#EADCC3'); gw.addColorStop(1, C.oscuro);
        ctx.fillStyle = gw; ctx.beginPath(); ctx.roundRect(q.x - w / 2, by - h / 2 - 1, w, h, w * 0.4); ctx.fill();
        ctx.strokeStyle = 'rgba(74,53,35,.45)'; ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.moveTo(q.x - w / 2 + 1, by); ctx.quadraticCurveTo(q.x, by + 2.5, q.x + w / 2 - 1, by); ctx.stroke();
      });
      esfera(barra.x1, by, 10, true); esfera(barra.x2, by, 10, true);
      esfera(barra.x1, by, 10, false); esfera(barra.x2, by, 10, false);
      ctx.globalAlpha = 1;
    }

    construir();
    var enResize = 0;
    function alCambiar() { clearTimeout(enResize); enResize = setTimeout(construir, 120); }
    window.addEventListener('resize', alCambiar);

    var ultimo = performance.now(), acum = 0, tSim = 0;
    function cuadro(ahora) {
      var objetivo = Math.min((ahora - t0) / MIN, cargado ? 1 : 0.9);
      p += (objetivo - p) * 0.07; if (objetivo === 1 && 1 - p < 0.004) p = 1;
      if (pct) pct.textContent = Math.round(p * 100);
      acum += Math.min(64, ahora - ultimo); ultimo = ahora;
      while (acum >= 16.67) { paso(tSim, false); tSim += 16.67; acum -= 16.67; if (saliendo) tSalida += 1 / 60; }
      dibujar();
      if (!saliendo && p === 1 && !agarre) salir();
      if (!fin) raf = requestAnimationFrame(cuadro);
    }
    raf = requestAnimationFrame(cuadro);

    function salir() {
      if (saliendo) return; saliendo = true; p = 1; agarre = null; if (pct) pct.textContent = '100';
      P.forEach(function (q) { if (q.fijo) { q.fijo = false; q.px = q.x; q.py = q.y - 0.6; } });   // se descuelga
      pre.classList.add('is-leaving'); pre.classList.remove('is-over', 'is-grabbing');
      setTimeout(function () { pre.classList.add('is-gone'); html.classList.remove('is-loading'); alTerminar(); }, 640);
      setTimeout(function () { fin = true; cancelAnimationFrame(raf); window.removeEventListener('resize', alCambiar); pre.remove(); }, 2300);
    }
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' || e.key === 'Enter') salir(); });
    setTimeout(function () { if (!agarre) salir(); else setTimeout(salir, 2500); }, 11000);   // red de seguridad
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
     Una pestaña por apartado + "Ver todo" (las 20 piezas). Al elegir una pestaña el panel se desvanece,
     cambia y las piezas entran escalonadas. Accesible (tablist/tab/tabpanel, flechas ← →, Inicio/Fin) y con enlace
     directo: #cat-cuadros, #cat-macrame, … abren su pestaña. */
  var cont = $('[data-catalogo]'), tabs = $('[data-cat-nav]'), catActual = null;
  var TODO = { id: 'todo', nombre: 'Toda la colección',
    intro: 'Las ' + catalogo.length + ' piezas de nuestras ' + categorias.length + ' líneas de arte textil, hechas a mano en Guadalajara.' };
  function tarjeta(p, i, conApartado) {
    var medida = (p.ficha || []).filter(function (f) { return f[0] === 'Medida'; })[0];
    var meta = (conApartado ? esc((catPorId[p.categoria] || {}).nombre || '') + ' · ' : '') + (medida ? esc(medida[1]) + ' · ' : '') + 'Precio a cotizar';
    return '<article class="card reveal" style="--d:' + ((i % 3) * 0.08).toFixed(2) + 's">' +
      '<button type="button" class="card__open" data-open="' + esc(p.id) + '" aria-label="Ver ' + esc(p.nombre) + '">' +
        fotoProducto(p, 0, true) +
        '<span class="card__name">' + esc(p.nombre) + '</span>' +
        '<span class="card__meta">' + meta + '</span>' +
      '</button>' +
      '<button type="button" class="btn btn--ghost card__add" data-add="' + esc(p.id) + '">' + icono('i-plus') + 'Agregar a mi cotización</button>' +
    '</article>';
  }
  function idDesdeHash() {
    if (location.hash.indexOf('#cat-') !== 0) return null;
    var id = location.hash.slice(5);
    return catPorId[id] || id === 'todo' ? id : null;
  }
  function pintarCatalogo() {
    if (!cont || !tabs) return;
    var total = $('[data-total-piezas]');
    if (total) total.innerHTML = '<b>' + catalogo.length + '</b> piezas<br>en <b>' + categorias.length + '</b> apartados';
    tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'Apartados de la colección');
    tabs.innerHTML = categorias.concat([TODO]).map(function (c, i) {
      var todo = c.id === 'todo', n = todo ? catalogo.length : catalogo.filter(function (p) { return p.categoria === c.id; }).length;
      return '<button type="button" role="tab" class="cat-nav__a' + (todo ? ' cat-nav__a--todo' : '') + '" id="tab-' + c.id + '" data-cat="' + c.id +
        '" aria-controls="panel-coleccion" aria-selected="false" tabindex="-1">' + (todo ? '' : '<span>' + dos(i + 1) + '</span>') +
        esc(todo ? 'Ver todo' : c.nombre) + '<small>' + n + '</small></button>';
    }).join('');
    cont.id = 'panel-coleccion'; cont.setAttribute('role', 'tabpanel'); cont.setAttribute('tabindex', '-1');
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
      if (add) { var p = porId[add.getAttribute('data-add')]; if (p) { agregar({ p: p, medida: OPC.medida[0], color: OPC.color[0], qty: 1 }); aviso('Agregado a tu cotización · ' + p.ref); } return; }
      var open = e.target.closest('[data-open]');
      if (open) abrirFicha(open.getAttribute('data-open'));
    });
    window.addEventListener('hashchange', function () {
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
        '<div><h3 class="apartado__t">' + esc(c.nombre) + '</h3><p class="apartado__intro">' + esc(c.intro) + '</p></div>' +
        '<span class="apartado__count">' + items.length + (items.length === 1 ? ' pieza' : ' piezas') + '</span></header>' +
      '<div class="grid">' + items.map(function (p, i) { return tarjeta(p, i, todo); }).join('') + '</div>';
    function pintar() { cont.innerHTML = contenido; revisarFotos(cont); }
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
     Si el cliente elige "A la medida" o color "Personalizado", aparece un campo para escribir QUÉ medida o QUÉ colores:
     ese dato viaja a la cotización y al mensaje de WhatsApp. */
  var OPC = { medida: ['Como en la foto', 'A la medida'], color: ['Como en la foto', 'Personalizado'] };
  var pd = $('#pd'), actual = null, sel = {};
  /* Referencia de cada pieza: GEN-<apartado>-<n> (p. ej. GEN-CU-02). Se puede fijar a mano con "ref" en productos.js */
  var PREFIJO = { cuadros: 'CU', macrame: 'MA', esferas: 'ES', capas: 'CA', nudos: 'NU' };
  categorias.forEach(function (c) {
    catalogo.filter(function (p) { return p.categoria === c.id; }).forEach(function (p, i) {
      if (!p.ref) p.ref = 'GEN-' + (PREFIJO[c.id] || c.id.slice(0, 2).toUpperCase()) + '-' + dos(i + 1);
    });
  });
  function enlacePieza(p) { return CONFIG.sitio ? CONFIG.sitio.replace(/\/$/, '') + '/#pieza-' + p.id : (p.ig && p.ig.url) || ''; }
  function opciones(nombre, valores, elegido) {
    return valores.map(function (v) {
      return '<label><input type="radio" name="' + nombre + '" value="' + esc(v) + '"' + (v === elegido ? ' checked' : '') + '><span>' + esc(v) + '</span></label>';
    }).join('');
  }
  function verFoto(i) {
    var m = $('[data-pd-media]', pd);
    m.outerHTML = fotoProducto(actual, i, false, 'pd__media').replace('class="media pd__media"', 'class="media pd__media" data-pd-media');
    $$('[data-pd-thumb]', pd).forEach(function (b) { b.setAttribute('aria-current', String(+b.getAttribute('data-pd-thumb') === i)); });
    revisarFotos(pd);
  }
  function detallesVisibles() {
    $('[data-det-medida]', pd).hidden = sel.medida !== OPC.medida[1];
    $('[data-det-color]', pd).hidden = sel.color !== OPC.color[1];
  }
  function abrirFicha(id) {
    var p = porId[id]; if (!p || !pd) return;
    actual = p; sel = { medida: OPC.medida[0], color: OPC.color[0], medidaDet: '', colorDet: '', qty: 1 };
    $('[data-pd-cat]', pd).textContent = (catPorId[p.categoria] || {}).nombre || '';
    $('[data-pd-ref]', pd).textContent = 'Ref. ' + p.ref;
    $('[data-pd-name]', pd).textContent = p.nombre;
    $('[data-pd-desc]', pd).textContent = p.descripcion;
    var ficha = (p.ficha || []).concat([['Elaboración', 'Hecho a mano en Guadalajara']]);
    $('[data-pd-ficha]', pd).innerHTML = ficha.map(function (f) { return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('');
    $('[data-pd-thumbs]', pd).innerHTML = p.fotos.length > 1 ? p.fotos.map(function (f, i) {
      return '<button type="button" class="pd__thumb" data-pd-thumb="' + i + '" aria-label="Ver foto ' + (i + 1) + '" aria-current="' + (i === 0) + '"><img src="' + rutaFoto(f) + '" alt=""></button>';
    }).join('') : '';
    $('[data-pd-medidas]', pd).innerHTML = opciones('medida', OPC.medida, sel.medida);
    $('[data-pd-colores]', pd).innerHTML = opciones('color', OPC.color, sel.color);
    $('[data-pd-medida-det]', pd).value = ''; $('[data-pd-color-det]', pd).value = '';
    $('[data-pd-qty]', pd).textContent = '1';
    var ig = $('[data-pd-ig]', pd);
    if (p.ig && p.ig.url) { ig.hidden = false; ig.href = p.ig.url; ig.querySelector('span').textContent = 'Ver publicación en Instagram · @' + p.ig.cuenta; } else ig.hidden = true;
    detallesVisibles(); verFoto(0); actualizarEnlaceFicha();
    abrirDialogo(pd);
  }
  function lineaFicha() { return { p: actual, medida: sel.medida, color: sel.color, medidaDet: sel.medidaDet, colorDet: sel.colorDet, qty: sel.qty }; }
  function actualizarEnlaceFicha() { $('[data-pd-wa]', pd).href = waLink(mensaje([lineaFicha()], datosCliente())); }
  if (pd) {
    pd.addEventListener('change', function (e) {
      if (e.target.name === 'medida') { sel.medida = e.target.value; detallesVisibles(); if (sel.medida === OPC.medida[1]) $('[data-pd-medida-det]', pd).focus(); }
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
  function textoMedida(l) { return l.medida === OPC.medida[1] ? 'A la medida' + (l.medidaDet ? ' — ' + l.medidaDet : ' (por definir)') : 'Como en la foto'; }
  function textoColor(l) { return l.color === OPC.color[1] ? 'Personalizado' + (l.colorDet ? ' — ' + l.colorDet : ' (por definir)') : 'Como en la foto'; }
  function lineas() { return pedido.map(function (l) { return { p: porId[l.id], medida: l.medida, color: l.color, medidaDet: l.medidaDet, colorDet: l.colorDet, qty: l.qty }; }); }

  function pintarPedido(rebote) {
    var n = pedido.reduce(function (s, l) { return s + l.qty; }, 0);
    $$('[data-cart-count]').forEach(function (el) { el.textContent = n; });
    var btn = $('.cart-btn'); btn.classList.toggle('has-items', n > 0);
    if (rebote) { btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump'); }
    var cuerpo = $('[data-cart-body]'), pie = $('[data-cart-foot]');
    $('[data-cart-enviado]').hidden = true;
    if (!pedido.length) {
      cuerpo.innerHTML = '<div class="cart__empty"><p>Tu cotización está vacía.<br>Agrega piezas desde la colección y recibe tu precio por WhatsApp.</p><button type="button" class="btn btn--ghost" data-close-go="#coleccion">Ver colección</button></div>';
      pie.hidden = true; return;
    }
    cuerpo.innerHTML = pedido.map(function (l) {
      var p = porId[l.id];
      return '<div class="line" data-k="' + esc(l.k) + '">' + fotoProducto(p, 0, false).replace('loading="lazy"', '') +
        '<div><p class="line__ref">Ref. ' + esc(p.ref) + '</p><p class="line__name">' + esc(p.nombre) + '</p>' +
        '<p class="line__meta">Medida: ' + esc(textoMedida(l)) + '<br>Color: ' + esc(textoColor(l)) + '</p>' +
        '<div class="line__row"><div class="qty"><button type="button" data-dec aria-label="Menos">' + icono('i-minus') + '</button><output>' + l.qty + '</output><button type="button" data-inc aria-label="Más">' + icono('i-plus') + '</button></div>' +
        '<button type="button" class="line__rm" data-rm>Quitar</button></div></div></div>';
    }).join('');
    revisarFotos(cuerpo);
    $('[data-cart-piezas]').textContent = n;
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
      if (go) { var t = $(go.getAttribute('data-close-go')); if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }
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
        (link ? 'Foto: ' + link + '\n' : '');
    });
    if (items.length > 1 || total > 1) t += '\n*Total: ' + total + (total === 1 ? ' pieza' : ' piezas') + '*\n';
    var datos = [['Nombre', d.nombre], ['Ciudad / C.P.', d.ciudad], ['Tipo de espacio', d.espacio], ['Detalles', d.notas]].filter(function (x) { return x[1]; });
    if (datos.length) t += '\n*Mis datos*\n' + datos.map(function (x) { return x[0] + ': ' + x[1]; }).join('\n') + '\n';
    return t + '\n¿Me comparten precio, tiempo de elaboración y costo de envío? Gracias.';
  }
  var MENSAJES = {
    general: 'Hola, ' + CONFIG.marca + '. Me interesan sus piezas de arte textil. ¿Me pueden dar información y cotización?',
    proyecto: 'Hola, ' + CONFIG.marca + '. Me interesa cotizar una pieza a la medida para mi espacio (hogar, hotel, oficina o proyecto). Les cuento:'
  };
  function enlacesWhatsApp() {
    $$('[data-wa]').forEach(function (a) { a.href = waLink(MENSAJES[a.getAttribute('data-wa')] || MENSAJES.general); });
  }

  /* 10 ── FIRMA DEL PIE ──────────────────────────────────────────
     El logo se escribe como una firma cada vez que se llega al final: cada trazo dura según su longitud
     (velocidad de pluma constante) y empieza cuando termina el anterior; al final aparecen relleno y mitad beige. */
  function firma() {
    var svg = $('[data-firma]'); if (!svg) return;
    if (reduce || !('IntersectionObserver' in window)) { svg.classList.add('is-escribiendo', 'is-escrita'); return; }
    var trazos = $$('.firma__trazo', svg), t = 0, fin = 0, timer = 0;
    trazos.forEach(function (tr, i) {
      var largo = tr.getTotalLength ? tr.getTotalLength() : 300;
      var vel = tr.classList.contains('firma__aro') ? 900 : tr.classList.contains('firma__rubrica') ? 520 : 760;   // unidades por segundo
      var dur = Math.max(0.28, largo / vel);
      tr.style.setProperty('--dl', t.toFixed(2) + 's'); tr.style.setProperty('--t', dur.toFixed(2) + 's');
      t += dur * (tr.classList.contains('firma__contorno') ? 0.82 : 0.7);     // leve encimado: la pluma no se detiene
      fin = Math.max(fin, t + dur * 0.3);
    });
    new IntersectionObserver(function (items) {
      items.forEach(function (it) {
        clearTimeout(timer);
        if (it.isIntersecting) {
          svg.classList.add('is-escribiendo');
          timer = setTimeout(function () { svg.classList.add('is-escrita'); }, fin * 1000);
        } else if (it.boundingClientRect.top > 0) {                         // al salir por abajo se reinicia para volver a escribirse
          svg.classList.remove('is-escribiendo', 'is-escrita');
        }
      });
    }, { threshold: 0.35 }).observe(svg);
  }

  /* 09 ── ARRANQUE ────────────────────────────────────────────── */
  function init() {
    html.classList.add('js-ready');
    enlacesWhatsApp(); header();
    cargar(); pintarCatalogo(); pintarPedido();
    revisarFotos(document);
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
    firma();
    // Solo un detalle abierto a la vez en las preguntas frecuentes
    var faq = $('[data-faq]');
    if (faq) faq.addEventListener('toggle', function (e) {
      if (!e.target.open) return;
      $$('details[open]', faq).forEach(function (d) { if (d !== e.target) d.open = false; });
    }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
