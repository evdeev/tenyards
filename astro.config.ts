import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL ?? 'https://tenyards.evdeev.tech';
const base = process.env.SITE_BASE ?? '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
