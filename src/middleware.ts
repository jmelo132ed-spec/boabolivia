import { defineMiddleware } from 'astro:middleware';
import { getForeignRedirectUrl, getRequestCountry, isParaguayCountry } from './lib/geoRedirect';

const SKIP_PATH = /^\/(api|_image|favicon|images|fonts|robots\.txt|sitemap)/i;

export const onRequest = defineMiddleware((context, next) => {
  const { pathname } = context.url;

  const foreignUrl = getForeignRedirectUrl();
  if (foreignUrl && !SKIP_PATH.test(pathname)) {
    const country = getRequestCountry(context.request);
    if (country && !isParaguayCountry(country)) {
      return context.redirect(foreignUrl, 302);
    }
  }

  // Interruptor INFO_MODE=true: la portada "/" muestra la página de información
  // (misma página que /info, con Layout completo: píxeles y tracking incluidos).
  // /info sigue accesible siempre. El resto de rutas no se toca.
  if (pathname === '/' && (process.env.INFO_MODE ?? '').trim().toLowerCase() === 'true') {
    return context.rewrite('/info');
  }

  return next();
});
