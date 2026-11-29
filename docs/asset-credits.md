# Asset credits and redistribution review

## Auleno brand assets

The Auleno mark in `web/public/brand/auleno-mark.svg` was drawn as vector artwork from the owner-supplied Auleno Brand Identity and Brand Applications boards. The artwork from those boards serves as reference for the mark. Run `node web/scripts/brand-icons.mjs` after installing the web dependencies to regenerate the favicon, touch icon, and native bundle icons with the pinned Tauri CLI.

Inter and Manrope are bundled with their SIL Open Font License notices under `web/public/font-licenses`.

Existing application imagery is retained without modification. The source archive establishes file references but does not establish creators, original sources, licenses or redistribution permissions. Do not infer ownership from a filename, a generated-image appearance or a CSS reference.

| Asset (under `web/public/`) | Current reference | Provenance / clearance |
| --- | --- | --- |
| `empty-states/home.webp` | CSS | Unverified |
| `empty-states/study.webp` | CSS | Unverified |
| `empty-states/tasks.webp` | CSS | Unverified |
| `empty-states/calendar.webp` | CSS | Unverified |
| `empty-states/resources.webp` | CSS | Unverified |
| `studyhub-mountains.svg` | CSS | Unverified |
| `studyhub-twilight.webp` | CSS and regression tests | Unverified |

Before making the repository public, record the creator, original source or generation workflow, relevant license/terms, required attribution and whether redistribution/modification is permitted for each asset. Replace any asset without adequate rights with an approved alternative. Verify license notices for third-party packages, fonts/icons and any screenshot contents. MIT covers code and documentation that the maintainer is entitled to license, not unverified third-party assets. Do not remove images solely because provenance is pending; the private app remains unchanged.

Application screenshots must use synthetic data and cleared assets; see [capture plan](screenshots/README.md). No private course PDFs, names, emails, tokens, real Drive folder paths, personal calendars or browser account details. Check image metadata and pixels before commit. Public release is blocked until the asset/ownership and final privacy audit is complete.
