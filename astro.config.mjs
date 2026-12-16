// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The live site URL, used for canonical tags, Open Graph, structured data and the sitemap.
// Override at build time with SITE_URL (for example on a preview deploy).
const site = (process.env.SITE_URL || 'https://www.voidlabs.tech').replace(/\/$/, '');

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Total CSS is small; inlining it removes a render-blocking request on every page.
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      // /oisl-demo/ is a static page in public/, so Astro does not discover it on its own.
      customPages: [`${site}/oisl-demo/`],
      // /about/ stays out until its draft markers are gone (draft in src/pages/about.astro).
      filter: (page) => !page.includes('/404') && !page.endsWith('/about/'),
    }),
  ],
});
