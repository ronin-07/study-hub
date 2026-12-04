# Auleno final polish progress

## Release scope for Groups 04–10

- [x] Record the approved desktop-only release scope for Web, Windows and macOS.
- [ ] Compare affected pages in light and dark at 1366 × 768, 1920 × 1080 and 2560 × 1440 CSS px.
- [ ] Preserve existing mobile paths through shared changes. Mobile-specific defects, layout tuning, navigation and extensive screenshots belong to the separate [mobile backlog](auleno-mobile-backlog.md).
- [ ] Continue one approved group at a time with the shared safeguards, local checkpoints, and verified comparison archives.

### Cumulative Group 10 desktop backlog

- [x] G10-A01.1 Home artwork blends into the workspace canvas with an approved asset and crop.
- [x] G10-A01.2 Home overview cards use an opt-in translucent surface. Foreground typography and metric geometry are preserved.
- [x] G10-A01.3 Course covers display the missed and overdue counts once. Planned-today information, progress, and course actions are preserved.
- [x] G10-A01.4 Blank and established workspaces have distinct empty Home states. Setup, task, and Calendar destinations were verified.

- Deferred to G10-F desktop review. Recheck the approved G01 Home composition, including the remaining footer spacing and seven-day cell proportions.
- [x] G10-A02.1 Refine Study artwork framing and fade using the existing light and dark assets.
- [x] G10-A02.2 Reduce the height of the Study semester with no courses. Preserve the first-semester welcome and centered past-paper library.
- [x] G10-A02.3 Compact Course Library and Week Resources filters. Align preview and management controls.
- [x] G10-A02.4 Align Overview checklist buttons, progress track and attachment controls. Tighten the centered weekly and revision empty panels.
- [x] G10-A02.5 Refine Exam Prep summary-card internals. Verify separate progress, paper actions, filters, pagination and practice.
- Deferred to G10-U. Exam Prep banner crowding, exam aids expansion, and cross-tab banner height and navigation stability. Accepted deviation for the full runtime toolbar and resource actions.
- [x] G10-A03.1 Tighten the Tasks toolbar-to-first-row spacing and reuse the A01 overview-card surface. Preserve existing type sizes and semantic statuses.
- [x] G10-A03.2 Distinguish filtered results from the selected tab’s total. Align icons and controls for unscheduled activities while retaining real filters and actions.
- [x] G10-A03.3 Tighten wide Calendar grid spacing and preserve the laptop grid position. Keep current and selected dates distinct.
- [x] G10-A03.4 Simplify the selected-day surface, compact deadline rows and align metadata and actions. Verify the drawer, keyboard interactions, independent planned and due dates, and cross-page updates.
- Accepted deviation. The laptop Calendar agenda wraps date metadata and retains completion, Focus, details and scheduling controls. Combined filters and mixed-date fixtures have no exact Stage C equivalent.
- [x] G10-A04.1 Give bulk review a separate destination scroll area and reserved action footer. Verify a 30-file batch, full final-row clearance, keyboard dismissal and focus restoration.
- [x] G10-A04.2 Compact the single-link form while keeping filename details, match confidence, all destinations and confirmation controls.
- [x] G10-A04.3 Align source labels and document actions in the grid. Preserve complete filename access, card widths and artwork.
- [x] G10-A04.4 Tighten the empty Added PDFs heading gap. Preserve the bookshelf and the existing discovery or upload actions.
- Accepted deviation for the Resources bulk dialog with real per-file destinations and recovery. Native pickers and live Drive require release verification.
- [x] G10-A05.1 Stabilize the live standard and immersive dial positions, preserving the approved reference-width dial and typography.
- [x] G10-A05.2 Bring setup padding, selectors, presets and the weekly goal rail closer to the reference.
- [x] G10-A05.3 Improve the daytime ring with matte colors and local shading. Preserve both assets, breathing, pause and reduced-motion behavior.
- [x] G10-A05.4 Refine the non-blocking illustrated completion toast. Verify duration review, retry and single persistence.
- Accepted deviation for the small G06 history-row and immersive-position differences. The laptop setup panel retains live controls and guidance, and the app keeps its manual review and completion toast.
- G07 immersive landscape scaling resolved in G10-A06. Fit Page uses the available width and height at all three release widths. The documented desktop canvas cap and split-pane failure are resolved.
- G07 search control balance and loading/recovery integration resolved in G10-A06. Real tab names, labeled actions, numbered thumbnails, reader footer, and contextual preparation stay distinct from the static Stage C mock. The G07 standard-reader proportions remain approved.
- Requires release verification. Installed Windows WebView2 and macOS WKWebView outline and scaling checks and live Drive acceptance remain open.
- G08 heading position, feature copy and footer branding resolved in G10-A07. Landing, Login and Welcome headings align within 1 CSS px of Stage C at the three release sizes. The shorter desktop layout keeps the Welcome controls usable and the setup feedback scrollable.
- Deferred to G10-F. Final refresh of the twelve marketing screenshots and responsive variants. Accepted deviation for real public links, desktop private-preview messaging and direct sample entry.
- Resolved for G10-A08. Shared splash landmark sizes and first-paint theme, full recovery type hierarchy, localized notice prominence and focus, and notification accessibility and layout.
- Accepted deviation for G10-A08. Compact contextual recovery surfaces, readiness-specific copy, the three-item notification limit, functional PDF controls and localized split failure.
- Requires release verification in G10-F. Consolidate cross-page keyboard and scroll checks, native install/upgrade acceptance, actual screen-reader announcements and live Firebase and Drive.

