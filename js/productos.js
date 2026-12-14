/* ══════════════════════════════════════════════════════════════
   CATÁLOGO · GENIA ESTUDIO ARTESANAL
   Único archivo que hay que editar para cambiar productos o apartados.

   Apartados (nombres y orden definidos por la clienta, dic-2026):
     01 Arte textil 3D · 02 Cuadros tejido intuitivo · 03 Arte textil lineal
     04 Decoración de pared · 05 Piezas a gran formato · 06 Lámparas

   CRITERIO DE CLASIFICACIÓN (revisado pieza por pieza con acercamientos a la técnica de cada foto)
   · Cuadros y paneles rígidos → se clasifican por TÉCNICA:
       3D          relieve real: retículas de cuadros concéntricos, formas escalonadas que proyectan sombra,
                   cuerdas en relieve. Referencia: la pieza que Genia publica como «Arte textil 3D» (cuadro-relieve-3d).
       intuitivo   TEJIDO de verdad (trama y urdimbre entrelazadas): tafetán con degradados u ondas orgánicas
                   (Genia: «tejido tafetán») y tejido libre de bloques de color sin patrón repetido.
       lineal      hilos o cuerdas tendidos en líneas paralelas, sin entrelazar, que dibujan curvas, ritmos y geometrías.
   · Tapices y colgantes (se cuelgan de una barra o un aro) → se clasifican por ESCALA:
       gran formato  cubren ~1.5 m² de muro o más (umbral: el Tapiz de 5 capas, 140 × 110 cm, única medida confirmada),
                     piezas de techo a piso e instalaciones para espacios comerciales.
       pared         tapices de cabecera o de sofá, nudos, flecos, discos y acentos de menor escala.
       (Las escalas sin medida confirmada se estimaron contra almohadas, sofás y muebles de cada foto.)
   · Lámparas → toda pieza de luz.

   Origen de las fotos: publicaciones públicas de @geniadecoraciontextil y @geniastudio (las que tienen «ig»)
   y fotos enviadas por la clienta por WhatsApp el 14-dic-2026 (sin «ig»). Ninguna foto se repite en la página.
   «ig» = texto original de la publicación (fuente de la descripción y de los datos técnicos).
   Sin precios: cada pieza se cotiza por WhatsApp (medida y color como en la foto o a la medida).

   Campos de un apartado (GENIA_CATEGORIAS): id (ancla #cat-id), nombre, intro
     zoom: true → lupa en sus fotos: en la tarjeta se acerca al pasar el cursor; en la ficha, con cursor o con un toque
   Campos de un producto:
     id, nombre, categoria (id del apartado), descripcion,
     ficha      [['Material', '…'], ['Medida', '…']]  → solo datos confirmados (opcional)
     fotos      ['archivo.jpg', …] en assets/img/productos/ (la primera es la portada; la 2.ª aparece al pasar el cursor)
     alt        descripción de la foto principal
     ig         { cuenta, url, texto }  → publicación de origen (opcional)
     etiqueta   texto corto opcional sobre la foto (ej. 'Proyecto especial')
   Para ocultar un producto sin borrarlo: oculto: true
   enPortada: true → la pieza es la foto de fondo de la portada (su tarjeta no cambia de foto al pasar el cursor)
   ══════════════════════════════════════════════════════════════ */
window.GENIA_CATEGORIAS = [
  { id: 'arte-3d', nombre: 'Arte textil 3D', zoom: true,   // lupa: el relieve se aprecia de cerca
    intro: 'Relieves de cuerda, retículas de cuadros concéntricos y formas escalonadas que juegan con la luz y la sombra. Piezas escultóricas para muros que piden textura.' },
  { id: 'tejido-intuitivo', nombre: 'Cuadros tejido intuitivo',
    intro: 'Cuadros tejidos a mano, hilo por hilo: tafetanes con degradados y ondas, y composiciones libres de color. Cada pieza se teje siguiendo la intuición, sin un patrón previo.' },
  { id: 'lineal', nombre: 'Arte textil lineal',
    intro: 'Hilos y cuerdas tendidos en líneas paralelas que dibujan curvas, ritmos y geometrías. Orden, calma y un movimiento sutil sobre el muro.' },
  { id: 'decoracion-pared', nombre: 'Decoración de pared',
    intro: 'Tapices de macramé y de esferas, nudos, flecos y acentos que le dan un cambio total a tu muro: sobre la cabecera, el sofá o el recibidor.' },
  { id: 'gran-formato', nombre: 'Piezas a gran formato',
    intro: 'Tapices e instalaciones de gran escala que visten un muro completo: protagonistas en salas de doble altura, recibidores, restaurantes, hoteles y oficinas.' },
  { id: 'lamparas', nombre: 'Lámparas',
    intro: 'Lámparas colgantes tejidas a mano que suavizan la luz y visten el comedor, la sala o la recámara.' }
];

