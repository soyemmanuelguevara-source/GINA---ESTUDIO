/* ══════════════════════════════════════════════════════════════
   CATÁLOGO · GENIA ESTUDIO ARTESANAL
   Único archivo que hay que editar para cambiar productos, precios o apartados.

   FUENTE: «Catálogo Genia deco 25-26.pdf» (catálogo oficial 2025-2026 de la clienta, 16 páginas), revisado pieza por pieza.
   PRECIOS CON IVA INCLUIDO (pedido de la clienta, 21-dic-2026, «LANDING GENIA.pdf»): cada precio del catálogo (que viene sin IVA)
   se multiplicó por 1.16 y se redondeó HACIA ARRIBA a la centena cerrada (ej. $1,600 + IVA = $1,856 → $1,900).
   El tafetán que la clienta pidió en $8,500 (con marco, sin IVA) quedó en $9,900 con IVA. EXCEPCIÓN (22-dic, decisión del
   usuario): los precios que la clienta mandó por WhatsApp ese día van TAL CUAL los escribió, sin sumar IVA:
   discos $2,800 c/u · coletas $750 c/u y set de 3 $2,100 · espirales 40 cm $1,500.
   Si cambia un precio, escribirlo YA con IVA y redondeado. Todas las piezas se pueden personalizar en medida,
   color o diseño: lo que no está en el catálogo se cotiza por WhatsApp.

   Apartados (nombres y orden definidos por la clienta, dic-2026):
     01 Arte textil 3D · 02 Cuadros tejido intuitivo · 03 Arte textil lineal
     04 Decoración de pared · 05 Piezas a gran formato · 06 Lámparas

   DÓNDE QUEDÓ CADA SECCIÓN DEL PDF
     Cuadro con arte textil 3D, Tejido completo, Sogas y cuerdas (relieve) ......... 01 Arte textil 3D
     Cuadros tafetán y entretejido formato grande (trama y urdimbre) ................ 02 Cuadros tejido intuitivo
     Entretejido formato chico 50 × 50 (la clienta lo pasó aquí, 21-dic) ............ 04 Decoración de pared
     Cuadro con arte textil lineal; cuadro de yute de 80 × 80 (barras en paralelo) . 03 Arte textil lineal
     Tapices, tapices con embarrilado, tubos fiber emballage, acentos decorativos ... 04 Decoración de pared
     Gran formato: 22-dic la clienta cambió todo el apartado por sus piezas (sin precio) . 05 Piezas a gran formato
       (6 piezas: instalaciones, trenzas, espejo, nudos, trenza colgante con luz y trenza con nudos para muro)
     Lámparas (colgantes, candelabro, exterior/interior, mesa y piso, pared) ........ 06 Lámparas
   «grupo» solo ordena (ya no se muestran subtítulos: la clienta pidió las fotos alineadas de 3 en 3, sin huecos).

   REGLA DE LAS FOTOS (23-dic-2026, audio y video de la clienta): «que las fotos no estén escondidas dentro de una caja».
     · Cada DISEÑO distinto va en su propia tarjeta, a la vista (aunque repita precio e información).
     · El mismo diseño en cuadrado y en rectangular también va en tarjetas separadas.
     · En el carrusel de una tarjeta solo van otros COLORES del mismo diseño, o la misma pieza vista de cerca o de lado.
     Piezas sin precio en su catálogo (devueltas de su Instagram y WhatsApp): precioTexto 'Cotiza la medida que deseas'.

   Campos de un apartado (GENIA_CATEGORIAS): id (ancla #cat-id), nombre, intro
   Campos de un producto:
     id, nombre, categoria (id del apartado), grupo (subtítulo dentro del apartado, opcional)
     resumen      línea corta bajo el nombre en la tarjeta (medidas o presentaciones)
     descripcion
     opciones     [{ etiqueta: '100 × 100 cm · Con marco', precio: 8700 }, …] → medidas y precios (MXN, IVA incluido).
                  La tarjeta muestra la medida más económica con su precio (sin «Desde», pedido de la clienta) y debajo
                  «Cotiza en otra medida, más grande o más pequeña»; en la ficha se elige una y su precio pasa a la cotización.
     precioTexto  cuando el catálogo da un rango y no un precio fijo (ej. '$3,500 – $5,000+'); desde = el más bajo
     nota         aclaración que se muestra en la ficha (ej. descuentos por volumen)
     volumen      desde cuántas piezas baja el precio (lo avisa en la cotización y en el mensaje)
     ficha        [['Material', '…'], …] → solo datos del catálogo (opcional)
     fotos        ['archivo.jpg', …] en assets/img/productos/ (la primera es la portada; con 2 o más, la tarjeta se desliza entre ellas y todas se ven en la ficha)
     foco         ['100% 50%', …] (opcional) encuadre de cada foto cuando la pieza no está al centro
     alt          descripción de la foto principal
     etiqueta     texto corto opcional sobre la foto
   Para ocultar un producto sin borrarlo: oculto: true
   ══════════════════════════════════════════════════════════════ */
window.GENIA_CATEGORIAS = [
  { id: 'arte-3d', nombre: 'Arte textil 3D',
    intro: 'Retículas de cuadros concéntricos, sogas y cuerdas en relieve que juegan con la luz y la sombra. Piezas escultóricas, con o sin marco, para muros que piden textura.' },
  { id: 'tejido-intuitivo', nombre: 'Cuadros tejido intuitivo',
    intro: 'Cuadros tejidos a mano, hilo por hilo: tafetanes con franjas y ondas de color, y entretejidos de cuerda en franjas. Con o sin marco, en los colores que elijas.' },
  { id: 'lineal', nombre: 'Arte textil lineal',
    intro: 'Hilos y fibras tendidos en líneas paralelas que dibujan ritmos y geometrías. Orden, calma y un movimiento sutil sobre el muro.' },
  { id: 'decoracion-pared', nombre: 'Decoración de pared',
    intro: 'Cuadros entretejidos, tapices de macramé y de embarrilado, tubos de fibra y acentos decorativos para vestir tu muro (sobre la cabecera, el sofá, el recibidor o el pasillo) y tus mesas y consolas.' },
  { id: 'gran-formato', nombre: 'Piezas a gran formato',
    intro: 'Instalaciones, trenzas, espejos y nudos monumentales, elaborados al menos entre dos personas y con varios kilos de hilo. El tamaño se define según el espacio donde se instalan: cotiza la medida que deseas.' },
  { id: 'lamparas', nombre: 'Lámparas',
    intro: 'Lámparas tejidas a mano con yute y fibras: colgantes, tipo candelabro, de exterior e interior, de mesa, de piso y de pared. Iluminan y decoran a la vez.' }
];

