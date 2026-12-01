# Auleno final polish progress

## Group 01 · Shared design system and Home

Starting HEAD `bc75a85` on `feat/auleno-design-fidelity`, with a clean working tree. Local implementation checkpoints `a6cbe49` and `5c5c588`.

- [x] Read the Group 01 prompt, execution rules, reference index, and approved Stage B and C materials.
- [x] Capture the baseline and render the approved Home prototype in both themes.
- [x] Fix metric typography and primary actions. Refine Home course cards, priorities, and footer.
- [x] Verify keyboard, task completion, date/status totals, both themes, and all six workspace pages. Run the web suite, type check, and builds.
- [x] Review the 88 screenshots, decode the images, and verify gallery links and responsive navigation.

Stage C's integrated Home HTML/CSS is the visual reference. The real application supplies controls and task data. The live web and desktop configuration and later polish groups are outside this scope.

Baseline Chromium captures and Stage C renders are in the sibling `Auleno-polish-G01-review` directory. Home at 1920 × 1080 CSS px measured a 34 px integer and 12 px decimal duration, 284 px course cards, and a priority footer ending at y=1093. The light primary actions used a sage fill. Source changes now scope label typography to the label, use the primary action tokens, tighten Home spacing, retain planned and due dates, and expose an overdue count when present.

The first web suite run flagged a source-text assertion after Home started computing each row's status once. The replacement assertion independently checks the computation, two permitted status values, and label display. The final web suite passed 271 tests. Desktop static export, the web production build with synthetic Firebase settings, and TypeScript lint passed sequentially. The first visual pass found remaining legacy purple on Home. The second commit removes those conflicting styles and aligns Home's number scale with Stage C.

Final browser checks passed in both themes including the tooltip, keyboard task completion, cross-page planned/deadline semantics, and mobile clearance. The desktop-export smoke suite passed with the real local sidecar and simulated native dialogs. The figure is 29 CSS px for both integers and decimal hours. Course cards are 267 px, covers 110 px, and the footer ends at y=1056.5. The final gallery includes both themes, desktop/laptop/mobile comparisons, an 88-PNG manifest, and measured landmarks.

Handoff: `Auleno-polish-G01-review.zip` is outside the repository. Publish the evidence commit on `feat/auleno-design-fidelity` by normal fast-forward and compare the remote SHA. Group 02 requires separate approval. Current native installers and upgrades, live Firebase or Drive, and unauthored Stage C alternate states are recorded in the verification report.

## Group 02 · Study Overview and Exam Prep

Starting HEAD `c6e6b4d` on `feat/auleno-design-fidelity`, with a clean working tree. Group 01 was approved after independent review. The visual changes are in `fa389d6`, `d831b38`, `799f716` and `59b154e`.

- [x] Read the Group 02 brief, shared rules, reference index and integrated Study scenarios.
- [x] Measure and capture the runtime baseline and approved Study prototype in both themes.
- [x] Refine the Overview, course navigation, and Exam Prep only.
- [x] Run the final web suite, TypeScript check, shared desktop frontend export and web production build.
- [x] Verify Study and Exam Prep interactions in both themes and check the desktop export against the local sidecar.
- [x] Record measurements and verification, produce the light and dark boards, and validate the separate G02 review archive.

Baseline and Stage C comparison captures are outside the repository in `Auleno-polish-G02-review`. With exam aids present, the baseline first paper starts at y=813.5 and pagination ends at y=1120.5 CSS px. The baseline Overview rail is 233.3 px and the checklist starts at y=632.1. The source now separates the Study surfaces, compacts the shared course header and Overview banner, adds completed-week feedback without hiding activities, and places the exam-aids disclosure beside the existing edit action.

On the final source checkpoint `59b154e`, 273 web tests and 17 isolated backend resource regression tests passed. TypeScript, the shared desktop export and the web production build with synthetic Firebase settings passed. Both themes passed the final Chromium comparison and interaction checks. The desktop smoke passed with the local sidecar and simulated native calls. Its initial PDF outline timeout cleared on retry and the final export passed that check.

The final navigator is 233.3 CSS px, the Overview progress column is 245 px, and the first-semester panel is 502 px. With six visible papers and exam aids present, the first card starts at y=743 and pagination ends at y=1049. The review archive contains 154 verified PNGs, a gallery, light and dark boards, the measured landmarks, the verification report and the standalone manual Preview checklist. Integrated Stage C supplies the alternate-state references. The gallery documents missing exact equivalents and remaining layout deviations. Native installers and live accounts remain outside these local checks.

Last safe source commit `59b154e`. See the following documentation commit for the review record. Next action is to wait for Group 02 approval before starting Group 03. No remote changes were performed.

## Group 03 · Study secondary tabs and empty states

Starting HEAD `ec63f5e` on `feat/auleno-design-fidelity`, with a clean working tree. Group 02 was approved after independent review. Source checkpoints are `2d2a94e` and `77e8382`.

- [x] Read the Group 03 brief, shared rules, reference index and integrated Stage C secondary and empty scenarios.
- [x] Capture the approved baseline and Stage C in both themes. Record 64 runtime baseline and 52 approved reference PNGs.
- [x] Implement contextual banners, scoped resource and activity filters, and opt-in centered Study empty states.
- [x] Run tests and builds, verify counts and existing actions, compare final layouts and protect the populated G02 views.
- [x] Record the final results and validate the separate G03 review ZIP.

The baseline showed a weekly banner on all secondary tabs and left-aligned artwork in empty workspaces. The approved integrated prototype supplies the three populated tabs, corresponding empties, and the shared empty cases. The separate Study Complete and Study Empty States prototype archives were unavailable. The verified gallery and archive are outside the repository in `Auleno-polish-G03-review` and `Auleno-polish-G03-review.zip`. They contain 192 screenshots, the measurements, review boards, the verification report and standalone manual Preview checklist.

The final source checkpoint `77e8382` passed 275 web tests, TypeScript, the shared desktop frontend export, the web production build and both Chromium groups. All 17 isolated backend resource tests passed. The initial generated-file permission error cleared on retry. The initial screenshot automation timed out on an exact label-text lookup for a select. The accessibility tree confirmed the name and the final run used the named combobox. The focused desktop Study smoke passed using the local sidecar. The extended desktop smoke opened a local PDF but repeated the outline timeout previously seen during G02. Later desktop PDF checks and live and native release gates remain unverified.

The empty library illustration is 160 CSS px as specified. The library rows are 61 px and the empty exam-paper panel is 290 px. Both themes preserved the populated Group 02 landmarks. The gallery documents the different runtime content, remaining layout deviations and missing exact references.

Last safe source commit `77e8382`. See the following documentation commit for the review record. Next action is to wait for Group 03 approval before starting Group 04. All Group 03 commits are local.
