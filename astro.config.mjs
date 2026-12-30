import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://locationcloturechantier.ca',
  // Apache redirects /page to /page/, so every canonical, sitemap entry and link must end with a slash.
  trailingSlash: 'always',
  build: { format: 'directory' },
});
