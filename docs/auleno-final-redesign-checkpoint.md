# Auleno final redesign checkpoint

- Baseline: merged main at d8b86c2. Local working branch: feat/auleno-final-redesign.
- Approved input: Auleno_Final_Design_Handoff.zip. Master handoff and checklist govern scope, active placement and manifest govern art, unified prototype governs layout. The referenced package is kept outside the repository.
- Baseline verification: TypeScript and Next production build passed. Frontend suite passed 267 tests. The desktop Python environment lacked pytest, so the locked API and development dependencies were installed into an isolated verification environment. All 195 backend tests passed.
- Data boundary: preserve account flows, workspace data, storage keys, Drive, PDF.js, native app identifiers and version. Work locally. No push or deployment authorized.
- Previously queued work remains in scope: keep the web splash visible through initial workspace loading and hide Windows native chrome in explicit fullscreen.

| Phase | Implementation and evidence |
| --- | --- |
| 0 | Confirmed the previous premium redesign was merged. Reviewed approved light and dark boards and loaded the standalone prototype in Chromium. |
| 1 | Integrated final theme roles, canonical marks/packaging icons, coordinated day and night artwork, and optimized transparent illustrations. Existing signed font packages retained. Phase typecheck, 267 frontend tests and Next production build passed. Scene wiring and rendered font checks follow in the relevant phases. |
| 2 | Persistent 54 px shared toolbar, adaptive shell, forest sidebar, one active themed page environment and shared important-block styling. TypeScript, 267 tests and Next production build passed. Native dialogs retain platform focus and Escape behavior. |
| 3 | Home panoramic course cards, greeting, and accurate overdue labels. Study weekly feature banner and Exam Prep retain all calculations and five tabs. TypeScript, 267 tests and Next production build passed after correcting the prior overdue-only badge assertion. |
| 4 | Tasks separates missed plans from overdue deadlines. Calendar keeps its single selected-day create action and uses contextual artwork. Resources uses library search and the real Drive/linking states. TypeScript, 267 tests and production build passed. |
| 5 | Standard and immersive Focus share the existing timestamp and session state. Added the approved clock format, theme-specific environments, Escape and Windows native fullscreen with exit restoration. TypeScript, 267 tests and production build passed. Native window appearance remains a separate check. |
| 6 | Public courtyard hero with working section and sign-in actions, responsive fixed authentication framing shared with desktop welcome, and genuine local workspace choices. TypeScript, 267 tests and production build passed. Synthetic product captures follow in final verification. Public download links stay unpublished until approved releases exist. |
| 7 | Theme-matched splash stays through the first account-matched workspace snapshot, with real retry on failure. Recovery uses final transparent art and the 404 is aligned with reference. Existing semantic notifications retain critical messages during Immersive Focus. TypeScript, 267 tests and production build passed. |
| 8 | Reader chrome uses the approved row heights and status footer. Web can download the already opened PDF. PDF.js, request gates and the existing dock/split/zoom features were preserved. TypeScript, 267 tests and production build passed. |
| 9 | Final frontend 268/268, backend 195/195, web production and desktop static builds passed. Chromium covered web startup, six workspace views, Study tabs, Focus immersion, PDF, and captured both themes. Rebuilt Windows sidecar passed continuity with prior local bundle. Windows native build blocked at missing MSVC linker. macOS target unavailable locally. |
| 10 | Local handoff complete. Scope tracker, acceptance evidence, production matrix, testing commands and manual Preview/native checklist recorded. No remote action authorized or executed. |

Next action after authorization: run hosted Windows and macOS installer checks and an isolated Vercel Preview. Follow the exact release gates in auleno-final-redesign.md.
