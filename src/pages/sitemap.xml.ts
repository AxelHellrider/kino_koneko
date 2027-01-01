import type {APIRoute} from 'astro';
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
    const urls = pages.map(([path, date]) => `    <url><loc>${new URL(path, site).href}</loc><lastmod>${date}</lastmod></url>`);
    return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
};
