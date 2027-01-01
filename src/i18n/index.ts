/** Languages of the site. English lives at /, Greek at /el/. */
export const LANGS = ['en', 'el'] as const;
export type Lang = (typeof LANGS)[number];

/** Language of the page being built (pass Astro.currentLocale). */
export const langOf = (locale?: string): Lang => (locale === 'el' ? 'el' : 'en');

/** Address of a page in a language: ('el', '/about') -> '/el/about'. */
export const localPath = (lang: Lang, path: string) => (lang === 'en' ? path : `/${lang}${path}`);

const en = {
    langName: 'English',
    langShort: 'EN',
    language: 'Language',
    skip: 'Skip to content',
    nav: 'Main',
    menu: 'Menu',
    home: 'Home',
    about: 'About',
    designs: 'Designs',
    contact: 'Contact',
    askMe: 'Ask me',
    terms: 'Terms',
    aboutTitle: 'About us',
    logoAlt: 'Kino Koneko logo',
    contactText: 'Having questions? Send a message on my Instagram page or mail me for more.',
    newTab: '(opens in a new tab)',
    termsTitle: 'Terms of use',
    lastUpdated: 'Last updated',
    banners: 'Featured banners',
    slide: '{n} of {total}',
    takeALook: 'Take a look',
    pauseBanners: 'Pause banner rotation',
    playBanners: 'Play banner rotation',
    pickACard: 'Pick a card',
    viewDesign: 'View design: {title}',
    closeCard: 'Close card',
    description: 'Description',
    aboutDescription: 'The story of Kino Koneko, the little mushroom cat: an independent art brand designed in Athens and produced in Greece.',
    contactDescription: 'Questions about a Kino Koneko design? Get in touch on Instagram or by email.',
    termsDescription: 'Terms of use of the Kino Koneko website: artwork rights, no AI training, and privacy.',
    // used by src/scripts/deck.ts
    deck: {
        first: 'Tap the deck to draw a card',
        next: 'Draw another',
        reset: 'Tap to put the cards back',
        count: '{left} of {total} left in the deck',
        drew: 'Drew {title}. {left} left.',
        wasReset: 'Cards put back in the deck.',
    },
};

const el: typeof en = {
    langName: 'Ελληνικά',
    langShort: 'ΕΛ',
    language: 'Γλώσσα',
    skip: 'Μετάβαση στο περιεχόμενο',
    nav: 'Κύριο μενού',
    menu: 'Μενού',
    home: 'Αρχική',
    about: 'Σχετικά',
    designs: 'Σχέδια',
    contact: 'Επικοινωνία',
    askMe: 'Ρώτησέ με',
    terms: 'Όροι',
    aboutTitle: 'Σχετικά με εμάς',
    logoAlt: 'Λογότυπο Kino Koneko',
    contactText: 'Έχεις απορίες; Στείλε μου μήνυμα στο Instagram ή email για περισσότερα.',
    newTab: '(ανοίγει σε νέα καρτέλα)',
    termsTitle: 'Όροι χρήσης',
    lastUpdated: 'Τελευταία ενημέρωση',
    banners: 'Προβεβλημένα banner',
    slide: '{n} από {total}',
    takeALook: 'Ρίξε μια ματιά',
    pauseBanners: 'Παύση εναλλαγής banner',
    playBanners: 'Συνέχιση εναλλαγής banner',
    pickACard: 'Διάλεξε κάρτα',
    viewDesign: 'Προβολή σχεδίου: {title}',
    closeCard: 'Κλείσιμο κάρτας',
    description: 'Περιγραφή',
    aboutDescription: 'Η ιστορία του Kino Koneko, της μικρής γάτας-μανιτάρι: ένα ανεξάρτητο art brand που σχεδιάζεται στην Αθήνα και παράγεται στην Ελλάδα.',
    contactDescription: 'Απορίες για κάποιο σχέδιο του Kino Koneko; Επικοινώνησε μέσω Instagram ή email.',
    termsDescription: 'Όροι χρήσης του ιστότοπου Kino Koneko: δικαιώματα έργων, απαγόρευση εκπαίδευσης AI και απόρρητο.',
    deck: {
        first: 'Πάτησε την τράπουλα για να τραβήξεις κάρτα',
        next: 'Τράβα άλλη μία',
        reset: 'Πάτησε για να μαζέψεις τις κάρτες',
        count: 'Απομένουν {left} από {total} στην τράπουλα',
        drew: 'Τράβηξες: {title}. Απομένουν {left}.',
        wasReset: 'Οι κάρτες επέστρεψαν στην τράπουλα.',
    },
};

/** All interface texts in a language. */
export const ui = (lang: Lang) => ({en, el})[lang];

/** fill('{n} of {total}', {n: 1, total: 2}) -> '1 of 2' */
export const fill = (text: string, values: Record<string, string | number>) =>
    text.replace(/\{(\w+)\}/g, (all, key) => String(values[key] ?? all));
