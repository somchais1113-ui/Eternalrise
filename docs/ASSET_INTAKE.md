# Asset intake and provenance policy

**Repository is PUBLIC as of 2026-12-09.** Do not add unapproved originals or supplier artwork.

## Asset states
1. **Reference only:** URL captured in `tools/asset-manifest.json`; not a downloaded or legally cleared file.
2. **Local original:** restricted, stored outside Git in `assets/original/` (ignored).
3. **Approved:** owner has authorized web publication and identity/brand usage verified. Place in `assets/approved/`.
4. **Prototype:** in `assets/prototype/`, created as placeholder and labelled as such.

## Required checklist before publishing
- Source URL, owner, permission/license and usage limitations identified.
- Genuine company/manufacturer logo verified; no artificial recreation presented as official.
- Brand/product name matches visual and current catalog record.
- Filename, dimensions, meaningful alt-text and image compression checked.
- Any installation or customer photos cleared for publication.
- Asset register or approval record updated and reviewed.

### Current state
`tools/asset-manifest.json`: 31 URLs observed on legacy website; **not necessarily 31 unique downloaded files**. `docs/brand-source-pages.csv`: 25 legacy brand links; **not proof of official distributorship**. No official logo assets have yet been imported.
