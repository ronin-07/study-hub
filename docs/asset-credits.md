# Asset credits and redistribution review

## Auleno brand assets

The owner-supplied Auleno Design Kit provides the canonical arch and page vectors, web and native icon binaries, theme illustrations, landscapes, interior artwork and motion code. The kit identifies the text-free interior as generated for this project and the vector assets and crops as custom kit work. App artwork lives under `web/public/brand`. Native icons live under `web/src-tauri/icons`. Notification glyphs use the kit paths inline so the theme can set stroke colors.

Run `node web/scripts/brand-icons.mjs <extracted-Auleno_Design_Kit-directory>` to refresh the icon family from the kit. Inter and Manrope use their bundled SIL Open Font License notices under `web/public/font-licenses`. Design boards, preview HTML and the master artwork stay outside the application bundle.

Stage 6 removed the five legacy empty-state photos and both mountain backgrounds from the current web and desktop builds. Their provenance remains unverified for any past commits or exported materials that still contain them. Any future photography needs a documented source, license and attribution before redistribution.

Application screenshots must use synthetic data and cleared assets; see [capture plan](screenshots/README.md). No private course PDFs, names, emails, tokens, real Drive folder paths, personal calendars or browser account details. Check image metadata and pixels before commit. Public release is blocked until the asset/ownership and final privacy audit is complete.


The final handoff's active placement and manifest govern the coordinated environments, optimized transparent illustrations, and canonical icon family. Runtime crops are in web/public/brand/final. Home, Study, Tasks, Calendar, Focus and Resources product previews are captures of the implemented frontend using a disposable sample workspace. Their 12 WebP files total approximately 424 KiB and use a single theme-specific image per selected preview. The approved boards, standalone prototype, test captures and unused weather concepts are kept outside the application.
