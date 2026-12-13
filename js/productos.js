/* ══════════════════════════════════════════════════════════════
   CATÁLOGO · GENIA ESTUDIO ARTESANAL
   Único archivo que hay que editar para cambiar productos o apartados.

   Origen: las 24 publicaciones públicas de @geniadecoraciontextil y @geniastudio (las más recientes que
   Instagram muestra sin iniciar sesión). Cada producto usa SUS fotos y ninguna foto se repite en la página.
   «ig» = texto original de la publicación (fuente de la descripción y de los datos técnicos).
   Sin precios: cada pieza se cotiza por WhatsApp (medida y color como en la foto o a la medida).

   Campos de un apartado (GENIA_CATEGORIAS): id (ancla #cat-id), nombre, intro
   Campos de un producto:
     id, nombre, categoria (id del apartado), descripcion,
     ficha      [['Material', '…'], ['Medida', '…']]  → datos confirmados (opcional)
     fotos      ['archivo.jpg', …] en assets/img/productos/ (la primera es la portada)
     alt        descripción de la foto principal
     ig         { cuenta, url, texto }  → publicación de origen
     etiqueta   texto corto opcional sobre la foto (ej. 'Proyecto especial')
   Para ocultar un producto sin borrarlo: oculto: true
   enPortada: true → la pieza es la foto de fondo de la portada (su tarjeta no cambia de foto al pasar el cursor)
   ══════════════════════════════════════════════════════════════ */
window.GENIA_CATEGORIAS = [
  { id: 'cuadros', nombre: 'Cuadros de arte textil',
    intro: 'Tejidos en tafetán, relieves y texturas 3D enmarcados en madera. Arte contemporáneo hecho a mano para salas, recámaras y espacios de trabajo.' },
  { id: 'macrame', nombre: 'Tapices de macramé',
    intro: 'Cuerdas anudadas a mano que suavizan cualquier muro con textura, movimiento y un aire boho chic.' },
  { id: 'esferas', nombre: 'Tapices con esferas',
    intro: 'Composiciones de tejido envuelto con esferas: volumen escultórico para los muros que piden protagonismo.' },
  { id: 'capas', nombre: 'Tapices de color en capas',
    intro: 'Flecos superpuestos en capas de color que forman ondas y profundidad. Piezas de gran formato que se vuelven el centro del espacio.' },
  { id: 'nudos', nombre: 'Nudos y acentos',
    intro: 'Nudos decorativos, colgantes y cuentas de madera: detalles que le dan un cambio total a ese pedacito de pared.' }
];

