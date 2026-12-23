import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
const at = p => resolve(import.meta.dirname, p);
export default defineConfig({
  base: '/ronna-web/galaktika-signal-2/',
  plugins: [react()],
  build: { chunkSizeWarningLimit: 900, rollupOptions: { input: { bosh: at('index.html'), batafsil: at('batafsil/index.html') } } }
});
