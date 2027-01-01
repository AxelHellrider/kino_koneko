import {EMAIL, INSTAGRAM_URL} from './contact';
import {localPath, ui, type Lang} from '../i18n';
import type {Product} from './sanity';

export const BRAND = 'Kino Koneko';
export const DESCRIPTION: Record<Lang, string> = {
    en: 'Independent art brand from Athens, Greece: original illustrations inspired by anime and pop culture, on prints, stickers and apparel.',
    el: 'Ανεξάρτητο art brand από την Αθήνα: πρωτότυπες εικονογραφήσεις εμπνευσμένες από τα anime και την ποπ κουλτούρα, σε prints, αυτοκόλλητα και ρούχα.',
};

const CATEGORY = {
    en: {tee: 'T-shirt', postcard: 'Postcard', poster: 'Poster', sticker: 'Sticker'},
    el: {tee: 'T-shirt', postcard: 'Καρτ ποστάλ', poster: 'Αφίσα', sticker: 'Αυτοκόλλητο'},
};
export const categoryName = (lang: Lang, p: Product) => CATEGORY[lang][p.category] ?? undefined;

/** schema.org description of the brand and its designs, for search engines and AI assistants. */
export const structuredData = (site: URL, lang: Lang, products: Product[]) => {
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
                description: DESCRIPTION[lang],
                email: EMAIL,
                sameAs: [INSTAGRAM_URL],
                contactPoint: {'@type': 'ContactPoint', contactType: 'customer service', email: EMAIL, url: new URL(localPath(lang, '/contact'), site).href, availableLanguage: ['en', 'el']},
                address: {'@type': 'PostalAddress', addressLocality: 'Athens', addressCountry: 'GR'},
            },
            {'@type': 'WebSite', '@id': `${home}#website`, name: BRAND, url: home, inLanguage: ['en', 'el'], description: DESCRIPTION[lang], publisher: brand},
            {
                '@type': 'ItemList',
                name: `${BRAND}: ${ui(lang).designs}`,
                numberOfItems: products.length,
                itemListElement: products.map((p, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    item: {
                        '@type': 'VisualArtwork',
                        name: p.title,
                        description: p.description,
                        // no `image`: machines get the words, not the artwork
                        artform: categoryName(lang, p),
                        creator: brand,
                        copyrightHolder: brand,
                        usageInfo: new URL(localPath(lang, '/terms'), site).href,
                    },
                })),
            },
        ],
    };
};
