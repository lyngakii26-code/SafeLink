import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';

// Prototype 3 reuses the final prototype from ../website/src/prototype without changing it.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { dedupe: ['react', 'react-dom', 'lucide-react'] },
  server: { port: 5180, fs: { allow: [resolve(__dirname, '..')] } },
  build: {
    rollupOptions: {
      input: {
        journey: resolve(__dirname, 'index.html'),
        prototype1: resolve(__dirname, 'prototype-1/index.html'),
        prototype2: resolve(__dirname, 'prototype-2/index.html'),
        prototype3: resolve(__dirname, 'prototype-3/index.html'),
      },
    },
  },
});
