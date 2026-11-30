import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync, copyFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const web = fileURLToPath(new URL('../', import.meta.url));
const brand = join(web, 'public', 'brand');
const mark = readFileSync(join(brand, 'auleno-mark.svg'), 'utf8');
const shapes = mark.slice(mark.indexOf('\n') + 1, mark.lastIndexOf('</svg>')).trimEnd();
const reversed = shapes.replace('#30483C', '#F7F6F2');
const tile = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
  <rect x="8" y="8" width="240" height="240" rx="52" fill="#30483C"/>
  <g transform="translate(41.6 50.4) scale(1.35)">
${reversed}
  </g>
</svg>
`;
const iconSource = join(brand, 'auleno-icon.svg');
writeFileSync(iconSource, tile);
writeFileSync(join(brand, 'auleno-mark-reversed.svg'), mark.replace('#30483C', '#F7F6F2'));

const temporary = mkdtempSync(join(tmpdir(), 'auleno-icons-'));
try {
  const cli = join(web, 'node_modules', '@tauri-apps', 'cli', 'tauri.js');
  if (!existsSync(cli)) throw new Error('Run npm ci in web before generating icons.');
  execFileSync(process.execPath, [cli, 'icon', iconSource, '--output', temporary], { cwd: web, stdio: 'inherit' });
  for (const name of ['icon.png', 'icon.ico', 'icon.icns']) {
    copyFileSync(join(temporary, name), join(web, 'src-tauri', 'icons', name));
  }
  execFileSync(process.execPath, [cli, 'icon', iconSource, '--output', temporary, '--png', '180'],
    { cwd: web, stdio: 'inherit' });
  copyFileSync(join(temporary, '180x180.png'), join(brand, 'apple-touch-icon.png'));
} finally {
  rmSync(temporary, { recursive: true, force: true });
}
