# SAVVY Publications — SSLCommerz Demo Checkout

**DEMO ONLY — আসল পেমেন্ট না। No real payment, no real order, no book unlock.**

A standalone static demo of how the SAVVY Publications checkout will look with
SSLCommerz. It shows a sample book page, a checkout summary in BDT, and a demo
gateway page styled like the SSLCommerz gateway (test card + bKash test option),
followed by a demo success screen.

## What this is

- Sample book: **Vocab Savvy — Sample Book**, ৳250 BDT (a clearly generic sample —
  no invented author, no testimonials).
- Test card shown on the gateway: `4111 1111 1111 1111`, expiry `12/30`, CVV `123`
  — labelled **TEST CARD**. Test bKash number: `01XXXXXXXXX`.
- Every screen carries a visible **DEMO — আসল পেমেন্ট না** banner.
- Client-side only. No backend, no secrets, no real payment, no external payment
  links, no entitlement or book unlocking.

## What this is NOT

- Not a real store, not a real SSLCommerz integration, not a real order.
- Real payment will be added later, with real SSLCommerz credentials, on the main
  SAVVY Publications platform.

## Files

- `index.html` — book page, checkout, demo gateway, and demo success views
- `styles.css` — DESIGN-V2 (2026-12-02): very professional + clean, human feel.
  Restrained cool palette — ice blue + deep pine + warm stone/ivory + sparing
  warm amber accent; generous whitespace, strict grid, one clear focal point
  per screen (the hero). Human nature imagery: reader on a hillside, hiker on
  a snowy ridge, person by a mountain lake (silhouettes/back views, no faces).
  LIVE feel: gentle hero drift + soft fade-in, transform/opacity only, all
  motion off under `prefers-reduced-motion`. Readability first: measured WCAG
  AA contrast — ink 14.45:1, muted 7.51:1, pine 11.74:1, white-on-pine 12.16:1,
  demo banner 9.37:1, amber text 5.71:1 — all pass 4.5:1. All text sits on
  solid surfaces, never on busy photo areas.
- `images/nature-v2/` — v2 human-nature images (2026-12-02): `snow-peak-hiker-hero.jpg`
  (hero — snow-covered mountain peak at dawn, lone hiker silhouette),
  `green-hill-valley-reader.jpg`, `mountain-lake-dawn.jpg`,
  `glacier-ice-detail.jpg`, `warm-reading-nature.jpg`. The hero uses
  `images/nature-v2/snow-peak-hiker-hero.jpg`. The earlier
  `images/misty-forest-hero.jpg` is kept in the repo but no longer used.
- `app.js` — view switching and demo cart logic only (unchanged by DESIGN-V2)
- 3D library touch (2026-12-02): the sample book stands as a real CSS-3D book
  on a wooden shelf (front cover, spine, page edges, top pages; subtle hover
  pull-out) and opens its pages when the checkout view appears. CSS 3D only —
  no WebGL, no JS, transform/opacity only, all motion off under
  `prefers-reduced-motion`, flat-cover fallback without 3D support.
  Shelf vignettes use the generated library images in `images/library-3d/`:
  `book-spines-row.jpg` (backdrop behind the book), `library-room-hero.jpg`
  (backdrop behind the open book on checkout), `wood-shelf-texture.jpg`
  (the shelf plank itself).
- Buttons — one system (BUTTON-SYSTEM 2026-12-02): Primary filled deep pine,
  Secondary outline, Ghost text, Danger red outline; sizes Small 36px / Medium
  48px / Large 56px with fixed height, padding, font size and radius; exactly
  one primary per screen/section; hover lift, focus-visible ring, active press,
  disabled muted; full-width stacked on mobile. Same action, same label and
  same style everywhere ("← Back to Book" is Ghost on both screens).

## Live demo

https://kmamman2200-lgtm.github.io/savvy-payment-demo/
