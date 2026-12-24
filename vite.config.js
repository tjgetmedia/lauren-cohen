import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is built into docs/, which GitHub Pages serves.
// docs/stories.txt and docs/portrait.jpg are edited there directly, so a build must never replace them.
export default defineConfig({
  base: './',
  publicDir: 'docs',
  plugins: [react()],
  build: {
    outDir: 'docs',
    emptyOutDir: false,
    copyPublicDir: false,
    rollupOptions: {
      output: { entryFileNames: 'assets/site.js', assetFileNames: 'assets/[name][extname]' },
    },
  },
});
