# Elevated Yachts (added Dec 9, 2026)

- Page: `/elevated-yachts` (`src/components/views/ElevatedYachtsView.tsx`), home teaser `src/components/YachtsTeaser.tsx`
  (between Lifestyle Collections and the South Florida map), data `src/yachts.ts`.
- Fleet source: https://www.miamivipyachts.com/miami-vip-yachts-rentals.html (checked 2026-12-09). Only the 74 vessels
  visible on that page are included; 29 cards that are commented out in its HTML were left out. Specs (length, cruising /
  sleeping guests, staterooms, bathrooms, toys/extras) come from each vessel's "YACHT DETAILS" box on its linked detail page
  (`source` field per yacht), copied as listed. No prices are published there, so the page says "Rate on request".
- Photos: `media-src/yachts-N.b64.json` bundles (decoded at build to `public/media/yachts/` by `scripts/decode-media.mjs`) are the vessel images from that fleet page (card images),
  re-encoded to WebP; `hero-140-mega-yacht-1110.webp` is the "140 Mega Yacht" card image.
- Nothing else from that site (about copy, reviews, contact details, logos) is used.
- Nav: "Yachts" shows in the desktop bar only at >=1600px (the bar has no room below that); always in the mobile menu and footer.
- Inquiries use the existing contact modal (`onOpenContact('general', 'YACHT: ...', 'elevated-yachts')` -> /api/lead).
