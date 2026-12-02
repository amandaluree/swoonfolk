// Bundles the avatar generator and fonts into the repo so the game works
// offline (needed for the app stores) and never calls an outside server.
//   npm run vendor   -> vendor/avatars.js + fonts/*.woff2
import { build } from 'esbuild';
import { mkdirSync, copyFileSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
mkdirSync(join(root, 'vendor'), { recursive: true });
mkdirSync(join(root, 'fonts'), { recursive: true });

// 1) DiceBear "Avataaars" (by Pablo Stanley, free for commercial use), bundled.
//    window.SwoonAvatar(params) takes the same params as the DiceBear HTTP API
//    (strings, e.g. top=shortFlat, topProbability=100) and returns a data: URI.
const entry = join(root, 'scripts', '.avatar-entry.mjs');
writeFileSync(entry, `
import { createAvatar } from '@dicebear/core';
import { avataaars } from '@dicebear/collection';
const ARRAYS = ['top','hairColor','skinColor','facialHair','facialHairColor','accessories','accessoriesColor','clothing','clothesColor','clothingGraphic','eyes','eyebrows','mouth','hatColor'];
const NUMBERS = ['topProbability','facialHairProbability','accessoriesProbability'];
const cache = new Map();
window.SwoonAvatar = function (params) {
  const key = JSON.stringify(params);
  if (cache.has(key)) return cache.get(key);
  const o = {};
  for (const [k, v] of Object.entries(params)) {
    if (ARRAYS.includes(k)) o[k] = [String(v)];
    else if (NUMBERS.includes(k)) o[k] = Number(v);
    else o[k] = v;
  }
  const uri = createAvatar(avataaars, o).toDataUri();
  cache.set(key, uri);
  return uri;
};
`);
await build({ entryPoints: [entry], bundle: true, minify: true, format: 'iife', target: 'es2019',
  outfile: join(root, 'vendor', 'avatars.js'), banner: { js: '/* DiceBear Avataaars bundle. Avataaars by Pablo Stanley (avataaars.com), free for personal and commercial use. DiceBear (MIT). */' } });
rmSync(entry);

// 2) Nunito font (SIL Open Font License), latin subset
for (const w of [400, 600, 700, 800, 900]) {
  copyFileSync(join(root, 'node_modules', '@fontsource', 'nunito', 'files', `nunito-latin-${w}-normal.woff2`), join(root, 'fonts', `nunito-${w}.woff2`));
}
console.log('vendor: avatars.js + fonts written');
