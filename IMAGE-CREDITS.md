# Image Credits & Asset Inventory — Hendii (hendii.com)

All visual assets on `hendii.com` are 100% original, Hendii-branded, white-theme assets created specifically for this website. Zero stock team photos, zero third-party copyrighted assets, and zero dark-mode placeholder mockups from the old SPA are used.

## 1. Brand Logo & Icons (`public/` & `public/images/brand/`)
- **Logo recreation basis**: Original Hendii handwritten violet wordmark + paper airplane + "DIGITAL MARKETING" mark from the brand's official logo asset (`hendii_logo_1785220652133.jpg`), recreated cleanly as vector SVG (`public/images/brand/hendii-logo.svg`) and exported via `scripts/generate-assets.mjs` (`@resvg/resvg-js` + `sharp`) into `.webp` and `.png`.
- **Favicons**: `favicon.svg`, `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png` — original Hendii violet monogram + paper-plane spark icon.

## 2. White-Theme Illustrations (`public/images/`)
- `public/images/pages/*` (5 WebP visuals): Custom SVG-to-WebP architectural growth cards for About, How I Work, Free SEO Audit, Pricing, and Rajasthan Coverage.
- `public/images/services/*` (13 WebP visuals): Custom service-specific white/violet cards for all 13 service pages.
- `public/images/locations/*` (9 WebP visuals): Custom city-labeled cards for Jaipur, Jodhpur, Udaipur, Kota, Ajmer, Bikaner, Alwar, Bhilwara, and Sikar.
- `public/images/industries/*` (9 WebP visuals): Custom vertical-labeled cards for all 9 industry pages.
- `public/images/blog/*` (12 WebP visuals): Custom featured editorial visuals for all 12 blog posts.

## 3. Per-Page Open Graph Images (`public/images/og/*.png`)
- 60+ custom `1200x630` PNG Open Graph / Twitter Card images generated programmatically in `scripts/generate-assets.mjs` with page-specific titles, categories, and Hendii branding.

## 4. Personal Photo Placeholder
- `/about/` includes `[TODO: add my real photo]` where Hendii's authentic portrait will be placed once provided by the owner.
