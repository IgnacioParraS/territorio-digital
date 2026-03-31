import MapaChile from '../components/MapaChile'

export default function Home() {
  return (
    <main className="pt-20">
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <div className="w-12 h-px bg-sky-500 mb-8" />
        <p className="text-sky-400 text-sm tracking-[0.2em] uppercase mb-4 font-light">
          Índice de Brecha Digital · Censo 2024
        </p>
        <h1 className="font-display text-4xl md:text-6xl text-white leading-tight mb-4">
          Mapa de<br />
          <span className="text-slate-400">Conectividad</span>
        </h1>
        <p className="text-slate-400 text-base max-w-xl font-light leading-relaxed">
          Explora el porcentaje de hogares sin acceso a internet por comuna.
          Haz click sobre cualquier zona para ver el detalle urbano y rural.
        </p>
      </section>

      <section className="px-6 pb-24 max-w-6xl mx-auto">
        <MapaChile />
      </section>
    </main>
  )
}