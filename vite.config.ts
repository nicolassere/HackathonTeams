import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './',
   build: {
    outDir: 'dist/', // <- aquí generamos la build directo dentro de la subcarpeta
    emptyOutDir: true, // limpia antes de build
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
   define: {
    'process.env.NODE_ENV': JSON.stringify('production')
  }
});