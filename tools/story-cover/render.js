// Uso: node render.js "Título" "Subtítulo" "#tag1 #tag2" salida.png
// Requiere playwright (npm i playwright) y Chromium.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
(async () => {
  const [title, sub, tags, out] = process.argv.slice(2);
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const html = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8')
    .replace('{{TITLE}}', esc(title)).replace('{{SUB}}', esc(sub)).replace('{{TAGS}}', esc(tags));
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(html);
  await p.screenshot({ path: out });
  await b.close();
})();