### Group 07 outline-navigation status

- Resolved in browser and desktop-export testing. G07 reproduced the page 7 to page 12 reflow and verified the fix in 20 Web and six isolated Windows desktop-export trials. Installed Windows WebView2 and macOS WKWebView verification remains a release acceptance requirement.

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

## Group 04 · Tasks and Calendar

Starting HEAD `a96075e` on `feat/auleno-design-fidelity`, with a clean working tree. Group 03 is approved. The desktop release scope above applies.

Local source checkpoints `9bd0a99` and `2e5dc79`.

- [x] Read the Group 04 brief, shared rules, reference index and integrated Stage C Tasks and Calendar states.
- [x] Capture the baseline and approved HTML/CSS in both themes at the desktop release sizes.
- [x] Refine Tasks and Calendar presentation and contextual states.
- [x] Verify shared task semantics, scope, scheduling, completion, search and keyboard actions.
- [x] Record measured before/after differences and validate the separate G04 review ZIP.

The approved G03 baseline and integrated Stage C render produced 58 before and 54 reference screenshots. The standalone Tasks V3 and Calendar V3 bundle files were unavailable. The integrated prototype includes their alternate scenarios and page notes. The source now provides distinct Tasks tab contexts, actual completion feedback, explicit resource actions, date metadata, a clearer Calendar legend and an unscheduled drawer.

The final source checkpoint `2e5dc79` passed 275 web tests, six isolated backend tests, TypeScript, both frontend builds, both Chromium interaction groups and the focused desktop smoke with the local sidecar. The 58 final captures cover both themes at all desktop release widths. At 1920 × 1080 CSS px, the Tasks metric is 29 px, the first row is 80.6 px against the 78.3 px reference, and the Calendar grid is 907.7 px wide against 909.1 px. The 83 px Calendar cell and 190 px empty-day illustration match the Stage C measurements. Before/after geometry and remaining offsets are in the verification report.

`Auleno-polish-G04-review.zip` contains 170 validated screenshots, the working offline gallery, measured landmarks, screenshots by viewport and theme, and the manual Preview checklist. ZIP integrity passed. Native installers and live services remain unverified. Next action is to wait for Group 04 approval before starting Group 05. All Group 04 commits are local.

## Group 05 · Resources

Starting HEAD `d827456` on `feat/auleno-design-fidelity`, with a clean working tree. G04 passed independent review. The three desktop release viewport sizes, the cumulative non-mobile G10 backlog and the deferred M01 backlog apply.

- [x] Read the Group 05 brief, shared rules, reference index and integrated Stage C Resources V3 notes and states.
- [x] Capture the approved G04 baseline and Stage C Resources in both themes at the desktop release sizes.
- [x] Refine Drive, discovery, single and bulk linking, Added PDFs and contextual empty states.
- [x] Verify list/grid, keyboard behavior, Drive actions, preview guard, bulk persistence and the desktop picker.
- [x] Record measured differences and validate the separate G05 review ZIP.

The approved G04 production build and integrated Stage C render supplied 54 before and 48 reference captures. Standalone Resources V3 was unavailable. The integrated prototype includes all nine authored scenarios. Its bulk review is inline, while the app uses a native dialog. The current folder illustration matches the approved visual, and the Added PDFs placeholder had no illustration. At 1920 × 1080 CSS px the no-selection link panel measured 366 px against the 337 px reference. Next action is to type-check, build the shared desktop export and web bundle sequentially, then capture and verify both themes.

The first local checkpoint `872cf84` passed the 275 web tests, TypeScript, both frontend builds and the focused desktop picker and PDF preview smoke. The initial browser test exposed missing focus restoration when closing bulk review with Escape. The first visual pass also found the shared empty-state layout still placed art beside text in Resources. The follow-up closes the native dialog before unmounting and centers the Resources empty states. Next action is to rebuild and rerun browser interactions and visual captures on the follow-up.

