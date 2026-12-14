// @ts-check
import { defineConfig } from 'astro/config';

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import preact from '@astrojs/preact';

// https://astro.build/config
export default defineConfig({
  site: 'https://ricardopasquini.com',
  redirects: {
    '/consulting': '/disclosure/',
  },
  integrations: [mdx(), sitemap(), preact()]
});