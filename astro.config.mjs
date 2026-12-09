// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

// https://astro.build/config
export default defineConfig({
  // URL pública del sitio (canonical, Open Graph, sitemap). Se define en .env.
  site: env.PUBLIC_SITE_URL || 'https://bunkerlicoreria.netlify.app',
  // Salida estática por ahora. Cuando haya backend se puede pasar a 'server'
  // añadiendo un adapter (@astrojs/node, @astrojs/vercel, etc.).
  output: 'static',
  // Los enlaces internos llevan `/` final: sin ella Netlify redirige (301) y
  // cada clic hace dos viajes al servidor.
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Fuentes descargadas en el build y servidas desde el propio dominio.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: [400, 500, 600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Oswald',
      cssVariable: '--font-oswald',
      weights: [500, 600, 700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Arial Narrow', 'sans-serif'],
    },
  ],
  // Precarga en segundo plano las rutas internas en cuanto sus enlaces entran
  // en pantalla (el sitio es pequeño, así que el coste es mínimo).
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
