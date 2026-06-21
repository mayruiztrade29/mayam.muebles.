# AGENTS.md — May'am Muebles

Tienda de comercio electrónico para May'am Muebles, empresa colombiana de muebles de diseño. Integra WOMPI como pasarela de pagos y está construida con TanStack Start en Netlify.

## Tech Stack

| Capa | Tecnología |
|---|---|
| Framework | TanStack Start (SSR) |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Estilos | Tailwind CSS v4 con tokens de marca |
| Pagos | WOMPI (Colombia) |
| Deploy | Netlify |
| Lenguaje | TypeScript 5 (strict) |

## Estructura de directorios

```
src/
  data/
    categories.ts   # Definición de categorías (slug, nombre, color)
    products.ts     # Catálogo de productos con categorySlug y precio en COP
    news.ts         # Noticias y promociones de la página principal
  lib/
    wompi.ts        # Server functions: getWompiEnabled, createWompiCheckout
  components/
    Navbar.tsx      # Navegación con categorías dinámicas
    Footer.tsx      # Pie de página con links y contacto
    BuyButton.tsx   # Botón de compra que redirige a WOMPI
  routes/
    __root.tsx              # Layout raíz: Navbar + Footer
    index.tsx               # Página principal: hero, categorías, noticias
    categoria/
      $categorySlug.tsx     # Listado de productos por categoría
    productos/
      $productId.tsx        # Detalle de producto
    checkout/
      success.tsx           # Pago exitoso
      cancel.tsx            # Pago cancelado
public/
  logo-azul.png             # Logo principal fondo azul
  logo-areia.png            # Logo principal fondo areia (se usa en navbar/footer)
  logo-secundario-azul.png  # Isotipo azul
  logo-secundario-areia.png # Isotipo areia
```

## Convenciones

- **Precios en COP**. WOMPI recibe `amount-in-cents` = precio × 100
- Usar `Netlify.env.get('VAR')` (no `process.env`) dentro de server functions
- `createServerFn` de `@tanstack/react-start` para lógica de servidor
- Rutas en español: `/categoria/$categorySlug`, `/productos/$productId`
- Tipografía: Cinzel para títulos (`font-display`), Raleway para cuerpo (`font-body`)

## Colores de marca (Tailwind)

| Token CSS | HEX | Uso |
|---|---|---|
| `mayam-azul` | `#1E5172` | Base, navbar, footer, CTAs |
| `mayam-azul-light` | `#2B6A8A` | Hover de azul |
| `mayam-areia` | `#D4B99A` | Texto sobre azul, acentos |
| `mayam-areia-light` | `#E8D5C4` | Hover/claro de areia |
| `mayam-tierra` | `#8B5E52` | Tierra quemada (errores, acentos) |
| `mayam-verde` | `#607350` | Verde opaco |
| `mayam-cream` | `#F8F4EF` | Fondo general de páginas |

## Agregar una nueva categoría

1. Añadir entrada en `src/data/categories.ts` (slug, nombre, descripción, color hex)
2. Añadir productos en `src/data/products.ts` usando ese `categorySlug`
3. La categoría aparece automáticamente en navbar, página principal y footer

## WOMPI — Firma de integridad

```
SHA256(reference + amountInCents + currency + WOMPI_INTEGRITY_KEY)
```

Referencia: `MAYAM-{productId}-{timestamp}`

## Variables de entorno (producción)

| Variable | Descripción |
|---|---|
| `WOMPI_PUBLIC_KEY` | Llave pública WOMPI (comienza con `pub_`) |
| `WOMPI_INTEGRITY_KEY` | Llave de integridad WOMPI |
| `URL` | URL del sitio (Netlify la provee automáticamente) |
