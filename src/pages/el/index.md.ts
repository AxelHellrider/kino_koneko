import type {APIRoute} from 'astro';
import {homeMarkdown} from '../../lib/markdown';
import {getProducts} from '../../lib/sanity';

export const GET: APIRoute = async ({site}) =>
    new Response(homeMarkdown('el', new URL('/el/', site).href, await getProducts('el')));
