// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Utility / account pages: marked noindex in their layouts, so keep them out of the sitemap too.
const NOINDEX_PATHS = ['/login/', '/register/', '/profile/', '/saved-recipes/', '/shopping-list/', '/search/', '/quoted-title/'];

export default defineConfig({
  site: 'https://therecipesofindia.com',
  integrations: [
    sitemap({
      filter: (page) => !NOINDEX_PATHS.some((p) => new URL(page).pathname === p),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
