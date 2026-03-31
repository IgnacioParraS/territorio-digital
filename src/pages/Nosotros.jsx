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

export default function Nosotros() {
  return (
    <main className="pt-20">

      {/* ── QUIÉNES SOMOS ─────────────────────────────────────────────── */}
      <section className="py-24 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="w-12 h-px bg-sky-500 mb-8" />
          <p className="text-sky-400 text-xs tracking-[0.25em] uppercase mb-3">01</p>
          <h1 className="font-display text-3xl md:text-4xl text-white mb-8">
            Quiénes Somos
          </h1>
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

      {/* ── SERVICIOS ─────────────────────────────────────────────────── */}
      <section className="py-24 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto">
          <p className="text-sky-400 text-xs tracking-[0.25em] uppercase mb-3">02</p>
          <h2 className="font-display text-3xl md:text-4xl text-white mb-12">
            Servicios
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-800">
            {servicios.map((s, index) => (
              <div
                key={index}
                className="bg-slate-950 p-8 hover:bg-slate-900 transition-colors duration-300 group"
              >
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

      {/* ── MISIÓN Y VISIÓN ───────────────────────────────────────────── */}
      <section className="py-24 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto">
          <p className="text-sky-400 text-xs tracking-[0.25em] uppercase mb-3">03</p>
          <h2 className="font-display text-3xl md:text-4xl text-white mb-12">
            Misión & Visión
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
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

    </main>
  )
}