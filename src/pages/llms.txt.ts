import type {APIRoute} from 'astro';
import {llmsTxt} from '../lib/markdown';
import {getProducts} from '../lib/sanity';

export const GET: APIRoute = async ({site}) =>
    new Response(llmsTxt(new URL('/', site).href, await getProducts('en')));
