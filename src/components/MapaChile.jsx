import { useEffect, useState, useRef } from 'react'
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet'
import { Sun, Moon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import brechaData from '../data/brecha_comunal.json'

const TILES = {
  oscuro: {
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
    label: 'Modo claro',
    Icon: Sun,
  },
  claro: {
    url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
    label: 'Modo oscuro',
    Icon: Moon,
  },
}

function getColor(pct) {
  if (pct === null || pct === undefined) return '#64748b'
  if (pct >= 30) return '#ef4444'
  if (pct >= 20) return '#f97316'
  if (pct >= 10) return '#eab308'
  if (pct >= 5)  return '#84cc16'
  return '#22c55e'
}

function getPctTotal(cut) {
  const registros = brechaData.filter(d => d.CUT === cut)
  if (!registros.length) return null
  const totalHog = registros.reduce((acc, d) => acc + d.n_hog, 0)
  const totalSin = registros.reduce((acc, d) => acc + (d.n_hog - d.n_internet), 0)
  return (totalSin / totalHog * 100)
}

export default function MapaChile() {
  const [geoData, setGeoData]       = useState(null)
  const [modoOscuro, setModoOscuro] = useState(true)

  // tooltip: guarda { nombre, pct, x, y } del polígono bajo el mouse
  // null = no hay hover activo
  const [tooltip, setTooltip] = useState(null)

  // useNavigate: hook de React Router para navegar por código
  // navigate('/comuna/1101') es equivalente a clickear un <Link to="/comuna/1101">
  const navigate = useNavigate()

  const tileActivo = modoOscuro ? TILES.oscuro : TILES.claro
  const { Icon }   = tileActivo

  useEffect(() => {
    const url = `${import.meta.env.BASE_URL}comunas-chile.geojson`
    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then(data => setGeoData(data))
      .catch(err => console.error('Error cargando GeoJSON:', err.message))
  }, [])

  function style(feature) {
    const cut = feature.properties.cod_comuna
    const pct = getPctTotal(cut)
    return {
      fillColor:   getColor(pct),
      fillOpacity: 0.7,
      color:       modoOscuro ? '#0f172a' : '#ffffff',
      weight:      0.5,
    }
  }

  function onEachFeature(feature, layer) {
    const cut    = feature.properties.cod_comuna
    const nombre = feature.properties.Comuna
    const pct    = getPctTotal(cut)

    layer.on({
      // mouseover: muestra el tooltip con nombre y pct
      // e.originalEvent tiene las coordenadas del mouse en la pantalla
      mouseover: (e) => {
        layer.setStyle({ weight: 2, color: '#38bdf8' })
        layer.bringToFront()
        setTooltip({
          nombre,
          pct,
          x: e.originalEvent.clientX,
          y: e.originalEvent.clientY,
        })
      },
      // mousemove: actualiza la posición del tooltip mientras se mueve el mouse
      mousemove: (e) => {
        setTooltip(prev => prev ? {
          ...prev,
          x: e.originalEvent.clientX,
          y: e.originalEvent.clientY,
        } : null)
      },
      mouseout: () => {
        layer.setStyle({ weight: 0.5, color: modoOscuro ? '#0f172a' : '#ffffff' })
        setTooltip(null)
      },
      // click: navega a la página de detalle de la comuna
      click: () => {
        navigate(`/comuna/${cut}`)
      },
    })
  }

  return (
    <div style={{ height: '700px', width: '100%', position: 'relative' }}>

      {/* Botón modo claro/oscuro */}
      <button
        onClick={() => setModoOscuro(prev => !prev)}
        style={{ zIndex: 1000 }}
        className="absolute top-3 right-3 flex items-center gap-2 px-3 py-2 text-xs font-medium tracking-wide bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 transition-all duration-200 backdrop-blur-sm"
      >
        <Icon size={14} strokeWidth={1.5} />
        <span>{tileActivo.label}</span>
      </button>

      {/* Leyenda */}
      <div
        style={{ zIndex: 1000 }}
        className="absolute bottom-6 left-3 bg-slate-900/90 border border-slate-700 px-3 py-3 backdrop-blur-sm text-xs text-slate-400"
      >
        <p className="text-slate-300 font-medium mb-2 tracking-wide uppercase" style={{ fontSize: '10px' }}>
          % sin internet
        </p>
        {[
          { color: '#22c55e', label: 'Menos de 5%' },
          { color: '#84cc16', label: '5% – 10%'    },
          { color: '#eab308', label: '10% – 20%'   },
          { color: '#f97316', label: '20% – 30%'   },
          { color: '#ef4444', label: 'Más de 30%'  },
          { color: '#64748b', label: 'Sin datos'    },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-2 mb-1">
            <div style={{ width: 10, height: 10, borderRadius: 2, background: color, flexShrink: 0 }} />
            <span>{label}</span>
          </div>
        ))}
      </div>

      {/* Tooltip flotante — sigue al mouse
          pointer-events: none para que no interfiera con los eventos del mapa
          fixed: relativo a la ventana, no al div padre */}
      {tooltip && (
        <div
          style={{
            position: 'fixed',
            left:     tooltip.x + 14,
            top:      tooltip.y - 10,
            zIndex:   2000,
            pointerEvents: 'none',
          }}
          className="bg-slate-900/95 border border-slate-700 px-3 py-2 backdrop-blur-sm"
        >
          <p className="text-white text-sm font-medium">{tooltip.nombre}</p>
          <p style={{ color: getColor(tooltip.pct) }} className="text-xs font-semibold">
            {tooltip.pct !== null ? tooltip.pct.toFixed(1) + '% sin internet' : 'Sin datos'}
          </p>
          <p className="text-slate-500 text-xs mt-1">Click para ver detalle →</p>
        </div>
      )}

      <MapContainer
        center={[-37.5, -71.5]}
        zoom={5}
        minZoom={4}
        maxZoom={12}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          key={tileActivo.url}
          url={tileActivo.url}
          attribution={tileActivo.attribution}
        />
        {geoData && (
          <GeoJSON
            key={JSON.stringify(geoData) + modoOscuro}
            data={geoData}
            style={style}
            onEachFeature={onEachFeature}
          />
        )}
      </MapContainer>
    </div>
  )
}