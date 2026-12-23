/* ==========================================================================
   ALMIEL — Datos de ejemplo realistas para el prototipo e-commerce académico
   ========================================================================== */

window.ALMIEL_DATA = {
  brand: {
    name: "ALMIEL",
    tagline: "Florecer en cada hoja",
    email: "hola@almiel.co",
    phoneDisplay: "+57 311 716 9718",
    whatsappNumber: "573117169718",
    instagramHandle: "@almiel.papeleria",
    instagramUrl: "https://instagram.com/almiel.papeleria",
    pinterestUrl: "https://pinterest.com/almielpapeleria",
    tiktokUrl: "https://tiktok.com/@almiel.papeleria",
    city: "Bogotá D.C., Colombia",
    freeShippingThreshold: 180000
  },

  collections: [
    {
      id: "jardin-frambuesa",
      name: "Jardín Frambuesa",
      tagline: "Romántica, expresiva y de colección",
      accent: "#C11E5C",
      softBg: "#FFCCDD",
      description:
        "Tapa entelada en tono frambuesa profundo con marco botánico en gold foil y caja rígida tipo libro de edición especial.",
      image: "assets/img/agenda-frambuesa-box.jpg"
    },
    {
      id: "jardin-olivo",
      name: "Jardín de Olivo",
      tagline: "Calma botánica y enfoque sereno",
      accent: "#6B7F4D",
      softBg: "#E9EFE0",
      description:
        "Inspirada en tardes tranquilas al aire libre. Lino verde oliva, trazos botánicos dorados y herramientas de planificación consciente.",
      image: "assets/img/agenda-olivo-box.jpg"
    },
    {
      id: "luz-de-miel",
      name: "Luz de Miel",
      tagline: "Calidez luminosa para tus mañanas",
      accent: "#C4820E",
      softBg: "#FFF0D4",
      description:
        "Crema aterciopelado con detalles en amarillo miel y bordes dorados. Pensada para empezar cada semana con intención y dulzura.",
      image: "assets/img/agenda-miel-box.jpg"
    },
    {
      id: "petalo-tinta",
      name: "Pétalo & Tinta",
      tagline: "Delicada, poética y femenina",
      accent: "#C11E5C",
      softBg: "#FFE2EC",
      description:
        "Rosa pétalo suave, ribetes frambuesa y papel marfil libre de ácido para escribir, soñar y cultivar tus propósitos a tu ritmo.",
      image: "assets/img/agenda-petalo-box.jpg"
    }
  ],

  categories: [
    { id: "todos", label: "Todo el catálogo" },
    { id: "agendas", label: "Agendas 2027" },
    { id: "planners", label: "Planners" },
    { id: "libretas", label: "Libretas" },
    { id: "stickers", label: "Stickers y tabs" },
    { id: "kits", label: "Kits de regalo" }
  ],

  products: [
    {
      id: "agenda-jardin-frambuesa",
      name: "Agenda 2027 Jardín Frambuesa",
      subtitle: "Edición Especial en caja rígida tipo libro + Método FLORECER",
      collection: "jardin-frambuesa",
      collectionName: "Jardín Frambuesa",
      category: "agendas",
      categoryLabel: "Agendas 2027",
      price: 109900,
      compareAtPrice: null,
      badge: "Más vendida",
      featured: true,
      stock: 18,
      rating: 4.9,
      reviewsCount: 42,
      shortDescription:
        "Agenda anual con encuadernación cosida de apertura 180°, caja coleccionable tipo libro con marco en gold foil y el Método FLORECER completo.",
      longDescription:
        "Diseñada para acompañarte durante todo el año sin presiones ni listas interminables. La Agenda Jardín Frambuesa llega resguardada en su caja rígida tipo libro de edición especial —pensada para atesorar en tu biblioteca o escritorio— con papel de seda crema y cinta de raso. En su interior encontrarás las tres fases del Método FLORECER (Sembrar, Cultivar y Florecer) integradas en cada mes para que organices tu vida, cultives propósitos y te dediques tiempo real.",
      includes: [
        "Caja rígida tipo libro de colección con estampado en gold foil y cinta de raso",
        "Guía ilustrada y páginas mensuales del Método FLORECER (Sembrar, Cultivar, Florecer)",
        "Planeación anual, vista mensual y vista semanal horizontal con espacio de reflexión",
        "2 cintas separadoras de raso + bolsillo interior para notas y recuerdos",
        "Planilla de stickers botánicos de bienvenida"
      ],
      materials: [
        "Tapa dura forrada en tela tipo lino color frambuesa con hot stamping dorado",
        "Papel bond marfil de 100 g/m² libre de ácido (no traspasa tintas ni resaltadores)",
        "Caja coleccionable en cartón piedra de 2,5 mm con laminado mate suave al tacto"
      ],
      dimensions: "15,5 × 21,5 cm (A5 editorial) · Caja: 17 × 23 × 3,2 cm",
      binding: "Cosido a hilo de apertura plana 180° (lay-flat) · 224 páginas",
      weight: "560 g con caja de colección",
      images: [
        {
          src: "assets/img/agenda-frambuesa-box.jpg",
          alt: "Agenda 2027 Jardín Frambuesa saliendo de su caja rígida tipo libro edición especial"
        },
        {
          src: "assets/img/agenda-interior-florecer.jpg",
          alt: "Interior abierto de la agenda ALMIEL con vista semanal limpia y cintas separadoras"
        },
        {
          src: "assets/img/agenda-unboxing-detail.jpg",
          alt: "Detalle del unboxing de la caja edición especial con cinta de raso y papel de seda crema"
        }
      ]
    },
    {
      id: "agenda-jardin-olivo",
      name: "Agenda 2027 Jardín de Olivo",
      subtitle: "Edición Especial en caja rígida tipo libro + Método FLORECER",
      collection: "jardin-olivo",
      collectionName: "Jardín de Olivo",
      category: "agendas",
      categoryLabel: "Agendas 2027",
      price: 109900,
      compareAtPrice: null,
      badge: "Edición de autor",
      featured: true,
      stock: 14,
      rating: 5.0,
      reviewsCount: 31,
      shortDescription:
        "Lino verde oliva con motivos botánicos dorados, caja coleccionable tipo libro y 12 ciclos guiados del Método FLORECER.",
      longDescription:
        "Para quienes buscan una pausa visual en medio de semanas intensas. Jardín de Olivo combina el verde botánico del universo ALMIEL con detalles en oro miel y un interior despejado de márgenes amplios. Su caja rígida tipo libro protege tu agenda durante el envío y luego se convierte en el estuche perfecto para guardar cartas, postales o tu agenda terminada al final del año.",
      includes: [
        "Caja rígida tipo libro verde oliva con estampado botánico dorado y lazo crema",
        "Secciones completas de Sembrar, Cultivar y Florecer en cada mes",
        "Seguimiento amable de hábitos, finanzas personales y balance mensual",
        "2 cintas separadoras en raso crema y oliva + bolsillo trasero reforzado",
        "Tarjeta coleccionable con resumen del ciclo FLORECER"
      ],
      materials: [
        "Tapa dura entelada en lino verde oliva (#6B7F4D) con grabado en gold foil",
        "Papel marfil ahuesado de 100 g/m² certificado FSC de textura sedosa",
        "Caja rígida tipo slipcase en cartón de alta densidad"
      ],
      dimensions: "15,5 × 21,5 cm (A5 editorial) · Caja: 17 × 23 × 3,2 cm",
      binding: "Cosido a hilo apertura plana 180° · 224 páginas",
      weight: "560 g con caja de colección",
      images: [
        {
          src: "assets/img/agenda-olivo-box.jpg",
          alt: "Agenda 2027 Jardín de Olivo junto a su caja coleccionable tipo libro con hojas doradas"
        },
        {
          src: "assets/img/agenda-interior-florecer.jpg",
          alt: "Interior abierto de la agenda con hojas marfil y diseño limpio"
        },
        {
          src: "assets/img/agenda-pages-closeup.jpg",
          alt: "Detalle cercano de encuadernación cosida, pestañas pastel y papel de 100 gramos"
        }
      ]
    },
    {
      id: "agenda-luz-de-miel",
      name: "Agenda 2027 Luz de Miel",
      subtitle: "Edición Especial crema y oro miel + Método FLORECER",
      collection: "luz-de-miel",
      collectionName: "Luz de Miel",
      category: "agendas",
      categoryLabel: "Agendas 2027",
      price: 109900,
      compareAtPrice: null,
      badge: "Nueva colección",
      featured: true,
      stock: 11,
      rating: 4.9,
      reviewsCount: 24,
      shortDescription:
        "Portada crema con cantos dorados y acentos amarillo miel, presentada en su caja rígida tipo libro con lazo de seda.",
      longDescription:
        "Inspirada en los primeros rayos de sol sobre el escritorio. Luz de Miel envuelve tu rutina en calidez con una portada crema luminosa, detalles dorados sutiles y cantos ligeramente bruñidos. Incluye el Método FLORECER completo para liberar pensamientos en el papel, priorizar lo que realmente importa y celebrar tus avances mes a mes.",
      includes: [
        "Caja rígida tipo libro en tonos crema y miel con marco botánico dorado",
        "Metodología FLORECER integrada con páginas de intención y gratitud",
        "Vista mensual a doble página + vista semanal con bloque de prioridades",
        "2 cintas separadoras satinadas + bolsillo interior",
        "Planilla de stickers de tonos cálidos"
      ],
      materials: [
        "Tapa dura crema (#FFF3E6) con textura algodón y hot stamping oro miel",
        "Papel marfil 100 g/m² de secado rápido compatible con estilógrafos",
        "Caja tipo libro rígida con tirador en cinta rosa pétalo"
      ],
      dimensions: "15,5 × 21,5 cm (A5 editorial) · Caja: 17 × 23 × 3,2 cm",
      binding: "Cosido a hilo apertura plana 180° · 224 páginas",
      weight: "560 g con caja de colección",
      images: [
        {
          src: "assets/img/agenda-miel-box.jpg",
          alt: "Agenda 2027 Luz de Miel en tono crema y dorado saliendo de su caja tipo libro"
        },
        {
          src: "assets/img/agenda-pages-closeup.jpg",
          alt: "Detalle de pestañas mensuales y encuadernación artesanal de la agenda"
        },
        {
          src: "assets/img/agenda-unboxing-detail.jpg",
          alt: "Experiencia de unboxing desatando la cinta de raso de la caja edición especial"
        }
      ]
    },
    {
      id: "agenda-petalo-tinta",
      name: "Agenda 2027 Pétalo & Tinta",
      subtitle: "Edición Especial rosa pétalo y frambuesa + Método FLORECER",
      collection: "petalo-tinta",
      collectionName: "Pétalo & Tinta",
      category: "agendas",
      categoryLabel: "Agendas 2027",
      price: 109900,
      compareAtPrice: null,
      badge: "Favorita para regalo",
      featured: true,
      stock: 16,
      rating: 4.9,
      reviewsCount: 37,
      shortDescription:
        "Rosa pétalo delicado con ribete frambuesa y detalles florales en oro, resguardada en su caja libro de colección.",
      longDescription:
        "Nuestra edición más romántica y delicada. Pétalo & Tinta rinde homenaje a las ediciones especiales de libros clásicos, reinterpretadas con la frescura contemporánea de ALMIEL. Su tapa en tela rosa pétalo y su caja con ribete frambuesa y lazo de raso la convierten en el autorregalo ideal para iniciar un nuevo ciclo con propósito.",
      includes: [
        "Caja rígida tipo libro rosa pétalo con ribete frambuesa y lazo de raso",
        "Guía práctica y páginas de trabajo del Método FLORECER",
        "Calendarios 2027–2028, metas por trimestre y notas libres",
        "2 cintas separadoras + bolsillo interior para recuerdos",
        "Planilla de stickers florales"
      ],
      materials: [
        "Tapa dura forrada en tela rosa pétalo (#FFCCDD) con detalles en gold foil",
        "Papel bond marfil de 100 g/m² amable con la vista",
        "Caja rígida de colección con acabado mate aterciopelado"
      ],
      dimensions: "15,5 × 21,5 cm (A5 editorial) · Caja: 17 × 23 × 3,2 cm",
      binding: "Cosido a hilo apertura plana 180° · 224 páginas",
      weight: "560 g con caja de colección",
      images: [
        {
          src: "assets/img/agenda-petalo-box.jpg",
          alt: "Agenda 2027 Pétalo y Tinta en rosa pétalo junto a su caja edición especial con lazo frambuesa"
        },
        {
          src: "assets/img/agenda-interior-florecer.jpg",
          alt: "Interior abierto de la agenda con hojas crema y espacio amplio para escribir"
        },
        {
          src: "assets/img/agenda-unboxing-detail.jpg",
          alt: "Manos abriendo la caja edición especial envuelta en papel de seda crema"
        }
      ]
    },
    {
      id: "planner-ritmo-consciente",
      name: "Planner Semanal de Escritorio «Ritmo Consciente»",
      subtitle: "Bloc horizontal de 60 hojas desprendibles sin fechar",
      collection: "jardin-olivo",
      collectionName: "Jardín de Olivo",
      category: "planners",
      categoryLabel: "Planners",
      price: 54900,
      compareAtPrice: null,
      badge: "Imprescindible de escritorio",
      featured: false,
      stock: 25,
      rating: 4.8,
      reviewsCount: 19,
      shortDescription:
        "Ten tu semana a la vista en tu escritorio con bloques de Sembrar (prioridades), acciones diarias y un espacio de gratitud.",
      longDescription:
        "El compañero perfecto para tu agenda cuando trabajas desde casa o en la oficina. Este bloc horizontal sin fechar te permite visualizar de un solo vistazo tus 3 prioridades principales (Sembrar), tus compromisos de lunes a domingo, un registro ligero de bienestar (Cultivar) y una nota de cierre semanal (Florecer).",
      includes: [
        "60 hojas desprendibles de alto gramaje (más de un año de planeación)",
        "Base trasera rígida en cartón kraft ecológico para escribir con firmeza",
        "Faja protectora botánica con guía rápida de uso"
      ],
      materials: [
        "Papel marfil natural de 120 g/m² resistente a marcadores y micropunta",
        "Encolado superior reforzado que permite desprender cada hoja limpiamente",
        "Tintas vegetales suaves en verde oliva y rosa pétalo"
      ],
      dimensions: "29,7 × 21 cm (Formato A4 horizontal)",
      binding: "Bloc encolado superior con base rígida · 60 hojas",
      weight: "420 g",
      images: [
        {
          src: "assets/img/agenda-interior-florecer.jpg",
          alt: "Vista superior de diagramación semanal limpia del planner Ritmo Consciente sobre lino crema"
        },
        {
          src: "assets/img/editorial-escritura-consciente.jpg",
          alt: "Escritorio luminoso con ritual de planeación semanal y taza de té"
        }
      ]
    },
    {
      id: "libreta-hojas-de-calma",
      name: "Libreta de Escritura Consciente «Hojas de Calma»",
      subtitle: "Tapa dura entelada · 160 páginas punteadas (dot grid)",
      collection: "petalo-tinta",
      collectionName: "Pétalo & Tinta",
      category: "libretas",
      categoryLabel: "Libretas",
      price: 49900,
      compareAtPrice: null,
      badge: "Papel 100 g/m²",
      featured: false,
      stock: 22,
      rating: 4.9,
      reviewsCount: 28,
      shortDescription:
        "Un refugio en papel para journaling, apuntes creativos o liberar ideas sin reglas rígidas. Apertura plana 180° y puntos suaves.",
      longDescription:
        "Creada para la fase «Liberar» y «Conectar» del Método FLORECER. Hojas de Calma es una libreta liviana pero con la misma exigencia editorial de nuestras agendas: cubierta entelada en rosa pétalo con un delicado emblema botánico en oro, papel marfil de 100 g/m² con retícula de puntos casi imperceptible y cinta separadora frambuesa.",
      includes: [
        "Libreta de 160 páginas numeradas con retícula de puntos de 5 mm",
        "Faja editorial en papel crema con sugerencias de prompts de escritura",
        "Cinta separadora de raso frambuesa y bolsillo interior"
      ],
      materials: [
        "Tapa dura forrada en tela algodón rosa pétalo con grabado gold foil",
        "Papel marfil de 100 g/m² libre de ácido",
        "Hilo de encuadernación reforzado apertura 180°"
      ],
      dimensions: "14,8 × 21 cm (Formato A5)",
      binding: "Cosido a hilo lay-flat · 160 páginas",
      weight: "310 g",
      images: [
        {
          src: "assets/img/libreta-calma.jpg",
          alt: "Libreta Hojas de Calma en tapa dura rosa pétalo con cinta separadora sobre lino crema"
        },
        {
          src: "assets/img/editorial-escritura-consciente.jpg",
          alt: "Ritual de escritura consciente en escritorio luminoso con taza de té"
        }
      ]
    },
    {
      id: "stickers-florecer",
      name: "Set de Stickers Botánicos & Tabs «Florecer»",
      subtitle: "6 planillas en papel mate premium + detalles en gold foil",
      collection: "luz-de-miel",
      collectionName: "Luz de Miel",
      category: "stickers",
      categoryLabel: "Stickers y tabs",
      price: 24900,
      compareAtPrice: null,
      badge: "Complemento ideal",
      featured: false,
      stock: 40,
      rating: 4.8,
      reviewsCount: 35,
      shortDescription:
        "Más de 180 stickers funcionales y botánicos con pestañas mensuales, íconos de Sembrar-Cultivar-Florecer y toques dorados.",
      longDescription:
        "Personaliza tu agenda o libreta sin perder la armonía visual. Este set reúne 6 planillas ilustradas en la paleta oficial de ALMIEL: pestañas mensuales recortadas, flores frambuesa, hojas de olivo, estrellas en gold foil, recordatorios amables e íconos para marcar cada fase del Método FLORECER.",
      includes: [
        "4 planillas en papel adhesivo mate escribible (flores, marcos, recordatorios y hábitos)",
        "2 planillas con estampado en gold foil (íconos FLORECER y pestañas mensuales)",
        "Sobre protector de papel pergamino reutilizable"
      ],
      materials: [
        "Papel adhesivo mate premium de 90 g/m² (se puede escribir encima)",
        "Estampado en lámina metálica dorado miel",
        "Corte kiss-cut preciso y fácil de desprender"
      ],
      dimensions: "13 × 18 cm por planilla (6 planillas en total)",
      binding: "Sobre editorial protector · +180 piezas",
      weight: "65 g",
      images: [
        {
          src: "assets/img/stickers-botanicos.jpg",
          alt: "Seis planillas de stickers botánicos y tabs de la colección Florecer"
        },
        {
          src: "assets/img/agenda-pages-closeup.jpg",
          alt: "Pestañas mensuales y acentos dorados aplicados sobre hojas crema"
        }
      ]
    },
    {
      id: "kit-ritual-florecer",
      name: "Kit de Regalo «Ritual para Florecer»",
      subtitle: "Caja de colección edición lujo · Agenda + Libreta + Stickers + Esfero",
      collection: "jardin-frambuesa",
      collectionName: "Jardín Frambuesa",
      category: "kits",
      categoryLabel: "Kits de regalo",
      price: 169900,
      compareAtPrice: 184700,
      badge: "Ahorra $14.800",
      featured: true,
      stock: 9,
      rating: 5.0,
      reviewsCount: 21,
      shortDescription:
        "Nuestra caja libro de gran formato lista para regalar: incluye Agenda 2027 Edición Especial, Libreta Hojas de Calma, Set de Stickers y esfero dorado.",
      longDescription:
        "El regalo más especial de ALMIEL, diseñado para emocionar desde el instante en que se desata el lazo de raso. Presentado en una caja rígida tipo libro de gran formato con cierre de cinta y papel de seda crema, reúne todo lo necesario para estrenar el Método FLORECER durante todo el año —con envío optimizado y tarjeta dedicatoria sellada con lacre botánico.",
      includes: [
        "1 Agenda 2027 Edición Especial Jardín Frambuesa (con Método FLORECER)",
        "1 Libreta de Escritura Consciente «Hojas de Calma»",
        "1 Set de Stickers Botánicos & Tabs «Florecer» (6 planillas)",
        "1 Esfero metálico delgado en latón dorado de tinta gel negra",
        "Caja rígida tipo libro de gran formato + tarjeta dedicatoria con sello de lacre"
      ],
      materials: [
        "Caja coleccionable tipo libro en cartón rígido de 3 mm con forro crema y marco gold foil",
        "Papel de seda crema libre de ácido y cinta de raso frambuesa",
        "Productos elaborados con papel marfil certificado de 100 g/m²"
      ],
      dimensions: "Caja de lujo: 26 × 31 × 6,5 cm",
      binding: "Edición numerada lista para obsequiar",
      weight: "1.150 g",
      images: [
        {
          src: "assets/img/kit-regalo-box.jpg",
          alt: "Kit de Regalo Ritual para Florecer abierto mostrando agenda, libreta, stickers y esfero dorado"
        },
        {
          src: "assets/img/agenda-unboxing-detail.jpg",
          alt: "Detalle de manos desatando la cinta de seda de la caja rígida edición especial"
        },
        {
          src: "assets/img/agenda-frambuesa-box.jpg",
          alt: "Agenda Jardín Frambuesa incluida dentro del kit de regalo"
        }
      ]
    }
  ],

  coupons: {
    FLORECER10: {
      code: "FLORECER10",
      type: "percent",
      value: 10,
      minSubtotal: 0,
      description: "10% de descuento en tu pedido"
    },
    BIENVENIDA: {
      code: "BIENVENIDA",
      type: "fixed",
      value: 15000,
      minSubtotal: 90000,
      description: "$15.000 COP de descuento en compras desde $90.000"
    },
    ENVIOGRATIS: {
      code: "ENVIOGRATIS",
      type: "shipping",
      value: 0,
      minSubtotal: 0,
      description: "Envío gratis a través de mipaquete.com"
    }
  },

  shippingDestinations: [
    { id: "bogota", label: "Bogotá D.C.", zone: "principal", codAvailable: true, baseRate: 9800 },
    { id: "medellin", label: "Medellín y Área Metropolitana", zone: "principal", codAvailable: true, baseRate: 11900 },
    { id: "cali", label: "Cali / Valle del Cauca", zone: "principal", codAvailable: true, baseRate: 12500 },
    { id: "barranquilla", label: "Barranquilla / Atlántico", zone: "principal", codAvailable: true, baseRate: 13900 },
    { id: "bucaramanga", label: "Bucaramanga / Santander", zone: "principal", codAvailable: true, baseRate: 12900 },
    { id: "cartagena", label: "Cartagena / Bolívar", zone: "principal", codAvailable: true, baseRate: 14200 },
    { id: "pereira", label: "Pereira / Eje Cafetero", zone: "intermedia", codAvailable: true, baseRate: 12400 },
    { id: "otra", label: "Otras ciudades y municipios de Colombia", zone: "nacional", codAvailable: false, baseRate: 16900 }
  ],

  carriers: [
    {
      id: "coordinadora",
      name: "Coordinadora",
      aggregator: "mipaquete.com",
      badge: "Recomendada",
      etaPrincipal: "1 a 2 días hábiles",
      etaOther: "2 a 4 días hábiles",
      multiplier: 1.0
    },
    {
      id: "servientrega",
      name: "Servientrega Express",
      aggregator: "mipaquete.com",
      badge: "Más rápida",
      etaPrincipal: "1 día hábil",
      etaOther: "2 a 3 días hábiles",
      multiplier: 1.18
    },
    {
      id: "interrapidisimo",
      name: "Inter Rapidísimo",
      aggregator: "mipaquete.com",
      badge: "Económica",
      etaPrincipal: "2 a 3 días hábiles",
      etaOther: "3 a 5 días hábiles",
      multiplier: 0.9
    }
  ],

  codFee: 4500,

  testimonials: [
    {
      id: "t1",
      name: "Camila Restrepo",
      role: "Arquitecta · Medellín",
      product: "Agenda 2027 Jardín Frambuesa",
      rating: 5,
      quote:
        "Cuando abrí la caja tipo libro sentí que estaba recibiendo una edición de colección. El papel es divino, no traspasa mis micropuntas y el Método FLORECER me ayudó a bajar la ansiedad de los lunes."
    },
    {
      id: "t2",
      name: "Valentina Gómez",
      role: "Líder de Mercadeo · Bogotá",
      product: "Kit de Regalo «Ritual para Florecer»",
      rating: 5,
      quote:
        "Me lo autorregalé para empezar el año con intención y terminé comprando otro para mi hermana. Llegó rapidísimo por Coordinadora, impecablemente empacado y el detalle del lazo de raso enamora."
    },
    {
      id: "t3",
      name: "Sofía Mejía",
      role: "Psicóloga organizacional · Cali",
      product: "Agenda 2027 Jardín de Olivo",
      rating: 5,
      quote:
        "He probado mil agendas y siempre las abandonaba en marzo porque me hacían sentir exigida. ALMIEL es distinta: me invita a sembrar prioridades reales y a reconocer lo que sí logré cada mes."
    }
  ],

  blogPosts: [
    {
      id: "organizar-semana-metodo-florecer",
      title: "Cómo organizar tu semana sin ansiedad con el Método FLORECER",
      category: "Método FLORECER",
      date: "14 de diciembre de 2026",
      readTime: "4 min de lectura",
      author: "Equipo editorial ALMIEL",
      image: "assets/img/editorial-escritura-consciente.jpg",
      excerpt:
        "Planificar no debería sentirse como una lista de culpas pendientes. Descubre cómo aplicar Sembrar, Cultivar y Florecer en 20 minutos a la semana.",
      relatedProductId: "agenda-jardin-frambuesa",
      content: [
        "Muchas veces abrimos una agenda con la ilusión de tenerlo todo bajo control y, dos semanas después, la cerramos abrumadas por listas interminables de tareas sin tachar. En ALMIEL creemos que el problema no eres tú, sino los sistemas rígidos que ignoran tu energía y tu ritmo.",
        "Por eso creamos FLORECER, una metodología de planificación y escritura consciente pensada como un ciclo amable de tres fases que puedes repetir cada semana o cada mes.",
        "1. Sembrar (Focalizar, Liberar y Organizar): antes de llenar horarios, vacía tu mente en el papel. Anota todo lo que te ronda la cabeza y elige solo 3 prioridades verdaderas para la semana. Lo demás puede esperar o delegarse.",
        "2. Cultivar (Registrar, Evaluar y Conectar): durante los días, haz seguimiento ligero a tus actividades y regálate cinco minutos para revisar qué funcionó y qué te drenó energía. Escribir cómo te sientes te devuelve claridad.",
        "3. Florecer (Evolucionar y Reconocer): al cerrar la semana, ajusta tus prioridades sin juzgarte y reconoce tres avances pequeños. Revisar, aprender, adaptar y comenzar un nuevo ciclo es lo que vuelve sostenible cualquier hábito."
      ]
    },
    {
      id: "ritual-domingo-escritura-consciente",
      title: "El ritual de los 15 minutos del domingo: escritura consciente para tu bienestar",
      category: "Bienestar",
      date: "6 de diciembre de 2026",
      readTime: "3 min de lectura",
      author: "Equipo editorial ALMIEL",
      image: "assets/img/agenda-interior-florecer.jpg",
      excerpt:
        "Una taza de aromática, buena luz y tu libreta abierta pueden transformar la forma en la que empiezas tu lunes.",
      relatedProductId: "libreta-hojas-de-calma",
      content: [
        "El «síndrome del domingo en la tarde» suele aparecer cuando nuestra mente intenta recordar, al mismo tiempo, correos pendientes, diligencias y metas personales. Trasladar esos pensamientos al papel cambia por completo la sensación física de carga mental.",
        "Te proponemos un ritual breve y disfrutable que puedes hacer cada domingo entre las 5:00 p. m. y las 7:00 p. m.: prepara tu bebida favorita, pon música instrumental suave y abre tu agenda o tu libreta Hojas de Calma.",
        "Responde solo tres preguntas breves: ¿Qué agradezco de la semana que termina? ¿Qué tres cosas quiero priorizar esta semana? ¿Qué espacio de descanso voy a proteger para mí?",
        "Verás que, al cerrar la tapa el domingo por la noche, tu mente descansa mejor porque sabe que tus ideas están a salvo en el papel."
      ]
    },
    {
      id: "por-que-volver-al-papel",
      title: "Por qué volver al papel mejora tu enfoque (y cómo elegir tu agenda ideal)",
      category: "Organización",
      date: "27 de noviembre de 2026",
      readTime: "5 min de lectura",
      author: "Equipo editorial ALMIEL",
      image: "assets/img/agenda-olivo-box.jpg",
      excerpt:
        "Entre notificaciones y pantallas, escribir a mano activa la memoria, baja el ruido mental y convierte tus metas en decisiones tangibles.",
      relatedProductId: "agenda-jardin-olivo",
      content: [
        "Las aplicaciones digitales son útiles para recordatorios puntuales, pero también conviven con correos, mensajes y redes sociales que fragmentan tu atención en segundos. Cuando abres una agenda en papel, entras en un espacio silencioso y sin notificaciones.",
        "Diversos estudios sobre cognición muestran que escribir a mano nos obliga a sintetizar, procesar mejor nuestras decisiones y comprometernos de forma más genuina con nuestros propósitos.",
        "Al elegir tu agenda, fíjate en tres detalles clave: que el papel sea de al menos 100 g/m² para disfrutar cada trazo sin traspaso, que la encuadernación abra a 180° para escribir con comodidad, y que el diseño interior respire con márgenes amplios que inviten a volver a ella todos los días."
      ]
    }
  ],

  faqs: [
    {
      question: "¿Todas las agendas incluyen la caja rígida tipo libro de colección?",
      answer:
        "Sí. Nuestras cuatro colecciones de autor de Agenda 2027 (Jardín Frambuesa, Jardín de Olivo, Luz de Miel y Pétalo & Tinta) vienen presentadas en su caja rígida tipo libro con detalle en gold foil, papel de seda crema y cinta de raso, sin costo adicional."
    },
    {
      question: "¿Cómo funcionan los envíos con mipaquete.com y cuánto tardan?",
      answer:
        "Trabajamos con mipaquete.com como agregador logístico para ofrecerte tarifas transparentes y las mejores transportadoras de Colombia (Coordinadora, Servientrega Express e Inter Rapidísimo). Los pedidos se despachan en 1 día hábil desde Bogotá y tardan entre 1 y 3 días hábiles a ciudades principales, o 3 a 5 días hábiles a municipios intermedios. Por compras desde $180.000 COP el envío es gratis."
    },
    {
      question: "¿Qué medios de pago aceptan en la tienda?",
      answer:
        "En nuestra tienda proyectamos pagos seguros a través de Wompi (tarjetas de crédito y débito, PSE y Nequi) y también la opción de pago contraentrega en ciudades principales. En este prototipo académico el checkout es 100% simulado y no procesa cobros reales."
    },
    {
      question: "¿Qué es el Método FLORECER y cómo viene incluido en la agenda?",
      answer:
        "FLORECER es nuestra metodología de planificación y escritura consciente estructurada en tres fases: Sembrar (Focalizar, Liberar, Organizar), Cultivar (Registrar, Evaluar, Conectar) y Florecer (Evolucionar, Reconocer). Cada agenda incluye la guía de inicio y páginas mensuales dedicadas a recorrer el ciclo completo."
    },
    {
      question: "¿El papel traspasa si uso resaltadores o plumas de gel?",
      answer:
        "Utilizamos papel bond marfil de 100 g/m² en agendas y libretas (y 120 g/m² en el planner de escritorio), pensado para micropuntas, bolígrafos de gel y resaltadores pastel sin efecto fantasma molesto."
    },
    {
      question: "¿Puedo ejercer mi derecho de retracto o solicitar un cambio?",
      answer:
        "Claro que sí. Cumplimos con la Ley 1480 de 2011 actualizada por la Ley 2439 de 2024: cuentas con 5 días hábiles desde la entrega para ejercer el derecho de retracto devolviendo el producto sin uso y en su empaque original, y realizamos la devolución del dinero en un plazo máximo de 15 días calendario. Si recibes algún defecto de fábrica, gestionamos reposición sin costo."
    },
    {
      question: "¿Dónde radico una PQRS o solicito la reversión del pago?",
      answer:
        "En nuestra sección de PQRS y Reversión del pago (politicas.html#pqrs), disponible también en el pie de página de todo el sitio, puedes radicar peticiones, quejas, reclamos, retractos o solicitar la reversión del pago en compras electrónicas (Wompi) dentro de los 5 días hábiles siguientes a la causal legal, recibiendo número de radicado."
    }
  ],

  sampleCustomer: {
    fullName: "Isabella Morales Ospina",
    email: "isabella.morales@ejemplo.co",
    phone: "312 489 7210",
    document: "1020845612",
    city: "bogota",
    address: "Calle 85 # 14-32, Apto 502",
    neighborhood: "Chicó Norte",
    notes: "Por favor dejar en portería si no me encuentro. Es un autorregalo :)"
  }
};
