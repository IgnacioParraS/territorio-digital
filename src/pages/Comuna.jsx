import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  PieChart, Pie, Cell, Tooltip as ReTooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
} from 'recharts'
import { ArrowLeft, Wifi, WifiOff, MapPin, Users } from 'lucide-react'
import brechaData from '../data/brecha_comunal.json'

// ─── Paleta de colores ────────────────────────────────────────────────────────
const COLORS = {
  conInternet:  '#22c55e',   // green
  sinInternet:  '#ef4444',   // red
  fija:         '#38bdf8',   // sky
  movil:        '#818cf8',   // indigo
  satelital:    '#fb923c',   // orange
  urbano:       '#38bdf8',   // sky
  rural:        '#a78bfa',   // violet
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function getColor(pct) {
  if (pct === null || pct === undefined) return '#64748b'
  if (pct >= 30) return '#ef4444'
  if (pct >= 20) return '#f97316'
  if (pct >= 10) return '#eab308'
  if (pct >= 5)  return '#84cc16'
  return '#22c55e'
}

// Tooltip personalizado para Recharts
// Recharts llama a este componente con { active, payload, label }
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-slate-800 border border-slate-700 px-3 py-2 text-xs text-slate-200">
      {label && <p className="font-medium mb-1">{label}</p>}
      {payload.map((entry, i) => (
        <p key={i} style={{ color: entry.color }}>
          {entry.name}: {entry.value.toFixed(1)}%
        </p>
      ))}
    </div>
  )
}

