import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/* Everything the opening needs is named in the page itself, so the browser fetches it at once instead of file after file. */
const preloadOpening = {
  name: 'preload-opening',
  transformIndexHtml: {
    order: 'post',
    handler(html, { bundle }) {
      if (!bundle) return html;
      const scripts = [...readFileSync(new URL('./src/page/index.jsx', import.meta.url), 'utf8').matchAll(/src: '([^']+)'/g)].map(m => `<link rel="preload" as="script" href="${m[1]}">`);
      const chunks = Object.keys(bundle).filter(f => /assets\/(engine|three\.module)-.*\.js$/.test(f)).map(f => `<link rel="modulepreload" crossorigin href="/ronna-web/${f}">`);
      return html.replace('<title>', [...chunks, ...scripts].join('\n') + '\n<title>');
    }
  }
};

/* The loader stands in the page itself: it must not wait for another file. */
const bootInline = { name: 'boot-inline', transformIndexHtml: { order: 'pre', handler: html => html.replace('<!--boot-->', () => '<script>' + readFileSync(new URL('./src/page/boot.js', import.meta.url), 'utf8') + '</script>') } };

export default defineConfig({ base: '/ronna-web/', plugins: [react(), bootInline, preloadOpening], build: { chunkSizeWarningLimit: 900 } });
