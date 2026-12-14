import { defineConfig } from 'astro/config';

// Lachie's Run Across Australia. Static output, no adapter, no server runtime.
// Vercel is the intended host and serves the dist/ directory as static files.
// `site` is the single canonical production origin: canonical tags, og:url,
// the social image, structured data and the sitemap are all derived from it.
export default defineConfig({
  site: 'https://lachiesrunacrossaustralia.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  // review/ sits outside src/ and public/, so it is never part of a build.
  srcDir: './src',
  publicDir: './public',
  outDir: './dist',
});
