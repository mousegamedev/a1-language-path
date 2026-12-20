// Turns a Vite build into one self-contained index.html (no external file loads),
// which is what sandboxed hosts such as Claude artifacts handle most reliably.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2] ?? 'dist-artifact';
let html = readFileSync(join(dir, 'index.html'), 'utf8');

html = html.replace(/<link rel="stylesheet"[^>]*href="\.?\/?([^"]+\.css)"[^>]*>/g, (_, href) => {
  const css = readFileSync(join(dir, href), 'utf8');
  return `<style>\n${css}\n</style>`;
});
html = html.replace(/<script type="module"[^>]*src="\.?\/?([^"]+\.js)"[^>]*><\/script>/g, (_, src) => {
  const js = readFileSync(join(dir, src), 'utf8').replace(/<\/script/gi, '<\\/script');
  return '';
}).replace('</body>', () => {
  const m = readFileSync(join(dir, 'index.html'), 'utf8').match(/src="\.?\/?([^"]+\.js)"/);
  const js = readFileSync(join(dir, m[1]), 'utf8').replace(/<\/script/gi, '<\\/script');
  return `<script type="module">\n${js}\n</script>\n</body>`;
});
writeFileSync(join(dir, 'app.html'), html);
console.log('wrote', join(dir, 'app.html'), (html.length / 1024).toFixed(0) + ' KB');
