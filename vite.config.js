import { defineConfig } from 'vite'
import svgr from 'vite-plugin-svgr'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react(), svgr()],
  server: {
    allowedHosts: [
      '36157335c3d5.ngrok-free.app', 
    ],
    host: true,
  },
})
