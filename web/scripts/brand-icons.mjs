import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const [kit] = process.argv.slice(2);
if (!kit) throw new Error('Pass the directory containing the extracted Auleno Design Kit.');
const assets = resolve(kit, 'assets');
const web = fileURLToPath(new URL('../', import.meta.url));

for (const [source, destination] of [
  ['logos/symbol-light.svg', 'public/brand/auleno-mark.svg'],
  ['logos/symbol-dark.svg', 'public/brand/auleno-mark-reversed.svg'],
  ['icons/app-icon.svg', 'public/brand/auleno-icon.svg'],
  ['icons/favicon.ico', 'public/brand/favicon.ico'],
  ['icons/apple-touch-icon.png', 'public/brand/apple-touch-icon.png'],
  ['icons/icon-192.png', 'public/brand/icon-192.png'],
  ['icons/icon-512.png', 'public/brand/icon-512.png'],
  ['icons/maskable-192.png', 'public/brand/maskable-192.png'],
  ['icons/maskable-512.png', 'public/brand/maskable-512.png'],
  ['icons/auleno.ico', 'src-tauri/icons/icon.ico'],
  ['icons/auleno.icns', 'src-tauri/icons/icon.icns'],
  ['icons/icon-512.png', 'src-tauri/icons/icon.png'],
]) {
  copyFileSync(resolve(assets, source), resolve(web, destination));
}
