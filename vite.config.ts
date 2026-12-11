import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
  // GitHub Pages (user site at the domain root) serves the SPA as plain
  // static files; the Cloudflare plugin is only needed for the local dev
  // server and the Sites deploy, so skip it for the Pages build.
  plugins: [react(), tailwindcss(), ...(mode === 'pages' ? [] : [cloudflare()])],
  server: { port: 5173, strictPort: false },
}))
