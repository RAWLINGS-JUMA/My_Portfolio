import { defineConfig } from 'vite';
import { env } from 'node:process';

// GitHub Pages serves the site from /My_Portfolio/, while Vercel
// serves it from the domain root. VITE_BASE can override either.
const base = env.VITE_BASE || (env.VERCEL ? '/' : '/My_Portfolio/');

export default defineConfig({
  base,
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
