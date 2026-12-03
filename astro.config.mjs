import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.vool.com',
  output: 'static',
  // Writes dist/sitemap.xml after every build, whichever build command the host uses.
  integrations: [{ name: 'vool-sitemap', hooks: { 'astro:build:done': async () => { await import('./scripts/sitemap.mjs'); } } }],
  trailingSlash: 'always',
  i18n: {
    locales: ['en', 'et', 'lt', 'lv', 'fi', 'sv', 'no', 'pl', 'pt', 'de', 'fr', 'it', 'sk', 'es', 'ru', 'hu', 'el', 'tr', 'cs'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