The final source checkpoint `73b4e6a` passed TypeScript, 275 web tests, both frontend builds, 19 isolated Drive and filename tests, Chromium interactions in both themes and the local desktop export smoke with a simulated native picker. The 54 after captures cover both themes at all desktop release widths. The empty link panel is 337 px in both themes against 336.9 px in Stage C. The selected panel is 474.9 px against 401.6 px with the app's extra match and destination information.

`Auleno-polish-G05-review.zip` contains 156 validated PNGs, a working offline gallery, comparison boards, measured landmarks, the verification report and the manual Preview checklist. ZIP integrity passed. Native installs and live services remain unverified. Next action is to await G05 approval before starting G06. All G05 commits are local.

## Group 06 · Focus and Immersive Focus

Starting HEAD `cd50f1a` on `feat/home-dashboard-spacing`, the combined approved G05 and Home checkpoint. The cumulative G10 desktop and deferred M01 backlogs apply.

- [x] Read the Group 06 brief, shared rules, reference index and integrated Stage C Focus V3 notes and states.
- [x] Capture the combined baseline and Stage C Focus in light and dark.
- [x] Refine the standard and immersive compositions, timer and review presentation.
- [x] Verify timer continuity, motion, manual session persistence and responsive layout.
- [x] Record measured differences and validate the separate G06 review ZIP.

Captured 40 before and 34 reference screenshots. Standalone Focus V3 was unavailable. The integrated Focus prototype includes all eight authored states and its completion modal. It has no equivalent pre-save time review. The live baseline dial and numerals measured 340 px and 70 px at 1920 × 1080. The Focus card stretched to the right rail and positioned the dial too low. The first implementation aligns the card independently, uses the reference matte ring geometry and separates the stopwatch from timed animation. It uses the native review dialog and moves the completion illustration to successful save feedback. Next action is to build both frontend targets and run focused motion and session checks.

Checkpoints `55fdd67` and `0cbfcae` passed both frontend builds, 275 web tests, 12 isolated backend tests, the Chromium motion and session checks, and desktop export smoke with a real local sidecar and simulated native fullscreen. The first browser fixture needed the compact seconds display and the desktop snapshot check needed the compact query to include persistent statistics. The follow-up places a real save error inside the modal so it remains visible above the overlay and can be retried. Next action is to rebuild, verify that an injected failure preserves the counted time, then package the final captures.

The final source checkpoint `36affb8` passed TypeScript, all 275 web tests, both frontend builds, both Chromium interaction groups and the focused desktop export smoke. The backend suites passed all 12 cases in an isolated SQLite workspace. The final browser run verified that retry preserves the two reviewed seconds and logs exactly one successful session after an injected failure. Both themes confirmed a 6500 ms breathing cycle with 1.025 maximum scale.

`Auleno-polish-G06-review.zip` contains 114 validated screenshots, an offline gallery, measured landmarks, the motion recording, the verification report and the manual Preview checklist. ZIP integrity passed. Native installs and live services remain unverified. Next action is to await G06 approval. All G06 commits are local.

## Group 07 · PDF reader

Starting HEAD `8849e9e` on `feat/home-dashboard-spacing`. The branch contains approved Groups 01–06 and the Home spacing checkpoint. Verified ancestry for `c6e6b4d`, `ec63f5e`, `a96075e`, `d827456`, `dcf64f4`, `8849e9e` and `5d2cdcf`.

- [x] Read the G07 brief, shared rules, reference index and Stage C reader.
- [x] Capture the real PDF baseline in both themes at all three release widths.
- [x] Retain the six documented G06 differences under G10. Mobile work stays in M01.
- [x] Resolve the outline failure with PDF destination evidence and regression tests.
- [x] Correct Fit Page, search and loading/recovery behavior.
- [x] Run regression tests, compare Stage C, and validate the separate G07 archive.

The textbook’s explicit /Fit destination references object 19, the seventh page in its page tree. An instrumented desktop-size Chromium run reproduced the earlier failure. The app first showed page 7, then moved to page 12 while Fit Page resized the scrollport. Waiting longer did not restore the destination. The six-page Stage C sample also clipped page 3 and showed adjacent pages after search and immersive transitions. The reader now holds the explicit Fit Page target through layout changes and reapplies coordinate destinations when leaving Fit Page changes the viewport. It centers the full sheet after search, rail, Study panel, and immersive changes. Recovery uses Stage C sizing and artwork with real status, cancellation, and retry. The frontend and recovery checkpoints are `da20564` and `35c6ff3`.

