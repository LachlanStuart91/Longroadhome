import { geoConicConformal, geoPath } from 'd3-geo';
import type { Feature, MultiPolygon, LineString } from 'geojson';
import route from '../data/proposed-route.json';
import coastline from '../data/australia-coastline.json';

// Projection happens only at build time. The page needs no map service, tiles,
// remote fonts or D3 runtime, and does not expose the supplied route file.
export const mapWidth = 1000, mapHeight = 780;
const land = coastline.feature as Feature<MultiPolygon>;
const projection = geoConicConformal().parallels([-18, -36]).rotate([-134, 0])
  .fitExtent([[20, 28], [980, 752]], land);
const path = geoPath(projection).digits(2);
export const project = (lon: number, lat: number) => projection([lon, lat])!;
export const start = project(...route.route.coordinates[0] as [number, number]);
export const finish = project(...route.route.coordinates.at(-1)! as [number, number]);
export const landPath = path(land)!;
export const coursePath = path(route.route as LineString)!;
