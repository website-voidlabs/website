// Regenerates the favicon and app icons in public/ from the design-system source files.
// Run after the design system's icons change:  node scripts/build-icons.mjs
import fs from 'node:fs';
import sharp from 'sharp';

const ds = (p) => fs.readFileSync(new URL(`../voidlabs-design-system/assets/Applications/${p}`, import.meta.url));
const out = (p) => new URL(`../public/${p}`, import.meta.url);

// favicon.svg: the system's small-size cut on black
fs.copyFileSync(new URL('../voidlabs-design-system/assets/Applications/favicon.svg', import.meta.url), out('assets/favicon.svg'));

// App icons: app-icon-void.svg is the system's default app icon
const appIcon = ds('app-icon-void.svg');
for (const [file, size] of [['assets/icons/icon-192.png', 192], ['assets/icons/icon-512.png', 512], ['assets/icons/apple-touch-icon.png', 180]]) {
  await sharp(appIcon, { density: 512 }).resize(size, size).png().toFile(out(file).pathname);
}

// favicon.ico: 16, 32 and 48 px PNGs from favicon.svg in one ICO container
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(ds('favicon.svg'), { density: 384 }).resize(s, s).png().toBuffer()));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(s, e); header.writeUInt8(s, e + 1); header.writeUInt8(0, e + 2); header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4); header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(pngs[i].length, e + 8); header.writeUInt32LE(offset, e + 12);
  offset += pngs[i].length;
});
fs.writeFileSync(out('favicon.ico'), Buffer.concat([header, ...pngs]));
console.log('Icons written to public/');