TypeScript, the production Web build, the shared desktop frontend export, and all 277 frontend tests passed. Chromium captured 1366 × 768, 1920 × 1080, and 2560 × 1440 CSS px in both themes. The textbook outline passed 20 Web and six isolated Windows desktop-export trials. A real nested PDF verified a named destination, a 130% coordinate destination at +289 CSS px, and an embedded link. Bookmarks, notes, position restoration, split, mini, renderer fallback, and loading cancellation also passed.

`studyhub-desktop-tools/Auleno-polish-G07-review.zip` contains 120 validated gallery screenshots, full before/after/approved-reference comparisons where an equivalent exists, computed landmarks, raw test and outline traces, a real regression fixture, and a manual Preview checklist. The archive passed gallery-link checks, image decoding and ZIP CRC. Native installs and live Firebase and Drive remain pending. G07 was approved after independent visual and verification review. Installed Windows and macOS verification remains a release acceptance requirement.

## Group 08 · Landing, Login and Desktop Welcome

Starts from `e8d3a77` on `feat/home-dashboard-spacing`. G01–G07 remain approved. Desktop Web, Windows and macOS remain the release targets.

- [x] Read the G08 brief, shared rules, reference index and integrated Stage C entry prototype.
- [x] Capture the pre-change Web surfaces and generate the 12 marketing sources from the real G01–G07 build with synthetic study data.
- [x] Verify desktop baseline, onboarding flows and post-change entry visuals.
- [x] Verify authentication states and platform actions, run tests and builds, and validate the separate G08 archive.

At the 1920 × 1080 reference width, the baseline Landing headline occupies three lines and the sign-in title occupies two. The Stage C targets are two and one. The repository has no approved public installer endpoints and keeps releases private. The remaining review uses the integrated Stage C prototype and its full-scroll rendering. The separately indexed Entry V3 ZIP and PNGs are unavailable in the supplied paths.

The G08 checkpoints are `b87a5e1` for layouts and `f1bd986` for the preview assets. The 64 px public nav and 54 px workspace toolbar remain separate. The heading line counts are now two, one and two at all three release widths. Login and Welcome keep the artwork and action bounds fixed through synthetic pending and error states. The Windows localhost sidecar verified both actual onboarding paths in isolated workspaces. Landing uses the actual G01–G07 app for its six preview views in each theme and shows private desktop availability without public download actions.

TypeScript, 277 frontend tests, the production Web build and the shared desktop frontend export passed. Desktop Chromium comparisons passed in light and dark at all three release widths. Native browser lazy loading, preview selection, section navigation, platform CTA, login feedback and a 390 px Web preservation smoke passed. Live Google OAuth and installed Windows and macOS verification remain release acceptance checks.

`studyhub-desktop-tools/Auleno-polish-G08-review.zip` contains 142 decoded gallery screenshots, twelve real marketing source captures, measurements, verification logs and the manual Preview checklist. Gallery links and ZIP CRC passed. G08 was approved following independent visual and verification review. Retain the G08 desktop entry landmarks in G10. All commits remain local.

## Group 09 · Splash, notifications and recovery

Starts from `d25a18c` on `feat/home-dashboard-spacing`. Preserve the approved G01–G08 history and G10 desktop backlog. Mobile optimization remains M01. Work only on G09.

- [x] Read the G09 brief, shared rules, reference index and integrated Stage C Support prototype. Preserve the existing G08 build for baseline evidence.
- [x] Keep the shared startup artwork and readiness gate. Add an accessible indeterminate status and a reduced-motion-aware reveal after the workspace is ready.
- [x] Apply neutral notifications, semantic accents, keyboard dismissal and focus-session-only interruptions. Targeted feedback and startup tests passed.
- [x] Implement the full-workspace recovery layout, sanitized web diagnostics, and localized refresh and Drive feedback. Keep loaded workspace data visible during a refresh failure.
- [x] Verify startup, recovery, PDF cancel/retry/return, notification actions and Focus continuity in Chromium. Verify local startup and real persisted onboarding against the Windows sidecar.
- [x] Apply final Stage C measurements, rerun affected checks and validate the separate G09 gallery and ZIP.

The splash keeps the private snapshot readiness condition. The CSS reveal runs on the workspace that has already mounted. The first valid response controls when the workspace becomes available. Installed Windows and macOS startup remain release acceptance requirements.

The recovery section adds a shared screen for 404, rendering errors and an unavailable first snapshot. Loaded workspaces retain their data and show contextual feedback. Recovery actions use the existing retry, sign out, Drive refresh and local setup paths. An explicit Focus interruption flag keeps clock rollback failures visible in immersive mode. A Drive scan rate limit now uses the warning treatment.

