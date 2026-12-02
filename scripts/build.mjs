// Copies the web game into www/ for the iOS / Android app (Capacitor).
//   npm run build   (npm run sync also copies it into the native projects)
// heat-pack.js is a future add-on and is deliberately left out.
import { rmSync, mkdirSync, cpSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const out = join(root, 'www');
const FILES = ['index.html', 'style.css', 'native.js', 'data.js', 'stories.js', 'monster-pack.js', 'date-pack.js', 'dark-pack.js', 'games-pack.js', 'games-pack.css', 'special-dates.js', 'bonus-a.js', 'bonus-b.js', 'bonus-packs.js', 'app.js'];
const DIRS = ['vendor', 'fonts'];

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const f of FILES) {
  if (!existsSync(join(root, f))) throw new Error('missing ' + f);
  cpSync(join(root, f), join(out, f));
}
for (const d of DIRS) {
  if (!existsSync(join(root, d))) throw new Error('missing ' + d + '/ (run npm run vendor)');
  cpSync(join(root, d), join(out, d), { recursive: true });
}
console.log('build: www/ ready (' + (FILES.length + DIRS.length) + ' entries)');
