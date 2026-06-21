import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/cancel')({
  component: CheckoutCancel,
  head: () => ({
    meta: [{ title: "Pago cancelado — May'am Muebles" }],
  }),
})

function CheckoutCancel() {
  return (
    <div className="min-h-screen bg-mayam-cream flex items-center justify-center p-5">
      <div className="bg-white rounded-2xl p-12 shadow-xl text-center max-w-lg w-full">
        <div className="w-20 h-20 bg-mayam-tierra/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-mayam-tierra" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <h1 className="font-display text-3xl font-bold text-mayam-azul mb-3">
          Pago Cancelado
        </h1>
        <p className="text-mayam-azul/65 mb-2 font-body leading-relaxed">
          Tu pago fue cancelado. No se realizó ningún cobro a tu cuenta.
        </p>
        <p className="text-mayam-azul/45 text-sm mb-8 font-body">
          Puedes continuar explorando nuestros productos e intentarlo de nuevo
          cuando quieras.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="px-6 py-3 border-2 border-mayam-azul text-mayam-azul font-bold rounded-lg hover:bg-mayam-azul hover:text-mayam-areia transition-all text-sm uppercase tracking-wide"
          >
            Ver Productos
          </Link>
          <Link
            to="/"
            className="px-6 py-3 bg-mayam-azul text-mayam-areia font-bold rounded-lg hover:bg-mayam-azul-light transition-colors text-sm uppercase tracking-wide"
          >
            Inicio
          </Link>
        </div>
      </div>
    </div>
  )
}