All 279 frontend tests, TypeScript, the production Web build and shared desktop frontend export passed. Chromium passed real event flows in both themes and comparisons at 1366 × 768, 1920 × 1080 and 2560 × 1440 at 100% zoom. Narrow verification covers startup, authentication recovery and the missing route only. The Windows localhost sidecar passed delayed startup, Retry, and persisted setup in independent temporary workspaces.

Source checkpoints are ea6ecb6, adafb51, 3e9db6a and 633e75d. The separate Auleno-polish-G09-review.zip contains 338 verified screenshots, the HTML gallery, exact geometry, logs, verification scripts, a changed-file list and manual Preview checklist. The approved integrated Stage C Support prototype supplied the references. The full recovery frame and art match 1060 and 440 CSS px at the reference viewport. Compact notices, the PDF retrieval overlay and the root error boundary reflect the actual accessible workspace context. Measurements and remaining differences are in the archive.

G07 outline navigation remains resolved in Chromium and desktop-export testing. Installed Windows and macOS startup and outline verification, live Google sign-in and Drive, and assistive-technology checks remain release acceptance items. M01 retains mobile optimization and the cumulative G10 desktop backlog retains the G08 findings. G09 is design-approved. G10 corrections require individual user approval.

## G10-A01 · Shared styling and Home

Starts from 6bdf076 on feat/home-dashboard-spacing. G01–G09 and the Home spacing checkpoint are in the branch history. Only G10-A01 is authorized.

- [x] Inspect the clean branch and freeze the G09 Web build for comparison.
- [x] Refine the Home artwork fade and opt-in overview surface. Preserve the artwork and workspace geometry.
- [x] Show missed plans and overdue deadlines once per course card. Retain the progress denominator and current actions.
- [x] Distinguish new setup, a clear day and completed priorities. Keep the approved illustrations and reachable destinations.
- [x] Verify desktop states, cross-page count consistency, and unaffected workspace styling.
- [x] Validate the before, after and approved-reference evidence and update the four individual backlog items.

Source checkpoint abe3d1e preserves the original 54 px toolbar, approved sidebar, panoramic crop and desktop spacing. At 1920 × 1080 the Home metric remains 374 × 92 CSS px and the course cover 465 × 110 CSS px. Removing the repeated catch-up line reduced the populated card height from 314 to 292 CSS px. Priority row geometry remains 64 CSS px at that viewport. The lowest sampled overview label contrast was 4.85:1 against the rendered card surface.

All 279 frontend tests passed. TypeScript, the production Web build and shared desktop frontend export passed. Chromium verified all requested Home states, keyboard completion, shared activity counts and Quick Focus continuity at the three desktop widths in both themes. Computed landmarks matched on all 30 Study, Tasks, Calendar, Focus and Resources comparisons.

The separate Auleno-polish-G10-A01-review.zip contains 138 screenshots, light and dark boards, a gallery, measurements, logs, the changed-files list, a manual checklist and rollback instructions. Installed Windows and macOS visuals remain a release acceptance check. G10-A01 is design-approved. Continue with the individually authorized G10-A02.

## G10-A02 · Study and Exam Prep audit polish

Starts from the approved A01 source checkpoint abe3d1e and its documentation commit 56709d2 on feat/home-dashboard-spacing. G01–G09 and the Home spacing remain in ancestry.

- [x] Review G02 and G03 findings, read current Study markup, and freeze the approved Web build.
- [x] Refine the Study backdrop, no-course panel, resource filters and document actions.
- [x] Tighten the weekly and revision empty states and the Exam Prep metric internals. Preserve the paper-library artwork, banner geometry rules and all actions.
- [x] Verify and capture all five tabs, empty states and functional flows in both themes at three desktop widths.
- [x] Check the principal workspace pages, validate the archive and record each resolved audit finding.

Source checkpoint 65daedd preserves A01 and its documentation. At 1920 × 1080 in light mode, the no-course panel shrinks from 430 to 320 CSS px, resource filters from 58 to 40 CSS px, and the empty weekly and revision panels from 224 to 203 CSS px. The centered past-paper art remains 160 × 100 CSS px. The Exam Prep banner remains 148 CSS px high and paper pagination ends at y=1049 with the established six-paper fixture.

All 279 frontend tests, TypeScript, the production Web build and shared desktop frontend export passed. Chromium verified all five tabs, empty states and long names, real PDF.js opening, separate academic progress, paper filtering, pagination, attempt recording, solution pairing and practice stopwatch startup. The existing banner and tab geometry and 30 non-Study layout comparisons matched their settled baselines.

