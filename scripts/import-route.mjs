import { readFileSync, writeFileSync } from 'node:fs';
import { basename, extname } from 'node:path';
import { importFitRoute, importRoute } from './lib/route-data.mjs';

const input = process.argv[2];
if (!input) throw new Error('Usage: node scripts/import-route.mjs /absolute/path/to/approved-input.gpx|fit');
const extension = extname(input).toLowerCase();
assertSupported(extension);
const file = readFileSync(input);
const source = {
  name: basename(input, extension).replaceAll('___', ' - ').replaceAll('_', ' '),
  suppliedDate: new Date().toISOString().slice(0, 10),
};
const data = extension === '.fit'
  ? importFitRoute(file, source)
  : importRoute(file.toString('utf8'), source);
writeFileSync(new URL('../src/data/proposed-route.json', import.meta.url), JSON.stringify(data) + '\n');
console.log(`Imported ${data.source.pointCount} ${data.source.format} points; ${data.stats.distanceKm.toFixed(1)} km coordinate-summed. Source file unchanged.`);

function assertSupported(extension) {
  if (extension !== '.gpx' && extension !== '.fit') throw new Error('Route input must be a .gpx or .fit file');
}
