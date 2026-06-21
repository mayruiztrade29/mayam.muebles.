import { Link, createFileRoute } from '@tanstack/react-router'
import { getCategoryBySlug } from '@/data/categories'
import { getProductsByCategory } from '@/data/products'
import { BuyButton } from '@/components/BuyButton'

export const Route = createFileRoute('/categoria/$categorySlug')({
  component: CategoryPage,
  loader: ({ params }) => {
    const category = getCategoryBySlug(params.categorySlug)
    if (!category) throw new Error('Categoría no encontrada')
    const products = getProductsByCategory(params.categorySlug)
    return { category, products }
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `${loaderData?.category.name} — May'am Muebles`,
      },
    ],
  }),
})

function CategoryPage() {
  const { category, products } = Route.useLoaderData()

  return (
    <div>
      {/* Category Header */}
      <section
        className="py-16 text-mayam-areia relative overflow-hidden"
        style={{ backgroundColor: category.color }}
      >
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 70% 30%, #D4B99A 0%, transparent 60%)`,
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-mayam-areia/60 hover:text-mayam-areia text-sm mb-6 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Volver al inicio
          </Link>
          <p className="text-mayam-areia/50 text-xs tracking-[0.3em] uppercase mb-2 font-body">
            Colección
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-bold mb-4">
            {category.name}
          </h1>
          <p className="text-mayam-areia/75 text-lg max-w-xl leading-relaxed font-body font-light">
            {category.description}
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-mayam-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {products.length === 0 ? (
            <div className="text-center py-16 text-mayam-azul/50">
              <p className="text-lg">Próximamente nuevos productos en esta categoría.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <article
                  key={product.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group flex flex-col"
                >
                  <Link
                    to="/productos/$productId"
                    params={{ productId: product.id.toString() }}
                    className="block"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-mayam-cream">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </Link>

                  <div className="p-6 flex flex-col flex-1">
                    <Link
                      to="/productos/$productId"
                      params={{ productId: product.id.toString() }}
                    >
                      <h2 className="font-display text-mayam-azul font-bold text-lg mb-2 hover:text-mayam-azul-light transition-colors leading-snug">
                        {product.name}
                      </h2>
                    </Link>
                    <p className="text-mayam-azul/60 text-sm leading-relaxed mb-4 flex-1 font-body">
                      {product.shortDescription}
                    </p>

                    {product.dimensions && (
                      <p className="text-mayam-azul/40 text-xs mb-4 font-body">
                        📐 {product.dimensions}
                      </p>
                    )}

                    <div className="flex items-center justify-between pt-4 border-t border-mayam-cream">
                      <div>
                        <p className="text-xs text-mayam-azul/40 font-body">Precio</p>
                        <p className="text-xl font-bold text-mayam-azul font-display">
                          ${product.price.toLocaleString('es-CO')}
                          <span className="text-sm font-normal text-mayam-azul/50 ml-1">COP</span>
                        </p>
                      </div>
                      <BuyButton productId={product.id} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
