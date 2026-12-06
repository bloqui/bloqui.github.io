// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Repo bloqui/bloqui.github.io: GitHub Pages lo sirve en la raíz del dominio.
export default defineConfig({
  site: 'https://bloqui.github.io',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'es', locales: { es: 'es-CO', en: 'en' } },
    }),
  ],
});
