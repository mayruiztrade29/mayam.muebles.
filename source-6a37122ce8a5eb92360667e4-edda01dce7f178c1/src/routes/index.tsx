import { useState, useEffect } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { categories, getCategoryBySlug } from '@/data/categories'
import { newsItems, typeLabels, typeColors } from '@/data/news'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div>
      <NewsSection />
      <HeroSection />
      <CategoriesSection />
      <WhyUsSection />
    </div>
  )
}

function HeroSection() {
  return (
    <section className="bg-mayam-azul text-mayam-areia overflow-hidden relative">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4B99A' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 md:py-32 relative">
        <div className="max-w-2xl">
          <p className="text-mayam-areia/60 text-sm tracking-[0.3em] uppercase mb-4 font-body">
            Diseño · Calidad · Exclusividad
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-6">
            Muebles que
            <br />
            <span className="text-mayam-areia">cuentan tu historia</span>
          </h1>
          <p className="text-mayam-areia/75 text-lg leading-relaxed mb-10 font-body font-light max-w-lg">
            En May'am Muebles creamos piezas de diseño exclusivo para
            transformar cada rincón de tu hogar en un espacio con identidad
            propia.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#categorias"
              className="px-8 py-3.5 bg-mayam-areia text-mayam-azul font-bold rounded-lg hover:bg-mayam-areia-light transition-all text-sm uppercase tracking-wide"
            >
              Ver Colecciones
            </a>
            <a
              href="#novedades"
              className="px-8 py-3.5 border border-mayam-areia/40 text-mayam-areia font-semibold rounded-lg hover:border-mayam-areia hover:bg-white/5 transition-all text-sm uppercase tracking-wide"
            >
              Novedades
            </a>
          </div>
        </div>
      </div>

      {/* Decorative bottom wave */}
      <div className="h-16 bg-mayam-cream" style={{ clipPath: 'ellipse(55% 100% at 50% 100%)' }} />
    </section>
  )
}

