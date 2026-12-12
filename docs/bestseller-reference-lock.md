# Best Seller reference refresh

Primary visual target: the user-supplied four-card Emma screenshot. Keep Elastoflex's three existing Best Sellers, names, prices, sample-data labels and blue brand system.

Card sequence: full-bleed 4:3 image; single blue star with numeric score and clearly labelled sample-review count; mattress name; three checked benefits; a bottom divider; MRP and discount above the sale price and tax note; pill-shaped Shop Now action on the right. The price is explicitly identified as the starting Single-size price. Use blue actions, blue discounts, white cards on the page’s white background. Keep the supplied screenshot as the dominant structure rather than mixing it with the previous card layout.

Imagery: regenerate three separate photographic assets using the user screenshot for scene composition and each existing mattress for material/product identity. Original: tactile rounded-corner close-up against a blue backdrop. Ortho Balance: a straight-on, sunlit bedroom scene with navy/mist-blue walls. Luxe Hybrid: an overhead three-quarter bedroom image with visible quilting and mattress depth. No copied brand names, logos, UI or proprietary product claims. The existing catalog pack shots remain available for the rest of the catalog and shopping bag; new editorial images are scoped to the Best Seller cards.

The compact reference rating uses the already approved illustrative ratings. Do not copy the screenshot's purchase counts or competitor product claims. Testimonials and the hero remain in their established positions.

The latest card-only background request is implemented by `bestseller-card-band`: a viewport-wide `#f2f6fc` strip around the three cards. The section title and introduction above, and assurance row below, remain white.

Generated asset paths, built-in ImageGen mode and exact prompts are saved in [bestseller-image-prompts.md](./bestseller-image-prompts.md). The three WebP files total approximately 629 KB.

Validation: production build/type checking and the review/card browser suite passed. Inspected `.qa/premium-bestsellers-1440.png`, `.qa/premium-bestsellers-768.png` and `.qa/premium-bestsellers-390.png` against the supplied screenshot. The desktop cards use the side-by-side price/action layout; narrow tablet cards place the action below pricing, and mobile uses one full card per row. No horizontal page/card overflow at 320, 390, 768 or 1024px. Product links open their actual pages; catalog quick add and shared testimonials continue to work.

## Original branded close-up

The latest supplied corner photograph defines the Original image precisely: sculpted white quilting, a thick branded blue fabric band and dark vertically stitched side panels. The generated version uses the lowercase Elastoflex wordmark and wave mark, with THE ORIGINAL and an 8-inch identifier. The Best Seller section background is transparent so it matches the white page. Active asset: `public/images/bestseller-original-branded.webp`; exact built-in ImageGen edit prompt: `public/images/bestseller-original-branded.prompt.txt`.
