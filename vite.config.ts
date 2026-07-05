import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  // Served from https://jonathanbarrett92.github.io/firetail-landing/
  base: '/firetail-landing/',
  plugins: [react(), tailwindcss()],
});
