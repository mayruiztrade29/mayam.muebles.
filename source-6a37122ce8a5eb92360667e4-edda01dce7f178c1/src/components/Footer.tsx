import { Link } from '@tanstack/react-router'
import { categories } from '@/data/categories'

export function Footer() {
  return (
    <footer className="bg-mayam-azul text-mayam-areia mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <img
              src="/logo-areia.png"
              alt="May'am Muebles"
              className="h-14 w-auto object-contain mb-4"
            />
            <p className="text-mayam-areia/70 text-sm leading-relaxed max-w-xs">
              Muebles de diseño exclusivo para transformar tu hogar. Calidad,
              estética y funcionalidad en cada pieza.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-mayam-areia font-semibold mb-4 tracking-wide uppercase text-sm">
              Categorías
            </h3>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to="/categoria/$categorySlug"
                    params={{ categorySlug: cat.slug }}
                    className="text-mayam-areia/70 hover:text-mayam-areia text-sm transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-mayam-areia font-semibold mb-4 tracking-wide uppercase text-sm">
              Contacto
            </h3>
            <ul className="space-y-3 text-mayam-areia/70 text-sm">
              <li>📍 Bucaramanga, Santander, Colombia</li>
              <li>
                <a
                  href="tel:+573132777734"
                  className="hover:text-mayam-areia transition-colors font-semibold"
                >
                  📞 +57 313 277 7734
                </a>
              </li>
            </ul>
          </div>

          {/* Projects */}
          <div>
            <h3 className="text-mayam-areia font-semibold mb-4 tracking-wide uppercase text-sm">
              Proyectos
            </h3>
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 px-4 py-2 bg-mayam-azul/30 hover:bg-mayam-azul/50 text-mayam-areia rounded-lg transition-colors text-xs font-semibold"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
              Empresariales
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-mayam-areia/50 text-xs">
            © 2025 May'am Muebles. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-2">
            <img
              src="/logo-secundario-areia.png"
              alt="May'am"
              className="h-8 w-auto object-contain opacity-60"
            />
            <span className="text-mayam-areia/40 text-xs">
              Pago seguro con WOMPI
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
