import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from 'tailwindcss'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  server: {
    host: '0.0.0.0', // biar bisa diakses dari device lain di LAN
    port: 5050,
    strictPort: true,
    proxy: {
      // semua request ke /api diarahkan ke backend
      '/api': {
        target: 'http://localhost:2000', // alamat BE lu
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '/api'),
      },
    },
  },
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      vue: 'vue/dist/vue.esm-bundler.js', // alias Vue
    },
  },
})
