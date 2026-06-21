export interface Product {
  id: number
  name: string
  categorySlug: string
  image: string
  description: string
  shortDescription: string
  price: number // en pesos colombianos COP
  dimensions?: string
  materials?: string
}

const products: Product[] = [
  // ── Centros de Entretenimiento ──────────────────────────────
  {
    id: 1,
    name: 'Centro Nórdico 180',
    categorySlug: 'centros-entretenimiento',
    image: '/placeholder.png',
    shortDescription:
      'Centro de entretenimiento en madera sólida con estilo escandinavo minimalista y almacenamiento inteligente.',
    description:
      'El Centro Nórdico 180 combina la calidez de la madera maciza con líneas limpias de inspiración escandinava. Con capacidad para televisores de hasta 75 pulgadas, integra cajones deslizantes de cierre suave, puertas batientes con rejilla para ventilación de equipos y espacios abiertos para decoración. Fabricado con madera de pino certificada y acabado natural resistente a rayones.',
    price: 2800000,
    dimensions: '180 cm × 45 cm × 55 cm',
    materials: 'Madera maciza de pino, acabado natural barnizado',
  },
  {
    id: 2,
    name: 'Centro Maxim 200',
    categorySlug: 'centros-entretenimiento',
    image: '/placeholder.png',
    shortDescription:
      'Gran centro de entretenimiento con paneles de pared integrados y luces LED ambientales.',
    description:
      'El Centro Maxim 200 es la solución definitiva para quienes buscan un setup audiovisual completo. Con paneles decorativos de pared, iluminación LED integrada, cable management oculto y estructura robusta en MDF laqueado. Ideal para habitaciones amplias que exigen presencia visual y organización perfecta.',
    price: 4500000,
    dimensions: '200 cm × 40 cm × 180 cm (con panel)',
    materials: 'MDF laqueado mate, perfil en aluminio, LED RGB',
  },
  {
    id: 3,
    name: 'Centro Compact 120',
    categorySlug: 'centros-entretenimiento',
    image: '/placeholder.png',
    shortDescription:
      'Diseño compacto y versátil para apartamentos y espacios pequeños. Patas metálicas doradas.',
    description:
      'El Centro Compact 120 demuestra que el estilo no requiere espacio. Con su estructura flotante en nogal, patas en metal dorado y compartimentos optimizados para consolas, reproductores y decoración, este centro transforma cualquier rincón en el corazón del hogar.',
    price: 1650000,
    dimensions: '120 cm × 35 cm × 50 cm',
    materials: 'Chapa de nogal, estructura MDF, patas metal dorado',
  },

  // ── Escritorios Gamers ───────────────────────────────────────
  {
    id: 4,
    name: 'Gamer Pro X1',
    categorySlug: 'escritorios-gamers',
    image: '/placeholder.png',
    shortDescription:
      'Escritorio gamer con soporte para dos monitores, gestión de cables y superficie de gran tamaño.',
    description:
      'El Gamer Pro X1 fue diseñado para el jugador serio. Su superficie de 160 cm ofrece espacio generoso para múltiples monitores, mousepad XL, teclado y accesorios. Incluye soporte metálico para monitores integrado, ganchos para auriculares, bandeja para el CPU y canaleta de cables. Estructura en acero con tablero MDF de 25 mm de espesor.',
    price: 2200000,
    dimensions: '160 cm × 75 cm × 75 cm',
    materials: 'MDF 25 mm, estructura acero negro mate',
  },
  {
    id: 5,
    name: 'Gamer Lite RGB',
    categorySlug: 'escritorios-gamers',
    image: '/placeholder.png',
    shortDescription:
      'Escritorio compacto con iluminación LED RGB incorporada y acabado en carbono.',
    description:
      'Para quienes quieren ambiente gamer sin sacrificar espacio, el Gamer Lite RGB es la elección perfecta. Tira LED RGB bajo el tablero con control remoto, acabado carbono de alta resistencia, y patas regulables en altura para adaptarse a cualquier silla de juego.',
    price: 1800000,
    dimensions: '140 cm × 65 cm × 75 cm',
    materials: 'MDF textura carbono, LED RGB, patas acero ajustable',
  },
  {
    id: 6,
    name: 'Gamer Corner 180',
    categorySlug: 'escritorios-gamers',
    image: '/placeholder.png',
    shortDescription:
      'Escritorio en L para esquina con amplia superficie de trabajo y múltiples niveles.',
    description:
      'El Gamer Corner 180 maximiza el aprovechamiento del espacio de esquina. Diseño en L con estante elevado para pantallas secundarias, amplia zona de trabajo principal y panel lateral para consolas y routers. Materiales de primera calidad con herrajes de importación.',
    price: 2900000,
    dimensions: '180 cm × 180 cm × 75 cm',
    materials: 'MDF negro mate 25 mm, herrajes importados',
  },

  // ── Escritorios Home Office ─────────────────────────────────
  {
    id: 7,
    name: 'Office Elegance 140',
    categorySlug: 'escritorios-home-office',
    image: '/placeholder.png',
    shortDescription:
      'Escritorio ejecutivo con cajón con seguro, superficie amplia y acabado en nogal premium.',
    description:
      'El Office Elegance 140 eleva el trabajo desde casa al nivel de una oficina ejecutiva. Con su chapa de nogal cepillado, cajón central con cerradura, pasacables metálico y patas macizas torneadas, este escritorio es sinónimo de distinción y funcionalidad. Ideal para profesionales que valoran el detalle.',
    price: 1950000,
    dimensions: '140 cm × 65 cm × 76 cm',
    materials: 'Chapa de nogal, MDF estructural, patas madera maciza',
  },
  {
    id: 8,
    name: 'Office Minimal 120',
    categorySlug: 'escritorios-home-office',
    image: '/placeholder.png',
    shortDescription:
      'Escritorio minimalista con superficie en blanco mate y soportes metálicos flotantes.',
    description:
      'Diseño limpio y atemporal para el profesional moderno. El Office Minimal 120 se integra en cualquier decoración con su tablero en blanco supramatt y patas de metal negro. Tiene pasacables integrado y un cajón lateral deslizante. Sencillo de instalar y fácil de mantener.',
    price: 1250000,
    dimensions: '120 cm × 60 cm × 75 cm',
    materials: 'MDF lacado blanco supramatt, soportes acero negro',
  },
  {
    id: 9,
    name: 'Office Duo 160',
    categorySlug: 'escritorios-home-office',
    image: '/placeholder.png',
    shortDescription:
      'Escritorio doble para parejas que trabajan desde casa, con divisor central y almacenamiento compartido.',
    description:
      'Pensado para hogares donde dos personas comparten el espacio de trabajo, el Office Duo 160 integra dos zonas de trabajo simétricas separadas por un panel divisor con estante. Cada zona tiene su cajón y pasacables independiente. Fabricado en roble con detalles en metal negro.',
    price: 2600000,
    dimensions: '160 cm × 120 cm × 75 cm',
    materials: 'Chapa de roble, panel divisor MDF, detalles metal negro',
  },

  // ── Mesas de Centro / Auxiliares ────────────────────────────
  {
    id: 10,
    name: 'Mesa Centro Areia',
    categorySlug: 'mesas-centro-auxiliares',
    image: '/placeholder.png',
    shortDescription:
      'Mesa de centro circular en madera natural con bandeja inferior de almacenamiento.',
    description:
      'La Mesa Centro Areia es el punto focal perfecto para tu sala. De forma circular con diámetro de 90 cm, cuenta con una bandeja inferior en rejilla de ratán para almacenamiento decorativo. La combinación de madera de fresno y las patas cónicas torneadas le dan un carácter orgánico y cálido que complementa tanto estilos nórdicos como tropicales.',
    price: 980000,
    dimensions: 'Ø 90 cm × 40 cm',
    materials: 'Madera de fresno, bandeja ratán, patas torneadas',
  },
  {
    id: 11,
    name: 'Mesa Auxiliar Trio',
    categorySlug: 'mesas-centro-auxiliares',
    image: '/placeholder.png',
    shortDescription:
      'Set de tres mesas auxiliares anidables en diferentes alturas, metal y mármol.',
    description:
      'El Set Trio convierte tres mesas auxiliares en una pieza de diseño versátil. Disponibles en alturas de 45, 55 y 65 cm, se anidan perfectamente cuando no se usan. Cada mesa tiene base en metal negro mate y tablero en mármol sintético resistente al agua y manchas. Perfectas como mesitas de noche, apoyo para laptop o decoración.',
    price: 1450000,
    dimensions: 'Ø 35/40/45 cm, alturas: 45/55/65 cm',
    materials: 'Estructura metal negro, tablero mármol sintético',
  },
  {
    id: 12,
    name: 'Mesa Centro Industria',
    categorySlug: 'mesas-centro-auxiliares',
    image: '/placeholder.png',
    shortDescription:
      'Mesa de centro rectangular de estilo industrial con tablero en madera recuperada y base metálica.',
    description:
      'Para los amantes del estilo industrial, esta mesa combina madera recuperada con carácter propio y una base de hierro negro forjado. Su tablero de 120 × 60 cm ofrece amplia superficie y cada pieza es única por la naturaleza del material. Resistente y con personalidad, es el elemento ancla de cualquier sala con carácter.',
    price: 1350000,
    dimensions: '120 cm × 60 cm × 42 cm',
    materials: 'Madera recuperada, base hierro negro forjado',
  },
]

export default products

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug)
}

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id)
}
