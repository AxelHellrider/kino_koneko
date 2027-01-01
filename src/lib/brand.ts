import {EMAIL, INSTAGRAM_URL} from './contact';
import type {Product} from './sanity';

export const BRAND = 'Kino Koneko';
export const DESCRIPTION = 'Independent art brand from Athens, Greece: original illustrations inspired by anime and pop culture, on prints, stickers and apparel.';

const CATEGORY = {tee: 'T-shirt', postcard: 'Postcard', poster: 'Poster', sticker: 'Sticker'};
export const categoryName = (p: Product) => CATEGORY[p.category] ?? undefined;

/** schema.org description of the brand and its designs, for search engines and AI assistants. */
export const structuredData = (site: URL, products: Product[]) => {
    const home = new URL('/', site).href;
    const brand = {'@id': `${home}#brand`};
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Organization',
                ...brand,
                name: BRAND,
                url: home,
                logo: new URL('/favicon.png', site).href,
                description: DESCRIPTION,
                email: EMAIL,
                sameAs: [INSTAGRAM_URL],
                contactPoint: {'@type': 'ContactPoint', contactType: 'customer service', email: EMAIL, url: new URL('/contact', site).href, availableLanguage: ['en', 'el']},
                address: {'@type': 'PostalAddress', addressLocality: 'Athens', addressCountry: 'GR'},
            },
            {'@type': 'WebSite', '@id': `${home}#website`, name: BRAND, url: home, description: DESCRIPTION, publisher: brand},
            {
                '@type': 'ItemList',
                name: `${BRAND} designs`,
                numberOfItems: products.length,
                itemListElement: products.map((p, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    item: {
                        '@type': 'VisualArtwork',
                        name: p.title,
                        description: p.description,
                        // no `image`: machines get the words, not the artwork
                        artform: categoryName(p),
                        creator: brand,
                        copyrightHolder: brand,
                        usageInfo: new URL('/terms', site).href,
                    },
                })),
            },
        ],
    };
};
