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
