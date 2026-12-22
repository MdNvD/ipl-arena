import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
// @ts-expect-error local ESM Vite middleware plugin
import { matchDetailApiPlugin } from './matchDetailPlugin.mjs';

export default defineConfig({
  plugins: [react(), tailwindcss(), matchDetailApiPlugin()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  server: {
    port: 5173,
    open: false,
    proxy: {
      '/api/auth': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
});