function CategoriesSection() {
  return (
    <section id="categorias" className="py-20 bg-mayam-cream relative overflow-hidden">
      {/* Decorative logo background */}
      <div className="absolute right-0 top-0 w-96 h-96 opacity-[0.03] pointer-events-none translate-x-32 -translate-y-20">
        <img src="/logo-secundario-areia.png" alt="" className="w-full h-full object-contain" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12">
          <p className="text-mayam-areia text-xs tracking-[0.3em] uppercase mb-2 font-body">
            Nuestras Colecciones
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-mayam-azul">
            Categorías
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to="/categoria/$categorySlug"
              params={{ categorySlug: cat.slug }}
              className="group block rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white"
            >
              {/* Color header */}
              <div
                className="h-32 flex items-center justify-center relative overflow-hidden"
                style={{ backgroundColor: cat.color }}
              >
                <div className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `radial-gradient(circle at 30% 70%, #D4B99A 0%, transparent 60%)`,
                  }}
                />
                <img
                  src="/logo-secundario-areia.png"
                  alt=""
                  className="h-16 w-auto object-contain opacity-30"
                />
              </div>
              {/* Content */}
              <div className="p-5">
                <h3 className="font-display text-mayam-azul font-bold text-base mb-2 group-hover:text-mayam-azul-light transition-colors leading-snug">
                  {cat.name}
                </h3>
                <p className="text-mayam-azul/60 text-sm leading-relaxed line-clamp-3 font-body">
                  {cat.description}
                </p>
                <div className="mt-4 flex items-center text-mayam-areia text-sm font-semibold">
                  Ver productos
                  <svg
                    className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function NewsSection() {
  const [current, setCurrent] = useState(0)
  const [fading, setFading] = useState(false)
  const total = newsItems.length

  const goTo = (index: number) => {
    if (fading) return
    setFading(true)
    setTimeout(() => {
      setCurrent(index)
      setFading(false)
    }, 180)
  }

  const prev = () => goTo((current - 1 + total) % total)
  const next = () => goTo((current + 1) % total)

  // Auto-advance every 20 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total)
    }, 20000)
    return () => clearInterval(interval)
  }, [total])

  const item = newsItems[current]
  const category = item.categorySlug ? getCategoryBySlug(item.categorySlug) : undefined

  return (
    <section
      id="novedades"
      className="relative bg-mayam-azul transition-all duration-500"
      style={
        item.image
          ? {
              backgroundImage: `url('${item.image}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : undefined
      }
    >
      {/* Overlay for readability — shows only when there's a bg image */}
      {item.image && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundColor: 'rgba(40, 55, 74, 0.72)' }}
        />
      )}

      {/* All content sits above the overlay */}
      <div className="relative z-10">
        {/* Top label bar */}
        <div className="border-b border-mayam-areia/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-4">
            <span className="text-mayam-areia/50 text-xs tracking-[0.35em] uppercase font-body font-semibold shrink-0">
              Novedades
            </span>
            <span className="flex-1 h-px bg-mayam-areia/20" />
            <div className="flex items-center gap-2 shrink-0">
              {newsItems.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Ir a novedad ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? 'bg-mayam-areia h-1.5 w-5'
                      : 'bg-mayam-areia/30 h-1.5 w-1.5 hover:bg-mayam-areia/60'
                  }`}
                />
              ))}
              <span className="text-mayam-areia/40 text-xs ml-1 tabular-nums">
                {current + 1} / {total}
              </span>
            </div>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Left arrow */}
          <button
            onClick={prev}
            aria-label="Novedad anterior"
            className="absolute left-2 sm:left-4 lg:left-8 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-mayam-areia/30 text-mayam-areia/60 hover:border-mayam-areia/70 hover:text-mayam-areia hover:bg-white/5 transition-all flex items-center justify-center"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Right arrow */}
          <button
            onClick={next}
            aria-label="Siguiente novedad"
            className="absolute right-2 sm:right-4 lg:right-8 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-mayam-areia/30 text-mayam-areia/60 hover:border-mayam-areia/70 hover:text-mayam-areia hover:bg-white/5 transition-all flex items-center justify-center"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Slide content */}
          <div
            className={`max-w-3xl mx-auto px-14 sm:px-20 py-14 sm:py-20 transition-opacity duration-200 ${
              fading ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {/* Badges + date */}
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span
                className={`${typeColors[item.type]} text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide`}
              >
                {typeLabels[item.type]}
              </span>
              {item.badge && (
                <span className="bg-mayam-areia text-mayam-azul text-xs font-bold px-3 py-1 rounded-full">
                  {item.badge}
                </span>
              )}
              <time className="text-mayam-areia/40 text-xs ml-auto">
                {new Date(item.date).toLocaleDateString('es-CO', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </div>

            {/* Emoji */}
            {item.emoji && <div className="text-4xl mb-4">{item.emoji}</div>}

            {/* Title */}
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-mayam-areia leading-tight mb-5">
              {item.title}
            </h2>

            {/* Excerpt */}
            <p className="text-mayam-areia/70 text-base sm:text-lg leading-relaxed font-body font-light mb-9">
              {item.excerpt}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/novedades/$newsSlug"
                params={{ newsSlug: item.slug }}
                className="inline-flex items-center gap-2 px-7 py-3 bg-mayam-areia text-mayam-azul font-bold rounded-lg hover:bg-mayam-areia-light transition-all text-sm uppercase tracking-wide"
              >
                Leer más
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              {category && (
                <Link
                  to="/categoria/$categorySlug"
                  params={{ categorySlug: category.slug }}
                  className="text-mayam-areia/50 text-sm hover:text-mayam-areia/80 transition-colors font-body"
                >
                  Ver {category.name} →
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function WhyUsSection() {
  const features = [
    {
      icon: '🏆',
      title: 'Diseño Exclusivo',
      description:
        'Cada pieza es diseñada por nuestro equipo para ser única y funcional.',
    },
    {
      icon: '🌳',
      title: 'Materiales Premium',
      description:
        'Usamos maderas certificadas y materiales de alta calidad con garantía.',
    },
    {
      icon: '🚚',
      title: 'Entrega a Domicilio',
      description:
        'Llevamos tu mueble hasta la puerta de tu hogar con instalación incluida.',
    },
    {
      icon: '🔒',
      title: 'Pago Seguro',
      description:
        'Procesamos tus pagos con WOMPI, la pasarela más segura de Colombia.',
    },
  ]

  return (
    <section className="py-20 bg-mayam-cream relative overflow-hidden">
      {/* Decorative background logo */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 opacity-[0.03] pointer-events-none -translate-x-32">
        <img src="/logo-secundario-areia.png" alt="" className="w-full h-full object-contain" />
      </div>
      <div className="absolute right-0 bottom-0 w-96 h-96 opacity-[0.02] pointer-events-none translate-x-48 translate-y-32">
        <img src="/logo-secundario-areia.png" alt="" className="w-full h-full object-contain" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12">
          <p className="text-mayam-azul/40 text-xs tracking-[0.3em] uppercase mb-3 font-body font-semibold">
            La diferencia
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-mayam-azul">
            ¿Por qué May'am?
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, idx) => (
            <div
              key={f.title}
              className="text-center p-6 rounded-2xl bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-mayam-areia/5 group overflow-hidden relative"
            >
              {/* Subtle color accent based on index */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity"
                style={{
                  backgroundColor: [
                    '#28374A', // mayam-azul
                    '#607350', // mayam-verde
                    '#8B5E52', // mayam-tierra
                    '#D4B99A', // mayam-areia
                  ][idx],
                }}
              />

              <div className="relative z-10">
                <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {f.icon}
                </div>
                <h3 className="font-display text-mayam-azul font-bold mb-2 text-base">
                  {f.title}
                </h3>
                <p className="text-mayam-azul/60 text-sm leading-relaxed font-body">
                  {f.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
