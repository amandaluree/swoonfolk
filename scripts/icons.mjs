// Turns the icon artwork (resources/icon-source.webp, the "S" ticket) into the PNGs
// @capacitor/assets expects, then generates every iOS / Android icon and splash size,
// plus the website's favicon and home-screen icon.
//   npm run icons
import sharp from 'sharp';
import { join } from 'node:path';
import { execSync } from 'node:child_process';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const res = join(root, 'resources');
const src = join(res, 'icon-source.webp');
const BG = '#42012e'; // the artwork's plum background
const art = size => sharp(src).resize(size, size).flatten({ background: BG });

// iOS / store icon: the full artwork, no transparency (Apple rejects alpha)
await art(1024).png().toFile(join(res, 'icon-only.png'));
// Android adaptive icon: the ticket shrunk into the safe zone (launchers crop the outer third),
// on a plain plum background so the seams never show
const inner = await art(700).png().toBuffer();
await sharp({ create: { width: 1024, height: 1024, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: inner, gravity: 'center' }]).png().toFile(join(res, 'icon-foreground.png'));
await sharp({ create: { width: 1024, height: 1024, channels: 4, background: BG } }).png().toFile(join(res, 'icon-background.png'));
// splash: the ticket centred on plum
const logo = await art(900).png().toBuffer();
for (const name of ['splash.png', 'splash-dark.png']) {
  await sharp({ create: { width: 2732, height: 2732, channels: 4, background: BG } })
    .composite([{ input: logo, gravity: 'center' }]).png().toFile(join(res, name));
}
// website: favicon and home-screen icons
await art(512).png().toFile(join(root, 'icon-512.png'));
await art(180).png().toFile(join(root, 'apple-touch-icon.png'));
await art(64).png().toFile(join(root, 'favicon.png'));
console.log('icons: source PNGs written, generating platform sizes...');
execSync(`npx @capacitor/assets generate --assetPath resources --iconBackgroundColor "${BG}" --splashBackgroundColor "${BG}" --splashBackgroundColorDark "${BG}" --ios --android`, { cwd: root, stdio: 'inherit' });
