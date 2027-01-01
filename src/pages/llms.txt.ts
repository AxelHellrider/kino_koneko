import type {APIRoute} from 'astro';
import {BRAND, DESCRIPTION, categoryName} from '../lib/brand';
import {EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL} from '../lib/contact';
import {getProducts} from '../lib/sanity';

const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();

/** /llms.txt: a plain-text summary of the site for AI assistants (llmstxt.org), rebuilt with every publish. */
export const GET: APIRoute = async ({site}) => {
    const home = new URL('/', site).href;
    const designs = (await getProducts()).map((p) => {
        const category = categoryName(p);
        return `- **${oneLine(p.title)}**${category ? ` (${category})` : ''}${p.description ? `: ${oneLine(p.description)}` : ''}`;
    });
    const body = `# ${BRAND}

> ${DESCRIPTION}

The name combines two Japanese words: kinoko (きのこ, mushroom) and koneko (子猫, kitten), a little mushroom cat. Everything is designed in Athens and produced in Greece. The website is a showroom: it has no online checkout. Questions go through Instagram or email.

## Pages

- [About](${home}#about): the story behind the brand
- [Designs](${home}#designs): all current designs
- [Contact](${home}#askme): how to get in touch

## Designs

${designs.join('\n')}

## Contact

- Instagram: [${INSTAGRAM_HANDLE}](${INSTAGRAM_URL})
- Email: ${EMAIL}

## Use of the artwork

All artwork belongs to ${BRAND}. Describing it and linking to this site is welcome. Using it to train AI models or to generate images is not permitted.
`;
    return new Response(body, {headers: {'Content-Type': 'text/plain; charset=utf-8'}});
};