window.GENIA_PRODUCTOS = [
  /* ── 01 · ARTE TEXTIL 3D ─────────────────────────────────── PDF pp. 4-5 */
  { id: 'cuadro-3d', categoria: 'arte-3d', nombre: 'Cuadro con arte textil 3D',
    resumen: '100 × 100 cm · Con o sin marco',
    descripcion: 'Retícula de cuadros concéntricos tejidos a mano que se levantan del muro y juegan con la luz y la sombra. Una pieza escultórica que da textura y profundidad a salas, recámaras y recibidores.',
    opciones: [{ etiqueta: '100 × 100 cm · Con marco', precio: 8700 }, { etiqueta: '100 × 100 cm · Sin marco', precio: 6400 }],
    ficha: [['Material', 'Algodón o poliéster'], ['Color', 'El que elijas']],
    fotos: ['cuadro-3d-1.jpg', 'cuadro-3d-2.jpg', 'cuadro-3d-3.jpg', 'cuadro-3d-5.jpg'], foco: ['100% 50%'],   // 23-dic: la foto en crudo con plantas (-4) pasó a la tarjeta verde, a pedido de la clienta; -5: el mismo diseño en crudo, de cerca (foto que mandó por WhatsApp el 14-dic)
    alt: 'Cuadro de arte textil 3D en verde grisáceo con retícula de cuadros en relieve y marco de madera clara, sobre un sofá en una sala luminosa' },
  /* 23-dic, capturas de su Instagram: «1. 3D» = el cuadro verde (no estaba en ninguna categoría) y «Este de abajo que te marqué
     doble puede ser que lo pongas en uno que está en verde porque son del mismo estilo pero diferente color, en la misma caja»
     → el de crudo con plantas va en ESTA tarjeta. Mismo diseño que «Cuadro con arte textil 3D»: mismas medidas y precios. */
  { id: 'cuadro-3d-verde', categoria: 'arte-3d', nombre: 'Cuadro con arte textil 3D · Verde olivo',
    resumen: '100 × 100 cm · Con o sin marco',
    descripcion: 'Una franja de cuadros concéntricos en relieve corona líneas verticales tejidas a mano que caen hasta la base. En verde olivo sobre la cabecera, o en crudo para un muro sereno: el mismo diseño en el color que elijas.',
    opciones: [{ etiqueta: '100 × 100 cm · Con marco', precio: 8700 }, { etiqueta: '100 × 100 cm · Sin marco', precio: 6400 }],
    ficha: [['Material', 'Algodón o poliéster'], ['Color', 'Verde olivo, crudo o el que elijas']],
    fotos: ['cuadro-3d-verde-1.jpg', 'cuadro-3d-verde-2.jpg', 'cuadro-3d-4.jpg'], foco: ['', '', '58% 50%'],
    alt: 'Cuadro de arte textil 3D verde olivo con cuadros concéntricos en relieve arriba y líneas verticales abajo, enmarcado en madera sobre la cabecera de una cama' },
  /* 23-dic, video y audio de la clienta: «había una gris… que te había dicho la vez pasada que esa la cambiaras, pero no era quitarla»
     y luego por WhatsApp (10:52 a. m.): «Este es un diseño diferente este 3D». Es la pieza que estaba en su Instagram (franjas en
     gris, arena y crudo con retícula al centro) y se había quitado al pasar al catálogo con precios. Sin precio: se cotiza. */
  { id: 'cuadro-3d-franjas-reticula', categoria: 'arte-3d', nombre: 'Cuadro con arte textil 3D · Franjas y retícula',
    resumen: 'Con o sin marco · a la medida',
    descripcion: 'Franjas verticales de hilo en café, arena, gris y crudo que se cruzan al centro en una retícula de cuadros tejidos en relieve. Un diseño distinto, de líneas largas y sombras suaves, que cambia con la luz del día.',
    precioTexto: 'Cotiza la medida que deseas',
    ficha: [['Medida', 'La que desees'], ['Material', 'Algodón o poliéster'], ['Color', 'Los de la foto o los que elijas']],
    fotos: ['cuadro-3d-relieve-1.jpg', 'cuadro-3d-relieve-2.jpg'],
    alt: 'Detalle de un cuadro de arte textil 3D con franjas de hilo café, arena, gris y crudo que forman una retícula de cuadros en relieve al centro' },
  { id: 'cuadro-3d-tejido-completo', categoria: 'arte-3d', nombre: 'Cuadro con arte textil 3D · Tejido completo',
    resumen: '100 × 100 cm · Con o sin marco',
    descripcion: 'La retícula de cuadros concéntricos cubre toda la superficie, de orilla a orilla, para un efecto escultórico total. Luminosa en crudo, intensa en color.',
    opciones: [{ etiqueta: '100 × 100 cm · Con marco', precio: 11400 }, { etiqueta: '100 × 100 cm · Sin marco', precio: 9900 }],
    ficha: [['Material', 'Algodón o poliéster'], ['Color', 'El que elijas']],
    fotos: ['cuadro-3d-tejido-completo-1.jpg', 'cuadro-3d-tejido-completo-2.jpg'],   // -2: la retícula completa en crudo vista de lado (de su Instagram)
    alt: 'Cuadro de arte textil 3D en crudo con cuadros concéntricos en relieve en toda la superficie, con marco de madera' },
  /* 23-dic: «Agregar más piezas al apartado de arte textil 3D» («LANDING GENIA.pdf») y en el audio «te mandé otras para que tengan
     más opciones». Piezas 3D que la clienta mandó por WhatsApp (14-dic) o tiene en su Instagram y no estaban en la página. Cada
     diseño en su propia tarjeta. Sin precio en el catálogo: se cotizan. */
  { id: 'cuadro-3d-azul-marino', categoria: 'arte-3d', nombre: 'Cuadros con arte textil 3D en azul marino · Set de 4',
    resumen: 'Set de 4 cuadros · a la medida',
    descripcion: 'Cuatro cuadros enmarcados que se leen como una sola pieza: retículas en relieve en azul marino con líneas en crudo y arena. Ideal para recepciones, salas amplias y muros de gran formato.',
    precioTexto: 'Cotiza la medida que deseas',
    ficha: [['Medida', 'La que desees'], ['Material', 'Algodón o poliéster'], ['Color', 'Azul marino y crudo, o los que elijas']],
    fotos: ['cuadro-3d-azul-marino-1.jpg', 'cuadro-3d-azul-marino-2.jpg'],
    alt: 'Set de cuatro cuadros de arte textil 3D en azul marino y crudo con marco de madera, entre dos sillones negros' },
  { id: 'cuadro-3d-rombos', categoria: 'arte-3d', nombre: 'Cuadro con arte textil 3D · Rombos negro y crudo',
    resumen: 'Pieza vertical · a la medida',
    descripcion: 'Arriba, hilos en crudo con un remate de triángulos en relieve; abajo, rombos negros escalonados que dan contraste y profundidad. Una pieza gráfica para salas y recibidores.',
    precioTexto: 'Cotiza la medida que deseas',
    ficha: [['Medida', 'La que desees'], ['Material', 'Algodón o poliéster'], ['Color', 'Negro y crudo, o los que elijas']],
    fotos: ['cuadro-3d-rombos-1.jpg', 'cuadro-3d-rombos-2.jpg'],
    alt: 'Cuadro de arte textil 3D con la mitad superior en crudo y la inferior con rombos negros escalonados, sobre un sofá blanco' },
  /* Sogas y cuerdas: el catálogo traía dos diseños distintos en una sola tarjeta (100 × 100 en crudo y 100 × 70 con ondas de color).
     23-dic, audio de la clienta: diseños distintos, o el mismo en cuadrado y en rectangular, van SEPARADOS → una tarjeta por medida. */
  { id: 'cuadro-sogas-cuerdas', categoria: 'arte-3d', nombre: 'Cuadro arte textil, sogas y cuerdas',
    resumen: '100 × 100 cm · Sin marco',
    descripcion: 'Sogas y cuerdas en relieve que dibujan ondas y espirales sobre la base tejida. Textura escultórica en crudo con detalles de color, para muros que piden carácter.',
    opciones: [{ etiqueta: '100 × 100 cm · Sin marco', precio: 7900 }],
    ficha: [['Material', 'Algodón o poliéster'], ['Color', 'Base en crudo con detalles en otro color']],
    fotos: ['cuadro-sogas-cuerdas-1.jpg'], foco: ['36% 50%'],
    alt: 'Cuadro de arte textil en crudo con sogas y cuerdas en relieve formando ondas y espirales, sobre un muro de ladrillo blanco' },
  { id: 'cuadro-sogas-cuerdas-ondas', categoria: 'arte-3d', nombre: 'Cuadro arte textil, sogas y cuerdas · Ondas de color',
    resumen: '100 × 70 cm · Con marco',
    descripcion: 'Cuerdas en relieve que corren de lado a lado en ondas de arena, gris, café y terracota sobre fondo crudo. Movimiento suave y mucha textura, enmarcado en madera.',
    opciones: [{ etiqueta: '100 × 70 cm · Con marco', precio: 9100 }],
    ficha: [['Material', 'Algodón o poliéster'], ['Color', 'Los que elijas']],
    fotos: ['cuadro-sogas-cuerdas-2.jpg'],
    alt: 'Cuadro de arte textil con cuerdas en relieve que forman ondas en arena, gris, café y terracota, enmarcado en madera junto a un sillón' },
  { id: 'cuadro-sogas-cuerdas-vertical', categoria: 'arte-3d', nombre: 'Panel vertical de sogas y cuerdas',
    resumen: 'Pieza vertical · a la medida',
    descripcion: 'Sogas torcidas, cuerdas y espirales en crudo que bajan en ondas por un panel alto. Una pieza escultórica para nichos, pasillos y muros angostos.',
    precioTexto: 'Cotiza la medida que deseas',
    ficha: [['Medida', 'La que desees'], ['Material', 'Algodón o poliéster'], ['Color', 'Crudo o el que elijas']],
    fotos: ['cuadro-sogas-cuerdas-vertical-1.jpg'],
    alt: 'Panel vertical de arte textil 3D en cuerda color crudo con ondas, sogas torcidas y espirales, dentro de un nicho blanco' },

  /* ── 02 · CUADROS TEJIDO INTUITIVO ───────────────────────── PDF pp. 3, 4, 5 y 12 */
  { id: 'cuadro-tafetan', categoria: 'tejido-intuitivo', nombre: 'Cuadro con arte textil tafetán',
    resumen: '100 × 130 cm · Con marco',
    descripcion: 'Tejido tafetán hecho a mano: hilos tensos en crudo atravesados por franjas de color que parecen pinceladas. Ligero, luminoso y lleno de ritmo.',
    opciones: [{ etiqueta: '100 × 130 cm · Con marco', precio: 9900 }],   // la clienta pidió mostrar $8,500 (con marco, sin IVA) → +IVA $9,860 → $9,900
    ficha: [['Material', 'Algodón o poliéster'], ['Color', 'El que elijas']],
    // 23-dic, video de la clienta: la foto crema con franja azul (-4) es otro modelo y ya está en «Cuadro lineal con franja azul»
    // → «hay que quitarla de la otra parte». Las ondas azules (-2) «se pueden quedar ahí» (palabras de la clienta).
    fotos: ['cuadro-tafetan-1.jpg', 'cuadro-tafetan-3.jpg', 'cuadro-tafetan-2.jpg'],
    alt: 'Cuadro de tejido tafetán en crudo con franjas azul marino, enmarcado en madera clara sobre un muro' },
  { id: 'cuadro-tejido-tafetan', categoria: 'tejido-intuitivo', nombre: 'Cuadro con tejido tafetán',
    resumen: '80 × 100 cm · Con marco',
    descripcion: 'Cuadro vertical tejido en tafetán, con ondas de color que cruzan el tejido de lado a lado. Una pieza serena para pasillos, recámaras y muros angostos.',
    opciones: [{ etiqueta: '80 × 100 cm · Con marco', precio: 8700 }],
    ficha: [['Material', 'Algodón y poliéster'], ['Color', 'El que elijas']],
    fotos: ['cuadro-tejido-tafetan-1.jpg'],   // 23-dic: misma foto, ahora la de su Instagram (1100 px; la del PDF era de ~840 px)
    alt: 'Cuadro vertical de tejido tafetán en crudo con dos ondas terracota, enmarcado en madera' },
  /* 23-dic, video: «nada más tiene una y te pasé varias otras de tejido intuitivo y no las veo». Esta es la versión cuadrada
     de su Instagram; por el audio («un mismo diseño que en una foto aparezca cuadrado y en otro rectangular… separadas») va
     en su propia tarjeta. El catálogo solo da precio a la de 80 × 100: esta se cotiza. */
  { id: 'cuadro-tafetan-ondas-cuadrado', categoria: 'tejido-intuitivo', nombre: 'Cuadro con tejido tafetán · Formato cuadrado',
    resumen: 'Con marco · a la medida',
    descripcion: 'Dos ondas terracota cruzan un tejido tafetán en crudo, en formato cuadrado. Cálido y sereno, se luce sobre una consola, un aparador o la cabecera.',
    precioTexto: 'Cotiza la medida que deseas',
    ficha: [['Medida', 'La que desees'], ['Material', 'Algodón y poliéster'], ['Color', 'El que elijas']],
    fotos: ['cuadro-tafetan-ondas-cuadrado-1.jpg'],
    alt: 'Cuadro cuadrado de tejido tafetán en crudo con dos ondas terracota, enmarcado en madera oscura sobre un aparador' },
  { id: 'cuadro-entretejido-grande', categoria: 'tejido-intuitivo', nombre: 'Cuadro con arte textil entretejido · Formato grande',
    resumen: '80 × 120 y 100 × 100 cm',
    descripcion: 'Franjas de cuerda entrelazadas en distintos tonos y grosores, como un tejido de gran escala visto de cerca. Una pieza protagonista, con mucho movimiento y textura.',
    opciones: [{ etiqueta: '80 × 120 cm · Sin marco', precio: 7000 }, { etiqueta: '80 × 120 cm · Con marco', precio: 9100 },
               { etiqueta: '100 × 100 cm · Sin marco', precio: 7000 }, { etiqueta: '100 × 100 cm · Con marco', precio: 9100 }],
    ficha: [['Material', 'Algodón o poliéster'], ['Color', 'El que elijas']],
    fotos: ['cuadro-entretejido-grande-1.jpg', 'cuadro-entretejido-grande-3.jpg'],   // -3 es la misma pieza de cerca («esta es la misma, entonces está bien»)
    alt: 'Cuadro entretejido con franjas de cuerda en azul marino, mostaza, arena, gris y blanco, enmarcado en madera sobre un sofá blanco' },
  /* 23-dic, video: «este es diferente el tejido que este… esta sí podría ser afuera. Aunque le pongas el mismo precio, la misma
     información». Antes era la 2.ª foto de la tarjeta anterior; ahora va aparte con las mismas medidas y precios. */
  { id: 'cuadro-entretejido-grande-crudo', categoria: 'tejido-intuitivo', nombre: 'Cuadro con arte textil entretejido en crudo · Formato grande',
    resumen: '80 × 120 y 100 × 100 cm',
    descripcion: 'Cuerdas en crudo entretejidas en bloques de distintas texturas, con una franja vertical de color al centro. Luminoso, elegante y con mucho relieve al tacto.',
    opciones: [{ etiqueta: '80 × 120 cm · Sin marco', precio: 7000 }, { etiqueta: '80 × 120 cm · Con marco', precio: 9100 },
               { etiqueta: '100 × 100 cm · Sin marco', precio: 7000 }, { etiqueta: '100 × 100 cm · Con marco', precio: 9100 }],
    ficha: [['Material', 'Algodón o poliéster'], ['Color', 'El que elijas']],
    fotos: ['cuadro-entretejido-grande-2.jpg'],
    alt: 'Cuadro entretejido en crudo con bloques de textura y una franja vertical al centro, enmarcado en madera junto a una lámpara' },

  /* ── 03 · ARTE TEXTIL LINEAL ─────────────────────────────── PDF pp. 3 y 5 */
  /* 23-dic, WhatsApp de la clienta (fotos del 22-dic): «me interesa que estas no estén escondidas, sino que estén a la vista
     en la sección de arte textil lineal». Cada diseño va en SU PROPIA tarjeta y al INICIO del apartado (antes la multicolor
     era la 2.ª foto de «Cuadro con arte textil lineal» y solo se veía al abrir la ficha). Todas son cuadros de arte textil
     lineal: mismas medidas y precios del catálogo (80 × 120 y 100 × 100 cm; $6,500 sin marco y $8,500 con marco + IVA). */
  { id: 'cuadro-lineal-franja-azul', categoria: 'lineal', nombre: 'Cuadro lineal con franja azul',
    resumen: '80 × 120 y 100 × 100 cm',
    descripcion: 'Hilos en crudo tendidos a mano en líneas apretadas, cruzados al centro por una franja vertical en azul petróleo. Sereno, luminoso y con un acento de color que ordena el muro.',
    opciones: [{ etiqueta: '80 × 120 cm · Sin marco', precio: 7600 }, { etiqueta: '80 × 120 cm · Con marco', precio: 9900 },
               { etiqueta: '100 × 100 cm · Sin marco', precio: 7600 }, { etiqueta: '100 × 100 cm · Con marco', precio: 9900 }],
    ficha: [['Material', 'Algodón o poliéster'], ['Color', 'El que elijas']],
    fotos: ['cuadro-lineal-franja-azul-1.jpg'],
    alt: 'Cuadro de arte textil lineal en crudo con una franja vertical azul petróleo al centro, sobre una consola de madera rústica' },
  { id: 'cuadro-lineal', categoria: 'lineal', nombre: 'Cuadro con arte textil lineal',
    resumen: '80 × 120 y 100 × 100 cm',
    descripcion: 'Hilos tendidos a mano en líneas paralelas que dibujan rectángulos escalonados, con profundidad y ritmo. En un solo tono para un efecto sereno: mostaza, ocre, arena o el color que elijas.',
    opciones: [{ etiqueta: '80 × 120 cm · Sin marco', precio: 7600 }, { etiqueta: '80 × 120 cm · Con marco', precio: 9900 },
               { etiqueta: '100 × 100 cm · Sin marco', precio: 7600 }, { etiqueta: '100 × 100 cm · Con marco', precio: 9900 }],
    ficha: [['Material', 'Algodón o poliéster'], ['Color', 'El que elijas']],
    // 23-dic: portada nueva (mostaza sobre la sala); la multicolor (-4) pasó a su propia tarjeta. Tarde del 23-dic, audio:
    // «un mismo diseño que en una foto aparezca cuadrado y en otro rectangular… separadas» → la mostaza horizontal (-1) va
    // en la tarjeta siguiente; aquí queda la cuadrada y el mismo diseño en café (otro color).
    fotos: ['cuadro-lineal-5.jpg', 'cuadro-lineal-2.jpg'],
    alt: 'Cuadro de arte textil lineal en mostaza con hilos paralelos que forman rectángulos escalonados, sobre un sofá gris claro' },
  { id: 'cuadro-lineal-horizontal-mostaza', categoria: 'lineal', nombre: 'Cuadro con arte textil lineal · Formato horizontal',
    resumen: '80 × 120 y 100 × 100 cm',
    descripcion: 'El mismo tejido de hilos paralelos en rectángulos escalonados, en formato horizontal: ideal sobre el sofá, la cabecera o un mueble largo. En mostaza o en el color que elijas.',
    opciones: [{ etiqueta: '80 × 120 cm · Sin marco', precio: 7600 }, { etiqueta: '80 × 120 cm · Con marco', precio: 9900 },
               { etiqueta: '100 × 100 cm · Sin marco', precio: 7600 }, { etiqueta: '100 × 100 cm · Con marco', precio: 9900 }],
    ficha: [['Material', 'Algodón o poliéster'], ['Color', 'El que elijas']],
    fotos: ['cuadro-lineal-1.jpg'], foco: ['39% 50%'],
    alt: 'Cuadro horizontal de arte textil lineal en mostaza con hilos paralelos en rectángulos escalonados, visto de lado sobre un muro claro' },
  { id: 'cuadro-lineal-multicolor', categoria: 'lineal', nombre: 'Cuadro lineal multicolor',
    resumen: '80 × 120 y 100 × 100 cm',
    descripcion: 'Bloques de hilos en café, negro, mostaza, gris, rosa palo y crudo que se cruzan en horizontal y en vertical. Una composición con mucho movimiento para ser la pieza protagonista del muro.',
    opciones: [{ etiqueta: '80 × 120 cm · Sin marco', precio: 7600 }, { etiqueta: '80 × 120 cm · Con marco', precio: 9900 },
               { etiqueta: '100 × 100 cm · Sin marco', precio: 7600 }, { etiqueta: '100 × 100 cm · Con marco', precio: 9900 }],
    ficha: [['Material', 'Algodón o poliéster'], ['Colores', 'Los de la foto o los que elijas']],
    fotos: ['cuadro-lineal-4.jpg'],
    alt: 'Cuadro de arte textil lineal multicolor con bloques de hilos café, negro, mostaza, gris y crudo sobre un muro gris' },
  { id: 'cuadro-lineal-horizontal', categoria: 'lineal', nombre: 'Cuadro lineal en azules y ocres',
    resumen: '80 × 120 y 100 × 100 cm',
    descripcion: 'Franjas horizontales de hilo en azul marino, celeste, ocre, arena y crudo, como un paisaje en movimiento. Formato apaisado ideal sobre el sofá o la cabecera.',
    opciones: [{ etiqueta: '80 × 120 cm · Sin marco', precio: 7600 }, { etiqueta: '80 × 120 cm · Con marco', precio: 9900 },
               { etiqueta: '100 × 100 cm · Sin marco', precio: 7600 }, { etiqueta: '100 × 100 cm · Con marco', precio: 9900 }],
    ficha: [['Material', 'Algodón o poliéster'], ['Colores', 'Los de la foto o los que elijas']],
    fotos: ['cuadro-lineal-horizontal-1.jpg'],
    alt: 'Cuadro horizontal de arte textil lineal con franjas azul marino, celeste, ocre y crudo, enmarcado en madera sobre un sofá beige' },
  /* 23-dic, capturas de su Instagram: «3. lineal» (no estaba en ninguna categoría). Y el panel ocre, foto que mandó por WhatsApp
     el 14-dic y no estaba a la vista. Mismas medidas y precios que los demás cuadros lineales. */
  { id: 'cuadro-lineal-rojo', categoria: 'lineal', nombre: 'Cuadro lineal rojo geométrico',
    resumen: '80 × 120 y 100 × 100 cm',
    descripcion: 'Hilos rojo carmín tendidos en líneas paralelas que cambian de dirección y dibujan triángulos al centro. Un acento intenso y elegante sobre muros claros.',
    opciones: [{ etiqueta: '80 × 120 cm · Sin marco', precio: 7600 }, { etiqueta: '80 × 120 cm · Con marco', precio: 9900 },
               { etiqueta: '100 × 100 cm · Sin marco', precio: 7600 }, { etiqueta: '100 × 100 cm · Con marco', precio: 9900 }],
    ficha: [['Material', 'Algodón o poliéster'], ['Color', 'Rojo o el que elijas']],
    fotos: ['cuadro-lineal-rojo-1.jpg'],
    alt: 'Cuadro de arte textil lineal rojo con hilos paralelos que forman triángulos, sobre un sofá blanco' },
  { id: 'cuadro-lineal-ocre', categoria: 'lineal', nombre: 'Panel lineal ocre',
    resumen: '80 × 120 y 100 × 100 cm',
    descripcion: 'Líneas de cuerda en ocre escalonadas en relieve, como un ritmo que se repite de lado a lado. Formato apaisado que da calidez a muros grises o neutros.',
    opciones: [{ etiqueta: '80 × 120 cm · Sin marco', precio: 7600 }, { etiqueta: '80 × 120 cm · Con marco', precio: 9900 },
               { etiqueta: '100 × 100 cm · Sin marco', precio: 7600 }, { etiqueta: '100 × 100 cm · Con marco', precio: 9900 }],
    ficha: [['Material', 'Algodón o poliéster'], ['Color', 'Ocre o el que elijas']],
    fotos: ['cuadro-lineal-ocre-1.jpg'],
    alt: 'Panel horizontal de arte textil lineal en cuerda color ocre con líneas escalonadas, sobre un muro gris' },
  { id: 'cuadro-lineal-reticula-yute', categoria: 'lineal', nombre: 'Cuadro lineal en retícula de yute',
    resumen: '80 × 120 y 100 × 100 cm',
    descripcion: 'Líneas de fibra natural entrecruzadas en una retícula fina, enmarcadas en madera oscura. Textura cálida y rústica que acompaña muros de piedra, ladrillo o estuco.',
    opciones: [{ etiqueta: '80 × 120 cm · Sin marco', precio: 7600 }, { etiqueta: '80 × 120 cm · Con marco', precio: 9900 },
               { etiqueta: '100 × 100 cm · Sin marco', precio: 7600 }, { etiqueta: '100 × 100 cm · Con marco', precio: 9900 }],
    ficha: [['Color', 'Natural o el que elijas']],
    fotos: ['cuadro-lineal-reticula-yute-1.jpg'],
    alt: 'Cuadro de arte textil lineal en retícula de fibra natural color miel, con marco de madera oscura sobre un sofá de lino' },
  { id: 'cuadro-yute-fibras', categoria: 'lineal', nombre: 'Cuadro de yute con fibras de color',   // nombre propuesto: el catálogo solo dice «80x80 cms. $4,500»
    resumen: '80 × 80 cm',
    descripcion: 'Barras envueltas en fibras de colores, con remates de yute deshilado, alineadas en paralelo sobre una base de yute natural y enmarcadas en madera. Rústico, cálido y gráfico.',
    opciones: [{ etiqueta: '80 × 80 cm', precio: 5300 }],
    fotos: ['cuadro-yute-fibras-1.jpg'],
    alt: 'Cuadro enmarcado con base de yute y seis barras envueltas en fibras negras, blancas, cafés y grises con remates de yute' },

  /* ── 04 · DECORACIÓN DE PARED ────────────────────────────── PDF pp. 5, 7, 11, 13 y 15 */
  /* 23-dic, WhatsApp de la clienta: «Esta también se me pasó creo, ponla en DECORACIÓN DE PARED». Va al inicio del apartado
     para que se vea. Sin precio en su mensaje: se cotiza por WhatsApp (pendiente que la clienta dé medida y precio). */
  { id: 'mandala-discos-yute', categoria: 'decoracion-pared', nombre: 'Mandala de discos de yute',
    resumen: 'Pieza circular · a la medida',
    descripcion: 'Discos de yute tejidos en espiral y montados sobre un aro, como una flor que se abre. Una pieza escultórica, cálida y natural para el muro principal de la sala.',
    precioTexto: 'Cotiza la medida que deseas',
    ficha: [['Medida', 'La que desees'], ['Material', 'Yute natural']],
    fotos: ['mandala-discos-yute-1.jpg'],
    alt: 'Mandala circular de discos de yute en espiral montados sobre un aro, colgado sobre un sofá de lino' },
  { id: 'cuadro-entretejido-chico', categoria: 'decoracion-pared', nombre: 'Cuadro con arte textil entretejido · Formato chico',
    resumen: '50 × 50 cm',
    descripcion: 'Bloques de color entretejidos a mano que forman composiciones geométricas. En formato chico se lucen en pareja o en serie, sobre un sofá, una cabecera o un escritorio.',
    opciones: [{ etiqueta: '50 × 50 cm · Sin marco', precio: 2900 }, { etiqueta: '50 × 50 cm · Con marco', precio: 4500 }],   // la clienta: «solo debe decir 50x50»
    ficha: [['Material', 'Algodón o poliéster'], ['Color', 'El que elijas']],
    fotos: ['cuadro-entretejido-chico-1.jpg'], foco: ['53% 50%'],
    alt: 'Par de cuadros entretejidos con bloques geométricos en negro, crudo y arena sobre un muro claro, con dos sillones color cobre' },
  /* 23-dic, capturas de su Instagram: «2. decoración de pared» y «4. decoración de pared» (no estaban en ninguna categoría).
     Van al inicio del apartado para que se vean. Sin precio en el catálogo: se cotizan. */
  { id: 'par-cuadros-nudo', categoria: 'decoracion-pared', grupo: 'Acentos decorativos', nombre: 'Par de cuadros con nudo decorativo',
    resumen: 'Set de 2 cuadros · a la medida',
    descripcion: 'Dos nudos de cuerda en crudo, uno trenzado y otro de lazo, con amarres en azul y borla, enmarcados en madera. Una pareja elegante sobre el sofá, la cabecera o el comedor.',
    precioTexto: 'Cotiza la medida que deseas',
    ficha: [['Medida', 'La que desees'], ['Material', 'Algodón'], ['Color', 'Crudo con amarres de color, o los que elijas']],
    fotos: ['par-cuadros-nudo-1.jpg'],
    alt: 'Par de cuadros con nudos decorativos de cuerda en crudo y borlas, enmarcados en madera sobre un sofá' },
  { id: 'tapiz-ondas-4-capas', categoria: 'decoracion-pared', grupo: 'Tapices de pared', nombre: 'Tapiz de flecos en 4 capas de color',
    resumen: 'Pieza horizontal · a la medida',
    descripcion: 'Cuatro capas de flecos en terracota, mostaza, arena y verde que caen en ondas una sobre otra. Color y movimiento para el muro de la sala, el recibidor o sobre un mueble largo.',
    precioTexto: 'Cotiza la medida que deseas',
    ficha: [['Medida', 'La que desees'], ['Material', 'Algodón'], ['Color', 'Los de la foto o los que elijas']],
    fotos: ['tapiz-ondas-4-capas-1.jpg', 'tapiz-ondas-4-capas-2.jpg'],
    alt: 'Tapiz de flecos en cuatro capas onduladas de color terracota, mostaza, arena y verde sobre un mueble de madera' },
  { id: 'tapices-macrame', categoria: 'decoracion-pared', grupo: 'Tapices de pared', nombre: 'Tapiz en macramé',
    resumen: '100 × 80 cm',
    descripcion: 'Macramé anudado a mano en arcos que caen en capas, con rombos al centro y flecos largos que terminan en punta, colgado de una rama de madera natural. Un clásico que suaviza el muro de la sala o la cabecera.',
    opciones: [{ etiqueta: '100 × 80 cm', precio: 4100 }],
    ficha: [['Material', 'Algodón y poliéster'], ['Color', 'El que elijas']],
    // 23-dic, 1:10 p. m., WhatsApp de la clienta: «Vamos a quitar esta foto» (la anterior, sobre una cabecera) «y ponemos esta».
    fotos: ['tapices-macrame-2.jpg'],
    alt: 'Tapiz de macramé en crudo con arcos en capas, rombos al centro y flecos largos, colgado de una rama de madera sobre un sofá de lino frente a un muro terracota' },
  { id: 'tapiz-en-u', categoria: 'decoracion-pared', grupo: 'Tapices de pared', nombre: 'Tapiz de pared en U',
    resumen: '120 × 80 cm',
    descripcion: 'Dos cortinas de hilo que caen desde una vara de madera y se cruzan al centro formando una U. Minimalista, ligero y muy fácil de integrar.',
    opciones: [{ etiqueta: '120 × 80 cm', precio: 1900 }],
    fotos: ['tapiz-en-u-1.jpg'],
    alt: 'Tapiz de hilo en crudo que cae de una vara de madera formando una U, sobre un muro blanco' },
  { id: 'tapiz-macrame-texturas-110x90', categoria: 'decoracion-pared', grupo: 'Tapices de pared', nombre: 'Tapiz de pared tejido en macramé con texturas',
    resumen: '110 × 90 cm',
    descripcion: 'Macramé con franjas de texturas: nudos, flecos y tejidos en crudo, café y gris que se mezclan en ondas. Mucho volumen para el muro de la sala.',
    opciones: [{ etiqueta: '110 × 90 cm', precio: 3800 }],
    fotos: ['tapiz-macrame-texturas-110x90-1.jpg'],
    alt: 'Tapiz de macramé con franjas de texturas en crudo, café y gris sobre un sofá' },
  { id: 'tapiz-macrame-cuentas-madera', categoria: 'decoracion-pared', grupo: 'Tapices de pared', nombre: 'Tapiz de pared tejido en macramé con cuentas de madera',
    resumen: '150 × 80 cm',
    descripcion: 'Macramé de tres arcos con cuentas de madera y fondo de color. Se luce a lo ancho, sobre un sillón, una banca o una cabecera.',
    opciones: [{ etiqueta: '150 × 80 cm', precio: 3300 }],
    fotos: ['tapiz-macrame-cuentas-madera-1.jpg'],
    alt: 'Tapiz de macramé de tres arcos con cuentas de madera y fondo azul marino, sobre un muro de ladrillo y un sillón blanco' },
  { id: 'tapiz-macrame-texturas-100x100', categoria: 'decoracion-pared', grupo: 'Tapices de pared', nombre: 'Tapiz de pared tejido en macramé con texturas',
    resumen: '100 × 100 cm',
    descripcion: 'Flecos largos en tres tonos tierra que caen desde una barra, como cortinas superpuestas. Calidez y textura con un gesto muy sencillo.',
    opciones: [{ etiqueta: '100 × 100 cm', precio: 1900 }],
    fotos: ['tapiz-macrame-texturas-100x100-1.jpg'],
    alt: 'Tapiz de flecos largos en café, arena y chocolate que caen desde una barra negra, sobre una sala' },
  { id: 'tapiz-sogas-amarres', categoria: 'decoracion-pared', grupo: 'Tapices de pared', nombre: 'Tapiz de pared con sogas de algodón y amarres de color',
    resumen: '110 × 80 cm',
    descripcion: 'Sogas gruesas de algodón anudadas y recogidas con amarres de color sobre una barra. Contraste de volumen en crudo y color, en vino o en azul marino, para muros amplios y cabeceras.',
    opciones: [{ etiqueta: '110 × 80 cm', precio: 6800 }],
    ficha: [['Color de los amarres', 'Vino o azul marino']],
    /* 22-dic, WhatsApp de la clienta: «Esta poner en lugar de una azul o colocar las 2» → van las 2 en la misma tarjeta
       (se deslizan); la de color vino primero. */
    fotos: ['tapiz-sogas-amarres-vino-1.jpg', 'tapiz-sogas-amarres-1.jpg'],
    alt: 'Tapiz de sogas de algodón en crudo con cordones y amarres color vino, colgado de una barra sobre la cabecera de una cama' },
  { id: 'tapiz-hojas-textiles', categoria: 'decoracion-pared', grupo: 'Tapices de pared', nombre: 'Tapiz de pared con hojas textiles',
    resumen: '110 × 70 cm · 25 hojas aprox.',
    descripcion: 'Alrededor de 25 hojas tejidas en tonos neutros que cuelgan de una rama. Una pieza orgánica y alegre para la sala o la recámara.',
    opciones: [{ etiqueta: '110 × 70 cm', precio: 3400 }],
    ficha: [['Hojas', '25 aproximadamente']],
    fotos: ['tapiz-hojas-textiles-1.jpg'],
    alt: 'Tapiz de hojas textiles en gris, arena y crudo colgadas de una rama sobre un muro blanco' },

  /* 22-dic: la clienta avisó que esta imagen salía repetida. Su catálogo pone la MISMA foto en la p. 7 (120 × 150, $8,500)
     y en la p. 13 (110 × 130 con soporte de metal o madera, $8,500): es una sola pieza en dos medidas → una sola tarjeta. */
  { id: 'tapiz-embarrilado-color-120x150', categoria: 'decoracion-pared', grupo: 'Tapices con embarrilado', nombre: 'Tapiz de pared de algodón con embarrilado de color',
    resumen: '110 × 130 y 120 × 150 cm',
    descripcion: 'Cordones de algodón envueltos a mano (embarrilado) en franjas de color que se repiten a lo ancho. Ritmo, textura y color en un formato amplio, colgado de un soporte de metal o de madera.',
    opciones: [{ etiqueta: '110 × 130 cm', precio: 9900 }, { etiqueta: '120 × 150 cm', precio: 9900 }],
    ficha: [['Soporte', 'De metal o de madera']],
    fotos: ['tapiz-embarrilado-color-120x150-1.jpg'],
    alt: 'Tapiz de cordones de algodón en crudo con franjas de embarrilado malva y verde salvia, colgado de una barra negra' },
  { id: 'tapiz-algodon-peinado-yute', categoria: 'decoracion-pared', grupo: 'Tapices con embarrilado', nombre: 'Tapiz de pared de algodón peinado con embarrilado de yute u otro',
    resumen: '100 × 70 cm',
    descripcion: 'Mechones de algodón peinado con embarrilado de yute, o del material que prefieras, que forman un fleco en dos tonos.',
    opciones: [{ etiqueta: '100 × 70 cm', precio: 2300 }],
    fotos: ['tapiz-algodon-peinado-yute-1.jpg'],
    alt: 'Tapiz de mechones de algodón peinado en crudo con embarrilado de yute color caramelo, colgado de una vara' },
  { id: 'tapiz-embarrilado-esferas', categoria: 'decoracion-pared', grupo: 'Tapices con embarrilado', nombre: 'Tapiz con embarrilado textil y esferas',
    resumen: '110 × 160 y 100 × 100 cm',
    descripcion: 'Columnas de esferas de algodón engomado en crudo, separadas por embarrilados de color con hilos de distintos tipos. Escultórico, suave y muy luminoso.',
    opciones: [{ etiqueta: '110 × 160 cm', precio: 12800 }, { etiqueta: '100 × 100 cm', precio: 7600 }],
    ficha: [['Base', 'Algodón engomado color crudo / hueso'], ['Embarrilado', 'De color, con hilos de diferentes tipos']],
    fotos: ['tapiz-embarrilado-esferas-1.jpg', 'tapiz-embarrilado-esferas-2.jpg', 'tapiz-embarrilado-esferas-3.jpg'],
    alt: 'Tapiz de columnas de esferas de algodón en crudo con embarrilados negros, cafés y dorados, sobre un muro de piedra' },

  { id: 'tubos-fiber-emballage', categoria: 'decoracion-pared', grupo: 'Tubos fiber emballage', nombre: 'Tubos fiber emballage',
    resumen: '1 y 1.40 m de largo · Precio por tubo',
    descripcion: 'Tubos envueltos a mano en franjas de color, con remates de yute arriba y abajo. Se instalan en serie para crear una composición a la medida de tu muro.',
    opciones: [{ etiqueta: '1 m de largo × 8 cm de diámetro', precio: 900 }, { etiqueta: '1.40 m de largo × 8 cm de diámetro', precio: 1200 },
               { etiqueta: '1 m de largo × 10 cm de diámetro', precio: 1300 }, { etiqueta: '1.40 m de largo × 10 cm de diámetro', precio: 1800 }],
    nota: 'Precio por tubo, con yute arriba y abajo. A partir de 10 piezas el precio baja.', volumen: 10,
    ficha: [['Instalación', 'Cada tubo se entrega con un orificio para colgarse'], ['Cantidad', 'Depende del tamaño de tu muro']],
    fotos: ['tubos-fiber-emballage-1.jpg', 'tubos-fiber-emballage-2.jpg', 'tubos-fiber-emballage-3.jpg', 'tubos-fiber-emballage-4.jpg'],
    alt: 'Serie de tubos envueltos en franjas azul, celeste, mostaza y crudo con flecos de yute, escalonados sobre un muro blanco' },

  { id: 'discos-cuerda-borla', categoria: 'decoracion-pared', grupo: 'Acentos decorativos', nombre: 'Discos de cuerda con borla',   // nombre propuesto: el catálogo no le da nombre
    resumen: '30 y 50 cm de diámetro',
    descripcion: 'Discos de cuerda en espiral con una borla que cae al frente. Un acento escultórico para el recibidor, junto a una lámpara o al lado de la cama.',
    // 22-dic, WhatsApp: «El precio $2800 c/u. La medida queda igual» → $2,800 TAL CUAL (decisión del usuario), en las dos medidas
    opciones: [{ etiqueta: '30 cm de diámetro × 80 cm de alto', precio: 2800 }, { etiqueta: '50 cm de diámetro × 100 cm de alto', precio: 2800 }],
    ficha: [['Base', 'MDF de 15 mm'], ['Material', 'Algodón']],
    fotos: ['discos-cuerda-borla-2.jpg'],   // 22-dic: foto nueva de la clienta (la anterior no era suya)
    alt: 'Dos discos de cuerda en espiral color crudo, uno con borla de esferas negras y otro con borla cruda y franja verde, sobre un sofá blanco' },
  { id: 'coletas-embarrilado', categoria: 'decoracion-pared', grupo: 'Acentos decorativos', nombre: 'Coletas con embarrilado',
    resumen: 'Set de 3 o por pieza · 40 × 70 cm',
    descripcion: 'Mechones de algodón con un embarrilado de color en la parte superior. En serie de tres crean ritmo en un pasillo o sobre una consola.',
    // 22-dic, WhatsApp: «Medida 40x70 cm, precio $750 c/u, Set de 3 piezas $2100» → TAL CUAL (decisión del usuario)
    opciones: [{ etiqueta: '1 pieza · 40 × 70 cm', precio: 750 }, { etiqueta: 'Set de 3 piezas · 40 × 70 cm c/u', precio: 2100 }],
    ficha: [['Medida', '40 × 70 cm cada pieza']],
    fotos: ['coletas-embarrilado-2.jpg'],   // 22-dic: foto nueva de la clienta
    alt: 'Tres coletas de algodón crudo con embarrilado negro en la parte superior, sobre un muro de concreto y un sofá de piel café' },
  { id: 'medusas', categoria: 'decoracion-pared', grupo: 'Acentos decorativos', nombre: 'Medusas',
    resumen: 'Par o por pieza · 50 y 80 cm',
    descripcion: 'Medio círculo de madera de pino barnizada con una cascada de flecos. Se ven increíbles en par, a distintas alturas.',
    opciones: [{ etiqueta: 'Par de 50 y 80 cm de alto', precio: 1900 }, { etiqueta: '50 cm de alto · 1 pieza', precio: 1000 }, { etiqueta: '80 cm de alto · 1 pieza', precio: 1200 }],
    ficha: [['Remate', 'Madera de pino con barniz']],
    fotos: ['medusas-1.jpg'],
    alt: 'Dos medusas de madera de pino en medio círculo con flecos café y malva sobre un muro de mármol' },
  { id: 'estatuillas-mesa', categoria: 'decoracion-pared', grupo: 'Acentos decorativos', nombre: 'Estatuillas de mesa',
    resumen: 'Set de 2 o por pieza · 30 y 50 cm',
    descripcion: 'Borlas escultóricas de pie, con aro superior y franjas de color. Un detalle artesanal para consolas, libreros y mesas de centro.',
    opciones: [{ etiqueta: 'Set de 2 piezas (30 y 50 cm de alto)', precio: 1800 }, { etiqueta: '30 cm de alto · 1 pieza', precio: 900 }, { etiqueta: '50 cm de alto · 1 pieza', precio: 1000 }],
    fotos: ['estatuillas-mesa-1.jpg'],
    alt: 'Dos estatuillas de mesa en forma de borla crudo con aro negro y franjas azules' },
  { id: 'nudos', categoria: 'decoracion-pared', grupo: 'Acentos decorativos', nombre: 'Nudos',
    resumen: '1 y 1.50 m de largo · 1 o 2 piezas',
    descripcion: 'Cuerda gruesa anudada a mano que remata en flecos largos. En un solo color o combinando varios, en pieza individual o en par.',
    opciones: [{ etiqueta: '1 m de largo · 1 pieza', precio: 1000 }, { etiqueta: '1 m de largo · 2 piezas', precio: 1800 },
               { etiqueta: '1.50 m de largo · 1 pieza', precio: 1400 }, { etiqueta: '1.50 m de largo · 2 piezas', precio: 2300 }],
    ficha: [['Color', 'Varios colores o uno solo']],
    fotos: ['nudos-1.jpg', 'nudos-2.jpg', 'nudos-3.jpg'],
    alt: 'Dos nudos de cuerda en rojo, verde, amarillo y crudo con flecos color café, sobre un muro blanco junto a una chimenea' },
  { id: 'espirales-color', categoria: 'decoracion-pared', grupo: 'Acentos decorativos', nombre: 'Espirales de color',
    resumen: '40, 50 y 80 cm',
    descripcion: 'Espirales de cuerda en franjas de color con flecos que caen al centro. Gráficas y dinámicas, lucen solas o en pareja.',
    // 22-dic, WhatsApp (sobre la tarjeta de 40 cm): «Cambiamos el precio a $1500» → $1,500 TAL CUAL (decisión del usuario)
    opciones: [{ etiqueta: '40 cm', precio: 1500 }, { etiqueta: '50 cm', precio: 1800 }, { etiqueta: '80 cm', precio: 2500 }],
    ficha: [['Color', 'Los de la foto o los que elijas']],
    // -2: la misma espiral en azul y crudo (foto que mandó por WhatsApp el 14-dic y no estaba en la página). Mismo diseño,
    // otro color → va en el carrusel de esta tarjeta (regla de la clienta, 23-dic).
    fotos: ['espirales-color-1.jpg', 'espirales-color-2.jpg'],
    alt: 'Dos espirales de cuerda en gris oscuro y mostaza con flecos crudos sobre un muro de ladrillo blanco' },
  { id: 'herradura', categoria: 'decoracion-pared', grupo: 'Acentos decorativos', nombre: 'Herradura',
    resumen: '35 × 80 cm',
    descripcion: 'Trenza en forma de herradura con una cascada de flecos y un embarrilado de color. Elegante en negro o en crudo.',
    opciones: [{ etiqueta: '35 × 80 cm', precio: 2800 }],
    ficha: [['Base', 'Negra o cruda'], ['Embarrilado', 'En el color que elijas']],
    fotos: ['herradura-1.jpg', 'herradura-2.jpg'],
    alt: 'Herradura de trenza negra con flecos largos y embarrilado dorado' },

  /* ── 05 · PIEZAS A GRAN FORMATO ──────────────────────────── 22-dic, WhatsApp de la clienta
     Quitó las 2 piezas que había («no son mías, las tenía en mi catálogo pero para la web prefiero quitarlas») y mandó
     las que van: instalaciones (3 fotos), trenzas, espejo y nudos. Sin precio: en el lugar del precio va
     «Cotiza la medida que deseas» (pedido de la clienta) y se agregan a la cotización como cualquier pieza. */
  { id: 'instalaciones-gran-formato', categoria: 'gran-formato', nombre: 'Instalaciones de gran formato',
    resumen: 'A la medida de tu muro',
    descripcion: 'Cortinas de macramé y de embarrilado que visten un muro completo, de techo a piso. Cada instalación se diseña según el espacio donde vivirá la pieza.',
    precioTexto: 'Cotiza la medida que deseas',
    ficha: [['Medida', 'La que desees'], ['Proceso', 'Al menos 2 personas y varios kilos de hilo']],
    fotos: ['instalacion-macrame-yute-1.jpg', 'instalacion-macrame-yute-2.jpg', 'instalacion-embarrilado-1.jpg'],
    alt: 'Instalación de macramé de yute de muro completo, con columnas de nudos en espiral que caen hasta el piso' },
  { id: 'trenzas-gran-formato', categoria: 'gran-formato', nombre: 'Trenzas gran formato',
    resumen: 'A la medida de tu espacio',
    descripcion: 'Trenzas monumentales tejidas a mano con varios kilos de hilo, que rematan en una cascada de flecos. Visten dobles alturas, recibidores y muros altos, en el color que elijas.',
    precioTexto: 'Cotiza la medida que deseas',
    ficha: [['Medida', 'La que desees'], ['Color', 'El que elijas']],
    fotos: ['trenzas-gran-formato-1.jpg'],
    alt: 'Dos trenzas de gran formato, una en tono arena y otra en negro, colgadas de aros negros junto a un ventanal' },
  { id: 'espejo-gran-formato', categoria: 'gran-formato', nombre: 'Espejo de gran formato',
    resumen: 'A la medida de tu espacio',
    descripcion: 'Espejo redondo con un marco de fibras tejidas a mano en capas de flecos, como un sol. Protagonista sobre una consola, una banca o en el recibidor.',
    precioTexto: 'Cotiza la medida que deseas',
    ficha: [['Medida', 'La que desees']],
    fotos: ['espejo-fibras-1.jpg'],
    alt: 'Espejo redondo de gran formato con marco de fibras tejidas en tono natural, sobre una banca de madera' },
  { id: 'nudos-gran-formato', categoria: 'gran-formato', nombre: 'Nudos gran formato',
    resumen: 'De techo a piso',
    descripcion: 'Columnas de nudos tejidos a mano que van del techo al piso y rematan en flecos amplios. Visten columnas, dobles alturas y recibidores, en el color que prefieras.',
    precioTexto: 'Cotiza la medida que deseas',
    ficha: [['Medida', 'La que desees'], ['Color', 'El que elijas'], ['Proceso', 'Al menos 2 personas y varios kilos de hilo']],
    fotos: ['nudos-columna-1.jpg'],
    alt: 'Dos columnas de nudos de gran formato, una color caramelo y otra verde salvia, que cuelgan del techo hasta el piso' },
  /* 22-dic, WhatsApp de la clienta: «Estas son de gran formato y me gustaría que las pusieras juntas… para deslizar y puedan
     ver ambas en el mismo recuadro» → una tarjeta con las 2 fotos. Y «Esta es de gran formato» → la trenza con nudos. */
  { id: 'trenza-colgante-luz', categoria: 'gran-formato', nombre: 'Trenza colgante con luz',
    resumen: 'De techo, con flecos iluminados',
    descripcion: 'Trenza monumental de algodón tejida a mano que cuelga del techo en una curva suave y remata en flecos con luz cálida. Escultura y lámpara a la vez para salas de doble altura, recibidores y espacios comerciales.',
    precioTexto: 'Cotiza la medida que deseas',
    ficha: [['Medida', 'La que desees'], ['Color', 'El que elijas'], ['Proceso', 'Al menos 2 personas y varios kilos de hilo']],
    fotos: ['trenza-colgante-luz-1.jpg', 'trenza-colgante-luz-2.jpg'],
    alt: 'Trenza de algodón crudo de gran formato que cuelga del techo de una sala como guirnalda, con flecos iluminados en los extremos' },
  { id: 'trenza-nudos-muro', categoria: 'gran-formato', nombre: 'Trenza con nudos para muro',
    resumen: 'A la medida de tu muro',
    descripcion: 'Trenza gruesa tejida a mano que recorre el muro en ondas, con nudos y remates de flecos. Un trazo de color y volumen sobre el sofá o la cabecera, en el tono que elijas.',
    precioTexto: 'Cotiza la medida que deseas',
    ficha: [['Medida', 'La que desees'], ['Color', 'El que elijas']],
    fotos: ['trenza-nudos-muro-1.jpg'],
    alt: 'Trenza de gran formato color caramelo con dos nudos, colgada en ondas sobre un sofá blanco' },

  /* ── 06 · LÁMPARAS ───────────────────────────────────────── PDF pp. 8-10 */
  { id: 'lampara-prisma', categoria: 'lamparas', grupo: 'Colgantes', nombre: 'Lámpara prisma',
    resumen: '30 × 40 × 50 cm · Yute natural',
    descripcion: 'Pantalla colgante tejida con yute natural en forma de prisma. Luz cálida y filtrada para comedores, recámaras y estancias.',
    opciones: [{ etiqueta: '30 × 40 × 50 cm', precio: 2700 }],
    ficha: [['Material', 'Yute natural']],
    fotos: ['lampara-prisma-1.jpg'],
    alt: 'Lámpara colgante de yute natural en forma de prisma sobre un muro de tono arena' },
  { id: 'lamparas-candelabro', categoria: 'lamparas', grupo: 'Colgantes', nombre: 'Lámparas tipo candelabro',
    resumen: 'Precio según medidas',
    descripcion: 'Candelabros de macramé, trenzas y flecos tejidos a mano: protagonistas sobre la mesa del comedor o en una doble altura.',
    precioTexto: '$4,100 – $5,800+', desde: 4100,
    nota: 'El precio depende de la medida.',
    fotos: ['lamparas-candelabro-1.jpg', 'lamparas-candelabro-3.jpg', 'lamparas-candelabro-4.jpg'],   // 21-dic: fuera la de flecos bajo arcos
    alt: 'Lámpara tipo candelabro de macramé trenzado en crudo con borlas, sobre una mesa de comedor de madera' },
  { id: 'lampara-sarma', categoria: 'lamparas', grupo: 'Colgantes', nombre: 'Lámpara modelo Sarma',
    resumen: 'Pantalla colgante',
    descripcion: 'Pantalla colgante de fibra tejida con forma de sombrero ondulado. Ligera y escultórica, luce sola o en grupo sobre una barra o un comedor.',
    opciones: [{ etiqueta: 'Como en la foto', precio: 2500 }],
    fotos: ['lampara-sarma-1.jpg', 'lampara-sarma-2.jpg'],
    alt: 'Lámpara colgante Sarma de fibra natural tejida con forma de sombrero ondulado' },
  { id: 'lampara-ariana-borlas', categoria: 'lamparas', grupo: 'Colgantes', nombre: 'Lámpara modelo Ariana borlas',
    resumen: '40, 60 y 80 cm',
    descripcion: 'Pantalla de tambor tejida con un remate de borlas blancas. Suave y alegre sobre el comedor o la cocina.',
    opciones: [{ etiqueta: '40 cm', precio: 1800 }, { etiqueta: '60 cm', precio: 2300 }, { etiqueta: '80 cm', precio: 2900 }],
    fotos: ['lampara-ariana-borlas-1.jpg'],
    alt: 'Lámpara colgante de tambor tejida en fibra natural con borlas blancas, sobre un comedor' },
  { id: 'lampara-yute-diamante', categoria: 'lamparas', grupo: 'Colgantes', nombre: 'Lámpara modelo Yute diamante',
    resumen: '20 × 38 × 40 cm',
    descripcion: 'Pantalla colgante de yute en forma de diamante facetado. Funciona sola o en grupo, a diferentes alturas.',
    opciones: [{ etiqueta: '20 × 38 × 40 cm', precio: 1900 }],
    fotos: ['lampara-yute-diamante-1.jpg'],
    alt: 'Lámparas colgantes de yute en forma de diamante facetado bajo una viga de madera' },

  { id: 'lampara-alondra', categoria: 'lamparas', grupo: 'Para exterior e interior', nombre: 'Lámpara modelo Alondra',
    resumen: 'Para exterior e interior',
    descripcion: 'Pantalla colgante de cintas tejidas con un amarre al centro. Pensada para exterior e interior.',
    opciones: [{ etiqueta: 'Como en la foto', precio: 2300 }],
    fotos: ['lampara-alondra-1.jpg'],
    alt: 'Lámpara colgante Alondra de cintas color camel con amarre negro al centro' },
  { id: 'lampara-acapulco', categoria: 'lamparas', grupo: 'Para exterior e interior', nombre: 'Lámpara modelo Acapulco',
    resumen: 'Para exterior e interior',
    descripcion: 'Pantalla colgante de cuerda tejida en negro con forma facetada. Pensada para exterior e interior.',
    opciones: [{ etiqueta: 'Como en la foto', precio: 1800 }],
    fotos: ['lampara-acapulco-1.jpg'],
    alt: 'Lámparas colgantes Acapulco de cuerda negra tejida con forma facetada y foco encendido' },

  { id: 'lamparas-mesa-piso', categoria: 'lamparas', grupo: 'De mesa y de piso', nombre: 'Lámparas de mesa y de piso',
    resumen: 'Varios modelos',
    descripcion: 'Bases y pantallas forradas a mano con yute y cuerda, en distintas siluetas: de mesa y de piso.',
    precioTexto: '$1,400 – $2,900', desde: 1400,
    nota: 'El precio depende del modelo y la medida.',
    fotos: ['lamparas-mesa-piso-1.jpg', 'lamparas-mesa-piso-2.jpg', 'lamparas-mesa-piso-3.jpg', 'lamparas-mesa-piso-4.jpg'],   // la 5.ª foto del PDF (pantalla doble colgada de un árbol) es colgante, no de mesa ni de piso: se retiró
    alt: 'Lámpara de mesa con base de yute tejido y pantalla blanca sobre un mueble de madera' },

  { id: 'lamparas-pared', categoria: 'lamparas', grupo: 'De pared', nombre: 'Lámparas de pared',
    resumen: 'Varios modelos',
    descripcion: 'Arbotantes tejidos en fibras naturales y en color que proyectan una luz suave sobre el muro.',
    precioTexto: '$1,300 – $2,300', desde: 1300,
    nota: 'El precio depende del modelo y la medida.',
    fotos: ['lamparas-pared-1.jpg', 'lamparas-pared-2.jpg', 'lamparas-pared-3.jpg', 'lamparas-pared-4.jpg'],
    alt: 'Lámpara de pared de yute tejido encendida, con luz cálida sobre el muro' }
];
