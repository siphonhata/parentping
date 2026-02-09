/**
 * Generates PWA icons for ParentPing.
 * Run: node scripts/generate-icons.mjs
 */

import sharp from 'sharp';
import { mkdirSync } from 'fs';

mkdirSync('public/icons', { recursive: true });

function createSVG(size, maskable = false) {
  const padding = maskable ? Math.round(size * 0.15) : 0;
  const fontSize = Math.round((size - padding * 2) * 0.38);
  const bgColor = '#1d4ed8';
  const radius = maskable ? 0 : Math.round(size * 0.18);

  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${radius}" fill="${bgColor}"/>
  <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle"
    font-family="Arial, Helvetica, sans-serif" font-weight="800"
    font-size="${fontSize}" fill="white">PP</text>
</svg>`);
}

const icons = [
  { name: 'icon-192.png', size: 192, maskable: false },
  { name: 'icon-512.png', size: 512, maskable: false },
  { name: 'icon-maskable-192.png', size: 192, maskable: true },
  { name: 'icon-maskable-512.png', size: 512, maskable: true },
  { name: 'apple-touch-icon.png', size: 180, maskable: false },
];

for (const icon of icons) {
  const svg = createSVG(icon.size, icon.maskable);
  await sharp(svg)
    .png()
    .toFile(`public/icons/${icon.name}`);
  console.log(`Created public/icons/${icon.name}`);
}

console.log('All icons generated.');
