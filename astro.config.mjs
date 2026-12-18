import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.monnet.lu',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
