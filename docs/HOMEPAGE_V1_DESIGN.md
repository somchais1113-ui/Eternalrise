# Homepage High-Fidelity V1 — Precision in Motion

Date: 2026-12-09
Status: design/development prototype on `develop`, review required before merge.

## Approved references
- **Vention:** impactful composition, headline hierarchy, bold product/engineering presentation.
- **Festo:** reliable product-finding experience, recognizable taxonomy and discoverable categories.
- **Rittal:** premium technical photography and restrained high-contrast corporate presentation.

References inform the design strategy; layout and styling are original for Eternal Rise.

## Approved brand integration
Use the supplied Eternal Rise logo (image reference) in the existing global header/footer. Dominant UI neutral Graphite `#262629`, brand Burgundy `#852F38`, white, cool gray and metallic silver. Do not revive the earlier blue/cyan concept.

## Homepage sections and link targets
1. **Editorial hero:** company value, product and service CTAs (`#/products`, `#/services`).
2. **Product Finder:** current brand/category search only; the control routes through the existing `global-search` event.
3. **Product Categories:** six cards linked to existing `#/category/:id`.
4. **Manufacturer Directory:** sample of observed source-site brands; not a claim of authorized distributorship.
5. **Engineering Services:** four service links based on `ERA_DATA.services`.
6. **Solutions:** three source-site solution groups.
7. **RFQ:** link to the existing *draft-only* form, not a working lead backend.

## Photography, permission and truthfulness
- Hero: [Industrial electrical control room](https://www.pexels.com/photo/industrial-electrical-control-room-interior-33706880/), photographer Shameer Vayalakkad Hydrose.
- Engineering: [Industrial worker operating control panel](https://www.pexels.com/photo/industrial-worker-operating-control-panel-37769416/), Visen Group.
- Pexels license: https://www.pexels.com/license/ — free usage subject to the license; photos are **NOT** Eternal Rise premises, staff, products or delivered projects.
- Images are remotely hosted and used as placeholders; actual URL availability, mobile network and load performance require browser QA. The site has solid-color fallback backgrounds.

## Non-scope
No CMS integration, model-level catalog, part-number search, official manufacturer logos, customer accounts, true RFQ submit, deployment, public launch or modification of the existing Eternal Rise site.

## Release QA
- Verify actual image loading in browser and substitute approved company images before production.
- Check logo rendering and nav on 390px/768px/1440px layouts.
- Test keyboard navigation, contrast, hover/focus, mobile menu, search and RFQ.
- Confirm all copy, product claims and manufacturer affiliations.
- Keep GitHub PR in Draft until signoff.
