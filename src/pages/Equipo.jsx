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

export default function Equipo() {
  return (
    <main className="pt-20">
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="w-12 h-px bg-sky-500 mb-8" />
          <p className="text-sky-400 text-xs tracking-[0.25em] uppercase mb-3">Equipo</p>
          <h1 className="font-display text-3xl md:text-4xl text-white mb-12">
            Nuestro Equipo
          </h1>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {integrantes.map((persona, index) => (
              <div key={index} className="group">
                <div className="w-12 h-12 bg-slate-800 flex items-center justify-center mb-4 text-sky-400 font-display text-lg group-hover:bg-sky-900 transition-colors duration-300">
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
    </main>
  )
}