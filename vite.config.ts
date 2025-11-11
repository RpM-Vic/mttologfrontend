import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  server: {
    host:'0.0.0.0',
    proxy: {
      '/api': {
        target: 'http://localhost:4000', // Your backend server
        changeOrigin: true, // Recommended for virtual hosts
      },
    },
  },
  build: {
    outDir: '../backend2Node/public', // Relative to frontend folder
    emptyOutDir: true, // Optional: Clears the directory before building
  },
})
