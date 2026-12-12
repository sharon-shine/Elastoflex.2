# Catalog and page extension

## Reference lock

Build target: the existing Elastoflex blue sleep storefront. Keep the current hero, image, gradients, badge, typography, palette and scroll behavior. Extend its visual language to the new shopping and editorial pages.

Research: [Saatva mattresses](https://www.saatva.com/mattresses) informed the visible comfort/material/price hierarchy and reassurance beside purchase controls. [Casper mattresses](https://casper.com/mattresses/) informed guided shopping and clear size/feel choices. The existing Elastoflex design is the primary visual source; references supply commerce structure, not copied artwork or branding.

## Decisions

- Show nine unique concept products to fill the requested nine-card collection. The original three stay the Best Sellers; six additional models complete the grid.
- Best Sellers use one enclosed card per model: large consistent photography, short comfort statement, three concrete details, price and a full-width discovery action.
- Keep the complete collection directly after the sleep quiz. Use three columns on desktop/tablet and one on mobile, with a separate View all products link to the searchable/sortable shop.
- Separate product URLs share one catalog and bag state. Search, quiz and comparison lead to the actual product page. Quick add remains available on every card.
- Each product image has a visible short side on the left and a long front panel extending towards the right. Replace the old opposite-facing Luxe Hybrid image. Preserve differences in materials and quilting.
- Combine the home story into an equal split image/text card: no middle gap or inner radii; one clipped outer radius. Stack both halves inside the same container on mobile.
- Our Story explains the brand approach without inventing a founding history, certifications or customer claims.
- Contact offers a real local enquiry save with server validation and a reference. Explicitly state that email is not connected. Do not invent phone numbers, addresses or delivery promises.

## Visual QA

Source truth: current Elastoflex blue design and the requested component arrangement. Evidence: `.qa/bestsellers-desktop.png`, `.qa/catalog-desktop.png`, `.qa/story-card-desktop.png`, `.qa/mattress-directions.png`, plus captures of the five page types at desktop, 900px tablet, 390px and 320px mobile.

Confirmed mattress orientation, shared rounded story border, image/text centre join, type hierarchy, palette, spacing and real route links. Corrected the product page image's inherited fixed height so it scales proportionally on mobile. No horizontal overflow at 320, 390, 768, 1024 and 1440px across home, shop, product, story and contact pages.

Automated checks: production build/type checking; nine product URLs and metadata; filtering/search/sorting/empty state; size/feel/quantity/pricing; cross-page bag persistence; demo checkout validation; mobile navigation; quiz/comparison handoff; dialog keyboard focus; validated contact persistence and invalid/oversized request rejection; unknown product 404. Existing hero motion, reduced motion and touch behavior are covered by the motion suite.

The catalog and policies remain illustrative pending business approval. No real orders or payments are accepted. Enquiry delivery needs the business support connection before launch.

## Story image and price spacing refresh

The user's stacked-mattress photograph supplies the new story image composition: a relaxed woman stretching on three staggered mattresses. Keep the existing joined story card and use mist-blue, slate and navy upholstery to match the website. Original generated asset: `public/images/blue-mattress-stretch.webp`; the exact built-in ImageGen prompt is saved alongside it. The image is absolutely positioned inside the existing photo half so its square source does not increase the story card height.

The story image retains its slow parallax with less overscan (1.1 scale, ±4% drift) to give the raised hands more room in the crop. The hero is unchanged.

All formatted prices use a narrow non-breaking space (U+202F) after the rupee sign. This gives a subtle gap while keeping currency and amount together. Confirmed in product cards, product details and the bag, with responsive story snapshots at 1440, 900 and 390px.
