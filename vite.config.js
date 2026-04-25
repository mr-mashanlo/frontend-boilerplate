import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';

export default defineConfig( {
  base: './',
  build: {
    rolldownOptions: {
      input: {
        index: resolve( import.meta.dirname, 'index.html' ),
        about: resolve( import.meta.dirname, 'about.html' )
      }
    }
  },
  plugins: [
    ViteImageOptimizer( {
      png: { quality: 80 },
      jpeg: { quality: 80 },
      jpg: { quality: 80 },
      webp: { quality: 80 }
    } )
  ]
} );