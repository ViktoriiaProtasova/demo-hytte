// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Midlertidig adresse på Cloudflare Workers – byttes når eget domene er koblet til
  site: 'https://demo-hytte.protasova-dev.workers.dev',
});