window.GENIA_PRODUCTOS = [
  /* ── 01 · Arte textil 3D ── relieve real (cuadros concéntricos, formas escalonadas, cuerdas en relieve) */
  { id: 'relieve-cuerdas-olas', categoria: 'arte-3d', nombre: 'Relieve de cuerdas Olas',
    descripcion: 'Panel en relieve de cuerda en crudo: cuerdas gruesas torcidas, espirales y ondas recorridas por finas líneas azules. Una pieza escultórica que convierte un pasillo o un nicho en galería.',
    fotos: ['relieve-cuerdas-olas-1.jpg'], alt: 'Panel vertical de arte textil 3D en cuerda color crudo con ondas, cuerdas torcidas y espirales, dentro de un nicho con arco' },
  { id: 'cuadricula-3d-azul-marino', categoria: 'arte-3d', nombre: 'Cuadrícula 3D Azul Marino · set de 4',
    descripcion: 'Cuatro cuadros con retícula tridimensional en azul marino y crudo, enmarcados en madera clara. Juntos forman una pieza monumental; por separado, cada uno funciona solo.',
    ficha: [['Incluye', '4 cuadros enmarcados']],
    fotos: ['cuadricula-3d-azul-marino-1.jpg', 'cuadricula-3d-azul-marino-2.jpg'], alt: 'Cuatro cuadros de arte textil 3D en azul marino y crudo con marco de madera, entre dos sillones negros' },
  { id: 'rombos-3d-negro-crudo', categoria: 'arte-3d', nombre: 'Cuadro 3D Rombos Negro y Crudo',
    descripcion: 'Líneas verticales en crudo que rematan en una fila de cuadros concéntricos y en rombos escalonados en negro. El relieve dibuja sombras y crea un contraste elegante para salas en tonos neutros.',
    fotos: ['rombos-3d-negro-crudo-1.jpg', 'rombos-3d-negro-crudo-2.jpg'], alt: 'Cuadro de arte textil 3D con la mitad superior en crudo y la inferior con rombos negros escalonados, sobre un sofá blanco' },
  { id: 'cuadricula-3d-crudo', categoria: 'arte-3d', nombre: 'Cuadrícula 3D en crudo',
    descripcion: 'Retícula de cuadros concéntricos hecha a mano con cuerda en crudo: cada cuadro crea profundidad y sombra. Minimalista, luminosa y llena de textura.',
    fotos: ['cuadricula-3d-crudo-1.jpg'], alt: 'Panel de arte textil 3D en crudo con retícula de cuadros concéntricos, visto de lado' },
  { id: 'cuadro-verde-olivo', categoria: 'arte-3d', nombre: 'Cuadro textil Verde Olivo',
    descripcion: 'Retícula de cuadros concéntricos en relieve, en verde olivo y enmarcada en madera. Aporta calma y profundidad a recámaras y salas.',
    fotos: ['cuadro-verde-olivo-1.jpg', 'cuadro-verde-olivo-2.jpg'], alt: 'Cuadro de arte textil verde olivo con relieve geométrico sobre la cabecera de una cama',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/DeGFNlBjOKv/', texto: 'Cuadro arte textil…' } },
  { id: 'cuadricula-lineas-3d', categoria: 'arte-3d', nombre: 'Cuadro 3D Cuadrícula y Líneas',
    descripcion: 'Una parte en retícula de relieve y otra en líneas de cuerda tensas: composición serena en crudo, enmarcada en madera. Se elabora en distintos tamaños.',
    fotos: ['cuadricula-lineas-3d-1.jpg', 'cuadricula-lineas-3d-2.jpg'], alt: 'Detalle de un cuadro de arte textil 3D en crudo con retícula en relieve y líneas de cuerda, en marco de madera' },
  { id: 'cuadro-relieve-3d', categoria: 'arte-3d', nombre: 'Cuadro de arte textil 3D',
    descripcion: 'Tejido en relieve tridimensional en grises y crudo, enmarcado en madera. Hecho a mano en México.',
    ficha: [['Técnica', 'Arte textil en relieve 3D']],
    fotos: ['cuadro-relieve-3d-1.jpg'], alt: 'Cuadro de arte textil 3D en grises y crudo con marco de madera, sobre un sofá',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/DWF6QqXjq-Y/', texto: 'Arte textil 3D… hecho en México, handmade, custom made' } },

  /* ── 02 · Cuadros tejido intuitivo ── tejido real (trama y urdimbre): tafetán y tejido libre */
  { id: 'tejido-intuitivo-tierra', categoria: 'tejido-intuitivo', nombre: 'Cuadro tejido intuitivo Tierra',
    descripcion: 'Bloques de color en terracota, mostaza, negro, gris, rosa palo y verde olivo que se entretejen con libertad. Calidez y carácter para una pared protagonista.',
    fotos: ['tejido-intuitivo-tierra-1.jpg'], alt: 'Cuadro de tejido intuitivo con bloques de cuerda en terracota, mostaza, negro, gris y rosa palo sobre un muro gris' },
  { id: 'cuadro-ondas-terracota', categoria: 'tejido-intuitivo', nombre: 'Cuadro tafetán Ondas Terracota',
    descripcion: 'Hilos en tafetán que dibujan ondas terracota sobre fondo crudo. Calma, calidez y movimiento en formato cuadrado.',
    ficha: [['Técnica', 'Tejido tafetán'], ['Medida', '110 × 110 cm']],
    fotos: ['cuadro-ondas-terracota-1.jpg'], alt: 'Cuadro de tejido tafetán con ondas terracota sobre fondo crudo, apoyado en un mueble de madera',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/DWDcNDjjq4L/', texto: 'Cuadro con tejido tafetán 110x110 cms.' } },
  { id: 'cuadro-franja-indigo', categoria: 'tejido-intuitivo', nombre: 'Cuadro textil Franja Índigo',
    descripcion: 'Tejido en tafetán con efecto degradado y una franja índigo que atraviesa la pieza. Minimalista, cálido y lleno de textura.',
    ficha: [['Técnica', 'Tejido tafetán con efecto degradado']],
    fotos: ['cuadro-franja-indigo-1.jpg', 'cuadro-franja-indigo-2.jpg'], alt: 'Cuadro de arte textil en tafetán crudo con una franja índigo, sobre una consola de madera',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/DfuYKkGkTkA/', texto: 'Cuadro arte textil… tafetán con efecto degradado' } },
  { id: 'cuadro-ondas-terracota-vertical', categoria: 'tejido-intuitivo', nombre: 'Cuadro tafetán Ondas Terracota · vertical',
    descripcion: 'Formato vertical en tafetán con dos ondas terracota que dividen el tejido entre crudo y arena. Enmarcado en madera; ideal para recibidores, pasillos y muros angostos.',
    fotos: ['cuadro-ondas-terracota-vertical-1.jpg'], alt: 'Cuadro vertical de tejido tafetán con dos ondas terracota sobre crudo, en marco de madera, junto a una ventana' },

  /* ── 03 · Arte textil lineal ── hilos o cuerdas tendidos en líneas paralelas, sin entrelazar */
  { id: 'cuadro-curvas-indigo', categoria: 'lineal', nombre: 'Cuadro textil Curvas Índigo',
    descripcion: 'Líneas de cuerda en índigo, arena, café y crudo que se curvan en arcos y dibujan movimiento sobre la pared. Una pieza protagonista para la sala.',
    fotos: ['cuadro-curvas-indigo-1.jpg'], alt: 'Cuadro de arte textil con curvas en índigo y crudo sobre un sofá esquinero claro',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/Db2SADxO_Qa/', texto: 'Cuadro arte textil…' } },
  { id: 'panel-lineal-ocre', categoria: 'lineal', nombre: 'Panel lineal Ocre',
    descripcion: 'Líneas de cuerda en ocre que se escalonan como un pulso o un horizonte. Monocromo, cálido y con gran presencia sobre muros grises o blancos.',
    fotos: ['panel-lineal-ocre-1.jpg'], alt: 'Panel de arte textil lineal en cuerda color ocre con líneas escalonadas, sobre un muro gris' },
  { id: 'cuadro-rojo-geometrico', categoria: 'lineal', nombre: 'Cuadro textil Rojo Geométrico',
    descripcion: 'Hilos rojos tendidos en distintas direcciones que forman trazos geométricos. Color intenso y textura para un espacio con carácter.',
    fotos: ['cuadro-rojo-geometrico-1.jpg'], alt: 'Cuadro de arte textil rojo con patrón geométrico sobre un sofá blanco',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/DbYbsn-uS-z/', texto: 'Cuadro arte textil…' } },

  /* ── 04 · Decoración de pared ── tapices de cabecera o sofá (menos de ~1.5 m²), nudos, flecos y acentos */
  { id: 'tapiz-azul-profundo', categoria: 'decoracion-pared', nombre: 'Tapiz de macramé Azul Profundo',
    descripcion: 'Macramé ancho en azules, arena y crudo, con diseño geométrico y borlas. Hecho para lucir sobre la cabecera de la cama o un sofá largo.',
    fotos: ['tapiz-azul-profundo-1.jpg', 'tapiz-azul-profundo-2.jpg'], alt: 'Tapiz de macramé ancho en tonos azules y arena sobre una cama',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/DadPVpynGpV/', texto: 'Tapiz en Macramé.' } },
  { id: 'tapiz-cuerdas-entrelazadas', categoria: 'decoracion-pared', nombre: 'Tapiz de cuerdas entrelazadas',
    descripcion: 'Decoración de pared a base de cuerdas entrelazadas en crudo y vino. Ideal sobre la cabecera de la cama.',
    fotos: ['tapiz-cuerdas-entrelazadas-1.jpg'], alt: 'Tapiz de cuerdas entrelazadas en crudo y vino sobre una barra negra, encima de una cama',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/Dfgecr_qTTt/', texto: 'Decoración de pared a base de cuerdas entrelazadas…' } },
  { id: 'tapiz-boho', categoria: 'decoracion-pared', nombre: 'Tapiz boho de macramé',
    descripcion: 'Macramé crudo en forma de abanico con flecos. Un toque boho chic que llena de calidez la sala.',
    fotos: ['tapiz-boho-1.jpg'], alt: 'Tapiz boho de macramé crudo en forma de abanico sobre un sofá gris',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/DXBUrWYjVNH/', texto: 'Un toque boho chic a tu espacio…' } },
  { id: 'tapiz-flecos-largos', categoria: 'decoracion-pared', nombre: 'Tapiz de macramé de flecos largos',
    descripcion: 'Tapiz decorativo tejido en macramé, con flecos largos de caída suave. Textura serena para la recámara.',
    fotos: ['tapiz-flecos-largos-1.jpg'], alt: 'Tapiz de macramé crudo con flecos largos sobre la cabecera de una cama',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/De5BDRBq50c/', texto: 'Tapiz decorativo tejido en macramé...' } },
  { id: 'tapiz-esferas-caramelo', categoria: 'decoracion-pared', nombre: 'Tapiz de esferas Crudo y Caramelo',
    descripcion: 'Tejido envuelto con esferas en crudo, bandas color caramelo y borlas largas. Calidez escultórica sobre el sofá, perfecta para lofts y espacios de estilo industrial.',
    fotos: ['tapiz-esferas-caramelo-1.jpg'], alt: 'Tapiz de tejido envuelto con esferas crudas, bandas color caramelo y borlas largas sobre un sofá de piel en un loft',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/DabKNxOqZIa/', texto: 'Tapiz decorativo en tejido envuelto con esferas...' } },
  { id: 'tapiz-esferas-envueltas', categoria: 'decoracion-pared', nombre: 'Tapiz de esferas envueltas',
    descripcion: 'Composición en tejido envuelto con esferas y borlas, con acentos de color. Volumen y textura sobre el sofá.',
    fotos: ['tapiz-esferas-envueltas-1.jpg'], alt: 'Tapiz de tejido envuelto con esferas y borlas sobre un sofá con cojines',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/DdeMJdvKCvf/', texto: 'Tapiz decorativo con composición en tejido envuelto con esferas...' } },
  { id: 'tapiz-enmarcado-esferas', categoria: 'decoracion-pared', nombre: 'Tapiz enmarcado con esferas', etiqueta: 'Proyecto especial',
    descripcion: 'Tapiz de hilo de poliéster con esferas dentro de un marco rosa morada con acabado nogal. Pieza especial creada para un proyecto de hotel.',
    ficha: [['Material', 'Hilo de poliéster con esferas'], ['Marco', 'Rosa morada, acabado nogal']],
    fotos: ['tapiz-enmarcado-esferas-1.jpg'], alt: 'Tapiz de hilo con esferas dentro de un marco de madera nogal, junto a un sillón',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/Dg1cyBpqDN1/', texto: 'Marco rosa morada con acabado color nogal, tapiz de hilo de poliéster con esferas. Pieza especial proyecto para hotel' } },
  { id: 'disco-cuerda-azul', categoria: 'decoracion-pared', nombre: 'Disco de cuerda Azul y Crudo',
    descripcion: 'Espiral de cuerda envuelta en azul y crudo, con flecos largos. Un acento circular con aire mediterráneo para recibidores y terrazas.',
    fotos: ['disco-cuerda-azul-1.jpg'], alt: 'Disco de cuerda envuelta en espiral azul y crudo con flecos, colgado en un muro rústico' },
  { id: 'flecos-barra-negra', categoria: 'decoracion-pared', nombre: 'Trío de flecos con barra negra',
    descripcion: 'Tres colgantes de flecos en crudo sobre barras envueltas en negro. Minimalismo puro que se acomoda en escalera sobre un muro claro.',
    ficha: [['Incluye', '3 piezas']],
    fotos: ['flecos-barra-negra-1.jpg'], alt: 'Tres colgantes de flecos crudos sobre barras envueltas en negro, en un muro blanco sobre una consola de madera' },
  { id: 'par-cuadros-nudo', categoria: 'decoracion-pared', nombre: 'Par de cuadros con nudo decorativo',
    descripcion: 'Dos cuadros con nudos decorativos y embarrilado, enmarcados en madera. Equilibrio perfecto sobre el sofá.',
    ficha: [['Técnica', 'Nudos decorativos y embarrilado'], ['Incluye', '2 cuadros']],
    fotos: ['par-cuadros-nudo-1.jpg'], alt: 'Par de cuadros con nudos decorativos enmarcados en madera sobre un sofá',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/DdeLqhCRhJb/', texto: 'Cuadros con nudos decorativos y embarrilado…' } },
  { id: 'nudo-embarrilado', categoria: 'decoracion-pared', nombre: 'Nudo decorativo con embarrilado',
    descripcion: 'Nudo decorativo con embarrilado y borla, enmarcado en madera. Un acento artesanal para cualquier muro.',
    ficha: [['Técnica', 'Nudo con embarrilado']],
    fotos: ['nudo-embarrilado-1.jpg'], alt: 'Nudo decorativo de cuerda con embarrilado y borla dentro de un marco de madera',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/DdeKLoMqx1q/', texto: 'Nudo decorativo con embarrilado…' } },
  { id: 'nudo-trenza', categoria: 'decoracion-pared', nombre: 'Nudo decorativo con trenza',
    descripcion: 'Aros de madera con nudo y trenza que terminan en borla. Se lucen en pareja para dar altura a la pared.',
    ficha: [['Técnica', 'Nudo con trenza']],
    fotos: ['nudo-trenza-1.jpg'], alt: 'Dos aros de madera con nudo, trenza y borla colgados en una pared clara',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/DbZHfyBqrgG/', texto: 'Nudo decorativo con trenza…' } },
  { id: 'acentos-colgantes', categoria: 'decoracion-pared', nombre: 'Acentos colgantes de arte textil',
    descripcion: 'Colgantes de cuerda con nudos y borla que le dan un cambio total a ese pedacito de pared, junto a un espejo o una esquina.',
    fotos: ['acentos-colgantes-1.jpg'], alt: 'Dos colgantes de cuerda con nudos y borla junto a un espejo redondo',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/De5AvYbKDoD/', texto: 'Acentos con arte textil que le dan un cambio total a ese pedacito de pared...' } },
  { id: 'collar-cuentas-madera', categoria: 'decoracion-pared', nombre: 'Collar de cuentas de madera',
    descripcion: 'Cuentas de madera en caída tipo collar para la pared. Ligero, cálido y muy fácil de combinar.',
    fotos: ['collar-cuentas-madera-1.jpg'], alt: 'Collar de cuentas de madera colgado en la pared sobre un sofá con cojines',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/DdeKawcqSJI/', texto: 'Collar de cuentas de madera…' } },

  /* ── 05 · Piezas a gran formato ── ~1.5 m² o más, de techo a piso o instalaciones */
  { id: 'tapiz-ondas-4-capas', categoria: 'gran-formato', nombre: 'Tapiz Ondas · 4 capas de color',
    descripcion: 'Cuatro capas de flecos en terracota, mostaza, arena y verde que forman ondas. Color y movimiento en gran formato.',
    ficha: [['Composición', '4 capas de color en ondas']],
    fotos: ['tapiz-ondas-4-capas-2.jpg', 'tapiz-ondas-4-capas-1.jpg'], alt: 'Detalle de los flecos en capas terracota, mostaza, arena y verde del tapiz Ondas',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/DYQeFK_Ceo6/', texto: 'Tapiz con 4 capas de color en ondas…' } },
  { id: 'columnas-yute-proyecto', categoria: 'gran-formato', nombre: 'Columnas de yute · Proyecto comercial', etiqueta: 'Proyecto especial',
    descripcion: 'Instalación de columnas de yute envueltas a mano en azul marino, petróleo, azul y naranja, con remate de nudo y flecos. Creada para vestir los muros de un espacio comercial; la diseñamos a la medida de tu proyecto.',
    fotos: ['columnas-yute-proyecto-1.jpg'], alt: 'Columnas de yute envueltas en franjas azul marino, petróleo, azul y naranja con flecos, sobre un muro de madera' },
  { id: 'tapiz-esferas-bandas-color', categoria: 'gran-formato', nombre: 'Tapiz de esferas Bandas de Color',
    descripcion: 'Mechones en crudo con esferas envueltas y bandas en rojo, azul, coral y negro. Ritmo, volumen y color para un muro amplio.',
    fotos: ['tapiz-esferas-bandas-color-1.jpg'], alt: 'Tapiz de gran formato con mechones crudos, esferas envueltas y bandas rojas, azules y coral sobre un muro claro' },
  { id: 'tapiz-5-capas', categoria: 'gran-formato', nombre: 'Tapiz de 5 capas de color',
    descripcion: 'Cinco capas de flecos en crudo, chocolate, arena e índigo. Una pieza escultórica que se vuelve el centro del espacio.',
    ficha: [['Composición', '5 capas de color'], ['Medida', '140 × 110 cm']],
    fotos: ['tapiz-5-capas-1.jpg'], alt: 'Tapiz de flecos en cinco capas de color sobre un muro de concreto',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/DXLewFHjvw8/', texto: 'Tapiz con 5 capas de color… 140x110 cms' } },
  { id: 'columnas-mostaza-gris', categoria: 'gran-formato', nombre: 'Columnas de macramé Mostaza y Gris',
    descripcion: 'Dos columnas de nudos en relieve que caen del techo al piso en mostaza y gris. Ideales para dobles alturas, escaleras y recibidores. También las hacemos en café y verde salvia, como las de la foto de «El estudio».',
    ficha: [['Incluye', '2 columnas']],
    fotos: ['columnas-mostaza-gris-1.jpg'], alt: 'Dos columnas de macramé con nudos en relieve, una mostaza y otra gris, que caen hasta el piso en un pasillo con sillas tapizadas' },
  { id: 'tapiz-esferas-olivo-oro', categoria: 'gran-formato', nombre: 'Tapiz de esferas Olivo y Oro',
    descripcion: 'Mechones en crudo con esferas envueltas y bandas en verde olivo y dorado, sobre barra negra. Textura escultórica para muros de madera o tonos tierra.',
    fotos: ['tapiz-esferas-olivo-oro-1.jpg'], alt: 'Tapiz de gran formato con mechones crudos, esferas envueltas y bandas verde olivo y doradas sobre un muro de madera' },
  { id: 'tapiz-envuelto-olivo-salvia', categoria: 'gran-formato', nombre: 'Tapiz envuelto Olivo y Salvia',
    descripcion: 'Mechones envueltos en bandas de crudo, malva, verde olivo y salvia, sobre barra negra. Textura y color que llenan un muro completo.',
    fotos: ['tapiz-envuelto-olivo-salvia-1.jpg'], alt: 'Tapiz de mechones envueltos en bandas crudo, malva, verde olivo y salvia sobre una barra negra' },

  /* ── 06 · Lámparas ── */
  { id: 'lampara-macrame-trenzado', categoria: 'lamparas', nombre: 'Lámpara colgante de macramé trenzado',
    descripcion: 'Pantalla de cordón trenzado en crudo con remate de nudos y borlas. Filtra la luz con calidez y se vuelve el centro del comedor.',
    fotos: ['lampara-macrame-trenzado-1.jpg'], alt: 'Lámpara colgante de macramé trenzado en crudo con borlas, sobre una mesa de comedor de madera' }
];
