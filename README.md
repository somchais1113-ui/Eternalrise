# Eternal Rise Automation — Website Redesign V2

**Project:** B2B Corporate + Product Catalog + RFQ, based on the approved Direction B.

**Status:** Design / functional prototype, not a live website. Public repo (do not commit proprietary or confidential assets).

## Quick start

Open `index.html` in a modern browser, or start a local HTTP server:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080` and navigate the hash-based pages. No install step or API key is required.

## Implemented routes

| URL fragment | Prototype content |
| --- | --- |
| `#/` | Homepage and technical hero |
| `#/products` | Product categories, query and category filter |
| `#/brands` | Brand directory (25 legacy source listings) |
| `#/category/:id` | Category detail and related brands |
| `#/brand/:id` | Brand details / source link |
| `#/solutions` | Power Distribution / Process Control / Electrical Installation |
| `#/services` / `#/services/:id` | Engineering services |
| `#/about` | Company overview |
| `#/contact` | Contact details |
| `#/rfq` | Local-only RFQ draft generator |

**Important:** RFQ is a demo: it does **not** send email, store customer data, connect to a CMS or generate a real quotation.

## Project structure

- `src/app.js` — responsive UI, routes and client interactions.
- `src/data.js` — observed brand list and **proposed** category mapping.
- `src/styles.css` — industrial corporate style and breakpoints.
- `assets/prototype/` — placeholder graphics; not official brand artwork.
- `assets/original/` — reserved for approved image binaries (currently no official artwork).
- `tools/asset-manifest.json` — 31 observed legacy image URLs; remote images were not downloaded.
- `docs/brand-source-pages.csv` — 25 observed brand source-page links.
- `docs/MASTER_REDESIGN_BRIEF.md` — Information Architecture and MVP scope.
- `docs/QA_STATUS.md` — confirmed checks and outstanding QA.

## Branch workflow

`develop` → review / QA → Pull Request → `main`. Do not merge or deploy without approval.

## Constraints and disclosure

- The current GitHub UI code is an initial **refactored scaffold** of the prior local V0.1 ZIP, not a byte-for-byte copy of that ZIP.
- Brand availability, product taxonomy, part numbers, manufacturer approvals and official logo files still need confirmation.
- Do not publish placeholder brand marks as official logos or use original third-party images without permission.
- Real RFQ delivery requires backend routing, spam protection, consent/privacy text and testing.
- Browser visual QA, real mobile QA and production validation remain outstanding.

**Original website:** https://www.eternalrise-a.com/

## Development folders and quality checks (v0.2)

The runtime remains the static `index.html` + `src/app.js` + `src/data.js` + `src/styles.css` implementation; new modular folders are **preparation**, not a completed refactor.

- `src/components/`, `src/pages/`, `src/lib/` — staged modularization paths.
- `content/schema/` — proposed content schemas; no live CMS or API.
- `assets/approved/` — media with verified web-use rights only.
- `assets/original/` — ignored local area for restricted originals.
- `tests/`, `.github/workflows/` — catalog, route and structure static checks.
- `docs/PROJECT_STRUCTURE.md`, `docs/ASSET_INTAKE.md`, `docs/CONTENT_MODEL.md`, `docs/IMPLEMENTATION_BACKLOG.md` — handoff documentation.

Run `npm run qa:static` (Node 20+) for dependency-free checks. These tests **do not** replace real desktop/mobile browser QA.

Keep the repository PUBLIC-content-safe. Do not upload confidential files or unapproved official logos.

## Owner-confirmed brand direction (9 Dec 2026)

The company logo and charcoal/burgundy palette supersede the earlier Navy/Blue/Cyan prototype. The original user-supplied logo screenshot was adapted to a white-margin-cropped WebP *reference* for the prototype; no geometry was redrawn. See `docs/BRAND_IDENTITY.md`. Use an unclipped vector/high-resolution source for production. The project remains in Draft PR #1 and has not been deployed.

## Homepage High-Fidelity V1 (9 Dec 2026)

Homepage has an original editorial hero, real-but-stock concept photography, demo product search, six category routes, selected manufacturer directory, engineering services and an RFQ draft CTA. Layout direction references Vention (editorial), Festo (findability) and Rittal (premium technical style).

- `src/pages/home.js` — Homepage rendering module; other pages remain in `src/app.js`.
- `src/home.css` — namespaced responsive homepage design, without altering catalog styling.
- `docs/HOMEPAGE_V1_DESIGN.md` — content hierarchy, source attribution, restrictions and QA.
- `tests/homepage-integrity.mjs` — load order, route and demo-state checks.

Stock photos are **not company-owned project photos**. Do not present them as completed works. Images load from Pexels on client; check in a real browser before release.


## Real photography update — Homepage V2

The homepage now prioritizes five verified-source photographs of real industrial PLC/control equipment, wiring and automation. It no longer uses the previous generic Pexels concept imagery. Source credits, license limitations and remaining production checks are in docs/REAL_IMAGE_ASSETS.md. Photos are illustrative third-party equipment, **not** Eternal Rise product inventory or completed projects. Images are remotely hosted during prototype development.

## Current homepage — V3 Product Studio

The current implementation is V3: a clean replacement for the previous Home visual layouts, built in src/pages/home.js and src/home.css. Product-led Modern Tech design uses real component packshots as **review-only third-party image references**; their commercial publishing rights and current product availability have not been verified. Existing product, category, brand, service and RFQ draft routes are unchanged. See docs/HOMEPAGE_V3_DESIGN.md before release.
