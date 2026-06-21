import { createServerFn } from '@tanstack/react-start'
import { createHash } from 'crypto'
import products from '@/data/products'

export const getWompiEnabled = createServerFn({ method: 'GET' }).handler(
  () =>
    !!(
      Netlify.env.get('WOMPI_PUBLIC_KEY') &&
      Netlify.env.get('WOMPI_INTEGRITY_KEY')
    ),
)

export const createWompiCheckout = createServerFn({ method: 'POST' })
  .inputValidator((productId: number) => productId)
  .handler(async ({ data: productId }) => {
    const publicKey = Netlify.env.get('WOMPI_PUBLIC_KEY')
    const integrityKey = Netlify.env.get('WOMPI_INTEGRITY_KEY')

    if (!publicKey || !integrityKey) {
      throw new Error('WOMPI no está configurado')
    }

    const product = products.find((p) => p.id === productId)
    if (!product) throw new Error('Producto no encontrado')

    const reference = `MAYAM-${productId}-${Date.now()}`
    const amountInCents = product.price * 100
    const currency = 'COP'
    const siteUrl =
      Netlify.env.get('URL') ??
      Netlify.env.get('SITE_URL') ??
      'http://localhost:3000'

    // WOMPI integrity signature: SHA256(reference + amountInCents + currency + integrityKey)
    const signatureString = `${reference}${amountInCents}${currency}${integrityKey}`
    const signature = createHash('sha256').update(signatureString).digest('hex')

    const params = new URLSearchParams({
      'public-key': publicKey,
      currency,
      'amount-in-cents': amountInCents.toString(),
      reference,
      'signature:integrity': signature,
      'redirect-url': `${siteUrl}/checkout/success`,
      'name-product': product.name,
    })

    return `https://checkout.wompi.co/p/?${params.toString()}`
  })
