import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' permite servir el build desde una subcarpeta de MAMP
// (http://localhost:8888/espacio_moreno/dist/)
export default defineConfig({
  plugins: [react()],
  base: './',
})
