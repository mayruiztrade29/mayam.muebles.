import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/success')({
  component: CheckoutSuccess,
  head: () => ({
    meta: [{ title: "Pago exitoso — May'am Muebles" }],
  }),
})

function CheckoutSuccess() {
  return (
    <div className="min-h-screen bg-mayam-cream flex items-center justify-center p-5">
      <div className="bg-white rounded-2xl p-12 shadow-xl text-center max-w-lg w-full">
        <div className="w-20 h-20 bg-mayam-azul rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-mayam-areia" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="font-display text-3xl font-bold text-mayam-azul mb-3">
          ¡Pago Exitoso!
        </h1>
        <p className="text-mayam-azul/65 mb-2 font-body leading-relaxed">
          Gracias por tu compra. Hemos recibido tu pedido y pronto recibirás
          una confirmación por correo electrónico.
        </p>
        <p className="text-mayam-azul/45 text-sm mb-8 font-body">
          Nuestro equipo se pondrá en contacto contigo para coordinar la entrega.
        </p>
        <Link
          to="/"
          className="inline-block px-8 py-3 bg-mayam-azul text-mayam-areia font-bold rounded-lg hover:bg-mayam-azul-light transition-colors uppercase tracking-wide text-sm"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  )
}