The local Auleno-polish-G10-A02-review.zip contains 318 screenshots, two comparison PNGs, a gallery, measurements, logs, the changed-files list, a manual checklist and rollback instructions. Installed Windows and macOS visuals and live-account acceptance remain pending. G10-A02 is design-approved. Continue with the individually authorized G10-A03.

## G10-A03 · Tasks and Calendar audit polish

Starts from ca998ad on feat/home-dashboard-spacing. All approved groups and prior local documentation checkpoints are in ancestry.

- [x] Recheck the G04 audit against the frozen A02 build and approved Stage C. At 1920 × 1080, the Tasks first row starts at y=581.3 vs 550.9, the Calendar grid at y=427.1 vs 408.1, and the deadline row is 115.2 vs 88.8 CSS px.
- [x] Tighten desktop Tasks spacing, opt into the A01 overview treatment, label filtered counts and align unscheduled actions.
- [x] Tighten the wide Calendar grid spacing and simplify the selected-day surface and agenda. Preserve the laptop grid position.
- [x] Verify desktop states, independent dates, cross-page activity updates and unaffected workspace styling.
- [x] Validate the before, after and approved-reference archive and record the individual backlog outcomes.

The A03 source checkpoints are e775530 and 77e3169. At 1920 × 1080 in each theme, the Tasks first row moved from y=581.3 to y=552.3, the Calendar grid moved from y=427.1 to y=410.1, and the deadline row shrank from 115.2 to 88.2 CSS px. The laptop grid stayed at y=385.8. The 1366 px agenda retains an extra line for the activity metadata.

All 279 frontend tests and six isolated backend regression tests passed, along with TypeScript, the production Web build and the shared desktop export. Chromium verified both themes at all three release widths. Calendar drag changed only the planned date. Completing or rescheduling the fixture activity updated the affected totals and state in Home, Study, Tasks and Calendar. The 24 shared layout checks covered Home, Study, Focus and Resources.

Auleno-polish-G10-A03-review.zip contains 324 before, after and Stage C screenshots, both comparison PNGs, a standalone review gallery, measured landmarks, a manual checklist and rollback instructions. Installed Windows and macOS visuals and live-account acceptance remain release checks. G10-A03 is ready for approval.

## G10-A04 · Resources audit polish

G10-A03 was approved. The starting checkpoint is `0cf6dcb` on `feat/home-dashboard-spacing`. Verified ancestry for `e775530` and `77e3169`.

- [x] Capture the A03 Resources baseline and Stage C in both themes at all three release widths. At 1920 × 1080 the selected panel is 474.9 vs 401.6 CSS px and the empty-library card is 375.0 vs 362.9 CSS px. In the 1366 px bulk dialog, the sticky footer starts 74.1 px above the bottom of the scrolling dialog. The final keyboard field is reachable at maximum scroll in the baseline, but rows pass behind the footer during scrolling.
- [x] Separate the bulk review heading, scrolling destination controls and action footer. Compact the desktop fields without removing any linking destinations.
- [x] Refine the single-link form, document grid and empty-library header spacing while retaining existing artwork and controls.
- [x] Verify keyboard and mouse scroll clearance, single and bulk linking, retained selections, failed saves and retry, and desktop local PDF flows.
- [x] Validate both comparison boards, measurements, the archive and the individual audit dispositions.

The source checkpoints are `3416e50` and `9d1cf7e`. At 1920 × 1080 the selected panel shrank from 474.9 to 403.9 CSS px and the empty-library card from 375.0 to 365.0 CSS px. The 366 px grid cards retained their width. At 1366 × 768 the first bulk row went from 205.0 to 116.0 CSS px and the footer no longer occupies the scroll viewport. The last activity field remained reachable in all six configurations and after an interrupted response.

The 279 frontend tests, 42 isolated backend tests, TypeScript, production Web build and shared desktop frontend export passed. Chromium verified persistent selections, single and bulk linking, a 30-file interrupted response and retry, duplicate PDF prevention, keyboard focus restoration and unchanged shared workspace layouts. The desktop export opened a local original and an imported copy with its real local backend and a simulated picker. Live Drive and installed desktop acceptance remain pending.

`Auleno-polish-G10-A04-review.zip` contains 258 Web and Stage C screenshots, three desktop export captures, standalone light and dark boards, a gallery, scroll landmarks, the manual checklist and rollback instructions. All screenshot files decoded and the gallery links and ZIP CRC validated. G10-A04 is ready for approval.

## G10-A05 · Focus and Immersive Focus audit polish

G10-A04 was approved. The starting checkpoint is `7ac606f` on `feat/home-dashboard-spacing`. Verified ancestry for `3416e50` and `9d1cf7e`.

