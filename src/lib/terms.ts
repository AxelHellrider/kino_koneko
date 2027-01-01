import {EMAIL, INSTAGRAM_HANDLE} from './contact';

/** When the terms (or other fixed page text) last changed; also the sitemap date of the fixed pages. */
export const PAGES_UPDATED = '2027-01-01';

/** Terms of use: shown on /terms and in the text versions for AI assistants. */
export const TERMS = [
    {
        title: 'Who we are',
        text: `This website is the showroom of Kino Koneko, an independent art brand based in Athens, Greece. You can reach us at ${EMAIL} or on Instagram at ${INSTAGRAM_HANDLE}.`,
    },
    {
        title: 'Our artwork',
        text: 'The Kino Koneko name, logo, illustrations and designs belong to Kino Koneko. You are welcome to link to this site and share its pages. Please do not copy, edit, print or sell the artwork without written permission.',
    },
    {
        title: 'No AI training or generation',
        text: 'The artwork on this site may not be used to train, fine-tune or test AI models, collected into datasets, or used as input to generate images. We reserve our rights against text and data mining (Article 4 of Directive (EU) 2019/790). AI assistants may read and quote the text of this site, with a link, to answer questions about Kino Koneko.',
    },
    {
        title: 'Products',
        text: 'This site has no online checkout. The designs shown are for presentation, and availability can change. Message us for current products, prices and orders.',
    },
    {
        title: 'Your privacy',
        text: 'This site does not use cookies, analytics or advertising trackers. Like most websites, the hosting provider may keep basic technical logs, such as IP addresses, for security. If you write to us, we use your message only to reply to you.',
    },
];
