// @ts-check
import { defineConfig, envField } from 'astro/config';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  redirects: {
    '/ofertas': '/ofertas-vuelos',
  },
  server: {
    host: true,
    port: 4326,
    allowedHosts: true,
  },
  devToolbar: { enabled: false },
  env: {
    schema: {
      FLIGHTAPI_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      BINLOOKUP_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      TELEGRAM_BOT_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
      TELEGRAM_CHAT_ID: envField.string({ context: 'server', access: 'secret', optional: true }),
      PORCENTAJE_DESCUENTO: envField.number({
        context: 'client',
        access: 'public',
        default: 30,
      }),
      PUBLIC_FOREIGN_REDIRECT_URL: envField.string({
        context: 'client',
        access: 'public',
        optional: true,
      }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
