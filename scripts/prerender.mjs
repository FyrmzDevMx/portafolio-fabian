import {readFileSync, rmSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {render} from '../dist-ssr/entry-server.js';

const distIndexPath = resolve('dist/index.html');
const html = readFileSync(distIndexPath, 'utf8');
const marker = '<div id="root"></div>';

if (!html.includes(marker)) {
  throw new Error(`No se encontró ${marker} en dist/index.html`);
}

const appHtml = render();
if (!appHtml || !appHtml.includes('<h1')) {
  throw new Error('El prerender no generó el HTML esperado');
}

const nextHtml = html.replace(marker, `<div id="root">${appHtml}</div>`);
writeFileSync(distIndexPath, nextHtml, 'utf8');
rmSync(resolve('dist-ssr'), {recursive: true, force: true});

console.log(`Prerender completado (${appHtml.length} caracteres en #root).`);
