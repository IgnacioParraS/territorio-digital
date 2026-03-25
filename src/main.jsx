import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// createRoot: API moderna de React 18 para montar la app
// StrictMode: activa advertencias adicionales en desarrollo (no afecta producción)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