- [x] Measure the A04 baseline and Stage C at the three desktop widths. At 1920 × 1080 the timer center rises from y=608.9 to y=571.9 on Start. The setup panel measures 708.2 vs 691.8 CSS px. The weekly goal begins at y=501.0 vs y=525.9.
- [x] Retain the setup footprint under the active Focus summary. Refine the standard controls, statistics rail, day immersive ring and completion toast.
- [x] Verify standard and immersive timer geometry, motion, Quick Focus and Exam Prep handoff, review retry, and desktop persistence.
- [x] Validate both comparison boards, the timer position measurements, the archive and the individual audit dispositions.

The source checkpoints are `c39d380` and `9c8b8ed`. The timer center is stable in all six desktop configurations, including after returning from immersive. At 1920 × 1080 it stays at (806.9, 605.9) CSS px with a 340 px dial and 70 px digits. The setup panel measures 694.2 CSS px against 691.8 in Stage C. The weekly goal starts at y=527.0 against y=525.9. Sampled daytime ring contrast improved in all three desktop sizes.

All 279 frontend tests and 26 isolated backend tests passed. TypeScript, the production Web build and shared desktop frontend export passed. Chromium verified timed and stopwatch workflows, the 6500 ms and 1.025 breathing keyframes, paused and reduced-motion behavior, Quick Focus and Exam Prep handoffs, live theme and page continuity, duration review, failed-save recovery, and a single counted completion. The desktop export saved one reviewed second through its real local backend with a simulated fullscreen bridge. Installed Windows and macOS and live-account acceptance remain release checks.

`Auleno-polish-G10-A05-review.zip` contains 246 Web and Stage C screenshots, two desktop export captures, 13 motion frames, two comparison boards, an offline gallery, measured landmarks, live timer coordinates, the manual checklist and rollback instructions. Screenshot decoding, gallery links and ZIP CRC validated. G10-A05 is ready for approval.

## G10-A06 · PDF Reader audit polish

G10-A05 was approved. This group starts from `baaa872` on `feat/home-dashboard-spacing`. Verified ancestry for `c39d380` and `9c8b8ed`.

- [x] Freeze the Web baseline and capture both themes and three desktop sizes against Stage C. At 2560 × 1440 the same landscape slide was 1394 px wide in immersive mode and 2036 px wide in the standard reader. Selecting an unreadable split PDF also reproduced the loss of the healthy pane.
- [x] Replace the immersive width cap with bounded insets, give the reader a localized opening and recovery surface, isolate split fallback and align search controls.
- [x] Recheck PDF scaling, outline destinations, reader interactions, backend and compiled targets.
- [x] Validate the review gallery, both comparison boards, and the individual G07 audit dispositions.

The source checkpoints are `83bdc82`, `83fdab9` and `437c319`. At 2560 × 1440, immersive Fit Page grows the landscape sample from 1394 × 783 to 2388 × 1343 CSS px. The 1920 × 1080 result is 1748 × 983. At 1366 × 768 the sample remains 1193 × 671. All measured Fit Page sheets stay fully visible. Standard scaling and the existing PDF.js worker and caching policy stay in place.

The 279 frontend and 41 isolated backend tests passed. TypeScript, the production Web build and shared desktop frontend export passed. Chromium verified both themes and the six viewport combinations, and passed 36 shared-style comparisons. The repeated G07 test landed on page 7 in all ten final Web trials and all six desktop-export trials. The nested coordinates, embedded link, annotation persistence, exact page restoration, local PDF and controlled Drive cache behavior passed. Installed app and live-account acceptance remain pending.

`Auleno-polish-G10-A06-review.zip` contains 398 decoded PNGs including the light and dark boards, the full screenshot gallery, scaling and render timing measurements, outline traces, logs, the manual checklist and rollback instructions. G10-A06 is ready for approval.

## G10-A07 · Landing, Login and Desktop Welcome audit polish

G10-A06 is approved. The starting checkpoint is `57f1697` on `feat/home-dashboard-spacing`. Verified ancestry for `83bdc82`, `83fdab9` and `437c319`.

- [x] Pin the Web and desktop exports and remeasure the approved Stage C entry prototype. At 1920 × 1080 the headings were 27.3 px below, 28.3 px below and 24.4 px above their respective targets. Existing headings already use approved Manrope weight 650.
- [x] Refine the public hero, informative section ledes and branded footer. Align Login and Desktop Welcome independently while keeping the artwork, controls and status geometry stable.
- [x] Verify desktop onboarding, Google sign-in recovery, short-height layouts, unchanged workspace styling and existing preview assets.
- [x] Record the G08 audit dispositions and validate the before, after and approved-reference review evidence.

