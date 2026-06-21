import { Link } from '@tanstack/react-router'
import { categories } from '@/data/categories'
import { useState, useRef, useEffect } from 'react'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className="bg-mayam-azul text-mayam-areia sticky top-0 z-50 shadow-lg border-b border-mayam-areia/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        {/* Decorative background element */}
        <div className="absolute -bottom-16 -right-20 w-48 h-48 opacity-[0.02] pointer-events-none">
          <img src="/logo-secundario-areia.png" alt="" className="w-full h-full object-contain" />
        </div>

        <div className="flex items-center justify-between h-20 relative z-10">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 hover:opacity-80 transition-opacity">
            <img
              src="/logo-areia.png"
              alt="May'am Muebles"
              className="h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              to="/"
              className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors text-mayam-areia"
              activeProps={{ className: 'bg-white/15' }}
            >
              Inicio
            </Link>

            {/* Categorías dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors text-mayam-areia"
              >
                Categorías
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-1 w-52 bg-white rounded-xl shadow-xl border border-mayam-areia/20 py-1 z-50">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      to="/categoria/$categorySlug"
                      params={{ categorySlug: cat.slug }}
                      className="block px-4 py-2.5 text-sm font-medium text-mayam-azul hover:bg-mayam-cream transition-colors"
                      onClick={() => setDropdownOpen(false)}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/contacto"
              className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors text-mayam-areia"
              activeProps={{ className: 'bg-white/15' }}
            >
              Contacto
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
          >
            <span className="block w-6 h-0.5 bg-mayam-areia mb-1.5"></span>
            <span className="block w-6 h-0.5 bg-mayam-areia mb-1.5"></span>
            <span className="block w-6 h-0.5 bg-mayam-areia"></span>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-mayam-azul border-t border-white/10 px-4 pb-4">
          <Link
            to="/"
            className="block py-3 text-mayam-areia font-medium border-b border-white/10"
            onClick={() => setMenuOpen(false)}
          >
            Inicio
          </Link>
          <div className="py-2 border-b border-white/10">
            <span className="text-xs uppercase tracking-widest text-mayam-areia/50 font-semibold px-0 pb-1 block">
              Categorías
            </span>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                to="/categoria/$categorySlug"
                params={{ categorySlug: cat.slug }}
                className="block py-2.5 pl-3 text-mayam-areia font-medium"
                onClick={() => setMenuOpen(false)}
              >
                {cat.name}
              </Link>
            ))}
          </div>
          <Link
            to="/contacto"
            className="block py-3 text-mayam-areia font-medium"
            onClick={() => setMenuOpen(false)}
          >
            Contacto
          </Link>
        </div>
      )}
    </header>
  )
}
