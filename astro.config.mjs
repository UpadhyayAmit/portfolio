import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  integrations: [
    tailwind(),
    sitemap({
      // Canonical URLs have no trailing slash; keep the sitemap consistent with them.
      serialize(item) {
        const url = new URL(item.url);
        if (url.pathname !== '/') url.pathname = url.pathname.replace(/\/+$/, '');
        item.url = url.toString();
        return item;
      },
    }),
  ],
  output: 'server',
  adapter: vercel(),
  site: 'https://www.amitupadhyay.com',
});
