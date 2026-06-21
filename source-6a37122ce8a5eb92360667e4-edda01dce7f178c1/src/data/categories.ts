export interface Category {
  slug: string
  name: string
  description: string
  image: string
  color: string
}

export const categories: Category[] = [
  {
    slug: 'centros-entretenimiento',
    name: 'Centros de Entretenimiento',
    description:
      'Espacios diseñados para vivir la mejor experiencia audiovisual en tu hogar. Madera sólida y diseño exclusivo.',
    image: '/placeholder.png',
    color: '#2B6A8A',
  },
  {
    slug: 'escritorios-gamers',
    name: 'Escritorios Gamers',
    description:
      'Estaciones de juego ergonómicas con diseño premium para el máximo rendimiento y comodidad.',
    image: '/placeholder.png',
    color: '#6D4B3D',
  },
  {
    slug: 'escritorios-home-office',
    name: 'Escritorios Home Office',
    description:
      'Diseños funcionales y elegantes para transformar tu espacio de trabajo en casa.',
    image: '/placeholder.png',
    color: '#607350',
  },
  {
    slug: 'mesas-centro-auxiliares',
    name: 'Mesas de Centro / Auxiliares',
    description:
      'Complementa tu sala con mesas de diseño exclusivo que combinan estética y funcionalidad.',
    image: '/placeholder.png',
    color: '#8B5E52',
  },
]

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}
