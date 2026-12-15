import { rename, mkdir, cp, readFile, writeFile, access } from 'node:fs/promises';
await rename('dist/app.html','dist/index.html');
try {
  await access('image/moves');
  await cp('image/moves','dist/image/moves',{recursive:true});
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
await mkdir('dist/engine',{recursive:true});
for(const f of ['stockfish-19-lite-single.js','stockfish-19-lite-single.wasm'])
  await cp('node_modules/stockfish/bin/'+f,'dist/engine/'+f);
await cp('node_modules/stockfish/Copying.txt','dist/engine/COPYING.txt');
await writeFile('dist/engine/SOURCE.txt','Stockfish 19 lite single-threaded, npm stockfish@19.0.2\nhttps://github.com/official-stockfish/Stockfish\nhttps://github.com/nmrugg/stockfish.js\n');
if(process.argv.includes('--snapshot')) {
  await mkdir('assets',{recursive:true});
  await cp('dist/assets','assets',{recursive:true});
  await cp('dist/engine','engine',{recursive:true});
  const html=(await readFile('dist/index.html','utf8')).replace(/\.\/assets\/icon-[^"']+\.png/g,'./image/icon.png');
  await writeFile('index.html',html); await writeFile('.nojekyll','');
}
