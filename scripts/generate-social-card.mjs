import { readFile } from 'node:fs/promises';
import sharp from 'sharp';

const width = 1200;
const height = 630;
const photoWidth = 520;
const panelWidth = width - photoWidth;

const [displayFont, bodyFont] = await Promise.all([
  readFile('public/fonts/bebas-neue-latin-400-normal.woff2'),
  readFile('public/fonts/inter-latin-600-normal.woff2'),
]);

const displayFontData = displayFont.toString('base64');
const bodyFontData = bodyFont.toString('base64');

const photo = await sharp('src/images/hero-lachlan-stuart-brisbane.jpg')
  .resize(photoWidth, height, { fit: 'cover', position: 'attention' })
  .jpeg({ quality: 88 })
  .toBuffer();

const panel = Buffer.from(`
  <svg xmlns="http://www.w3.org/2000/svg" width="${panelWidth}" height="${height}">
    <style>
      @font-face {
        font-family: 'Bebas Neue';
        src: url(data:font/woff2;base64,${displayFontData}) format('woff2');
      }
      @font-face {
        font-family: 'Inter';
        src: url(data:font/woff2;base64,${bodyFontData}) format('woff2');
        font-weight: 600;
      }
      .display { font-family: 'Bebas Neue', Impact, sans-serif; font-size: 86px; }
      .label { font-family: 'Inter', Arial, sans-serif; font-size: 22px; font-weight: 600; letter-spacing: 6px; }
      .lead { font-family: 'Inter', Arial, sans-serif; font-size: 38px; font-weight: 600; }
      .body { font-family: 'Inter', Arial, sans-serif; font-size: 25px; font-weight: 600; }
    </style>
    <rect width="${panelWidth}" height="${height}" fill="#294A0A" />
    <text class="display" x="56" y="112" fill="#E6E3DA">LACHIE'S</text>
    <text class="display" x="56" y="194" fill="#E6E3DA">RUN ACROSS</text>
    <text class="display" x="56" y="276" fill="#F8C302">AUSTRALIA</text>
    <rect x="56" y="309" width="64" height="4" fill="#F8C302" />
    <text class="label" x="56" y="370" fill="#F8C302">LACHLAN STUART</text>
    <text class="lead" x="56" y="433" fill="#E6E3DA">Running across Australia,</text>
    <text class="lead" x="56" y="480" fill="#E6E3DA">March 2027.</text>
    <text class="body" x="56" y="542" fill="#E6E3DA">Approximately 4,380 km for</text>
    <text class="body" x="56" y="579" fill="#E6E3DA">Top Blokes Foundation.</text>
  </svg>
`);

await sharp({
  create: {
    width,
    height,
    channels: 3,
    background: '#294A0A',
  },
})
  .composite([
    { input: photo, left: 0, top: 0 },
    { input: panel, left: photoWidth, top: 0 },
  ])
  .png({ compressionLevel: 9 })
  .toFile('public/social-card-lachies-run-across-australia.png');

console.log('Generated public/social-card-lachies-run-across-australia.png (1200 x 630).');
