export interface NewsContent {
  paragraphs: string[]
  features?: string[]
  callout?: string
  footer?: string
}

export interface NewsItem {
  id: number
  slug: string
  type: 'noticia' | 'promocion' | 'novedad'
  title: string
  emoji?: string
  excerpt: string
  content: NewsContent
  date: string
  image: string
  badge?: string
  categorySlug?: string
}

export const newsItems: NewsItem[] = [
  {
    id: 1,
    slug: 'coleccion-mundial-2026',
    type: 'novedad',
    title: 'Colección Mundial 2026',
    emoji: '⚽',
    excerpt:
      'El Mundial está por comenzar y sabemos que muchas salas se convertirán en el punto de encuentro para vivir cada partido. Por eso creamos nuestra Colección Mundial 2026.',
    content: {
      paragraphs: [
        'El Mundial está por comenzar y sabemos que muchas salas se convertirán en el punto de encuentro para vivir cada partido.',
        'Por eso creamos nuestra Colección Mundial 2026, una selección de centros de entretenimiento diseñados para destacar tu televisor, organizar tu espacio y darle un estilo renovado a tu hogar.',
        'Porque disfrutar del fútbol no se trata solo de la pantalla, sino del espacio donde compartes cada emoción.',
      ],
      features: [
        'Diseños modernos y funcionales',
        'Diferentes tamaños y configuraciones',
        'Fabricación de calidad',
        'Instalación profesional',
      ],
      callout: 'Este Mundial, haz que tu sala juegue en primera división.',
      footer: 'Dto con el cupón que encontrarás escondido en nuestro Instagram. ¿Necesitas algo diferente? También contamos con servicio de diseño y fabricación a medida. ⚽📺✨',
    },
    date: '2026-06-10',
    image: '/novedad-mundial-2026.png',
    badge: 'Mundial 2026',
    categorySlug: 'centros-entretenimiento',
  },
  {
    id: 2,
    slug: 'escritorios-gamer-mundial',
    type: 'novedad',
    title: '¿Te inspiraste a jugar FIFA por el Mundial?',
    emoji: '🎮',
    excerpt:
      'Después de ver cada partido, es imposible no querer entrar a la cancha... aunque sea desde el control. En May\'aM reunimos una selección de escritorios gamer diseñados para ti.',
    content: {
      paragraphs: [
        'Después de ver cada partido, es imposible no querer entrar a la cancha... aunque sea desde el control.',
        'Por eso, en May\'aM reunimos una selección de escritorios gamer diseñados para quienes disfrutan del fútbol, los videojuegos y los espacios bien pensados.',
        'Ya sea para una partida rápida después del trabajo o para competir durante horas con tus amigos, un buen setup hace toda la diferencia.',
      ],
      features: [
        'Diseños modernos y funcionales',
        'Espacio para múltiples pantallas',
        'Gestión de cables integrada',
      ],
      callout: 'Porque las mejores jugadas no siempre ocurren en un estadio.',
      footer: 'Descubre nuestra colección de escritorios gamer y lleva tu experiencia al siguiente nivel. ⚽🎮',
    },
    date: '2026-06-15',
    image: '/placeholder.png',
    badge: 'Gaming',
    categorySlug: 'escritorios-gamers',
  },
]

export const typeLabels: Record<NewsItem['type'], string> = {
  noticia: 'Noticia',
  promocion: 'Promoción',
  novedad: 'Novedad',
}

export const typeColors: Record<NewsItem['type'], string> = {
  noticia: 'bg-blue-700',
  promocion: 'bg-amber-600',
  novedad: 'bg-emerald-700',
}
