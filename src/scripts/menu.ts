/**
 * The side menu's MENU tab: a real button, so it works with a tap or the keyboard as well as on
 * hover (hover itself is CSS, see Minibar.astro).
 */
export const initMenu = () => {
    const nav = document.querySelector<HTMLElement>('[data-menu]');
    const btn = nav?.querySelector<HTMLButtonElement>('[data-menu-btn]');
    if (!nav || !btn) return;

    const isOpen = () => nav.dataset.open === 'true';
    const setOpen = (open: boolean) => {
        nav.dataset.open = String(open);
        btn.setAttribute('aria-expanded', String(open));
    };

    btn.addEventListener('click', () => setOpen(!isOpen()));
    nav.addEventListener('click', (e) => {
        if ((e.target as Element).closest('a')) setOpen(false);
    });
    document.addEventListener('pointerdown', (e) => {
        if (isOpen() && !nav.contains(e.target as Node)) setOpen(false);
    });
    nav.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        setOpen(false);
        btn.focus();
    });
};

/**
 * The page can't be scrolled by hand, so after a resize or a device rotation it would stay stuck
 * between two sections. Keep the section that was showing in place.
 */
export const initKeepSection = () => {
    const sections = document.querySelectorAll<HTMLElement>('main > section[id]');
    if (sections.length < 2) return;
    const fromHash = (hash: string) => [...sections].find((s) => `#${s.id}` === hash);

    let current: Element = fromHash(location.hash) ?? sections[0];
    // while a link is scrolling the page, its destination counts, not the sections passing by
    let heading: Element | undefined;
    let timer = 0;
    const headFor = (section?: Element) => {
        if (!section) return;
        current = heading = section;
        clearTimeout(timer);
        timer = window.setTimeout(() => (heading = undefined), 1500);
    };
    headFor(fromHash(location.hash));
    document.addEventListener('click', (e) => {
        const link = (e.target as Element).closest<HTMLAnchorElement>('a[href*="#"]');
        if (link) headFor(fromHash(link.hash));
    });

    const observer = new IntersectionObserver(
        (entries) => {
            for (const {target, isIntersecting} of entries) if (isIntersecting && !heading) current = target;
        },
        // the section crossing the middle of the screen
        {rootMargin: '-50% 0px -50% 0px'},
    );
    sections.forEach((s) => observer.observe(s));
    // switching language stays on the same section
    document.querySelectorAll<HTMLAnchorElement>('[data-lang-link]').forEach((link) =>
        link.addEventListener('click', () => (link.hash = current.id)),
    );
    addEventListener('resize', () => current.scrollIntoView({behavior: 'instant', block: 'start'}));
};