window.GENIA_PRODUCTOS = [
  /* ── Cuadros de arte textil ── */
  { id: 'cuadro-franja-indigo', categoria: 'cuadros', nombre: 'Cuadro textil Franja Índigo',
    descripcion: 'Tejido en tafetán con efecto degradado y una franja índigo que atraviesa la pieza. Minimalista, cálido y lleno de textura.',
    ficha: [['Técnica', 'Tejido tafetán con efecto degradado']],
    fotos: ['cuadro-franja-indigo-1.jpg'], alt: 'Cuadro de arte textil en tafetán crudo con una franja índigo, sobre una consola de madera',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/DfuYKkGkTkA/', texto: 'Cuadro arte textil… tafetán con efecto degradado' } },
  { id: 'cuadro-verde-olivo', categoria: 'cuadros', nombre: 'Cuadro textil Verde Olivo',
    descripcion: 'Relieve geométrico en verde olivo, enmarcado en madera. Aporta calma y profundidad a recámaras y salas.',
    fotos: ['cuadro-verde-olivo-1.jpg', 'cuadro-verde-olivo-2.jpg'], alt: 'Cuadro de arte textil verde olivo con relieve geométrico sobre la cabecera de una cama',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/DeGFNlBjOKv/', texto: 'Cuadro arte textil…' } },
  { id: 'cuadro-curvas-indigo', categoria: 'cuadros', nombre: 'Cuadro textil Curvas Índigo',
    descripcion: 'Curvas en índigo, arena y crudo que dibujan movimiento sobre la pared. Una pieza protagonista para la sala.',
    fotos: ['cuadro-curvas-indigo-1.jpg'], alt: 'Cuadro de arte textil con curvas en índigo y crudo sobre un sofá esquinero claro',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/Db2SADxO_Qa/', texto: 'Cuadro arte textil…' } },
  { id: 'cuadro-rojo-geometrico', categoria: 'cuadros', nombre: 'Cuadro textil Rojo Geométrico',
    descripcion: 'Tejido rojo con trazos geométricos en relieve. Color intenso y textura para un espacio con carácter.',
    fotos: ['cuadro-rojo-geometrico-1.jpg'], alt: 'Cuadro de arte textil rojo con patrón geométrico sobre un sofá blanco',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/DbYbsn-uS-z/', texto: 'Cuadro arte textil…' } },
  { id: 'cuadro-relieve-3d', categoria: 'cuadros', nombre: 'Cuadro de arte textil 3D',
    descripcion: 'Tejido en relieve tridimensional en grises y crudo, enmarcado en madera. Hecho a mano en México.',
    ficha: [['Técnica', 'Arte textil en relieve 3D']],
    fotos: ['cuadro-relieve-3d-1.jpg'], alt: 'Cuadro de arte textil 3D en grises y crudo con marco de madera, sobre un sofá',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/DWF6QqXjq-Y/', texto: 'Arte textil 3D… hecho en México, handmade, custom made' } },
  { id: 'cuadro-ondas-terracota', categoria: 'cuadros', nombre: 'Cuadro tafetán Ondas Terracota',
    descripcion: 'Hilos en tafetán que dibujan ondas terracota sobre fondo crudo. Calma, calidez y movimiento en formato cuadrado.',
    ficha: [['Técnica', 'Tejido tafetán'], ['Medida', '110 × 110 cm']],
    fotos: ['cuadro-ondas-terracota-1.jpg'], alt: 'Cuadro de tejido tafetán con ondas terracota sobre fondo crudo, apoyado en un mueble de madera',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/DWDcNDjjq4L/', texto: 'Cuadro con tejido tafetán 110x110 cms.' } },

  /* ── Tapices de macramé ── */
  { id: 'tapiz-cuerdas-entrelazadas', categoria: 'macrame', nombre: 'Tapiz de cuerdas entrelazadas',
    descripcion: 'Decoración de pared a base de cuerdas entrelazadas en crudo y vino. Ideal sobre la cabecera de la cama.',
    fotos: ['tapiz-cuerdas-entrelazadas-1.jpg'], alt: 'Tapiz de cuerdas entrelazadas en crudo y vino sobre una barra negra, encima de una cama',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/Dfgecr_qTTt/', texto: 'Decoración de pared a base de cuerdas entrelazadas…' } },
  { id: 'tapiz-flecos-largos', categoria: 'macrame', nombre: 'Tapiz de macramé de flecos largos',
    descripcion: 'Tapiz decorativo tejido en macramé, con flecos largos de caída suave. Textura serena para la recámara.',
    fotos: ['tapiz-flecos-largos-1.jpg'], alt: 'Tapiz de macramé crudo con flecos largos sobre la cabecera de una cama',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/De5BDRBq50c/', texto: 'Tapiz decorativo tejido en macramé...' } },
  { id: 'tapiz-azul-profundo', categoria: 'macrame', nombre: 'Tapiz de macramé Azul Profundo',
    descripcion: 'Macramé de gran formato en azules, arena y crudo, con diseño geométrico y borlas. Viste un muro completo.',
    fotos: ['tapiz-azul-profundo-1.jpg'],                       // su foto de detalle se usa en «El estudio» alt: 'Tapiz de macramé ancho en tonos azules y arena sobre una cama',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/DadPVpynGpV/', texto: 'Tapiz en Macramé.' } },
  { id: 'tapiz-boho', categoria: 'macrame', nombre: 'Tapiz boho de macramé',
    descripcion: 'Macramé crudo en forma de abanico con flecos. Un toque boho chic que llena de calidez la sala.',
    fotos: ['tapiz-boho-1.jpg'], alt: 'Tapiz boho de macramé crudo en forma de abanico sobre un sofá gris',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/DXBUrWYjVNH/', texto: 'Un toque boho chic a tu espacio…' } },

  /* ── Tapices con esferas ── */
  { id: 'tapiz-enmarcado-esferas', categoria: 'esferas', nombre: 'Tapiz enmarcado con esferas', etiqueta: 'Proyecto especial',
    descripcion: 'Tapiz de hilo de poliéster con esferas dentro de un marco rosa morada con acabado nogal. Pieza especial creada para un proyecto de hotel.',
    ficha: [['Material', 'Hilo de poliéster con esferas'], ['Marco', 'Rosa morada, acabado nogal']],
    fotos: ['tapiz-enmarcado-esferas-1.jpg'], alt: 'Tapiz de hilo con esferas dentro de un marco de madera nogal, junto a un sillón',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/Dg1cyBpqDN1/', texto: 'Marco rosa morada con acabado color nogal, tapiz de hilo de poliéster con esferas. Pieza especial proyecto para hotel' } },
  { id: 'tapiz-esferas-envueltas', categoria: 'esferas', nombre: 'Tapiz de esferas envueltas',
    descripcion: 'Composición en tejido envuelto con esferas y borlas, con acentos de color. Volumen y textura sobre el sofá.',
    fotos: ['tapiz-esferas-envueltas-1.jpg'], alt: 'Tapiz de tejido envuelto con esferas y borlas sobre un sofá con cojines',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/DdeMJdvKCvf/', texto: 'Tapiz decorativo con composición en tejido envuelto con esferas...' } },
  { id: 'tapiz-esferas-gran-formato', categoria: 'esferas', nombre: 'Tapiz de esferas gran formato',
    descripcion: 'Tejido envuelto con esferas en una composición amplia. Perfecto para muros grandes, lofts y espacios con estilo industrial.',
    fotos: ['tapiz-esferas-gran-formato-1.jpg'], alt: 'Tapiz amplio de tejido envuelto con esferas sobre un sofá de piel en un loft',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/DabKNxOqZIa/', texto: 'Tapiz decorativo en tejido envuelto con esferas...' } },

  /* ── Tapices de color en capas ── */
  { id: 'tapiz-ondas-4-capas', categoria: 'capas', nombre: 'Tapiz Ondas · 4 capas de color',
    descripcion: 'Cuatro capas de flecos en terracota, mostaza, arena y verde que forman ondas. Color y movimiento en gran formato.',
    ficha: [['Composición', '4 capas de color en ondas']],
    // Pieza de portada: su foto completa es el fondo de la portada; la tarjeta muestra el detalle (enPortada evita repetirla)
    enPortada: true,
    fotos: ['tapiz-ondas-4-capas-2.jpg', 'tapiz-ondas-4-capas-1.jpg'], alt: 'Detalle de los flecos en capas terracota, mostaza, arena y verde del tapiz Ondas',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/DYQeFK_Ceo6/', texto: 'Tapiz con 4 capas de color en ondas…' } },
  { id: 'tapiz-5-capas', categoria: 'capas', nombre: 'Tapiz de 5 capas de color',
    descripcion: 'Cinco capas de flecos en crudo, chocolate, arena e índigo. Una pieza escultórica que se vuelve el centro del espacio.',
    ficha: [['Composición', '5 capas de color'], ['Medida', '140 × 110 cm']],
    fotos: ['tapiz-5-capas-1.jpg'], alt: 'Tapiz de flecos en cinco capas de color sobre un muro de concreto',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/DXLewFHjvw8/', texto: 'Tapiz con 5 capas de color… 140x110 cms' } },

  /* ── Nudos y acentos ── */
  { id: 'par-cuadros-nudo', categoria: 'nudos', nombre: 'Par de cuadros con nudo decorativo',
    descripcion: 'Dos cuadros con nudos decorativos y embarrilado, enmarcados en madera. Equilibrio perfecto sobre el sofá.',
    ficha: [['Técnica', 'Nudos decorativos y embarrilado'], ['Incluye', '2 cuadros']],
    fotos: ['par-cuadros-nudo-1.jpg'], alt: 'Par de cuadros con nudos decorativos enmarcados en madera sobre un sofá',
    ig: { cuenta: 'geniastudio', url: 'https://www.instagram.com/p/DdeLqhCRhJb/', texto: 'Cuadros con nudos decorativos y embarrilado…' } },
  { id: 'nudo-embarrilado', categoria: 'nudos', nombre: 'Nudo decorativo con embarrilado',
    descripcion: 'Nudo decorativo con embarrilado y borla, enmarcado en madera. Un acento artesanal para cualquier muro.',
    ficha: [['Técnica', 'Nudo con embarrilado']],
    fotos: ['nudo-embarrilado-1.jpg'], alt: 'Nudo decorativo de cuerda con embarrilado y borla dentro de un marco de madera',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/DdeKLoMqx1q/', texto: 'Nudo decorativo con embarrilado…' } },
  { id: 'nudo-trenza', categoria: 'nudos', nombre: 'Nudo decorativo con trenza',
    descripcion: 'Aros de madera con nudo y trenza que terminan en borla. Se lucen en pareja para dar altura a la pared.',
    ficha: [['Técnica', 'Nudo con trenza']],
    fotos: ['nudo-trenza-1.jpg'], alt: 'Dos aros de madera con nudo, trenza y borla colgados en una pared clara',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/DbZHfyBqrgG/', texto: 'Nudo decorativo con trenza…' } },
  { id: 'acentos-colgantes', categoria: 'nudos', nombre: 'Acentos colgantes de arte textil',
    descripcion: 'Colgantes de cuerda con nudos y borla que le dan un cambio total a ese pedacito de pared, junto a un espejo o una esquina.',
    fotos: ['acentos-colgantes-1.jpg'], alt: 'Dos colgantes de cuerda con nudos y borla junto a un espejo redondo',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/De5AvYbKDoD/', texto: 'Acentos con arte textil que le dan un cambio total a ese pedacito de pared...' } },
  { id: 'collar-cuentas-madera', categoria: 'nudos', nombre: 'Collar de cuentas de madera',
    descripcion: 'Cuentas de madera en caída tipo collar para la pared. Ligero, cálido y muy fácil de combinar.',
    fotos: ['collar-cuentas-madera-1.jpg'], alt: 'Collar de cuentas de madera colgado en la pared sobre un sofá con cojines',
    ig: { cuenta: 'geniadecoraciontextil', url: 'https://www.instagram.com/p/DdeKawcqSJI/', texto: 'Collar de cuentas de madera…' } }
];
