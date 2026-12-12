# Product cards and testimonial marquee

The current catalog and compact photo-backed testimonial design is defined in [catalog-lifestyle-design.md](./catalog-lifestyle-design.md). It replaces the original tall review-card dimensions while preserving the two-row marquee and sample-content rules below.

Build target: preserve the established Elastoflex blue site, current hero and story image. Improve the commerce hierarchy and adapt the user's supplied `marquee-01` component.

References: [Saatva mattresses](https://www.saatva.com/mattresses) informs the rating/comfort/price hierarchy and reassurance. [Casper mattresses](https://casper.com/collections/mattresses) informs concise product differentiation and best-seller labelling. The supplied component defines two opposite-moving rows, cards and edge fades. The existing Elastoflex system defines typography, blue palette, spacing and image direction.

Decisions:

- The first three cards follow the current [Best Seller reference lock](./bestseller-reference-lock.md): editorial images, a compact blue star/rating line, three checked benefits, MRP/discount/tax details and a pill Shop Now action beside the price.
- Catalog cards show fractional gold stars; the reference Best Seller cards use one blue star. All numeric ratings have a visible sample-review label. Pricing data, narrow currency spacing and route links remain shared.
- All sample ratings and fictional review content live in `lib/reviews.ts`. The user explicitly approved clearly labelled samples. Do not add verified-buyer labels or structured review data until actual customer content is supplied.
- Reuse the supplied `components/ui/marquee-01.tsx` structure on the home page immediately after the complete collection and on Our Story before its final shopping invitation.
- Adapt the provided Card/CardContent primitives to the project's existing TypeScript/CSS system; no site-wide Tailwind reset, dependency migration or new UI framework is necessary. The dedicated `components/ui/` directory keeps the supplied components and marquee utility together. Existing `components/ui.tsx` remains the separate shared icon/dialog module.
- Replace unrelated SaaS copy and third-party face photographs with clearly labelled mattress sample stories and initial avatars. No external portrait downloads or fictitious verification badges.
- Both rows loop without a visible gap, pause on hover and keyboard focus, and have an explicit Pause/Play control. Duplicate content is hidden from assistive technology. Reduced-motion mode shows the original reviews as a static grid.

Sample content must be replaced with business-approved reviews before commercial launch.

Visual QA evidence: `.qa/premium-bestsellers-1440.png`, `.qa/premium-bestsellers-768.png`, `.qa/premium-bestsellers-390.png`, `.qa/catalog-card-premium.png`, `.qa/testimonials-1440.png` and `.qa/testimonials-390.png`. Checked card hierarchy, gold/blue contrast, consistently framed images, price spacing, responsive typography and CTA alignment. Fixed a reduced-motion selector conflict so duplicate review groups are hidden in the static layout.

Functional validation is available through `npm run verify:reviews`, alongside the full catalog flow suite. It covers every card's ratings, the reference card's benefit and price hierarchy, fractional catalog stars, opposite row directions, pause/play, hover/focus pause, actual shop/quick-add actions, Our Story placement, small-screen overflow and reduced motion.
