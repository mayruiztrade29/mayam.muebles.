import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'
import { getCategoryBySlug } from '@/data/categories'
import { BuyButton } from '@/components/BuyButton'

export const Route = createFileRoute('/productos/$productId')({
  component: ProductDetailPage,
  loader: ({ params }) => {
    const product = products.find((p) => p.id === +params.productId)
    if (!product) throw new Error('Producto no encontrado')
    const category = getCategoryBySlug(product.categorySlug)
    return { product, category }
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `${loaderData?.product.name} — May'am Muebles`,
      },
    ],
  }),
})

function ProductDetailPage() {
  const { product, category } = Route.useLoaderData()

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
            {category && (
              <>
                <Link
                  to="/categoria/$categorySlug"
                  params={{ categorySlug: category.slug }}
                  className="hover:text-mayam-areia transition-colors"
                >
                  {category.name}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-mayam-areia truncate max-w-48">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="rounded-2xl overflow-hidden bg-white shadow-lg aspect-[4/3]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            {category && (
              <Link
                to="/categoria/$categorySlug"
                params={{ categorySlug: category.slug }}
                className="text-mayam-areia text-xs uppercase tracking-[0.2em] font-semibold mb-3 hover:text-mayam-azul-light transition-colors"
              >
                {category.name}
              </Link>
            )}

            <h1 className="font-display text-3xl md:text-4xl font-bold text-mayam-azul mb-4 leading-snug">
              {product.name}
            </h1>

            <p className="text-mayam-azul/65 leading-relaxed mb-6 font-body">
              {product.description}
            </p>

            {/* Specs */}
            {(product.dimensions || product.materials) && (
              <div className="bg-white rounded-xl p-5 mb-6 space-y-3">
                {product.dimensions && (
                  <div className="flex items-start gap-3">
                    <span className="text-mayam-azul font-semibold text-sm w-28 shrink-0">
                      Dimensiones
                    </span>
                    <span className="text-mayam-azul/65 text-sm font-body">
                      {product.dimensions}
                    </span>
                  </div>
                )}
                {product.materials && (
                  <div className="flex items-start gap-3">
                    <span className="text-mayam-azul font-semibold text-sm w-28 shrink-0">
                      Materiales
                    </span>
                    <span className="text-mayam-azul/65 text-sm font-body">
                      {product.materials}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Price and CTA */}
            <div className="flex items-center justify-between py-6 border-t border-b border-mayam-azul/10 mb-6">
              <div>
                <p className="text-xs text-mayam-azul/40 font-body mb-1">Precio</p>
                <p className="text-3xl font-bold text-mayam-azul font-display">
                  ${product.price.toLocaleString('es-CO')}
                  <span className="text-base font-normal text-mayam-azul/40 ml-1.5">COP</span>
                </p>
              </div>
              <BuyButton productId={product.id} className="text-base px-8 py-4" />
            </div>

            <p className="text-mayam-azul/40 text-xs font-body text-center">
              🔒 Pago seguro procesado por WOMPI • Entrega a domicilio
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
