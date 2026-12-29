# Architecture & Design — Varun Builders & Developers

## Product and architecture
A public single-page portfolio for Varun Builders & Developers, Badlapur. The user explicitly wants the same presentation as the supplied original portfolio website, with the information changed and photographs retained—not a redesign. Preserve the original's white background, high whitespace, compact top header/menu, oversized split headline/paragraph, thin horizontal rules, featured project-photo cards, understated footer, and overall page rhythm. Keep the actual original project images and their card-style placement; replace all company, project, and contact copy with the PDF's details.

Use Vite's existing static build with the main page and metadata directly in `client/index.html`; keep the principal content available in initial HTML. `client/src/index.css` owns faithful responsive styling. `client/src/main.ts` handles the compact navigation toggle, current-year display, and progressive scroll reveals. `client/public/manus-routes.json` declares `/`. No server, account, database, new framework, or new dependency is required. Project status and content facts are defined in `requirements.md`.

## Visual direction carried forward from the original
- **Design Movement:** Minimal contemporary architecture portfolio—white canvas, large editorial type, fine divider rules, controlled metallic-gold accents, and large documentary/project photography.
- **Core Principles:** Preserve the reference layout; let original photography and typography lead; present all details cleanly without decorative cards or a new color system; keep links, navigation, and contact direct.
- **Color Philosophy:** White and near-black remain dominant as in the reference; muted bronze/gold is reserved for italic title accents, labels, and small rules.
- **Layout Paradigm:** Wide centered content area; split intro with heading left and copy right; project section label/intro followed by large alternating image-led cards; compact sections and footer.
- **Signature Elements:** Double-slash uppercase eyebrow labels, very large black sans headings with gold serif italic phrase, and a fine horizontal divider.
- **Interaction Philosophy:** Keep the original concise menu and familiar anchor navigation. Use direct phone and WhatsApp links; do not add a nonfunctional inquiry form.
- **Animation:** Use a short, gentle headline/intro entrance, low-distance scroll reveals for editorial sections and project cards, and restrained photo zoom on hover. Motion must not shift the layout, delay access to content, or add decorative effects inconsistent with the reference. Honor `prefers-reduced-motion`; without JavaScript, all content remains visible.
- **Typography System:** Use the original-style sans-serif for body and main headline, with a contrasting serif italic for highlighted words. Maintain generous line-height and high whitespace.
- **Brand Essence:** Badlapur homes made with care, practical planning, and dependable relationships. Thoughtful, grounded, trustworthy.
- **Brand Voice:** Keep the PDF's warm, direct promise. Use “Building Dreams. Creating Landmarks. Delivering Trust.” and “Your Dream Home. Our Commitment.”
- **Wordmark & Logo:** Preserve the compact architecture-mark-and-wordmark position from the original header, while changing the wording to Varun Builders & Developers.
- **Signature Brand Color:** Muted gold `#947527`, matching the original page's understated highlight.

## Photography and source record
Reuse the six exact photo assets from the old portfolio; keep their large landscape image-led card treatment. Project copy is updated from the supplied PDF. The photos remain the original ones, as requested.

- Original portfolio visual reference: https://varundevelopers.co.in/portfolio/
- Original photos are sourced from `https://varundevelopers.co.in/wp-content/uploads/2026/08/`: `Harsh-Isha.webp`, `Harsh-Emerald.webp`, `Harsh-Orchid.webp`, `Harsh-Paradise.webp`, `Harsh-Vihar.webp`, and `Harsh-Krupa.webp`. Local copies in `client/public/images/legacy-01.webp` through `legacy-06.webp` are used by the site.
- Company and project facts are drawn from the user-supplied `Newweb.pdf`.
