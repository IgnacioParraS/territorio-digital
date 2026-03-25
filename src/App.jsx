import { useState, useEffect } from 'react'

// ─── Datos del equipo ────────────────────────────────────────────────────────
// Separar datos de presentación es una buena práctica:
// si cambia un integrante, solo editas aquí, no tocas el JSX.
const integrantes = [
  {
    nombre: 'Iñaki Asun',
    rut: '23.642.823',
    rol: 'Jefe de Proyecto TI',
    descripcion: 'Responsable de coordinar el equipo, controlar plazos y mantener la comunicación con el cliente.',
  },
  {
    nombre: 'Vicente Durán',
    rut: '23.205.504',
    rol: 'Analista de Negocio',
    descripcion: 'Encargado de levantar requerimientos y asegurar que la solución responda al problema organizacional.',
  },
  {
    nombre: 'Martín Errázuriz',
    rut: '23.625.899',
    rol: 'Analista de Datos',
    descripcion: 'Procesa la información del Censo 2024 y construye los indicadores de brecha digital.',
  },
  {
    nombre: 'Ignacio Parra',
    rut: '23.641.150',
    rol: 'Especialista BI/GIS',
    descripcion: 'Implementa el mapa interactivo y las visualizaciones del sistema de información.',
  },
]

// ─── Servicios ───────────────────────────────────────────────────────────────
const servicios = [
  {
    titulo: 'Análisis Territorial',
    descripcion: 'Procesamos datos del censo para identificar zonas con déficit de conectividad a nivel de comuna y sector urbano/rural.',
  },
  {
    titulo: 'Índice de Brecha Digital',
    descripcion: 'Construimos indicadores que permiten comparar y priorizar territorios según su nivel de rezago en acceso a internet.',
  },
  {
    titulo: 'Visualización Geoespacial',
    descripcion: 'Desarrollamos mapas interactivos que traducen datos complejos en información clara para la toma de decisiones.',
  },
  {
    titulo: 'Reportes para Política Pública',
    descripcion: 'Entregamos informes estratégicos que fundamentan la asignación eficiente de subsidios y recursos del Estado.',
  },
]

