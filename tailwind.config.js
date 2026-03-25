/** @type {import('tailwindcss').Config} */
export default {
  // content: le dice a Tailwind qué archivos escanear
  // Si una clase no aparece en estos archivos, Tailwind la elimina del CSS final
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Aquí puedes agregar colores, fuentes o tamaños personalizados
      fontFamily: {
        sans: ['Sora', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      colors: {
        slate: {
          950: '#0a0f1e',
        }
      }
    },
  },
  plugins: [],
}
