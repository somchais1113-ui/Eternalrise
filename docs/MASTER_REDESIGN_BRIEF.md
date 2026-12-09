# Eternal Rise Automation — Master Redesign Brief V1.0

## Approved direction

**B — Corporate + Product Catalog**. Public B2B marketing and discovery platform with contextual Request for Quotation (RFQ). Not a checkout/e-commerce application.

## Primary goals

1. Build corporate credibility and engineering expertise.
2. Help industrial buyers find products via brand, category and keyword/part-number pathways.
3. Generate qualified inquiries through an RFQ flow.

## Primary audiences

Maintenance & Automation Engineers, Purchasing / Procurement, Factory Management, Machine Builders / OEM.

## Proposed navigation

Home, Products (Category > Family > Model when verified), Brands, Solutions, Services, About, Contact & RFQ. Resources and Case Studies are Phase 2 when content is approved.

## Suggested content model

Brand {id,name,slug,officialLogo,verified}, Category {id,name,description}, Product Family {brandId,categoryIds,title,series}, Product Model {familyId,partNumber,technicalSpecs,documents}, Service {id,title,scope}, RFQ {contact,sourceContext,items,requirements,consent}.

All brand/model claims must be validated. No unverified SKU, pricing, stock or manufacturer authorization should be shown.

## MVP

Responsive corporate site, categories, brand directory, search/filter, company/service pages, RFQ request draft, editorial content structure and basic SEO. Real RFQ delivery requires a backend, verification, spam protection and a privacy notice. CMS, model-level technical filters, quotation basket and ERP integrations are deferred.

## MVP acceptance criteria

Navigation and search results must remain usable on small mobile screens. Search must show empty states; brand/category URLs must be stable. RFQ demo must never claim to have sent a message. Each asset must be tracked as approved or placeholder. Before production: test real browser UX, responsive layouts, keyboard navigation, product source accuracy and form delivery.

## Production gate

Approved logo/CI, current brands and catalog, consent and contact-routing policy, domain/SEO migration and team sign-off.

**Status:** proposed specification / early prototype, not a production-ready website.
