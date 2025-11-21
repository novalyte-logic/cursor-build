import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  preview: {
    port: 8080,
    host: true,
  },
  server: {
    port: 5173,
    host: true,
  },
});