# Content model and ownership

**Existing working demo:** The `src/data.js` list drives category/brand routes and search. Its product groupings remain proposals.

**Planned CMS entities:**
- Brand: ID, name, slug, source URL, categories, verification status, approved logo.
- Category: ID, Thai/English titles, description, ordering and SEO metadata.
- Product Family: ID, brand relation, category relations, series, description, verified models and datasheets.
- Product Model: unique manufacturer part number, specification set, verified document(s), status.
- Service: title, scope, prerequisites, source references and images.
- Case Study: only approved real work with scope, evidence and customer permission.
- RFQ: contact, consent, request type, source context, optional quantities, server-side spam/abuse controls.

See `content/schema/` for draft JSON Schema examples. They do not represent a live CMS or RFQ API.

## Editorial statuses
Draft -> Technical verification -> Legal/asset check -> Approved -> Published -> Archived.

## Rules
- Do not guess part numbers, inventory, warranty, prices or authorization.
- Brand/category and source-URL references are **not** an authorization or stock guarantee.
- Bilingual content must be reviewed in both languages before release.
- Do not store personal contact data in the front-end or repository.
