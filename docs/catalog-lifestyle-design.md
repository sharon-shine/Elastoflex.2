# Catalog lifestyle refresh

Reference lock: the latest user-supplied Sleepwell card screenshot. Keep Elastoflex branding and its current blue palette; adapt the card structure, not competitor names, purchase claims or product specifications.

All catalog cards use front-facing bedroom photographs, a blue offer ribbon, a functional favourite heart, a category/best-seller and comfort kicker, product name, sample-rating line, two round feature icons, sale/regular prices and a savings badge. The full-width Select Size action opens the existing size/feel dialog. The image and name open the product page.

Nine bedroom photographs are generated with the screenshot as composition reference and each product image as material reference. Keep each mattress identifiable and its top/side panels uncovered. Bedroom colours use navy, mist blue, cloud white and restrained neutral materials.

Interpret the user's `^0%` as 60% of the current testimonial card height. Target approximately 180px tall by 560px wide on desktop, with a compact name/avatar header and the title embedded in the quote. Enlarge initial avatars from 36px to 48px and names from 12px to 15px. Keep the full quote readable and allow height to grow on narrow or reduced-motion layouts.

The home and Our Story testimonials use a plain pale-blue background and review rows without edge masks. Sample disclosures, pause controls and the reduced-motion layout are available on both pages.

Add a full-width `#f2f6fc` band behind the Best Seller grid only. Keep its title, introduction, comparison action and reassurance row on the white page. The grid remains aligned to the same content edges.

Favourites persist locally in `elastoflex-wishlist-v1`; this is a local browsing preference, with no account or server connection.

Catalog asset paths and exact built-in ImageGen prompts are recorded in [catalog-bedroom-prompts.md](./catalog-bedroom-prompts.md).

Visual QA evidence: `.qa/catalog-reference-1440.png`, `.qa/catalog-reference-768.png`, `.qa/catalog-reference-390.png`, `.qa/compact-reviews-1440.png`, `.qa/compact-reviews-390.png`, `.qa/bestseller-card-band-1440.png` and `.qa/catalog-room-directions.png`. Confirmed coherent front-facing bedrooms, the supplied offer/feature/rating/size hierarchy, a full-width card-only band, complete quote content at 560×180px, 48px avatars and larger names. Tablet/mobile layouts do not overflow, and reduced-motion review cards expand as needed rather than hiding text.

The targeted browser suite covers image loading, nine offer and discount badges, two feature icons per card, favourite persistence after reload and route changes, size selection and bag handoff, band geometry, review dimensions/content fit, shared Our Story styling and reduced motion.
