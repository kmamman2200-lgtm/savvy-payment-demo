# SAVVY Publications — SSLCommerz Demo Checkout

**Demo only — no real payment, no real order, no book unlock.**

A standalone static demo of how the SAVVY Publications checkout will look with
SSLCommerz. It shows a sample book page, a checkout summary in BDT, and a demo
gateway page styled like the SSLCommerz gateway (test card + bKash test option),
followed by a demo success screen.

## What this is

- Sample book: **Vocab Savvy — Sample Book**, ৳250 BDT (a clearly generic sample —
  no invented author, no testimonials).
- Test card shown on the gateway: `4111 1111 1111 1111`, expiry `12/30`, CVV `123`
  — labelled **TEST CARD**. Test bKash number: `01XXXXXXXXX`.
- One small **"Demo — no real payment."** pill, top-right in the header, in site
  colours. No full-width demo bar.
- Client-side only. No backend, no secrets, no real payment, no external payment
  links, no entitlement or book unlocking.

## What this is NOT

- Not a real store, not a real SSLCommerz integration, not a real order.
- Real payment will be added later, with real SSLCommerz credentials, on the main
  SAVVY Publications platform.

## Design — PAYMENT DEMO REBUILD 2026-12-02

Rebuilt inside the demo reader's visual system: deep pine sticky header with an
amber hairline, warm ivory page, gold accents, Noto Serif Bengali display +
Noto Sans Bengali UI. One page, one column — the cover whole and uncropped on
the left, price + what you get on the right, name/email, one button.

- The pay moment (Moment 3): Vocab Savvy cover whole, **৳250 BDT** large, five
  quiet ticks, two generous fields, one button **"Pay ৳250 with SSLCommerz"**,
  and the reassurance line underneath: "Next you'll see the demo gateway page.
  No real money will be taken — this is only a practice run."
- The receipt feels like a gift: cover again, **"Thank you — your demo receipt is
  ready"**, quiet receipt rows, one **"Start reading"** button opening the free
  SAVVY reader demo at the sample shelf (`#library`) in a new tab — tap "Open this
  book" on the Vocab Savvy card to start reading the sample. A direct link into
  the book is not possible in this static demo (the reader saves the sample under
  a per-browser id), and the note under the button says so honestly. The receipt
  still says DEMO — no real money was taken and the book was not unlocked.
- Gone: the rust-red full-width DEMO bar and second DEMO banner, the glacier /
  hero / lake / warm-reading photos, the nature strip, the 3D shelf and the
  cropped open-book scene.
- Readability first: measured WCAG AA contrast — pine on ivory 13.92:1, body
  9.76:1, muted 6.78:1, amber-dark 4.58:1, warning text on amber-soft ~7:1. All
  text sits on solid surfaces, never on busy photo areas. The cover photo
  window is 16:9, the same aspect as the source image, so the photo is shown
  whole with nothing cropped. Motion is transform/opacity only and all off
  under `prefers-reduced-motion`. Fits 360px and 200% zoom with no horizontal
  scrollbar.

## Files

- `index.html` — book page, checkout, demo gateway, and demo success views
- `styles.css` — reader DESIGN v2 tokens (deep pine / warm ivory / gold)
- `app.js` — view switching and demo cart logic only (demo flow unchanged)
- `images/leaf-pattern.svg` — the leaf pattern on the real Vocab Savvy cover
  (the cover itself is the reader's CSS-drawn portrait cover — pine, leaf
  pattern, gold frame, 5:7; no landscape photo is used as a cover anywhere)
- `favicon.svg` — SAVVY favicon drawn from the site's own pine/gold colours
- `images/og/og-home.jpg` — Open Graph image (1200×630, copied from the reader
  site's existing OG image), referenced by the OG + Twitter tags in `index.html`

## Live demo

https://kmamman2200-lgtm.github.io/savvy-payment-demo/
