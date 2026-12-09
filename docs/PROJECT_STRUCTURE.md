# Eternal Rise — repository structure v0.2

## Current runnable prototype
- `index.html` — static entry point.
- `src/app.js` — currently active routes and all dynamic markup/interactions.
- `src/data.js` — source-site brand references and **proposed** categories.
- `src/styles.css` — responsive design and current tokens.
- `assets/prototype/` — UI placeholders, **not** official artwork.

## Organized groundwork (not wired to the runtime yet)
- `src/components/` — future reusable UI.
- `src/pages/` — future route views.
- `src/lib/` — future utilities and adapters.
- `content/schema/` — proposed structured-content contracts.
- `assets/approved/{company,manufacturers,products,engineering}/` — public-approved asset destination.
- `assets/original/` — local restricted material, ignored by Git except README.
- `docs/` — requirements, provenance, QA, intake and roadmap.
- `tests/` — executable integrity checks.
- `.github/workflows/quality.yml` — automatic syntax/static checks on PR and develop.

**Important:** The new folders do not imply the existing app was refactored. Do not describe the proposed CMS schema as an implemented backend.

## Development
Run `npm run qa:static` (Node 20+). Run `python3 -m http.server 8080` to preview. External images/fonts may require internet. No environment variables are needed.

Workflow: `develop` -> draft pull request -> review -> `main`, only with approval. No automatic deployment configured.
