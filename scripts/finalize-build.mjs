import { rename, mkdir, cp, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

await rename('dist/app.html', 'dist/index.html');
if (process.argv.includes('--snapshot')) {
  // Keep a ready-to-serve root for GitHub Pages installations using the main branch.
  await mkdir('assets', { recursive: true });
  await cp('dist/assets', 'assets', { recursive: true });
  const html = (await readFile('dist/index.html', 'utf8'))
    .replace(/\.\/assets\/icon-[^"']+\.png/g, './image/icon.png');
  await writeFile('index.html', html);
  await writeFile('.nojekyll', '');
}
