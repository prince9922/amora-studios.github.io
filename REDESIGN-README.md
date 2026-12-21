# Amora Studios | Christmas 2026 and New Year 2027 edition

This seasonal edition builds on the approved Amora Studios redesign, based on public main commit 91bcb95be22f3e01d3f8d6b50648e205692d18ad. No remote writes were made. The previous plum redesign ZIP is a separate release, available for comparison.

## Preview locally
Extract the ZIP into a separate folder, start an HTTP server from the folder containing index.html (for example, `python -m http.server 8000`), then open http://localhost:8000. No build step or backend is required.

## Deploy after review
Copy the contents of this package into a new development branch of the existing repository. Verify checkout, reviews and homepage before merging. Preserve CNAME and DNS. The service worker uses amora-static-v7-santa-flight. The seasonal look stays active until you replace it with a later design. No automatic expiry or shipping promotion end date is assumed.

## Changes
- Christmas and New Year hero with an illustrative festive product arrangement, evergreen, champagne gold and pearl palette, seasonal navigation banner and featured gifts. Responsive WebP versions are included; original catalogue and hero assets are retained.
- Free shipping on merchandise subtotal of ₹799 or above; ₹99 below ₹799. The threshold is consistent in the header, cart, WhatsApp checkout, assistant and shipping policy.
- Six customer Google Maps reviews (all 5/5) and four owner responses, preserved from supplied screenshots. The aggregate is computed from the six shared reviews. The child photo and raw review screenshots are excluded. No product-specific ratings are invented.
- All 58 product records, prices, product image files, cart/wishlist keys, customization, checkout and SEO/PWA functionality retained.
- The review page uses a business-name Google Maps search because no exact listing URL was supplied.
- The existing catalogue has a combo coming-soon page and no photo-magazine records. No new product prices are invented. Four outdated occasion IDs (21, 22, 23, 24) remain safely ignored.

## Verification of this release
- Desktop 1440 × 1000 and mobile 390 × 844: homepage, all 58 products, product details, reviews and shipping policy loaded without horizontal overflow.
- Six reviews and four owner replies present. All 58 original product records are unchanged.
- Checked cart subtotal ₹598 with ₹99 shipping (₹697 total) and subtotal ₹897 with free shipping (₹897 total). WhatsApp order link contained the correct total and shipping. Test checkout was intercepted locally; no order was sent.
- JavaScript syntax and browser page errors checked. All service-worker precache assets exist.
- PWA registration, seasonal cache version and offline reload of the reviews page passed.

## Flying Santa homepage edition
- Homepage-wide snowfall follows the viewport while scrolling, with lighter density on mobile.
- Santa now travels diagonally from the lower-left to the upper-right in a red and gold sleigh pulled by two airborne reindeer. Gift boxes are released in flight and fall, rotate and fade inside the hero. Eight swinging golden bells, four on each top corner of the hero, remain visible on desktop and mobile.
- Decorations cannot intercept clicks. The primary shopping button stays above the animated illustrations. Pause/play control remembers the selection during the browsing session. Reduced-motion users start with effects paused.
- Desktop and mobile browser checks confirmed four bells per side, flight motion, gift drops, 48/27 flakes, scroll behavior, pause/resume, reduced-motion opt-in, CTA navigation, 58 products, six reviews, and the ₹799+ shipping announcement. No page errors.
- Animation files are included in the new service-worker precache.
