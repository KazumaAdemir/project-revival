# Migration tasks
- [x] Inspect source and preserve all detected capabilities in the migration ledger.
- [x] Port public and administrator pages, original styling, artwork and source URLs.
- [x] Recreate Cloud schema and import all 55 source-bundled gifts.
- [x] Verify build, reservation-rule tests, public pages, persistent filters, mobile menu, reservation persistence, duplicate prevention and signed-out privacy; remove test data.
- [ ] Existing live data and administrator identities: waiting for CSV/JSON exports from the original service.
- [ ] Administrator create/edit/delete, cancellation and received-gift verification: waiting for an authorized administrator account; test account creation was declined.
- [ ] Imported-user email verification, new password and original-record access: waiting for exports and user verification.
- [x] Audit all 103 catalog products: 83 image URLs load, 14 are empty and 6 external KaBuM images return HTTP 403.
- [x] Repair 26 empty product images with exact main photos verified on their Amazon source pages; host them as project assets and validate catalog/detail loading, aspect ratio, object-fit and lazy loading.
- [x] Verify exact Konosuba manga volume 10–19 images load; user confirmed manga, not light novels.
- [ ] Manual image review for 14 products: Mercado Livre security checks block prod-62, prod-64, prod-66, prod-67, prod-70, prod-73, prod-78, prod-79, prod-80, prod-81, prod-84, prod-85 and prod-86; Shopee blocks prod-63. No substitute images used.
- [ ] Manual image review for 6 KaBuM products: prod-52, prod-56, prod-57, prod-58, prod-59 and prod-60 have confirmed product pages and main-image URLs, but the CDN returns HTTP 403 for image downloads. Existing records preserved.
- [ ] Two research links and mystery item: waiting for identifiable product details when sources cannot establish them.
- [ ] Publishing and cutover: waiting for verification and user publishing.

# Current mobile and catalog presentation tasks
- [x] Verify public pages at 360, 390, 430 and 1280px, compact filters, reload and 44px button targets.
- [x] Verify five new category labels, colors, icons, filters and footer with simulated responses; no database writes.
- [x] Verify empty-image placeholder and missing-price wording in browser and tests.
