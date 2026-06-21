import { useEffect, useState } from 'react'
import { createWompiCheckout, getWompiEnabled } from '@/lib/wompi'

export function BuyButton({
  productId,
  className = '',
}: {
  productId: number
  className?: string
}) {
  const [loading, setLoading] = useState(false)
  const [wompiEnabled, setWompiEnabled] = useState<boolean | null>(null)

  useEffect(() => {
    getWompiEnabled().then(setWompiEnabled)
  }, [])

  const handleClick = async () => {
    setLoading(true)
    try {
      const url = await createWompiCheckout({ data: productId })
      if (url) {
        window.location.href = url
      }
    } catch (error) {
      console.error('Error al procesar el pago:', error)
      setLoading(false)
    }
  }

  if (wompiEnabled === false) {
    return (
      <button
        disabled
        className={`px-6 py-3 rounded-lg bg-mayam-areia/30 text-mayam-azul font-semibold cursor-not-allowed text-sm ${className}`}
        title="Pasarela de pago no configurada"
      >
        Pago no disponible
      </button>
    )
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading || wompiEnabled === null}
      className={`px-6 py-3 rounded-lg bg-mayam-areia text-mayam-azul font-bold tracking-wide hover:bg-mayam-areia/90 transition-all disabled:opacity-50 disabled:cursor-wait text-sm uppercase ${className}`}
    >
      {loading ? 'Procesando...' : 'Comprar Ahora'}
    </button>
  )
}
