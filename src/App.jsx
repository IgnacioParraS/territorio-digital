import { HashRouter, Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './pages/Home'
import Nosotros from './pages/Nosotros'
import Equipo from './pages/Equipo'
import Comuna from './pages/Comuna'

export default function App() {
  return (
    <HashRouter>
      <div className="bg-slate-950 text-slate-100 font-sans min-h-screen">
        <Nav />
        <Routes>
          <Route path="/"              element={<Home />} />
          <Route path="/nosotros"      element={<Nosotros />} />
          <Route path="/equipo"        element={<Equipo />} />
          <Route path="/comuna/:cut"   element={<Comuna />} />
        </Routes>
      </div>
    </HashRouter>
  )
}