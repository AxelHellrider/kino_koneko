/**
 * Opening a card: it lifts off the table and grows into place over a dark backdrop while its frame
 * fades out, uncovering the whole design. The description comes in next to it (or below it, on
 * portrait screens). Closing plays it back.
 *
 * Only transform, opacity and clip-path are animated (Web Animations API, no library) to keep it
 * light on phones. Every run starts from what is on screen, so closing halfway through opening is smooth.
 */
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const OPEN_CLIP = 'inset(0px 0px 0px 0px round 14px)';
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
// same condition as the `side:` variant in global.css
const sideBySide = matchMedia('(min-width: 64rem), (orientation: landscape)');

export const initCards = () => {
    const dialog = document.querySelector<HTMLDialogElement>('[data-card-dialog]');
    if (!dialog) return;
    const $ = <T extends HTMLElement>(name: string) => dialog.querySelector<T>(`[data-card-${name}]`)!;
    const [backdrop, stage, info, title, desc, scroll] = ['backdrop', 'stage', 'info', 'title', 'desc', 'scroll'].map((n) => $(n));

    let card: HTMLElement | null = null;
    let frame: HTMLElement | null = null;
    let closing = false;
    let running: Animation[] = [];

    /** Animates to `to` from `from`, or from wherever the element is right now. */
    const run = (el: HTMLElement, from: Keyframe | null, to: Keyframe, duration: number, delay = 0) => {
        const now = getComputedStyle(el);
        const start = from ?? {transform: now.transform, opacity: now.opacity, clipPath: now.clipPath};
        return () => el.animate([start, to], {duration: reduceMotion.matches ? 1 : duration, delay: reduceMotion.matches ? 0 : delay, easing: EASE, fill: 'both'});
    };
    const play = (starters: (() => Animation)[]) => {
        const old = running;
        running = starters.map((start) => start());
        old.forEach((a) => a.cancel());
        return Promise.all(running.map((a) => a.finished));
    };

    /** How much of the design the card hides at its sides (x) and top/bottom (y), and how small it is there. */
    const cropOnTable = (from: DOMRect) => {
        // offset*: the layout size, unaffected by a running animation
        const [w, h] = [stage.offsetWidth, stage.offsetHeight];
        const scale = Math.max(from.width / w, from.height / h); // like object-fit: cover
        return {scale, x: (w - from.width / scale) / 2, y: (h - from.height / scale) / 2};
    };
    /** The transform and crop that put the big design exactly over the small card on the table. */
    const onTable = () => {
        const from = card!.getBoundingClientRect();
        const layout = stage.parentElement!.getBoundingClientRect();
        const {scale, x, y} = cropOnTable(from);
        const left = from.left - layout.left - stage.offsetLeft - x * scale;
        const top = from.top - layout.top - stage.offsetTop - y * scale;
        return {
            transform: `translate(${left}px, ${top}px) scale(${scale})`,
            clipPath: `inset(${y}px ${x}px ${y}px ${x}px round ${(0.04 * from.width) / scale}px)`,
        };
    };
    const infoAway = () => (sideBySide.matches ? 'translate(40px, 0)' : 'translate(0, 32px)');

    const reset = () => {
        running.forEach((a) => a.cancel());
        running = [];
        if (card) card.style.visibility = '';
        card = null;
        frame = null;
        closing = false;
        stage.replaceChildren();
    };

    const open = (next: HTMLElement) => {
        if (dialog.open) return;
        card = next;
        const art = card.querySelector('[data-art]')!.cloneNode(true) as HTMLElement;
        frame = card.querySelector('[data-frame]')!.cloneNode(true) as HTMLElement;
        if (art instanceof HTMLImageElement) art.loading = 'eager';
        stage.style.cssText = card.style.cssText; // the card's pastel colors
        stage.style.setProperty('--aspect', card.dataset.aspect ?? '0.75');
        stage.replaceChildren(art, frame);
        title.textContent = card.dataset.title ?? '';
        desc.textContent = card.querySelector('[data-card-text]')?.textContent ?? '';
        scroll.hidden = !desc.textContent;

        dialog.showModal();
        scroll.scrollTop = 0;
        const start = onTable();
        const {x, y} = cropOnTable(card.getBoundingClientRect());
        frame.style.inset = `${y}px ${x}px`;
        card.style.visibility = 'hidden'; // it has left the table

        play([
            run(backdrop, {opacity: 0}, {opacity: 1}, 400),
            run(stage, start, {transform: 'none', clipPath: OPEN_CLIP}, 650),
            run(frame, {opacity: 1}, {opacity: 0}, 450, 200),
            run(info, {opacity: 0, transform: infoAway()}, {opacity: 1, transform: 'none'}, 500, 180),
        ])
            // once it has landed, load the sharper image; the current one stays until it is ready
            .then(() => art instanceof HTMLImageElement && (art.sizes = `${stage.offsetWidth}px`))
            .catch(() => {}); // interrupted by closing
    };

    const close = () => {
        if (!card || closing) return;
        closing = true;
        play([
            run(info, null, {opacity: 0, transform: infoAway()}, 220),
            run(stage, null, {...onTable(), opacity: 1}, 450),
            run(frame!, null, {opacity: 1}, 300),
            run(backdrop, null, {opacity: 0}, 400),
        ])
            .then(() => dialog.close())
            .catch(() => {});
    };

    document.addEventListener('click', (e) => {
        const next = (e.target as Element).closest('[data-card-btn]')?.closest<HTMLElement>('[data-tarot]');
        if (next) open(next);
    });
    // sent by the WebMCP tool (webmcp.ts); the card may still be in the deck
    document.addEventListener('show-design', (e) => {
        const next = (e as CustomEvent<HTMLElement>).detail;
        if (dialog.open) return;
        next.closest('section')?.scrollIntoView({behavior: 'instant'});
        document.dispatchEvent(new CustomEvent('draw-up-to', {detail: next}));
        open(next);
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
