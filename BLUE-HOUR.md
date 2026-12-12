# Elastoflex — Blue hour

The user requested a more creative parallax hero, a blue palette, and larger typography that feels appropriate for sleep and mattresses. This direction supersedes the first warm-white/terracotta concept. Existing shopping interactions remain part of the brief.

## Reference lock

- **Primary visual direction:** blue-hour bedroom photography and cloud-white bedding. Hypnos' bedroom styling and Porcelain Blue/Moody Elegance collections inform the restful interior mood: https://www.hypnosbeds.com/uk
- **Commerce structure:** Casper informs the short catalog and guided mattress finder: https://casper.com/
- **Product storytelling:** Eight Sleep informs an immersive, image-first opening and the rhythm of product explanations: https://www.eightsleep.com/
- Refero live tools are unavailable. Its bundled typography, motion, and craft references inform hierarchy, restraint, and reduced-motion behavior.

Preserve: full-width real bedroom imagery, midnight navy, pale sky-blue surfaces, consistently large display type, clear shopping actions and a calm pace. Borrow only merchandising clarity and guided discovery from commerce references. No borrowed logos, photographs, testimonials, awards or medical claims.

## Tokens and typography

- Ink: #142c51. Navy panels: #132e57; footer #10294d.
- Primary commerce blue: #2854cc, hover #1e43aa.
- Secondary copy: #60718a. Sky surfaces: #eaf1fb / #f0f5fc. Dividers: #dce5f1.
- Display and interface: self-hosted Plus Jakarta Sans. Softer geometric forms replace the narrow serif. Hero 76–100px desktop / 42–64px mobile at weight 600; section headings 30–56px at weight 500. Body 14–17px, 400/500.
- Whole headings use the same coherent sans-serif system, with tight optical spacing and a more substantial weight.

## Media

The hero follows the user's supplied sleeping-woman reference: an uncovered ivory quilted mattress, powder-blue sleepwear and bedroom background, and a subtle relaxed closed-mouth smile. Generated/edited using ImageGen and stored as `public/images/sleeping-comfort-blue.webp`, with a PNG master and exact prompt alongside it. Desktop keeps its image-specific gradient and overlay group position. The badge is white and optically centered on the text's visible glyphs; “ease in…” is white at 68% opacity, five percentage points below its prior 73%. Tablet (701–1100px) uses a readable navy copy area above the photo, a single soft image mask instead of overlapping gradients, and the badge centered above the text. Mobile keeps its 1020px hero with the same single-mask transition and a gentle bottom navy tint. The top label/icon and scroll cue remain removed. The grouped overlay drifts while the badge rotates one turn with hero scroll progress; reduced-motion preferences disable motion. The story retains the original blue-hour bedroom scene. All images are illustrative product concept art.

## Motion

- Hero entrance: masked headline lines rise into view, then copy and controls settle in. All content is visible without JavaScript.
- Hero scroll: background scene moves more slowly than the document; headline, paired badge/text row and floating comfort card have separate transforms. The “ease in…” row recedes while the circular seal rotates with scroll.
- Lower page: restrained section entrances, an image parallax in the story, and a small rotation of the quiz orbit motif.
- GSAP ScrollTrigger owns animation; Lenis shares its ticker, with one frame loop and proper cleanup. Native touch scrolling is preserved.
- Reduced-motion preference disables parallax, entrances and smooth-wheel interpolation. Dialogs stop background scrolling, retain their own native scrolling, and preserve keyboard focus.
- ResizeObserver refreshes trigger positions after filter/FAQ/font layout changes; no layout reads run in scroll callbacks.

## Content and verification

Product names, INR prices, offers and policies remain illustrative. Checkout is a transparent demo with no payment or order creation. Preserve category filtering, size/feel selection, comparison, quiz recommendations and the persistent bag.

Validate the motion-enabled page at initial, mid-scroll and lower-page states; check mobile, reduced motion, keyboard dialogs and all existing shopping checks. Source truth for visual QA is this reference lock and the user’s blue/parallax brief.