// ─── Componente ───────────────────────────────────────────────────────────────
export default function Comuna() {
  // useParams: hook que extrae los parámetros de la URL
  // Si la ruta es /comuna/:cut y la URL es /comuna/1101
  // entonces params.cut === '1101' (siempre string)
  const { cut }  = useParams()
  const navigate = useNavigate()

  // Mostrar estadísticas detalladas o gráficos
  const [verStats, setVerStats] = useState(false)

  // cut viene como string desde la URL, el JSON tiene números → convertir
  const cutNum = parseInt(cut)

  const registros = brechaData.filter(d => d.CUT === cutNum)
  const urbano    = registros.find(d => d.area === 'urbano') || null
  const rural     = registros.find(d => d.area === 'rural')  || null

  // Si no hay datos para ese CUT, mostrar error
  if (!registros.length) {
    return (
      <main className="pt-20 px-6 py-24 max-w-6xl mx-auto">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-8 transition-colors">
          <ArrowLeft size={16} /> Volver al mapa
        </button>
        <p className="text-slate-400">No se encontraron datos para esta comuna.</p>
      </main>
    )
  }

  const nombre  = registros[0].COMUNA
  const region  = registros[0].REGION
  const totalHog = registros.reduce((acc, d) => acc + d.n_hog, 0)
  const totalSin = registros.reduce((acc, d) => acc + (d.n_hog - d.n_internet), 0)
  const pctSin   = (totalSin / totalHog * 100)
  const pctCon   = 100 - pctSin

  // ── Datos para cada gráfico ─────────────────────────────────────────────────

  // 1. Donut: con internet vs sin internet (total comuna)
  const datosDonut = [
    { name: 'Con internet',  value: parseFloat(pctCon.toFixed(1))  },
    { name: 'Sin internet',  value: parseFloat(pctSin.toFixed(1))  },
  ]

  // 2. Barras agrupadas: urbano vs rural
  // Cada barra es un área, el eje X son las métricas
  const datosUrbanoRural = [
    {
      metrica: 'Sin internet',
      Urbano: urbano ? parseFloat(((urbano.n_hog - urbano.n_internet) / urbano.n_hog * 100).toFixed(1)) : null,
      Rural:  rural  ? parseFloat(((rural.n_hog  - rural.n_internet)  / rural.n_hog  * 100).toFixed(1)) : null,
    },
    {
      metrica: 'Fija',
      Urbano: urbano ? urbano.pct_fija     : null,
      Rural:  rural  ? rural.pct_fija      : null,
    },
    {
      metrica: 'Móvil',
      Urbano: urbano ? urbano.pct_movil    : null,
      Rural:  rural  ? rural.pct_movil     : null,
    },
    {
      metrica: 'Satelital',
      Urbano: urbano ? urbano.pct_satelital : null,
      Rural:  rural  ? rural.pct_satelital  : null,
    },
  ]

  // 3. Barras tipos de internet separado por área
  const datosTipos = [
    { tipo: 'Fija',      Urbano: urbano?.pct_fija      ?? 0, Rural: rural?.pct_fija      ?? 0 },
    { tipo: 'Móvil',     Urbano: urbano?.pct_movil     ?? 0, Rural: rural?.pct_movil     ?? 0 },
    { tipo: 'Satelital', Urbano: urbano?.pct_satelital ?? 0, Rural: rural?.pct_satelital ?? 0 },
  ]

  return (
    <main className="pt-20 pb-24">
      <div className="max-w-6xl mx-auto px-6">

        {/* ── Header ───────────────────────────────────────────────────── */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-slate-400 hover:text-white text-sm mt-8 mb-10 transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Volver al mapa
        </button>

        <div className="w-12 h-px bg-sky-500 mb-6" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-2 text-sky-400 text-xs tracking-[0.2em] uppercase mb-2">
              <MapPin size={12} />
              {region}
            </div>
            <h1 className="font-display text-4xl md:text-5xl text-white capitalize">
              {nombre.charAt(0) + nombre.slice(1).toLowerCase()}
            </h1>
          </div>
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <Users size={14} />
            <span>{totalHog.toLocaleString('es-CL')} hogares totales</span>
          </div>
        </div>

        {/* ── KPIs ─────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-800 mb-12">
          {[
            { label: 'Sin internet',  value: pctSin.toFixed(1) + '%',  color: getColor(pctSin), Icon: WifiOff },
            { label: 'Con internet',  value: pctCon.toFixed(1) + '%',  color: '#22c55e',         Icon: Wifi    },
            { label: 'Hogares urbanos', value: urbano ? urbano.n_hog.toLocaleString('es-CL') : '—', color: COLORS.urbano, Icon: Users },
            { label: 'Hogares rurales', value: rural  ? rural.n_hog.toLocaleString('es-CL')  : '—', color: COLORS.rural,  Icon: Users },
          ].map(({ label, value, color, Icon: Ic }) => (
            <div key={label} className="bg-slate-950 p-6">
              <div className="flex items-center gap-2 text-slate-500 text-xs mb-3">
                <Ic size={12} />
                <span className="uppercase tracking-wider">{label}</span>
              </div>
              <p className="text-2xl font-semibold" style={{ color }}>{value}</p>
            </div>
          ))}
        </div>

        {/* ── Toggle gráficos / estadísticas ───────────────────────────── */}
        <div className="flex gap-px bg-slate-800 w-fit mb-10">
          <button
            onClick={() => setVerStats(false)}
            className={`px-5 py-2 text-xs tracking-wider uppercase transition-colors ${
              !verStats ? 'bg-sky-600 text-white' : 'bg-slate-950 text-slate-400 hover:text-white'
            }`}
          >
            Gráficos
          </button>
          <button
            onClick={() => setVerStats(true)}
            className={`px-5 py-2 text-xs tracking-wider uppercase transition-colors ${
              verStats ? 'bg-sky-600 text-white' : 'bg-slate-950 text-slate-400 hover:text-white'
            }`}
          >
            Estadísticas
          </button>
        </div>

        {/* ── GRÁFICOS ─────────────────────────────────────────────────── */}
        {!verStats && (
          <div className="grid md:grid-cols-2 gap-8">

            {/* Donut */}
            <div className="bg-slate-900 border border-slate-800 p-6">
              <p className="text-slate-400 text-xs tracking-[0.2em] uppercase mb-1">Acceso a internet</p>
              <h3 className="text-white font-medium mb-6">Total comuna</h3>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={datosDonut}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}   // innerRadius > 0 hace el donut
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {datosDonut.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={index === 0 ? COLORS.conInternet : COLORS.sinInternet}
                      />
                    ))}
                  </Pie>
                  <ReTooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              {/* Leyenda manual del donut */}
              <div className="flex justify-center gap-6 mt-2">
                {datosDonut.map((entry, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-400">
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: i === 0 ? COLORS.conInternet : COLORS.sinInternet }} />
                    {entry.name}: <span className="text-white font-medium">{entry.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Barras urbano vs rural */}
            <div className="bg-slate-900 border border-slate-800 p-6">
              <p className="text-slate-400 text-xs tracking-[0.2em] uppercase mb-1">Comparativa</p>
              <h3 className="text-white font-medium mb-6">Urbano vs Rural</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={datosUrbanoRural} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="metrica" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} unit="%" domain={[0, 100]} />
                  <ReTooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
                  {urbano && <Bar dataKey="Urbano" fill={COLORS.urbano} radius={[2, 2, 0, 0]} />}
                  {rural  && <Bar dataKey="Rural"  fill={COLORS.rural}  radius={[2, 2, 0, 0]} />}
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Barras tipos de internet */}
            <div className="bg-slate-900 border border-slate-800 p-6 md:col-span-2">
              <p className="text-slate-400 text-xs tracking-[0.2em] uppercase mb-1">Tipo de conexión</p>
              <h3 className="text-white font-medium mb-6">Fija · Móvil · Satelital por área</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={datosTipos} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="tipo" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} unit="%" domain={[0, 100]} />
                  <ReTooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
                  {urbano && <Bar dataKey="Urbano" fill={COLORS.urbano} radius={[2, 2, 0, 0]} />}
                  {rural  && <Bar dataKey="Rural"  fill={COLORS.rural}  radius={[2, 2, 0, 0]} />}
                </BarChart>
              </ResponsiveContainer>
            </div>

          </div>
        )}

        {/* ── ESTADÍSTICAS DETALLADAS ───────────────────────────────────── */}
        {verStats && (
          <div className="grid md:grid-cols-2 gap-8">
            {[urbano && { datos: urbano, label: 'Urbano', color: COLORS.urbano },
              rural  && { datos: rural,  label: 'Rural',  color: COLORS.rural  }
            ].filter(Boolean).map(({ datos, label, color }) => {
              const sinPct = ((datos.n_hog - datos.n_internet) / datos.n_hog * 100)
              return (
                <div key={label} className="bg-slate-900 border border-slate-800 p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
                    <p className="text-xs tracking-[0.2em] uppercase" style={{ color }}>{label}</p>
                    <span className="text-slate-600 text-xs ml-auto">{datos.n_hog.toLocaleString('es-CL')} hogares</span>
                  </div>
                  {[
                    { label: 'Sin internet',    value: sinPct,            color: getColor(sinPct) },
                    { label: 'Con internet',     value: 100 - sinPct,     color: '#22c55e'        },
                    { label: 'Internet fija',    value: datos.pct_fija,   color: COLORS.fija      },
                    { label: 'Internet móvil',   value: datos.pct_movil,  color: COLORS.movil     },
                    { label: 'Satelital',        value: datos.pct_satelital, color: COLORS.satelital },
                  ].map(({ label: l, value, color: c }) => (
                    <div key={l} className="mb-4">
                      <div className="flex justify-between text-xs text-slate-400 mb-1">
                        <span>{l}</span>
                        <span style={{ color: c }} className="font-semibold">{value.toFixed(1)}%</span>
                      </div>
                      <div className="h-1.5 bg-slate-800 rounded-full">
                        <div
                          className="h-1.5 rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(value, 100)}%`, background: c }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )
            })}
          </div>
        )}

      </div>
    </main>
  )
}