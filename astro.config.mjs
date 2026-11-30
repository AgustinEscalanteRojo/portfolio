import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cambia `site` por tu dominio definitivo cuando publiques (p. ej. https://agustinescalante.dev)
export default defineConfig({
  site: 'https://agustinescalante.vercel.app',
  integrations: [sitemap()],
  trailingSlash: 'ignore',
});
