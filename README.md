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
- `styles.css` — emerald/ivory design (Deep Forest Emerald `#102B24`, Rich Emerald
  `#174C3A`, Warm Ivory `#F7F4EC`, Antique Brass `#B49A68`)
- `app.js` — view switching and demo cart logic only

## Live demo

https://kmamman2200-lgtm.github.io/savvy-payment-demo/
