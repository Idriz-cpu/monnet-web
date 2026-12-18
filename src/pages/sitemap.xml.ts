// XML-Sitemap mit allen Seiten in DE/FR/EN und hreflang-Verweisen
import type { APIRoute } from 'astro';
import { routes, langs, url, type PageKey } from '../i18n';
export const GET: APIRoute = ({ site }) => {
  const base = site?.toString().replace(/\/$/, '') ?? '';
  const keys = (Object.keys(routes) as PageKey[]).filter((k) => k !== 'danke');
  const rows = keys.flatMap((k) => langs.map((l) => `  <url>\n    <loc>${base}${url(k, l)}</loc>\n${langs.map((x) => `    <xhtml:link rel="alternate" hreflang="${x}" href="${base}${url(k, x)}"/>`).join('\n')}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${base}${url(k, 'de')}"/>\n  </url>`));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${rows.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
