import {getImage} from "astro:assets";
import type {Lang} from "../i18n";
import {sanityClient} from "sanity:client";
import {createImageUrlBuilder} from "@sanity/image-url";

const builder = createImageUrlBuilder(sanityClient);
export const urlFor = (source: any) => builder.image(source);

/** Pixel size of an image after its Sanity crop, read from its asset id (`image-<hash>-720x960-png`). */
const sizeOf = (source: any) => {
    const [, w, h] = /-(\d+)x(\d+)-/.exec(source?.asset?._ref ?? '') ?? [];
    const {left = 0, right = 0, top = 0, bottom = 0} = source?.crop ?? {};
    return {width: Math.round(Number(w ?? 720) * (1 - left - right)), height: Math.round(Number(h ?? 960) * (1 - top - bottom))};
};
/** Width / height of an image. */
export const aspectOf = (source: any) => {
    const {width, height} = sizeOf(source);
    return width / height;
};

/**
 * `src` + `srcset` so each device downloads only the size it needs.
 * The files are copied to our own domain at build time: the AI-crawler blocks in public/.htaccess
 * only protect images we serve ourselves, not ones on Sanity's CDN. Don't link to cdn.sanity.io.
 */
export const responsiveImage = async (source: any, widths: number[]) => {
    const {width, height} = sizeOf(source);
    // never larger than the original
    const sizes = [...new Set(widths.map((w) => Math.min(w, width)))];
    const src = urlFor(source).url();
    const at = (w: number) => getImage({src, width: w, height: Math.round((w * height) / width), format: 'webp'});
    const images = await Promise.all(sizes.map(at));
    return {
        src: images[Math.floor(sizes.length / 2)].src,
        srcset: images.map((image, i) => `${image.src} ${sizes[i]}w`).join(', '),
    };
};

/** When anything shown on the site was last published. */
export const getLastUpdate = () =>
    sanityClient.fetch<string | null>(`*[_type in ["product", "banner"]] | order(_updatedAt desc)[0]._updatedAt`);

/** The text in the page's language, or the other language's when it hasn't been translated yet. */
const pick = (lang: Lang, en?: string, el?: string) => {
    const [first, second] = lang === 'el' ? [el, en] : [en, el];
    return first?.trim() ? first : second;
};

// ---------- Products ----------

export interface Colorway {
    colorName: string;
    colorHex: string;
    mockup: any;
    extraImages?: any[];
}

export interface Design {
    name: string;
    artwork: any;
    availability: 'always' | 'seasonal' | 'retired';
    availabilityNote?: string;
    colorways: Colorway[];
}

export interface Product {
    _id: string;
    title: string;
    category: 'tee' | 'postcard' | 'poster' | 'sticker';
    main_artwork: any;
    description?: string;
    descriptionEl?: string;
    order?: number;
    designs: Design[];
}

/** Products by `order` ascending; unordered ones go last, oldest first. */
const PRODUCT_QUERY = `
  *[_type == "product"] | order(coalesce(order, 999999) asc, _createdAt asc) {
    _id, title, category, main_artwork, description, descriptionEl, order,
    designs[]{
      name, artwork, availability, availabilityNote,
      colorways[]{ colorName, colorHex, mockup, extraImages }
    }
  }
`;

export const getProducts = async (lang: Lang) =>
    (await sanityClient.fetch<Product[]>(PRODUCT_QUERY)).map((p) => ({...p, description: pick(lang, p.description, p.descriptionEl)}));

// ---------- Banners ----------

export interface Banner {
    _id: string;
    title: string;
    titleEl?: string;
    description?: string;
    descriptionEl?: string;
    background?: any;
    figure: any;
    linkLabel?: string;
    linkLabelEl?: string;
    linkHref?: string;
    figureSide?: 'left' | 'right';
    figureSideApplyTo?: 'both' | 'desktop' | 'mobile';
    figureAnimation?: {
        type?: 'slide' | 'fade' | 'slide-fade' | 'none';
        direction?: 'auto' | 'left' | 'right' | 'top' | 'bottom';
        ease?: string;
        duration?: number;
        delay?: number;
    };
    titleColor?: {hex?: string};
    titleShadowColor?: {hex?: string};
    bodyColorMode?: 'same' | 'custom';
    bodyColor?: {hex?: string};
    buttonShape?: string;
    buttonColor?: {hex?: string};
    buttonTextColor?: {hex?: string};
    layout?: 'split' | 'poster';
    posterFigure?: 'left' | 'center' | 'right';
    backdropText?: string;
    backdropColor?: {hex?: string};
    tags?: string[];
    sideText?: string;
    titleAccentLine?: number;
    titleAccentColor?: {hex?: string};
}

const BANNER_QUERY = `
  *[_type == "banner" && active != false] | order(order asc) {
    _id, title, titleEl, description, descriptionEl,
    background{ ..., "alt": alt },
    figure{ ..., "alt": alt },
    linkLabel, linkLabelEl, linkHref,
    figureSide, figureSideApplyTo, figureAnimation,
    titleColor{hex}, titleShadowColor{hex}, bodyColorMode, bodyColor{hex},
    buttonShape, buttonColor{hex}, buttonTextColor{hex},
    layout, posterFigure, backdropText, backdropColor{hex}, tags, sideText, titleAccentLine, titleAccentColor{hex}
  }
`;

export const getBanners = async (lang: Lang) =>
    (await sanityClient.fetch<Banner[]>(BANNER_QUERY)).map((b) => ({
        ...b,
        title: pick(lang, b.title, b.titleEl) ?? '',
        description: pick(lang, b.description, b.descriptionEl),
        linkLabel: pick(lang, b.linkLabel, b.linkLabelEl),
    }));
