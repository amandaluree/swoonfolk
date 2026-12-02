// Renders resources/icon.svg into the PNGs @capacitor/assets expects, then
// generates every iOS / Android icon and splash size.
//   npm run icons
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { execSync } from 'node:child_process';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const res = join(root, 'resources');
const svg = readFileSync(join(res, 'icon.svg'));
const BG = '#1d1030';

await sharp(svg, { density: 300 }).resize(1024, 1024).png().toFile(join(res, 'icon-only.png'));
// adaptive icon (Android): foreground on transparent, gradient background
const fg = svg.toString().replace(/<rect width="1024" height="1024" fill="url\(#bg\)"\/>/, '');
await sharp(Buffer.from(fg), { density: 300 }).resize(1024, 1024).png().toFile(join(res, 'icon-foreground.png'));
await sharp(svg, { density: 300 }).resize(1024, 1024).png().toFile(join(res, 'icon-background.png'));
// splash: small icon centred on the dark background
const logo = await sharp(svg, { density: 300 }).resize(600, 600).png().toBuffer();
const rounded = await sharp(logo).composite([{ input: Buffer.from('<svg width="600" height="600"><rect width="600" height="600" rx="130" fill="#fff"/></svg>'), blend: 'dest-in' }]).png().toBuffer();
for (const name of ['splash.png', 'splash-dark.png']) {
  await sharp({ create: { width: 2732, height: 2732, channels: 4, background: BG } })
    .composite([{ input: rounded, gravity: 'center' }]).png().toFile(join(res, name));
}
console.log('icons: source PNGs written, generating platform sizes...');
execSync(`npx @capacitor/assets generate --assetPath resources --iconBackgroundColor "${BG}" --splashBackgroundColor "${BG}" --splashBackgroundColorDark "${BG}"`, { cwd: root, stdio: 'inherit' });
