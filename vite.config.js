import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  // В исходном HTML обычный defer позволяет открывать сайт без сервера.
  // Во время сборки Vite обрабатывает тот же файл как модуль.
  plugins: [{
    name: 'bundle-local-script',
    apply: 'build',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace('<script src="app.js" defer>', '<script type="module" src="./app.js">');
      }
    }
  }],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
    minify: true,
    cssMinify: true
  }
});
