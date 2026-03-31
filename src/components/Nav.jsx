import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const links = [
  { to: '/',         label: 'Mapa'     },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/equipo',   label: 'Equipo'   },
]

export default function Nav() {
  const [scrolled,   setScrolled]   = useState(false)
  const [menuAbierto, setMenuAbierto] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Cierra el menú cada vez que cambia la ruta
  // location.pathname cambia cuando navegas a otra página
  useEffect(() => {
    setMenuAbierto(false)
  }, [location.pathname])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled || menuAbierto
        ? 'bg-slate-950/95 backdrop-blur-sm border-b border-slate-800'
        : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link to="/" className="font-display text-lg text-white tracking-wide">
          Territorio Digital
        </Link>

        {/* Links desktop — se ocultan en móvil */}
        <div className="hidden md:flex gap-8 text-sm font-light tracking-wider">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`transition-colors duration-200 ${
                location.pathname === to
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Botón hamburguesa — solo visible en móvil */}
        <button
          onClick={() => setMenuAbierto(prev => !prev)}
          className="md:hidden text-slate-400 hover:text-white transition-colors"
          aria-label="Abrir menú"
        >
          {/* Muestra X cuando está abierto, hamburguesa cuando está cerrado */}
          {menuAbierto ? <X size={20} /> : <Menu size={20} />}
        </button>

      </div>

      {/* Menú móvil desplegable
          Solo se renderiza cuando menuAbierto es true
          border-t separa visualmente del navbar */}
      {menuAbierto && (
        <div className="md:hidden border-t border-slate-800 bg-slate-950/95 backdrop-blur-sm px-6 py-4 flex flex-col gap-4">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`text-sm font-light tracking-wider transition-colors duration-200 py-1 ${
                location.pathname === to
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}

    </nav>
  )
}