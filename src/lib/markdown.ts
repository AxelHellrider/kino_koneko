import {ABOUT, ABOUT_CLOSING} from './about';
import {BRAND, DESCRIPTION, categoryName} from './brand';
import {EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL} from './contact';
import type {Product} from './sanity';
import {TERMS} from './terms';

const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();

export const designList = (products: Product[]) =>
    products.map((p) => {
        const category = categoryName(p);
        return `- **${oneLine(p.title)}**${category ? ` (${category})` : ''}${p.description ? `: ${oneLine(p.description)}` : ''}`;
    }).join('\n');

const contact = `- Instagram: [${INSTAGRAM_HANDLE}](${INSTAGRAM_URL})\n- Email: ${EMAIL}`;
const artworkTerms = TERMS.find((t) => t.title.includes('AI'))!.text;

/** /llms.txt: a short overview that points to the rest (llmstxt.org). */
export const llmsTxt = (home: string, products: Product[]) => `# ${BRAND}

> ${DESCRIPTION}

The website is a showroom: it has no online checkout. Questions and orders go through Instagram or email.

## Pages

- [Home](${home}index.md): the whole site as Markdown
- [About](${home}about): the story behind the brand
- [Contact](${home}contact): how to get in touch
- [Terms](${home}terms): artwork rights and privacy

## Designs

${designList(products)}

## Contact

${contact}

## Use of the artwork

${artworkTerms}
`;

/** /index.md: the home page as Markdown, served when a client asks for text/markdown. Text only, no image links. */
export const homeMarkdown = (home: string, products: Product[]) => `# ${BRAND}

${DESCRIPTION}

## About us

${[...ABOUT, ABOUT_CLOSING].join('\n\n')}

## Designs

${designList(products)}

## Contact

Having questions? Send a message on Instagram or by email.

${contact}

## Terms of use

${TERMS.map(({title, text}) => `### ${title}\n\n${text}`).join('\n\n')}

Source: ${home}
`;
