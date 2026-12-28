import {cp, mkdir, readdir, access} from 'node:fs/promises';
import {resolve, basename} from 'node:path';

const root = process.cwd();
const output = resolve(root, 'dist');
const excluded = new Set([
  '.agents', '.git', '.github', '.hallmark', 'dist', 'node_modules', 'scripts', 'work',
  'src', 'work', 'package.json', 'package-lock.json', 'vite.config.ts',
  'tsconfig.json', 'AGENTS.md', 'GEMINI.md', 'base.css', 'tokens.css',
  'astryx-themes.js', 'skills-lock.json', 'DESIGN-CREDITS.md', 'index.html',
]);

await mkdir(output, {recursive: true});
try {
  await access(resolve(root, 'public'));
  await cp(resolve(root, 'public'), output, {recursive: true});
} catch {}
for (const entry of await readdir(root, {withFileTypes: true})) {
  if (excluded.has(entry.name)) continue;
  if (entry.isDirectory() && !['activacion', 'activacion-licencias', 'assets', 'ejemplos', 'portfolio-assets'].includes(entry.name)) continue;
  if (entry.isFile() && !/\.(?:html|css|js|mjs|png|jpe?g|webp|svg|ico|xml|txt)$|^CNAME$/.test(entry.name)) continue;
  const source = resolve(root, entry.name);
  if (entry.name === 'ejemplos') {
    await mkdir(resolve(output, 'ejemplos'), {recursive: true});
    for (const item of await readdir(source, {withFileTypes: true})) {
      if (item.isFile() && /\.html?$/.test(item.name)) await cp(resolve(source, item.name), resolve(output, 'ejemplos', item.name));
      if (item.isDirectory() && item.name !== 'assets') await cp(resolve(source, item.name), resolve(output, 'ejemplos', item.name), {recursive: true});
      if (item.name === 'assets') {
        const target = resolve(output, 'ejemplos', 'assets');
        await mkdir(target, {recursive: true});
        for (const asset of await readdir(resolve(source, 'assets'), {withFileTypes: true})) {
          if (!asset.isFile() || !/\.(?:png|jpe?g|webp|svg|js|css)$/.test(asset.name)) continue;
          await cp(resolve(source, 'assets', asset.name), resolve(target, asset.name));
        }
      }
    }
    continue;
  }
  if (entry.name === 'portfolio-assets') {
    const target = resolve(output, 'portfolio-assets');
    await mkdir(target, {recursive: true});
    for (const asset of await readdir(source, {withFileTypes: true})) {
      if (asset.isFile() && /^(?:demo-(?:bodega|veterinaria|hotel)\.png|bocchi2\.webp)$/.test(asset.name)) {
        await cp(resolve(source, asset.name), resolve(target, asset.name));
      }
      if (asset.isDirectory() && asset.name === 'logos') {
        await cp(resolve(source, 'logos'), resolve(target, 'logos'), {recursive: true});
      }
    }
    continue;
  }
  await cp(source, resolve(output, basename(source)), {recursive: true});
}
