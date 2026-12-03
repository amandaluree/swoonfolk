// Copies the web game into www/ for the iOS / Android app (Capacitor).
//   npm run build   (npm run sync also copies it into the native projects)
// heat-pack.js is a future add-on and is deliberately left out.
//
//   --test-store  (npm run sync:test) puts the RevenueCat Test Store key from the local,
//   git-ignored .rc-test-key file into www/ so purchases can be tried without Apple or
//   Google. Only for local debug builds: it refuses to run on CI (Codemagic), so a store
//   build can never carry the test key.
import { rmSync, mkdirSync, cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const out = join(root, 'www');
const FILES = ['index.html', 'style.css', 'native.js', 'data.js', 'stories.js', 'cast-chat-a.js', 'cast-chat-b.js', 'addons.js', 'monster-pack.js', 'date-pack.js', 'dark-pack.js', 'court-pack-a.js', 'court-pack-b.js', 'games-pack.js', 'games-pack.css', 'special-dates.js', 'bonus-a.js', 'bonus-b.js', 'bonus-packs.js', 'app.js', 'favicon.png', 'apple-touch-icon.png'];
const DIRS = ['vendor', 'fonts', 'banners'];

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
if (process.argv.includes('--test-store')) {
  if (process.env.CI) throw new Error('--test-store is for local test builds only, not CI');
  const keyFile = join(root, '.rc-test-key');
  if (!existsSync(keyFile)) throw new Error('missing .rc-test-key (paste the RevenueCat Test Store key into it)');
  const key = readFileSync(keyFile, 'utf8').trim();
  if (!/^test_\w+$/.test(key)) throw new Error('.rc-test-key should hold a Test Store key (starts with test_)');
  const page = join(out, 'index.html');
  const inject = `<script>window.SWOON_RC_KEYS = { ios: ${JSON.stringify(key)}, android: ${JSON.stringify(key)} }; window.SWOON_TEST_STORE = true;</script>\n  `;
  writeFileSync(page, readFileSync(page, 'utf8').replace('<script src="native.js">', inject + '<script src="native.js">'));
  console.log('build: TEST STORE key added (local test build, do not upload this one)');
}
console.log('build: www/ ready (' + (FILES.length + DIRS.length) + ' entries)');
