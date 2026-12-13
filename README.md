# Elastoflex storefront

A shopping-focused client preview for Elastoflex by Thomson Elastomers. The storefront combines purchase-first browsing with a mattress campaign and the navy, blue and green Elastoflex identity from the client’s brochure.

## Run locally

```sh
npm install
npm run dev
```

Open http://127.0.0.1:3000. For a production preview, run `npm run build` and then `npm start`.

## Validate

```sh
npm run typecheck
npm run verify:shopping
npm run verify:banners
npm run build
```

The shopping check runs against an already-running local server, using Microsoft Edge on Windows. It checks seven viewport widths (320, 360, 390, 430, 700, 900 and 1440 px), first-screen hero pricing and mobile product visibility, mobile search focus and dismissal, homepage comfort filters, material tabs, combined shop filters, sorting, favourites, product galleries, live size pricing, cart persistence, quantity totals, mobile filter/navigation sheets, the mattress finder and demo checkout. A touch-enabled phone context checks comfort selection, product navigation and Buy now. Screenshots and results are saved in the ignored `.qa` directory. Set `STORE_URL` to test a different local port or preview.

The older `verify:*` scripts cover the previous editorial demo design; `verify` and `verify:shopping` are the current storefront checks.

## Client brochure and product data

The source is the client-supplied Adobe Acrobat brochure: https://acrobat.adobe.com/id/urn:aaid:sc:AP:9dccd573-7c95-43f6-b7ed-6c2c7aac7352 (26 PDF pages).

- Actual product and detail photographs were extracted into `public/images/brochure/` and encoded as lossless WebP. Transparency is retained where present. Detail photographs are cropped from page collages to exclude old embedded captions; their native pixels are retained.
- Six mattress models: Luminous, Universe, Polaris, Vega, Sirius and Pegasus. The catalog also includes the brochure’s latex topper, adjustable bed base and Curtis headboard.
- Visible product pages and the summary table supply 15 cm, 20 cm and 25 cm profiles, medium/firmer feels, Climazone fabric and seven-zone latex support. Sirius includes a 5 cm topper.
- The PDF contains legacy underlying text with conflicting model names and measurements. Visible corrected content takes precedence. The sixth mattress is called Pegasus in the specification table, although another page carries a different label; the product page explicitly notes that its final name/specification needs confirmation.
- Prices and reference MRPs are client-authorised samples (for example, Luminous ₹21,890 and Polaris ₹29,000). Sample pricing is identified in the header, cards, detail pages and footer. Product listings do not display fabricated rating counts. The restored homepage review marquee uses clearly labelled illustrative sample reviews; each card and the section disclosure identify them as design examples.
- Bed bases, headboards and styling accessories in mattress photographs are sold separately unless the listing explicitly includes them.
- Brochure contact details for Thomson Elastomers are used on the contact page and footer. The brochure’s 10-year guarantee is described subject to final terms. No unsupported 100-night trial or guaranteed free delivery is advertised.

## Premium homepage

The homepage opens with a four-banner campaign carousel: the sleeping woman, a feature-focused latex cutaway, a generated morning bedroom and a generated material close-up. Each has its own headline, with clear collection pricing and a consistently positioned Shop mattresses action. The second banner highlights seven-zone support, natural latex and the Climazone cover; it replaces the repeated floating-mattress image. A curated four-product selection follows, with working Medium/Firmer comfort filters and a link to all six mattresses. Three category tiles, supporting campaign offers, natural-latex benefits, the three-question mattress finder, the original “Life asks a lot of you” story, material exploration, the sample-review marquee, FAQs and the closing invitation complete the page. Brochure photographs identify actual products; campaign imagery is described as illustration. Home is linked explicitly in desktop and mobile navigation.

The sleeping-woman banner is first on every visit. Banners slide and fade automatically every three seconds when images are ready, including after a manual selection or swipe. As requested, there is no pause/play button and hover, keyboard focus and offscreen scrolling do not stop rotation. Position indicators, progress bars, direct selection, keyboard arrows/Home/End and mobile swipes remain. Reduced-motion preferences remove slide travel while automatic changes continue; hidden browser tabs suspend the timer until visible again. `verify:banners` checks a complete phone autoplay loop, continued rotation after interaction, keyboard and native touch controls, four banner layouts at four widths, and reduced motion. Generated WebP assets, exact prompts and provenance are in `public/images/banners/`.

Review scrolling pauses on hover, focus or the Pause button. Reduced-motion preferences stop animation and allow manual horizontal scrolling. All restored purchase, quiz, comparison and contact links remain functional.

## Mobile experience

At 700 px and below, the homepage uses an aligned logo and icon header, expandable product search, and a single campaign canvas with the headline above the mattress. The opening price and shopping button stay together. Both the curated home collection and the full shop use two-column product browsing, with the first home product photographs visible in the opening screen. Locally hosted Manrope and DM Sans provide a consistent type scale; home content shares the same horizontal margins.

The materials section lets shoppers explore natural latex, seven-zone support and the breathable cover through real brochure detail photographs and keyboard-accessible tabs. Story, benefits, the finder, reviews and the closing campaign remain part of the homepage. Product pages use a larger gallery, clearer size choices and a fixed purchase bar. Motion respects reduced-motion preferences, and purchase controls accommodate phone safe areas.

Campaign and product-card images use Next.js responsive image delivery. The browser receives a size appropriate for its viewport and pixel density, and the hero is preloaded. Original source artwork and lossless brochure extractions remain in `public/images/`.

## Shopping behaviour

Search and category links use `/shop?q=...&category=...&feel=...`. Desktop has a filter sidebar; mobile has a filter sheet and two-column listings. Product pages include galleries, a size selector, quantity controls, specification tabs and a sticky mobile Add to cart / Buy now bar.

Cart and favourites are saved on the current device. Delivery PIN entry records the requested PIN in page state and asks the shopper to confirm availability with the team; it does not claim a live serviceability check. Checkout remains a clearly labelled demonstration: it does not create an order, take payment or save/submit checkout details. Contact enquiries are stored locally on the server in `.data/contact-inquiries.jsonl`; email delivery is not connected.

Before accepting real orders, confirm final product names/specifications, sizes, inventory, prices, tax treatment, delivery, warranty and returns. Connect payment processing and order fulfilment separately.
