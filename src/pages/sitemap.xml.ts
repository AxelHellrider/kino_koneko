import type {APIRoute} from 'astro';
import {LANGS, localPath} from '../i18n';
import {getLastUpdate} from '../lib/sanity';
import {PAGES_UPDATED} from '../lib/terms';

/** The home page changes with every Sanity publish, the other pages only when their text in the code does. */
export const GET: APIRoute = async ({site}) => {
    const content = (await getLastUpdate())?.slice(0, 10) ?? '';
    const pages = [
        ['/', content > PAGES_UPDATED ? content : PAGES_UPDATED],
        ['/about', PAGES_UPDATED],
        ['/contact', PAGES_UPDATED],
        ['/terms', PAGES_UPDATED],
    ];
    const urls = pages.flatMap(([path, date]) => {
        const href = (lang: (typeof LANGS)[number]) => new URL(localPath(lang, path), site).href;
        const versions = LANGS.map((lang) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${href(lang)}"/>`).join('');
        return LANGS.map((lang) => `    <url><loc>${href(lang)}</loc><lastmod>${date}</lastmod>${versions}</url>`);
    });
    return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
};
