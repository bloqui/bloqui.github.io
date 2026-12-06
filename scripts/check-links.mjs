// Revisa que cada enlace y recurso interno de dist/ apunte a un archivo que existe.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const pages = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (extname(p) === '.html') pages.push(p);
  }
})(dist);

const resolve = (url) => {
  const path = decodeURI(url.split(/[?#]/)[0]);
  const file = join(dist, path);
  return existsSync(file) && statSync(file).isFile() ? file : existsSync(join(file, 'index.html'));
};

let broken = 0;
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, url] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(url)) continue;
    if (url.startsWith('#')) {
      if (url.length > 1 && !ids.has(url.slice(1))) {
        console.error(`✗ ${page.replace(dist, '')}: ancla ${url} no existe`);
        broken++;
      }
      continue;
    }
    if (url.startsWith('/') && !resolve(url)) {
      console.error(`✗ ${page.replace(dist, '')}: ${url} no existe`);
      broken++;
    }
  }
}
if (broken) process.exit(1);
console.log(`✓ ${pages.length} páginas sin enlaces internos rotos`);
