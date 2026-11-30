# Asset credits and redistribution review

## Auleno brand assets

The Auleno mark in `web/public/brand/auleno-mark.svg` was drawn as vector artwork from the owner-supplied Auleno Brand Identity and Brand Applications boards. The artwork from those boards serves as reference for the mark. Run `node web/scripts/brand-icons.mjs` after installing the web dependencies to regenerate the favicon, touch icon, and native bundle icons with the pinned Tauri CLI.

Inter and Manrope are bundled with their SIL Open Font License notices under `web/public/font-licenses`.

The Auleno Stage 6 landscapes and illustrations are original vector artwork drawn directly in `web/components/auleno-art.tsx` for this project. The geometry shares the arch, page and hills from the supplied Auleno boards. The artwork ships in the app and needs no remote asset requests.

Stage 6 removed the five legacy empty-state photos and both mountain backgrounds from the current web and desktop builds. Their provenance remains unverified for any past commits or exported materials that still contain them. Any future photography needs a documented source, license and attribution before redistribution.

Application screenshots must use synthetic data and cleared assets; see [capture plan](screenshots/README.md). No private course PDFs, names, emails, tokens, real Drive folder paths, personal calendars or browser account details. Check image metadata and pixels before commit. Public release is blocked until the asset/ownership and final privacy audit is complete.
