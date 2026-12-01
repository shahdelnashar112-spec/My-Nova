import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ command }) => ({
  plugins: [react()],

  base: command === 'build' ? '/nova-marketplace/' : '/',

  server: {
    host: true,
    port: 5173,
    strictPort: true,
    allowedHosts: ['nova-marketplace.local'],
  },
}))