import type {Banner} from './sanity';
import {safeHex} from './color';

/**
 * Turns the banner's CMS fields into things the Hero can render safely: CSS variables,
 * layout classes and data attributes. Every value is checked against an allowlist
 * or clamped, so nothing arbitrary reaches the page.
 */

// solid colors only: a gradient picked by mistake is ignored
const solid = (c?: {hex?: string; isGradient?: boolean}) =>
    c && !c.isGradient ? safeHex(c) : undefined;

/** What a banner looks like when its fields are left empty: the One Piece style (src/styles/banner.css). */
export const BANNER_EDGE = '#f1dca3'; // parchment color at the slide's edges, also tints the mobile status bar
const MOTION = {type: 'slide-fade', direction: 'auto', ease: 'power3.out', duration: 1000, delay: 120} as const;

const isLight = (hex: string) => {
    const full = hex.length < 6 ? hex.slice(1).replace(/./g, '$&$&') : hex.slice(1);
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
    return 0.299 * r + 0.587 * g + 0.114 * b > 186;
};

/** `--title-color`, `--title-shadow`, `--body-color` (only the ones that are set). */
export const bannerTextVars = (b: Banner) => {
    const title = solid(b.titleColor);
    const shadow = solid(b.titleShadowColor);
    const body = b.bodyColorMode === 'custom' ? solid(b.bodyColor) : title;
    return [
        title && `--title-color:${title}`,
        // the outline is cream by default; a light title needs a dark one to stay readable
        title && isLight(title) && '--title-outline:#5a3a1a',
        shadow && `--title-shadow:${shadow}`,
        body && `--body-color:${body}`,
    ].filter(Boolean).join(';');
};

/** Classes are written out in full so Tailwind can see them. */
export const figureLayout = (b: Banner) => {
    const side = b.figureSide === 'left' ? 'left' : 'right';
    const applyTo = b.figureSideApplyTo ?? 'both';
    const desktop = applyTo !== 'mobile' ? side : 'right';
    const mobile = applyTo !== 'desktop' ? side : 'center';
    return {
        slide: desktop === 'left' ? 'lg:flex-row-reverse' : '',
        figure: mobile === 'left' ? 'max-lg:self-start' : mobile === 'right' ? 'max-lg:self-end' : '',
        desktopSide: desktop,
    };
};

export const BUTTON_SHAPES = ['classic', 'semi', 'rounded'] as const;
export type ButtonShape = (typeof BUTTON_SHAPES)[number];
/** Pill unless the banner picks another shape. */
export const buttonShape = (b: Banner): ButtonShape =>
    BUTTON_SHAPES.includes(b.buttonShape as ButtonShape) ? (b.buttonShape as ButtonShape) : 'rounded';

/** Explicit button colors from Sanity (they beat the default red and cream). */
export const buttonVars = (b: Banner) => {
    const bg = solid(b.buttonColor);
    const fg = solid(b.buttonTextColor);
    return [bg && `--btn-bg:${bg}`, fg && `--btn-fg:${fg}`].filter(Boolean).join(';');
};

const TYPES = ['slide', 'fade', 'slide-fade', 'none'];
const DIRECTIONS = ['auto', 'left', 'right', 'top', 'bottom'];
const EASES = ['power3.out', 'power2.out', 'expo.out', 'back.out(1.4)', 'elastic.out(1,0.6)', 'sine.inOut', 'none'];
const clamp = (n: unknown, min: number, max: number, fallback: number) =>
    typeof n === 'number' && Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
const pick = <T extends string>(v: unknown, allowed: T[], fallback: T) =>
    allowed.includes(v as T) ? (v as T) : fallback;

/** Data attributes the motion script reads. Empty when the animation is turned off. */
export const figureMotion = (b: Banner, desktopSide: string): Record<string, string> => {
    // explicit fields win over the default feel
    const set = Object.fromEntries(Object.entries(b.figureAnimation ?? {}).filter(([, v]) => v != null));
    const a: NonNullable<Banner['figureAnimation']> = {...MOTION, ...set};
    const type = pick(a.type, TYPES, 'slide-fade');
    if (type === 'none') return {};
    return {
        'data-anim': 'figure',
        'data-anim-type': type,
        'data-anim-dir': pick(a.direction, DIRECTIONS, 'auto'),
        'data-anim-ease': pick(a.ease, EASES, 'power3.out'),
        // the CMS stores milliseconds; GSAP (and the motion script) work in seconds
        'data-anim-dur': String(clamp(a.duration, 200, 3000, 900) / 1000),
        'data-anim-delay': String(clamp(a.delay, 0, 2000, 150) / 1000),
        'data-side': desktopSide,
    };
};

/** Poster layout: the giant word's size (in vw) so short and long words both fill the width. */
export const backdropSize = (text: string) => {
    const chars = Array.from(text).length || 1;
    return Math.min(24, Math.max(7, 94 / (chars * 1.0)));
};

export const posterColors = (b: Banner) => {
    const backdrop = solid(b.backdropColor);
    const accent = solid(b.titleAccentColor);
    return [backdrop && `--backdrop-color:${backdrop}`, accent && `--title-accent:${accent}`]
        .filter(Boolean).join(';');
};

export const titleLines = (title: string) =>
    title.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).slice(0, 4);
