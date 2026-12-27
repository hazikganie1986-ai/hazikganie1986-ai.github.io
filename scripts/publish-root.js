'use strict';
/** Copies the generated dist/ site into the repository root for legacy GitHub Pages (main /). */
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const dirs = ['games', 'categories', 'static'];
const files = ['index.html', '404.html', 'sitemap.xml', 'robots.txt', 'theme.css', '.nojekyll'];

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    const dest = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(src, dest);
    else fs.copyFileSync(src, dest);
  }
}

if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('dist/index.html is missing. Run npm run build first.');
  process.exit(1);
}
for (const dir of dirs) {
  fs.rmSync(path.join(root, dir), { recursive: true, force: true });
  copyDir(path.join(dist, dir), path.join(root, dir));
}
for (const file of files) fs.copyFileSync(path.join(dist, file), path.join(root, file));
console.log('Published dist/ into repository root for GitHub Pages.');
