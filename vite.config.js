import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Relative asset paths, so the build works at a domain root or in a subfolder.
  base: './',
  plugins: [react(), tailwindcss()],
  test: { environment: 'jsdom' },
});
