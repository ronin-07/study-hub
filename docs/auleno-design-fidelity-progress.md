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
