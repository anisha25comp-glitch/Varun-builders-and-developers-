# Architecture & Design — Varun Builders & Developers

## Product and architecture
A public, static Vite homepage for Varun Builders & Developers in Badlapur. The user's latest reference is the current root homepage at `https://varundevelopers.co.in/`, not the portfolio-only route. Reuse its same theme files and homepage composition: full-screen hero with photo carousel, scroll-linked parallax, repositioned hero description/Explore action beside a first-screen contact action dock, and no middle/vertical decorative cross-lines; split about/credibility section; photo-led interlude; stacked project cards; dark “Why Varun” rows; values/vision section; and footer. Replace all old Pune/Harsh facts, images and brand marks with PDF-supported Varun Builders & Developers facts and the six retained original portfolio photos.

Use the existing static Vite build. The homepage stays in `client/index.html`; make `/enquiry/` a real nested HTML entry so the dev Preview and static build both serve its own form page. Keep shared form styling/script in `client/public/enquiry/`. Declare `/` and `/enquiry/` in `client/public/manus-routes.json`. No application server, database, dependency, or form-data storage is required: the form validates in the browser and opens a WhatsApp draft at `wa.me/919004659331` for the visitor to review and send. Keep all user-provided content in initial HTML.

The local `client/public/original-theme/` theme supplies typography, colors, responsive rules, hero scroll treatment, project-stack effects, and reveals. Add only the original `hero-carousel.js` from the source theme for background slide tabs; keep it logo-independent. Adapt section content to the PDF rather than importing live-page copy. Do not include the legacy logo, favicon, logo-shaped values mask, or branded film poster/video. No publication is authorized; current project remains unpublished.

## Visual direction carried forward from the root reference
- **Design Movement:** Editorial architecture portfolio with cinematic, restrained full-bleed photography and large typography.
- **Core Principles:** Match the source layout and motion; keep its dark photographic hero and white/near-black alternating sections; use original retained photos; replace company/project facts only with the supplied PDF.
- **Color Philosophy:** Preserve the source's deep charcoal/black, warm white, muted gold accent, and dark hero grading; no new palette.
- **Layout Paradigm:** Full-viewport sticky hero with the description/Explore action in the lower hero row beside a compact contact dock, spacious editorial introduction, large image-led stacked cards, and a single freestanding water-glass Vision/Mission/values card on a photo-free dark field.
- **Signature Elements:** The thin header rule (without middle/vertical cross-lines), a typographic split headline used once, symmetrical forest-green/gold action buttons, oversized photo cards, and restrained gold labels.
- **Interaction Philosophy:** Minimal fixed menu, accessible hero slide controls, functional anchor and action buttons (including Locate Us), an accessible icon-only WhatsApp control, scroll-linked hero/project transitions, and direct phone/WhatsApp actions. Form data remains on the visitor's device until WhatsApp opens.
- **Animation:** Preserve staged hero headline/action entrances, auto-advancing background-photo carousel with manual controls, sticky hero image/copy parallax, image zoom, project-stack transitions, and section reveals. Respect `prefers-reduced-motion`; do not require a logo to trigger or perform any animation.
- **Typography System:** Use the original Inter-style sans for body and primary hero, contrasted with the local Gilda Display-style serif for selected phrases and editorial headings.
- **Brand Essence:** Thoughtful Badlapur homes shaped around comfort, quality, and dependable relationships; grounded, caring, trustworthy.
- **Brand Voice:** Warm, direct language from the PDF, including “Building Dreams. Creating Landmarks. Delivering Trust.” and the hero-only “Your Dream Home. Our Commitment.” Do not repeat either line as decorative filler.
- **Wordmark & Logo:** All previous logo assets and favicon stay excluded. Keep the original header/menu/footer brand spaces blank for a future user-supplied logo; no logo-shaped image mask or logo in the hero animation.
- **Signature Brand Color:** Preserve the theme's muted gold `#947527`/`#d4ad54` accents, not a newly invented palette.

## Photography and source record
- Root homepage visual/motion reference: `https://varundevelopers.co.in/` (fetched 2026-12-30).
- Earlier portfolio layout/reference: `https://varundevelopers.co.in/portfolio/` (kept as the source of the six photos; the homepage reference now governs composition).
- Original photo source base: `https://varundevelopers.co.in/wp-content/uploads/2026/08/`; original photo files were `Harsh-Isha.webp`, `Harsh-Emerald.webp`, `Harsh-Orchid.webp`, `Harsh-Paradise.webp`, `Harsh-Vihar.webp`, and `Harsh-Krupa.webp`. Local copies are `client/public/images/legacy-01.webp` through `legacy-06.webp`; their visual content is retained, while their former project names are not presented as current information.
- Original theme source: `https://varundevelopers.co.in/wp-content/themes/varun-developers/` (theme version 1.6). Local CSS and JS live under `client/public/original-theme/`; `hero-carousel.js` is the original independent slide-control animation.
- Removed from reproduction: source-site wordmark/favicons, values logo-mask assets/animation, and the branded film poster/video, because the user asked to omit the old logo and all informational copy must be updated.
- All company, project, amenity, vision, mission, address, and phone facts come from `/home/ubuntu/upload/Newweb.pdf`; verify status wording against `requirements.md`.
