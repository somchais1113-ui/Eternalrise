# QA Status — GitHub bootstrap

## Verified

- GitHub repository was accessible and connected with write permission.
- Source code, styles and data were committed on `develop`.
- The earlier local prototype passed static route smoke tests for Home, Products, Brands, Category Detail, Brand Detail, Services, Contact and RFQ. Those tests were performed on the earlier local artifact, not this GitHub-refactored copy.

## Not yet verified for the GitHub build

- Actual browser rendering, JavaScript interactions, mobile touch, accessibility and Core Web Vitals.
- End-to-end RFQ delivery; the current form intentionally generates a local-only draft.
- Official logos, product images, active product supply and data accuracy.

## Pre-release checklist

- [ ] Run browser visual QA on desktop and mobile
- [ ] Verify every route, search and RFQ interaction
- [ ] Obtain approved logo/CI and source assets
- [ ] Confirm products and technical claims
- [ ] Add privacy, security and backend before live RFQ submission
- [ ] Confirm deployment and SEO migration

Do not merge or deploy before review.

## v0.2 scaffold additions
- Added folder map, schema contracts, asset-intake policy and P0/P1 backlog.
- Added automated static/catalog integrity tests and GitHub Actions workflow.
- No existing route implementation was modified by this structure commit.
- Passing CI confirms only static checks, **not** live/browser/mobile RFQ testing.

## Brand update — 9 Dec 2026

- Switched the header/footer to the user-provided Eternal Rise primary logo reference.
- Replaced proposed Blue/Cyan theme with Charcoal/Burgundy across the existing stylesheet, without modifying routes or RFQ behavior.
- Added brand identity static guard; visual/browser checks and final vector/asset QA remain pending.

## Homepage High-Fidelity V1 (9 December 2026)
- Added editorial Homepage with a scoped stylesheet, without changing existing catalog/services/RFQ page behavior.
- Uses royalty-free Pexels source references for temporary conceptual photography; not Eternal Rise work.
- Home search still handles brand/category only. No actual part-number database or RFQ delivery.
- Added `tests/homepage-integrity.mjs`; CI results must be checked after push.
- Visual screenshots across breakpoints and live photo URL delivery are **not yet verified**.


## Homepage V2 — real industrial photographs (9 Dec 2026)
- Replaced older generic Pexels images with five genuine industrial equipment photographs from Unsplash, with provenance and license references.
- Added real PLC/control cabinet and electrical connectivity photo cards; refined hero/engineering/manufacturing imagery.
- Existing hash routes, search and RFQ draft behavior were not changed.
- Still requires real browser visual QA and verification of image loading/performance; do not claim production readiness.

## Homepage V3 — Industrial Product Studio (9 Dec 2026)
- Replaced the whole Homepage module and stylesheet; old V1/V2 visual overrides removed.
- Product-led hero, six navigation categories, two editorial showcases, brand list, engineering services, RFQ.
- Search route and RFQ draft logic unchanged; full rendered-markup smoke test added.
- Commercial product photography rights/inventory are NOT verified; never deploy until cleared.
- CI static checks and manual browser/mobile visual QA must both pass before release.
