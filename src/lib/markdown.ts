import {ABOUT, ABOUT_CLOSING} from './about';
import {BRAND, DESCRIPTION, categoryName} from './brand';
import {EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL} from './contact';
import {ui, type Lang} from '../i18n';
import type {Product} from './sanity';
import {TERMS} from './terms';

const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();

export const designList = (lang: Lang, products: Product[]) =>
    products.map((p) => {
        const category = categoryName(lang, p);
        return `- **${oneLine(p.title)}**${category ? ` (${category})` : ''}${p.description ? `: ${oneLine(p.description)}` : ''}`;
    }).join('\n');

const contact = `- Instagram: [${INSTAGRAM_HANDLE}](${INSTAGRAM_URL})\n- Email: ${EMAIL}`;
const artworkTerms = TERMS.en.find((t) => t.ai)!.text;

/** /llms.txt: a short overview that points to the rest (llmstxt.org). */
export const llmsTxt = (home: string, products: Product[]) => `# ${BRAND}

> ${DESCRIPTION.en}

The website is a showroom: it has no online checkout. Questions and orders go through Instagram or email.

## Pages

- [Home](${home}index.md): the whole site as Markdown
- [Home in Greek](${home}el/index.md): the same content in Greek
- [About](${home}about): the story behind the brand
- [Contact](${home}contact): how to get in touch
- [Terms](${home}terms): artwork rights and privacy

## Designs

${designList('en', products)}

## Contact

${contact}

## Use of the artwork

${artworkTerms}
`;

/** /index.md: the home page as Markdown, served when a client asks for text/markdown. Text only, no image links. */
export const homeMarkdown = (lang: Lang, home: string, products: Product[]) => `# ${BRAND}

${DESCRIPTION[lang]}

## ${ui(lang).aboutTitle}

${[...ABOUT[lang], ABOUT_CLOSING[lang]].join('\n\n')}

## ${ui(lang).designs}

${designList(lang, products)}

## ${ui(lang).contact}

${ui(lang).contactText}

${contact}

## ${ui(lang).termsTitle}

${TERMS[lang].map(({title, text}) => `### ${title}\n\n${text}`).join('\n\n')}

${home}
`;
