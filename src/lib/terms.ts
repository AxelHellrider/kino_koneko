import type {Lang} from '../i18n';
import {EMAIL, INSTAGRAM_HANDLE} from './contact';

/** When the terms (or other fixed page text) last changed; also the sitemap date of the fixed pages. */
export const PAGES_UPDATED = '2027-01-01';

/** Terms of use: shown on /terms and in the text versions for AI assistants. */
export const TERMS: Record<Lang, {title: string; text: string; ai?: boolean}[]> = {
    en: [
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
            ai: true,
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
    ],
    el: [
        {
            title: 'Ποιοι είμαστε',
            text: `Αυτός ο ιστότοπος είναι η βιτρίνα του Kino Koneko, ενός ανεξάρτητου art brand με έδρα την Αθήνα. Μπορείς να επικοινωνήσεις μαζί μας στο ${EMAIL} ή στο Instagram, στο ${INSTAGRAM_HANDLE}.`,
        },
        {
            title: 'Τα έργα μας',
            text: 'Το όνομα, το λογότυπο, οι εικονογραφήσεις και τα σχέδια Kino Koneko ανήκουν στο Kino Koneko. Μπορείς ελεύθερα να βάλεις σύνδεσμο προς τον ιστότοπο και να μοιραστείς τις σελίδες του. Μην αντιγράφεις, τροποποιείς, εκτυπώνεις ή πουλάς τα έργα χωρίς γραπτή άδεια.',
        },
        {
            title: 'Όχι σε εκπαίδευση ή δημιουργία με AI',
            ai: true,
            text: 'Τα έργα αυτού του ιστότοπου δεν επιτρέπεται να χρησιμοποιηθούν για εκπαίδευση, προσαρμογή ή δοκιμή μοντέλων AI, να συλλεχθούν σε σύνολα δεδομένων ή να δοθούν ως είσοδος για τη δημιουργία εικόνων. Επιφυλασσόμαστε των δικαιωμάτων μας ως προς την εξόρυξη κειμένων και δεδομένων (άρθρο 4 της Οδηγίας (ΕΕ) 2019/790). Οι βοηθοί AI μπορούν να διαβάζουν και να παραθέτουν το κείμενο του ιστότοπου, με σύνδεσμο, για να απαντούν σε ερωτήσεις σχετικά με το Kino Koneko.',
        },
        {
            title: 'Προϊόντα',
            text: 'Ο ιστότοπος δεν διαθέτει ηλεκτρονικές αγορές. Τα σχέδια παρουσιάζονται ενδεικτικά και η διαθεσιμότητα μπορεί να αλλάξει. Στείλε μας μήνυμα για διαθέσιμα προϊόντα, τιμές και παραγγελίες.',
        },
        {
            title: 'Το απόρρητό σου',
            text: 'Ο ιστότοπος δεν χρησιμοποιεί cookies, στατιστικά ή διαφημιστικούς ιχνηλάτες. Όπως στους περισσότερους ιστότοπους, ο πάροχος φιλοξενίας μπορεί να διατηρεί βασικά τεχνικά αρχεία, όπως διευθύνσεις IP, για λόγους ασφάλειας. Αν μας γράψεις, χρησιμοποιούμε το μήνυμά σου μόνο για να σου απαντήσουμε.',
        },
    ],
};
