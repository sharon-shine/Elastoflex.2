# Elastoflex storefront

A shopping-focused client preview for Elastoflex by Thomson Elastomers. The layout follows the supplied Flipkart desktop and mobile references while using the navy, white and green Elastoflex identity from the client’s brochure.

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
npm run build
```

The shopping check runs against an already-running local server, using Microsoft Edge on Windows. It checks five viewport widths (320, 360, 390, 900 and 1440 px), first-screen hero product pricing, search, combined filters, sorting, favourites, product galleries, keyboard tabs, live size pricing, cart persistence, quantity totals, mobile filter/navigation sheets, the mattress finder and demo checkout. Screenshots and results are saved in the ignored `.qa` directory. Set `STORE_URL` to test a different local port or preview.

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

The homepage combines the previous brand-led design with the current shopping flow: a lifestyle hero with an immediate product-price link, category shortcuts and brochure product cards, supporting campaign offers, natural-latex benefits, the three-question mattress finder, the original “Life asks a lot of you” story, seven-zone sleep science, the sample-review marquee, FAQs and the floating-mattress closing invitation. The shop listing and product-detail layouts stay focused on buying. Home is linked explicitly in desktop and mobile navigation.

Review scrolling pauses on hover, focus or the Pause button. Reduced-motion preferences stop animation and allow manual horizontal scrolling. All restored purchase, quiz, comparison and contact links remain functional.

## Shopping behaviour

Search and category links use `/shop?q=...&category=...&feel=...`. Desktop has a filter sidebar; mobile has a filter sheet and two-column listings. Product pages include galleries, a size selector, quantity controls, specification tabs and a sticky mobile Add to cart / Buy now bar.

Cart and favourites are saved on the current device. Delivery PIN entry records the requested PIN in page state and asks the shopper to confirm availability with the team; it does not claim a live serviceability check. Checkout remains a clearly labelled demonstration: it does not create an order, take payment or save/submit checkout details. Contact enquiries are stored locally on the server in `.data/contact-inquiries.jsonl`; email delivery is not connected.

Before accepting real orders, confirm final product names/specifications, sizes, inventory, prices, tax treatment, delivery, warranty and returns. Connect payment processing and order fulfilment separately.
