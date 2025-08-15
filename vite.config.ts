import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    hmr: {
      host: 'localhost'
    },
    allowedHosts: [
      'localhost',
      '127.0.0.1',
      '.e2b.dev',
      '5173-iwykuugl8arl2kh45vu24-6532622b.e2b.dev'
    ]
  }
})
