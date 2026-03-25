import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: '/territorio-digital/' debe coincidir EXACTAMENTE con el nombre de tu repositorio en GitHub
// Si tu repo se llama "mi-consultora", cambia esto a '/mi-consultora/'
export default defineConfig({
  plugins: [react()],
  base: '/territorio-digital/',
})
