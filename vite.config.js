import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves this project below /DR.STEFFY_CLINIC/.
  base: process.env.GITHUB_ACTIONS ? '/DR.STEFFY_CLINIC/' : '/',
})
