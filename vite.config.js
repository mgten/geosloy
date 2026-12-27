import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  // A deferred script lets the source page run without a server.
  // During the build, Vite processes the script as a module.
  plugins: [{
    name: 'bundle-local-script',
    apply: 'build',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace(/<script src="((?:\.\.\/)?app\.js)" defer>/, '<script type="module" src="$1">');
      }
    }
  }],
  build: {
    outDir: 'dist',
    rolldownOptions: { input: ['index.html', 'ru/index.html'] },
    assetsInlineLimit: 0,
    minify: true,
    cssMinify: true
  }
});
