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
