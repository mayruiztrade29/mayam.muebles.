import { Link, createFileRoute } from '@tanstack/react-router'
import { newsItems, typeLabels, typeColors } from '@/data/news'
import { getCategoryBySlug } from '@/data/categories'

export const Route = createFileRoute('/novedades/$newsSlug')({
  component: NewsDetailPage,
  loader: ({ params }) => {
    const news = newsItems.find((n) => n.slug === params.newsSlug)
    if (!news) throw new Error('Novedad no encontrada')
    const category = news.categorySlug ? getCategoryBySlug(news.categorySlug) : undefined
    return { news, category }
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `${loaderData?.news.title} — May'am Muebles`,
      },
    ],
  }),
})

function NewsDetailPage() {
  const { news, category } = Route.useLoaderData()

  return (
    <div className="bg-mayam-cream min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-mayam-azul py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-sm text-mayam-areia/60">
            <Link to="/" className="hover:text-mayam-areia transition-colors">
              Inicio
            </Link>
            <span>/</span>
            <a href="/#novedades" className="hover:text-mayam-areia transition-colors">
              Novedades
            </a>
            <span>/</span>
            <span className="text-mayam-areia truncate max-w-xs">{news.title}</span>
          </nav>
        </div>
      </div>

      {/* Article */}
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
        {/* Meta */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span
            className={`${typeColors[news.type]} text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide`}
          >
            {typeLabels[news.type]}
          </span>
          {news.badge && (
            <span className="bg-mayam-areia text-mayam-azul text-xs font-bold px-3 py-1 rounded-full">
              {news.badge}
            </span>
          )}
          <time className="text-mayam-azul/40 text-xs ml-auto">
            {new Date(news.date).toLocaleDateString('es-CO', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
        </div>

        {/* Emoji + Title */}
        {news.emoji && <div className="text-5xl mb-4">{news.emoji}</div>}
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-mayam-azul leading-tight mb-8">
          {news.title}
        </h1>

        {/* Paragraphs */}
        <div className="space-y-5 mb-10">
          {news.content.paragraphs.map((p, i) => (
            <p
              key={i}
              className="text-mayam-azul/70 text-base sm:text-lg leading-relaxed font-body"
            >
              {p}
            </p>
          ))}
        </div>

        {/* Features */}
        {news.content.features && news.content.features.length > 0 && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 mb-10 shadow-sm border border-mayam-azul/5">
            <ul className="space-y-4">
              {news.content.features.map((f, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-mayam-verde/10 flex items-center justify-center">
                    <svg
                      className="w-3.5 h-3.5 text-mayam-verde"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </span>
                  <span className="text-mayam-azul font-semibold font-body">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Callout */}
        {news.content.callout && (
          <blockquote className="border-l-4 border-mayam-areia pl-6 py-1 mb-10">
            <p className="font-display text-xl sm:text-2xl font-bold text-mayam-azul leading-snug">
              {news.content.callout}
            </p>
          </blockquote>
        )}

        {/* Footer text */}
        {news.content.footer && (
          <p className="text-mayam-azul/55 text-sm leading-relaxed font-body mb-12">
            {news.content.footer}
          </p>
        )}

        {/* Category CTA */}
        {category && (
          <div className="bg-mayam-azul rounded-2xl p-8 sm:p-10 text-center">
            <p className="text-mayam-areia/70 font-body mb-6 text-base">
              Explora nuestra colección completa
            </p>
            <Link
              to="/categoria/$categorySlug"
              params={{ categorySlug: category.slug }}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-mayam-areia text-mayam-azul font-bold rounded-lg hover:bg-mayam-areia-light transition-all text-sm uppercase tracking-wide"
            >
              Ver {category.name}
              <svg
                className="w-4 h-4"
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
            </Link>
          </div>
        )}
      </article>
    </div>
  )
}