The source checkpoint is `0c0cc7f`. At 1920 × 1080 the Landing, Login and Desktop Welcome headings sit at y=298.91, 432.27 and 367.13 CSS px. The corresponding Stage C measurements are 299.20, 431.98 and 367.02. The one-line and two-line layouts, approved Manrope 650 weight, preview geometry and existing form widths are preserved. Setup error text scrolls within the status area without moving either action.

The 279 frontend and 14 isolated backend tests passed. TypeScript, the production Web build and shared desktop export passed. Chromium verified all three desktop resolutions and an additional 1366 × 640 viewport in both themes. The desktop export opened a real blank personal workspace and a separate sample workspace through the local sidecar. All 24 marketing asset files are byte-identical to the pinned checkpoint, and all 36 paired checks of the six workspace pages matched.

`Auleno-polish-G10-A07-review.zip` contains 380 decoded PNGs including both comparison boards, the full screenshot gallery, CSS-pixel measurements, raw logs, the manual checklist and rollback instructions. Live Google sign-in, installed desktop WebViews and upgrades remain pending acceptance. G10-A07 is ready for approval.

## G10-A08 · Splash, notifications and recovery

### CP0 · Baseline and scope

- [x] Confirmed a clean `feat/home-dashboard-spacing` at `a18e205`, with A07 source `0c0cc7f` and verification `16d7918` in history. Retain the passing dependency-audit fix.
- [x] Located the approved Stage C Support prototype, reusable G09 browser and desktop probes, and preserved PDF fixture. Prior generated archives were cleared at the user's request. Freeze new before evidence from this branch.
- [x] Froze both compiled targets. The reference-width splash mark measures 100 vs 104 CSS px and the loader 150 × 3 vs 148 × 3 CSS px. The standard recovery and toast widths already match at 1060 and 410 CSS px. Save the remaining capture batches as they finish.

### CP1 · Shared splash

- [x] Aligned the mark, loader and type scale with Stage C. Bootstrap the saved theme from a local script before hydration, and let the shared splash select its artwork through the document palette.
- Targeted startup tests passed 8/8. No failed tests at this checkpoint. The browser first-paint probe, shared desktop and production builds are pending CP4. Baseline and Stage C evidence are saved under the A08 review directory.
- CP2 recovery and CP3 notifications are pending. A06 PDF UI is verification-only.

### CP2 · Recovery surfaces

- [x] Retained the 1060 px full recovery frame and 440 px artwork. Aligned the type scale and spacing and added semantic accents and clearer actions to the compact notices.
- [x] Keep loaded data visible and send focus back to the workspace when a localized retry or dismissal removes its control. A06 PDF code is unchanged.
- Snapshot and startup tests passed 15/15. No failed tests at this checkpoint. Browser retries, focus and PDF regression are pending CP4. Before measurements and Stage C support captures are retained.

### CP3 · Notifications and accessible dismissal

- [x] Retained the 410 px desktop stack, semantic categories and Immersive Focus filtering. Clarified accents, line spacing and long-message overflow.
- [x] Kept stable polite and assertive live regions before events arrive, with keyboard focus flowing to the adjacent toast or previous control on dismissal.
- Targeted feedback tests passed 6/6. No failed tests at this checkpoint. Multiple notifications, screen-reader markup, long text and Focus continuity are pending CP4 browser verification.

### CP4 · Regression and behavior verification

- [x] 280 frontend tests, TypeScript, zero-vulnerability npm audit, sequential Web and desktop builds, and 28 isolated backend tests passed. Two initial source-pattern assertions were updated to verify the new theme and wrapper markup.
- [x] Passed six Web and six desktop-export viewport/theme combinations, 36 shared style comparisons, and focused A06 PDF and A07 entry regressions. Confirmed theme and artwork before hydration, actual readiness, workspace preservation, retry and focus, four notice kinds, long simultaneous notices, and advancing elapsed time after an Immersive notification.
- CP5 archive validation and GitHub installer builds are pending. Screen-reader audio, live account OAuth and live Drive, installed-app visuals and broad release acceptance remain release checks.

### CP5 · Visual verification and review package

- [x] Compared the saved Web and desktop exports with the approved Stage C Support prototype. The shared mark is 104 × 87.88 CSS px, loader 148 × 3, recovery frame 1060 px wide and notifications 410 px wide at all three release widths. Both themes meet the measured text and icon contrast checks.
- [x] Saved 428 decoded PNGs in the review set, including the comparison boards, and validated the gallery links and ZIP CRC. The ZIP carries the measurements, status, changed-file and rollback reports, the raw logs and Preview checklist.
- GitHub Web checks and Windows x64 / macOS Apple Silicon installer jobs are the publishing checks after this local checkpoint. Record their observed outcome in the review package. Consolidated release acceptance stays in G10-F.
