# Testimonial couple background

This is the previous photograph treatment. Both current testimonial sections use a plain pale-blue background, compact heading spacing and review rows without edge fades.

Visual target: the latest user-supplied `Sealy Mattresses.jpg`, with the man seated on the left and the woman reclining on the right. Preserve their poses, smiles and interaction. Replace the timber cot/slat headboard with a contemporary blue upholstered platform and a minimal padded headboard. Remove all branding and printed labels from the mattress.

Use built-in ImageGen to edit the actual photograph, extending only slightly left, right and below. Match the palette by changing the woman's pink cardigan to mist blue and using navy/slate blues, while preserving natural skin tones. Simplify the patterned rug into a subtle blue-grey woven texture. The mattress remains completely unbranded.

Active image: `public/images/testimonials-modern-couple.webp`. Exact edit/outpainting prompt and source path: `public/images/testimonials-modern-couple.prompt.txt`.

The photographic layer is independent of the section height. Desktop/tablet place it beside the left-aligned heading, and mobile places a compact photo below the heading. Soft room/floor blending belongs to the photo only: the review masks remain `none`, edge pseudo-overlays are disabled, and cards are solid white.

The section is 60% of its previous normal-motion rendered height. Recorded old/new heights: 1440px viewport 1564.83→938.95px; 900px 1282.17→770px; 390px 1164.55→698.27px; 320px 1146.88→687.63px; 1920px 1872.03→1123.27px. A flexible spacer uses the remaining space without stretching the photo.

Desktop keeps two review rows. Mobile uses one row containing all eight sample reviews; the additional first-row cards are hidden on desktop, and the reverse row is hidden on mobile, keeping all samples accessible without duplicated visible content. Enlarged avatars, sample disclosures, pause/play and hover/focus pause are preserved. Reduced-motion mode expands the section as needed for the static reading layout. The shared component applies the update on home and Our Story.

Validation: `npm run verify:testimonial-photo` compares actual rendered height against the recorded baseline, confirms a 40% reduction at five viewports, verifies no clipped section content or horizontal overflow, checks all eight sample reviews remain available, and checks image loading, no card-edge fade, controls, Our Story reuse and reduced motion. Screenshots: `.qa/testimonials-modern-1440.png`, `.qa/testimonials-modern-900.png` and `.qa/testimonials-modern-390.png`. Inspected faces, contemporary bed, visible mattress, lack of branding, colour, text contrast and unfaded card edges.
