import type { APIRoute } from 'astro';
import { getAbsoluteLocaleUrl } from 'astro:i18n';
import { defaultLocale, locales } from '../i18n/ui';

export const GET: APIRoute = () => {
  const alternates = [
    ...locales.map((locale) => ({ hreflang: locale, href: getAbsoluteLocaleUrl(locale) })),
    { hreflang: 'x-default', href: getAbsoluteLocaleUrl(defaultLocale) },
  ];
  const links = alternates
    .map(({ hreflang, href }) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>`)
    .join('\n');
  const urls = locales
    .map((locale) => `  <url>\n    <loc>${getAbsoluteLocaleUrl(locale)}</loc>\n${links}\n  </url>`)
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