// ─── Componente Nav ──────────────────────────────────────────────────────────
// Componente pequeño y reutilizable para la barra de navegación
function Nav() {
  // useState: hook que guarda si el usuario hizo scroll (para cambiar fondo del nav)
  // scrolled es el valor actual; setScrolled es la función para actualizarlo
  const [scrolled, setScrolled] = useState(false)

  // useEffect: hook para efectos secundarios (cosas fuera del render puro)
  // El array vacío [] significa "ejecutar solo al montar el componente"
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    // La función de retorno limpia el listener cuando el componente se desmonta
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-slate-950/95 backdrop-blur-sm border-b border-slate-800'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <span className="font-display text-lg text-white tracking-wide">
          Territorio Digital
        </span>
        {/* Links que apuntan a IDs de sección para scroll suave */}
        <div className="hidden md:flex gap-8 text-sm text-slate-400 font-light tracking-wider">
          {['nosotros', 'servicios', 'mision', 'equipo'].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="hover:text-white transition-colors duration-200 capitalize"
            >
              {item === 'mision' ? 'Misión' : item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

// ─── Componente principal App ─────────────────────────────────────────────────
export default function App() {
  return (
    // Fondo oscuro general de toda la página
    <div className="bg-slate-950 text-slate-100 font-sans min-h-screen">
      <Nav />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      {/* min-h-screen: ocupa al menos toda la altura de la ventana */}
      <section className="min-h-screen flex flex-col justify-center px-6 pt-24 pb-16 max-w-6xl mx-auto">
        {/* Línea decorativa superior */}
        <div className="w-12 h-px bg-sky-500 mb-8" />
        <p className="text-sky-400 text-sm tracking-[0.2em] uppercase mb-4 font-light">
          Consultora de Datos e Inteligencia Territorial
        </p>
        {/* font-display usa Playfair Display, más elegante para títulos grandes */}
        <h1 className="font-display text-5xl md:text-7xl text-white leading-tight mb-6">
          Territorio<br />
          <span className="text-slate-400">Digital</span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-xl font-light leading-relaxed mb-12">
          Transformamos datos territoriales en herramientas concretas que permiten 
          al sector público identificar brechas de conectividad y tomar decisiones 
          de inversión fundamentadas en evidencia.
        </p>
        <div className="flex gap-4 flex-wrap">
          <a
            href="#servicios"
            className="px-6 py-3 bg-sky-600 hover:bg-sky-500 text-white text-sm tracking-wide transition-colors duration-200"
          >
            Nuestros Servicios
          </a>
          <a
            href="#nosotros"
            className="px-6 py-3 border border-slate-700 hover:border-slate-500 text-slate-300 text-sm tracking-wide transition-colors duration-200"
          >
            Conocernos
          </a>
        </div>
      </section>

      {/* ── NOSOTROS ──────────────────────────────────────────────────────── */}
      <section id="nosotros" className="py-24 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto">
          <p className="text-sky-400 text-xs tracking-[0.25em] uppercase mb-3">01</p>
          <h2 className="font-display text-3xl md:text-4xl text-white mb-8">
            Quiénes Somos
          </h2>
          {/* grid de 2 columnas en pantallas medianas en adelante */}
          <div className="grid md:grid-cols-2 gap-12 text-slate-400 font-light leading-relaxed text-base">
            <p>
              Territorio Digital es una consultora de datos y tecnología orientada al 
              sector público chileno. Nos especializamos en transformar datos territoriales 
              en herramientas concretas que permiten a organismos del Estado identificar 
              brechas de conectividad, visualizar su distribución geográfica y tomar 
              decisiones de inversión fundamentadas en evidencia.
            </p>
            <p>
              Trabajamos con datos del Censo 2024 del INE para construir sistemas de 
              información que dan visibilidad territorial a problemáticas complejas. 
              Nuestro enfoque combina análisis de datos, visualización geoespacial y 
              comprensión profunda del sector público chileno.
            </p>
          </div>
        </div>
      </section>

      {/* ── SERVICIOS ─────────────────────────────────────────────────────── */}
      <section id="servicios" className="py-24 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto">
          <p className="text-sky-400 text-xs tracking-[0.25em] uppercase mb-3">02</p>
          <h2 className="font-display text-3xl md:text-4xl text-white mb-12">
            Servicios
          </h2>
          {/* grid-cols-1 en móvil, 2 en tablet, 4 en desktop */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-800">
            {/* .map() itera el array y retorna un elemento por cada servicio */}
            {servicios.map((s, index) => (
              <div
                key={index}
                className="bg-slate-950 p-8 hover:bg-slate-900 transition-colors duration-300 group"
              >
                {/* Número de servicio */}
                <p className="text-sky-500/60 text-xs tracking-widest mb-4">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="text-white font-medium mb-3 text-base group-hover:text-sky-300 transition-colors">
                  {s.titulo}
                </h3>
                <p className="text-slate-500 text-sm font-light leading-relaxed">
                  {s.descripcion}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MISIÓN Y VISIÓN ───────────────────────────────────────────────── */}
      <section id="mision" className="py-24 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto">
          <p className="text-sky-400 text-xs tracking-[0.25em] uppercase mb-3">03</p>
          <h2 className="font-display text-3xl md:text-4xl text-white mb-12">
            Misión & Visión
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            {/* Misión */}
            <div className="border-l-2 border-sky-600 pl-8">
              <h3 className="text-white font-medium tracking-wider text-xs uppercase mb-4">
                Misión
              </h3>
              <p className="text-slate-400 font-light leading-relaxed">
                Territorio Digital es una consultora de datos y tecnología orientada al 
                sector público chileno. Nos especializamos en transformar datos territoriales 
                en herramientas concretas que permitan a organismos del Estado identificar 
                brechas de conectividad, visualizar su distribución geográfica y tomar 
                decisiones de inversión fundamentadas en evidencia.
              </p>
            </div>
            {/* Visión */}
            <div className="border-l-2 border-slate-600 pl-8">
              <h3 className="text-white font-medium tracking-wider text-xs uppercase mb-4">
                Visión
              </h3>
              <p className="text-slate-400 font-light leading-relaxed">
                Ser la consultora de referencia en inteligencia territorial para el sector 
                público en Chile, contribuyendo a que cada peso invertido en conectividad 
                llegue exactamente donde más se necesita, avanzando hacia un país donde la 
                zona geográfica no sea un obstáculo para el acceso digital.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── EQUIPO ────────────────────────────────────────────────────────── */}
      <section id="equipo" className="py-24 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto">
          <p className="text-sky-400 text-xs tracking-[0.25em] uppercase mb-3">04</p>
          <h2 className="font-display text-3xl md:text-4xl text-white mb-12">
            Nuestro Equipo
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {integrantes.map((persona, index) => (
              <div key={index} className="group">
                {/* Avatar placeholder con iniciales */}
                <div className="w-12 h-12 bg-slate-800 flex items-center justify-center mb-4 text-sky-400 font-display text-lg group-hover:bg-sky-900 transition-colors duration-300">
                  {/* Toma la primera letra de cada palabra del nombre */}
                  {persona.nombre.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-white font-medium mb-1">{persona.nombre}</h3>
                <p className="text-sky-400 text-xs tracking-wide mb-3">{persona.rol}</p>
                <p className="text-slate-500 text-sm font-light leading-relaxed">
                  {persona.descripcion}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────────── */}
      <footer className="border-t border-slate-800 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-slate-600 text-sm font-light">
          <span className="font-display text-slate-500">Territorio Digital</span>
          <span>Consultoría de Datos e Inteligencia Territorial · Chile</span>
          <span>Sistemas de la Información · Grupo 13</span>
        </div>
      </footer>
    </div>
  )
}
