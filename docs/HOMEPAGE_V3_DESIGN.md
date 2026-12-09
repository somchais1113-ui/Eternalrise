# Homepage V3 — Industrial Product Studio

Date: 9 December 2026
Branch: develop. This is a design prototype and must remain a Draft PR until visually approved.

## Rationale
The prior V1/V2 design was too close to generic corporate industrial website templates: prominent control-room photos, boxed grids, lots of dark-white alternating bands. V3 restarts the homepage's visual architecture, **not** the functional architecture.

Modern direction: product-led hero, generous neutral space, strong typography, actual controllers photographed as catalog-style products, slim searchable catalog entry, quieter typographic category navigation, editorial storytelling and compact service/RFQ sections.

Influences: Vention (editorial typography and confidence), Festo (browse/search logic), Rittal (precision and premium industrial materiality), contemporary product-studio composition. These are inspiration, not copyrighted layouts copied from those sites.

## Content and interactions
- Hero uses actual Schneider Electric Modicon M221 product photography as a visual reference, not a claim of product inventory.
- CTA to Products and Engineering Services.
- Home form retains global-search ID and q query, triggering existing category/brand search in src/app.js.
- Categories: control, drives, motion, sensors, power, safety; all link to existing category detail routes.
- Siemens S7-1200 example controller and real PLC cabinet imagery are used in two editorial story areas.
- Six manufacturer names link to existing brand detail pages, using text labels rather than unapproved manufacturer logos.
- Engineering list links to three existing service details.
- RFQ remains a local draft generator and **does not submit or store inquiries**.

## Photo/asset provenance — production gate
1. Hero: Schneider Electric Modicon M221 product photo from DigiKey; reference page https://www.digikey.com/en/product-highlight/s/schneider-electric/modicon-m221-programmable-logic-controller ; image CDN mm.digikey.com.
   Commercial usage rights **not verified**. Remote link is included for restricted design review only and must be replaced with an authorized photo before public deployment.
2. Product story: Siemens SIMATIC S7-1200 product photo indexed at https://industriasgsl.com/products/6es7214-1bg40-0xb0-siemens ; product manufacturer overview https://www.siemens.com/global/en/products/automation/systems/industrial/plc/s7-1200.html . Commercial usage rights **not verified**. Replace or license before public deployment.
3. Application photograph: Raymond Sime, https://unsplash.com/photos/industrial-electrical-control-panel-with-wiring-and-electronic-components-KDkU44ikiko ; free under Unsplash License https://unsplash.com/license/.
4. Engineering photograph: Homa Appliances, https://unsplash.com/photos/blue-industrial-robot-arm-in-factory-sz1CHL7Pky0 ; free under Unsplash License.

Product packshots are **not proof** that Eternal Rise stocks the pictured models or holds authorized dealer rights. Likewise third-party application photos do not depict Eternal Rise installations, employees or customer projects.

Source images are currently external URLs because the container cannot download them. Browser image delivery, crop QA, licensing/trademark checks and optimization/self-hosting remain pending. Current raster company logo is a temporary owner-supplied screenshot; use verified high-resolution vector for final production.

## Release checklist
- [ ] Visual review at 1440px, 768px and 390px, including Safari on iPhone
- [ ] Verify product images load in browser at real device/network speeds
- [ ] Secure permission or substitute approved company/brand product photos and self-host
- [ ] Confirm product/model offerings, marketing copy and manufacturer relationships
- [ ] Test search, all category/brand links, services, mobile nav and RFQ draft behavior
- [ ] Confirm contrast, keyboard accessibility, performance and SEO metadata
- [ ] Obtain actual company vector logo
- [ ] Merge and deployment only after explicit approval
