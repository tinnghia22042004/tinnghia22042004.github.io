import { defineConfig } from 'vite'

// Trang là một file index.html tĩnh; ảnh, video, CV nằm trong public/.
export default defineConfig({
  server: { port: 5173, strictPort: false },
})
