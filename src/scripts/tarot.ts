/**
 * Opening a card: it lifts off the table and grows into place over a dark backdrop, while its
 * description comes in next to it (or below it, on portrait screens). Closing plays it back.
 *
 * Only transform and opacity are animated (Web Animations API, no library), so it stays on the
 * compositor. Every run starts from what is on screen, so closing halfway through opening is smooth.
 */
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
// same condition as the `side:` variant in global.css
const sideBySide = matchMedia('(min-width: 64rem), (orientation: landscape)');

export const initCards = () => {
    const dialog = document.querySelector<HTMLDialogElement>('[data-card-dialog]');
    if (!dialog) return;
    const $ = <T extends HTMLElement>(name: string) => dialog.querySelector<T>(`[data-card-${name}]`)!;
    const [backdrop, stage, info, title, desc, scroll] = ['backdrop', 'stage', 'info', 'title', 'desc', 'scroll'].map((n) => $(n));

    let card: HTMLElement | null = null;
    let closing = false;
    let running: Animation[] = [];

    /** Animates to `to` from `from`, or from wherever the element is right now. */
    const run = (el: HTMLElement, from: Keyframe | null, to: Keyframe, duration: number, delay = 0) => {
        const now = getComputedStyle(el);
        const start = from ?? {transform: now.transform, opacity: now.opacity};
        return () => el.animate([start, to], {duration: reduceMotion.matches ? 1 : duration, delay: reduceMotion.matches ? 0 : delay, easing: EASE, fill: 'both'});
    };
    const play = (starters: (() => Animation)[]) => {
        const old = running;
        running = starters.map((start) => start());
        old.forEach((a) => a.cancel());
        return Promise.all(running.map((a) => a.finished));
    };

    /** The transform that puts the big card exactly over the small one on the table. */
    const onTable = () => {
        const from = card!.getBoundingClientRect();
        const layout = stage.parentElement!.getBoundingClientRect();
        // offset*: the layout position, unaffected by a running animation
        const scale = from.width / stage.offsetWidth;
        return `translate(${from.left - layout.left - stage.offsetLeft}px, ${from.top - layout.top - stage.offsetTop}px) scale(${scale})`;
    };
    const infoAway = () => (sideBySide.matches ? 'translate(40px, 0)' : 'translate(0, 32px)');

    const reset = () => {
        running.forEach((a) => a.cancel());
        running = [];
        if (card) card.style.visibility = '';
        card = null;
        closing = false;
        stage.replaceChildren();
    };

    const open = (next: HTMLElement) => {
        if (dialog.open) return;
        card = next;
        const face = card.querySelector<HTMLElement>('[data-face]')!.cloneNode(true) as HTMLElement;
        const art = face.querySelector<HTMLImageElement>('[data-art]');
        if (art) art.loading = 'eager';
        // the pastel colors are variables on the card
        face.style.cssText = card.style.cssText;
        stage.replaceChildren(face);
        title.textContent = card.querySelector('h3')?.textContent ?? '';
        desc.textContent = card.querySelector('[data-card-text]')?.textContent ?? '';
        scroll.hidden = !desc.textContent;

        dialog.showModal();
        scroll.scrollTop = 0;
        const start = onTable();
        card.style.visibility = 'hidden'; // it has left the table

        play([
            run(backdrop, {opacity: 0}, {opacity: 1}, 400),
            run(stage, {transform: start}, {transform: 'none'}, 600),
            run(info, {opacity: 0, transform: infoAway()}, {opacity: 1, transform: 'none'}, 500, 180),
        ])
            // once it has landed, load the sharper image; the current one stays until it is ready
            .then(() => art && (art.sizes = `${stage.offsetWidth}px`))
            .catch(() => {}); // interrupted by closing
    };

    const close = () => {
        if (!card || closing) return;
        closing = true;
        play([
            run(info, null, {opacity: 0, transform: infoAway()}, 220),
            run(stage, null, {transform: onTable(), opacity: 1}, 450),
            run(backdrop, null, {opacity: 0}, 400),
        ])
            .then(() => dialog.close())
            .catch(() => {});
    };

    document.addEventListener('click', (e) => {
        const next = (e.target as Element).closest('[data-card-btn]')?.closest<HTMLElement>('[data-tarot]');
        if (next) open(next);
    });
    dialog.addEventListener('click', (e) => {
        const target = e.target as Element;
        // anywhere except the description panel
        if (target.closest('[data-card-close]') || !target.closest('[data-card-info]')) close();
    });
    dialog.addEventListener('cancel', (e) => {
        e.preventDefault(); // Esc plays the closing animation too
        close();
    });
    // also runs when the browser closes the dialog by itself
    dialog.addEventListener('close', reset);
};
