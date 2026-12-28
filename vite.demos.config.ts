import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {resolve} from 'node:path';

export default defineConfig({
  plugins: [react()],
  define: {'process.env.NODE_ENV': JSON.stringify('production')},
  build: {
    outDir: 'dist/ejemplos/assets',
    emptyOutDir: false,
    cssCodeSplit: false,
    lib: {
      entry: resolve(import.meta.dirname, 'src/demos/main.tsx'),
      name: 'FyramirezDemos',
      formats: ['iife'],
      fileName: () => 'landing-react.js',
      cssFileName: 'landing-react',
    },
  },
});
