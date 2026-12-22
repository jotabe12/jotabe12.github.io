// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jotabe12.github.io',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap({ i18n: { defaultLocale: 'es', locales: { es: 'es-PE', en: 'en-US' } } })],
  // CSS dentro del HTML: elimina la petición que bloqueaba el primer pintado (GitHub Pages solo cachea 10 min)
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()] },
});
