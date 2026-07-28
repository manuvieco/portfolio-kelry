import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Mantém os caminhos dos arquivos compatíveis com hospedagens em subpastas.
  base: './',
})
