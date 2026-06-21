# May'am Muebles — Tienda Online

Tienda de comercio electrónico para **May'am Muebles**, empresa colombiana de muebles de diseño exclusivo. Integra la pasarela de pagos **WOMPI** para transacciones en pesos colombianos (COP).

## Tecnologías

- **Framework:** TanStack Start (React 19 + file-based routing)
- **Estilos:** Tailwind CSS v4 con colores personalizados de la marca
- **Pagos:** WOMPI (pasarela de pagos colombiana)
- **Deploy:** Netlify (funciones serverless + CDN)
- **Tipografías:** Cinzel (títulos) + Raleway (cuerpo) vía Google Fonts

## Categorías de productos

- Centros de Entretenimiento
- Escritorios Gamers
- Escritorios Home Office
- Mesas de Centro / Auxiliares

*(Fácilmente extensible agregando entradas a `src/data/categories.ts`)*

## Variables de entorno requeridas

| Variable | Descripción |
|---|---|
| `WOMPI_PUBLIC_KEY` | Llave pública de WOMPI (empieza con `pub_`) |
| `WOMPI_INTEGRITY_KEY` | Llave de integridad de WOMPI para generar firmas |

Configúralas en **Netlify → Site settings → Environment variables**.

## Desarrollo local

```bash
npm install
netlify dev --port 8889
```

La app corre en `http://localhost:8889`.

## Estructura

```
src/
  data/         # Datos: productos, categorías, noticias
  lib/          # Integración WOMPI (server functions)
  components/   # Navbar, Footer, BuyButton
  routes/       # Páginas (file-based routing)
    index.tsx           # Página principal
    categoria/          # /categoria/:slug
    productos/          # /productos/:id
    checkout/           # success / cancel
```
