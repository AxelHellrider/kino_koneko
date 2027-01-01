// @ts-check
import {defineConfig, fontProviders} from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sanity from "@sanity/astro";
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
    // public address: used for the canonical link and social previews
    // (also written in public/robots.txt, public/sitemap.xml and public/.htaccess)
    site: 'https://kinokoneko.art',
    // files mirror src/pages: 404.html, about.html, el/index.html, ... so the paths in .htaccess stay simple
    build: {format: 'preserve'},
    // texts are in src/i18n; Greek pages are in src/pages/el
    i18n: {locales: ['en', 'el'], defaultLocale: 'en'},
    security: {
        // hashes every inline script Astro emits; anything injected is blocked
        csp: {
            // inline `style` attributes (per-card colors, banner backgrounds) can't be hashed
            styleDirective: {resources: ["'self'", "'unsafe-inline'"]},
            directives: [
                "default-src 'none'",
                "img-src 'self' data:",
                "font-src 'self'",
                "connect-src 'self'",
                "object-src 'none'",
                "base-uri 'self'",
                "form-action 'none'",
            ],
        },
    },
    // Sanity images are downloaded and served from our own domain (see responsiveImage in src/lib/sanity.ts)
    image: {domains: ['cdn.sanity.io']},
    vite: {
        plugins: [tailwindcss()],
    },
    integrations: [
        icon({
            include: {
                pixelarticons: ["home", "info-box", "shirt", "chat", "pause", "play", "close"]
            },
        }),
        sanity({
            projectId: "g1i4dle8",
            dataset: "production",
            useCdn: false, // only queried at build time, so favour freshness over the CDN
            perspective: 'published',
            apiVersion: '2026-10-16'
        }),
    ],
    fonts: [
        {
            name: "Dela Gothic One",
            cssVariable: "--font-retro-pop",
            provider: fontProviders.fontsource(),
            weights: ["400"],
            subsets: ["latin", "latin-ext", "greek"],
            fallbacks: ["sans-serif"],
        },
        {
            // running text on the Greek pages: Dela Gothic One draws a lowercase chi like a capital one
            name: "Commissioner",
            cssVariable: "--font-greek-text",
            provider: fontProviders.fontsource(),
            weights: ["700", "900"],
            styles: ["normal"],
            subsets: ["latin", "greek"],
            fallbacks: ["sans-serif"],
        },
    ],
});
