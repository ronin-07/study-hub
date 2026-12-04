# Auleno Stage C design fidelity

## Final fidelity iteration checkpoint

Starting point `ad0b2a0` on `feat/auleno-design-fidelity`. Captured this build in Chromium in both themes before source edits and rendered the Stage C HTML/CSS at equivalent scale. Stage C reader measurements at 1920 CSS px are a 54 px filename header, 48 px toolstrip, 216 px thumbnail rail, and 32 px status bar. The approved standard Focus dial measures 340 px. The final gallery includes captures, measured bounding boxes, computed styles, and viewport evidence.

- [x] Actual baseline and Stage C comparison
- [x] Reader chrome, canvas, and reading controls
- [x] Shared geometry, Home, Study, Tasks, and Calendar
- [x] Focus, Resources, entry, and supporting states
- [x] Final builds, regression checks, capture coverage, and visual review
- [x] Review archive and completion ledger

Implementation commit `d651858` records the visual changes on the existing branch. The documentation commit follows it. The comparison archive stays outside the source repository. It includes 448 PNGs, four comparison boards, and a gallery with expandable desktop, support, laptop, and mobile sections. The archive passed CRC verification. Chromium opened the gallery at 390 px and followed a link to a full-resolution PNG.

### Measured visual results

| Landmark in CSS pixels | Stage C | Before | After |
| --- | ---: | ---: | ---: |
| Home priority row height | 49 | 53 | 46 |
| Home seven-day calendar cell height | 59 | 78 | 62 |
| Study navigator width | 234 | 282 | 233 |
| First Exam Prep paper top | 727 | 965 | 766 |
| Standard Focus dial width | 340 | 313 | 340 |
| Standard Focus digits | 70 | 58 | 70 |
| Resources linking panel height | 337 | 435 | 366 |
| Reader filename header height | 54 | 68 | 54 |
| Reader thumbnail rail width | 216 | 104 | 216 |
| Reader Fit page frame width | 1,394 | 1,647 | 1,395 |

At 1920 × 1080 CSS pixels and 100% zoom, all six paper cards and the pagination controls fit. Home retains visible date metadata and the seven-day panel. Both reader themes show the complete third page of the handoff's actual lecture PDF with the thumbnails open. A visual pass found a cut-off page and a sliver of the next page. The final Fit page spacing and alignment address both. The 390 px review also found the landing grid could stretch to 475 px. The corrected grid stays within the viewport, and the authentication error retains the same artwork.

### Remaining visual differences and verification limits

- The first Exam Prep paper starts 39 px below Stage C with the full search, sorting, filters, and link controls. The Resources linking panel remains 29 px taller. Home counts activities that were actually planned for today and reports missed plans separately. Its real course titles and progress content can produce taller cards than the prototype.
- The reader retains PDF tabs, the Study panel, bookmarks and notes, split, and mini reading. Captures use actual PDF.js rendering. The approved illustrative paper does not exercise browser scrolling, selectable text or annotations.
- The gallery flags unavailable columns. In particular, the baseline had no distraction-free reading mode, Stage C has no equivalent at every laptop or application state, and implemented Focus completion uses the existing **Finish & review** flow. Localized document errors and full startup recovery are represented by real application states.
- Live Google sign-in and Drive writes remain manual Preview checks. A macOS host and a Windows MSVC linker were unavailable locally. Native Windows and macOS installer builds, OS window behavior, and installer upgrades are pending for these commits. The previous branch tip's Actions runs cover the baseline.

### Final iteration verification

| Check | Observed result |
| --- | --- |
| Web lint and type check | Passed with `tsc --noEmit` |
| Web unit tests | 269 passed, zero failed |
| Backend unit tests | 195 passed using isolated SQLite storage |
| Web production build | Passed with synthetic Firebase settings |
| Windows and macOS shared frontend | `desktop:export` passed and included the PDF.js worker, font files, and brand assets |
| Desktop export smoke | Passed in Chromium with the real local sidecar and simulated native picker/window calls. Verified Focus continuity, pause and reduced motion, local linking, PDF outline/search/zoom, split, and mini reading |
| Responsive and visual comparison | Passed all 48 final Chromium layout checks at 390, 1366, 1920 and 2560 CSS px across six main pages in both themes. Captured full-scroll Landing separately. Workspace evidence includes before and after, 114 measured reference states, computed font and box details, and 26 explicitly absent gallery columns |
| Web entry and delayed startup | Passed in both themes. Landing previews loaded, mobile authentication errors retained the artwork, and workspace splash remained in place through a delayed first authenticated response |
| Workflow regressions | Synthetic Home/Tasks/Calendar counts agreed, scheduler did not change the due date, and bulk Drive selections survived filtering. Both themes passed Cancel/Retry, PDF search, duplicate-opening protection, distraction-free keyboard controls, an actual PDF annotation link with a restored reading position, and mobile access to Drive's **Confirm link** above the fixed navigation |

During verification, one concurrent build overwrote the generated web bundle while Chromium was serving it. Sequential builds and fresh browser runs passed. The first isolated hyperlink check opened the fallback browser viewer by default. Switching to PDF.js reproduced the default browser's existing toggle behavior and verified the hyperlink and restored reading position in both themes.

### Scope and changed files

| Area | Files | Correction |
| --- | --- | --- |
| Shared styles and entry | `web/app/auleno-fidelity.css`, `web/app/auleno-final.css`, `web/components/desktop-settings.tsx` | More consistent statistic typography and layout density, stronger mobile navigation clearance, a stable login illustration, and desktop Welcome selection cards |
| Home and marketing | 12 `web/public/brand/final/preview-*.webp` images, plus the shared styles | Compact dashboard and course cards, readable priorities and deadline metadata, single-column courses on mobile, and new marketing previews from the real app with synthetic data |
| Study and Exam Prep | `web/components/course-planner.tsx`, `web/components/exam-prep.tsx`, plus the shared styles | Narrower semester navigator, wrapped names, contextual counts, and more compact revision, paper controls and pagination |
| Tasks and Calendar | `web/components/tasks-planner.tsx`, plus the shared styles | Actual submission deadline context, independent selected-day planning counts, compact semantic calendar markers, and an expandable unscheduled drawer |
| Focus and Resources | Shared styles | Larger matte dial and figures, localized Immersive Focus shading, compact controls, smaller Drive and linking surfaces, and better grid filename wrapping |
| PDF viewer | `web/components/pdf-reader.tsx`, `web/components/pdf-reader.css`, `web/components/pdf-thumbnails.tsx`, `web/components/pdf-workspace.tsx`, plus the shared styles | Grouped page and fit controls, a search row with keyboard access, a 216 px thumbnail rail, closer Fit page framing, and a reversible distraction-free mode |

### Final iteration PowerShell commands

Run from the repository root in an isolated shell. Build the desktop export before the web production build because both build commands write to Next's generated working directory. Use an isolated Python environment with the backend requirements already installed.

```powershell
git switch feat/auleno-design-fidelity
git log --oneline ad0b2a0..HEAD
git diff --check ad0b2a0..HEAD
npm --prefix web ci --no-audit --no-fund
npm --prefix web run lint
npm --prefix web test
npm --prefix web run desktop:export

$env:NEXT_PUBLIC_STUDY_HUB_AUTH_MODE = 'firebase'
$env:NEXT_PUBLIC_FIREBASE_API_KEY = 'auleno-fixture-key'
$env:NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN = 'test.invalid'
$env:NEXT_PUBLIC_FIREBASE_PROJECT_ID = 'auleno-fixture'
$env:NEXT_PUBLIC_FIREBASE_APP_ID = '1:123:web:fixture'
$env:NEXT_PUBLIC_API_URL = '/'
npm --prefix web run build

$testDataDir = Join-Path ([System.IO.Path]::GetTempPath()) ('auleno-test-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $testDataDir | Out-Null
$env:STUDY_HUB_AUTH_MODE = 'local'
$env:STORAGE_BACKEND = 'sqlite'
$env:SQLITE_PATH = Join-Path $testDataDir 'workspace.sqlite3'
Push-Location backend
python -m pip install -r requirements.txt -r requirements-dev.txt
python -m pytest -q --basetemp (Join-Path $testDataDir 'pytest')
Pop-Location
```

Use the [desktop build instructions](desktop-install.md#build-from-source) on Windows or macOS for a native installer. The existing **Auleno desktop checks** workflow can be run manually after explicit push approval since this branch is outside its push filter.

### Final iteration manual Preview checks

- At 100% browser zoom, compare the light and dark screenshots for each principal page. At 390 px, scroll to the final Focus action and Resources link confirmation. Check long course and file names and return to the same screen after switching themes.
- Sign in with an isolated account and test a slow first workspace response. Check that the branded splash remains visible until the workspace is ready. Test an authentication error at mobile width and confirm the artwork does not jump.
- In Study, check separate coursework and exam progress. In Exam Prep, use Search, sort and filters with six or more papers, open questions and a solution, open Attempts, and confirm the revision-collapse choice persists.
- Confirm Tasks, Home and Calendar agree on planned today, missed plans, upcoming deadlines and overdue deadlines. Move a planned item that has a separate submission deadline and confirm the submission deadline stays fixed.
- Open the handoff's lecture PDF on page three. Use Fit page, toggle the thumbnail rail, switch to Fit width, use Ctrl/Cmd+F and Escape, and enter and exit distraction-free mode. Check actual hyperlinks and page colors, then compare split and mini modes and verify a second open focuses the existing document.
- On an installed Windows and macOS build, check native window actions, operating-system reduced motion, local file selection, title-bar/fullscreen behavior and an upgrade over a disposable existing workspace. The browser export does not exercise those native operations.

### Rollback

To inspect the starting application in a separate local checkout, use `git worktree add --detach ../auleno-before-final-fidelity ad0b2a0`. When rolling back the correction on a shared branch, use `git revert` for the final-iteration commits in reverse order. No configuration or data rollback is required. The production configuration matrix below applies to this iteration with no changes to any listed surface.

Local branch `feat/auleno-design-fidelity` starts at the merged redesign in `f2ddd4a`. The authoritative references are the approved Stage C screens and the unified prototype in `Auleno_Final_Design_Handoff`. Six implementation screenshots were available with the request.

## Checkpoint

| Phase | Implementation | Verification |
| --- | --- | --- |
| Shared foundation | Manrope and Inter hierarchy, 54 px toolbar, sidebar, scene crops, architectural cards and semantic tokens | All 48 Chromium layout checks across both themes and four widths passed |
| Home | Real planned and missed totals, panoramic course covers, deadline metadata, priority and exam icons, tasks shortcut | Synthetic case with six missed plans and three future deadlines passed |
| Study and its five tabs | Semester rail, activity and section icons, stronger progress scale and Exam Prep spacing | Both themes and all five tabs captured. Chromium verified progress typography and missed-plan labels |
| Tasks | Counted tabs, date-based priority summary, divided rows, missed-plan section and independent deadlines | Chromium verified summary and group counts, amber missed-plan labels and sage future-deadline dates |
| Calendar | Responsive cells, legend, missed plans, explicit selected and current dates, empty agenda and unscheduled activities | Drag/drop sent only the planned date and preserved the fixture deadline. Today, date selection and the unscheduled panel passed |
| Focus and Immersive Focus | Session heading, Ready state, side-by-side fields, matte ring, centered button and weekly surfaces | Desktop-export browser smoke passed live elapsed progress, pause/resume, reduced motion and Immersive Focus |
| Resources | Branded Drive source, actual Preview and Link actions, layout controls, counts and approved linking illustration | Fixture verified linking handoff, the file preview, grid interaction, persistent bulk selection across filters and the desktop import path with a simulated native picker |

The verification workspace uses synthetic courses, dates and a test PDF. The paired captures use a 1920 × 1080 CSS viewport, 100% browser zoom and a 4/3 device scale, yielding 2560 × 1440 PNGs. The layout matrix also covers 390, 1366 and 2560 CSS pixels in both themes.

## Final verification

| Check | Observed result |
| --- | --- |
| Web type check | Passed |
| Web tests | 269 passed |
| Backend tests | 195 passed in isolated SQLite |
| Web production build | Passed with synthetic Firebase configuration. A Windows permission error in generated `.next` files cleared on retry |
| Windows and macOS shared frontend | Static export passed |
| Local desktop integration | Browser smoke passed against the local backend, with simulated native window and file-picker calls. Focus motion measured 6,500 ms and peaked at scale 1.025. Pause, resume, Immersive Focus, notifications, recovery, PDF outlines, zoom, search, mini reader and split view passed |
| Web entry and supporting screens | Landing, Login, authenticated delayed workspace startup, PDF.js preview and themed 404 checked locally. Desktop Welcome, Splash, Notifications and recovery were also captured in both themes |
| Native installer and upgrades | Pending for this branch. The local Windows environment lacks the MSVC linker and no macOS host was available |
| Live Firebase and Google Drive | OAuth, folder scans and writes against real accounts remain unverified. The browser test uses synthetic Firebase state and Drive responses |

The design keeps the actual application’s controls and data. Home and Tasks display real counts. Calendar retains a single contextual add action in the empty agenda. The architectural motif was redrawn as an SVG that can be reused across cards. Exam Prep defaults to a collapsed checklist and keeps an explicit saved preference. Current PDF reader mode selection is preserved.

## Changed files

- Shared design and workspace composition in `web/app/auleno-fidelity.css`, `web/app/globals.css`, `web/app/layout.tsx` and `web/app/page.tsx`.
- Reusable visual components in `web/components/activity-icon.tsx` and `web/components/common.tsx`, with the new arch graphic in `web/public/brand/architectural-arches.svg`.
- Screen-specific updates in `web/components/course-planner.tsx`, `web/components/tasks-planner.tsx` and `web/components/resources-view.tsx`.
- Shared workload summary in `web/lib/task-view.ts` and five regression test files under `web/tests`.

## PowerShell checks

Run from the repository root. Use a local Python 3.12 environment with the locked development and runtime requirements.

```powershell
git switch feat/auleno-design-fidelity
git diff --check f2ddd4a
npm --prefix web ci --no-audit --no-fund
npm --prefix web run lint
npm --prefix web test
$env:NEXT_PUBLIC_STUDY_HUB_AUTH_MODE = 'local'
$env:NEXT_PUBLIC_API_URL = '/'
npm --prefix web run build
npm --prefix web run desktop:export

Push-Location backend
$env:STUDY_HUB_AUTH_MODE = 'local'
$env:STORAGE_BACKEND = 'sqlite'
python -m pip install -r requirements.txt -r requirements-dev.txt
python -m pytest -q
Pop-Location
```

The [desktop build instructions](desktop-install.md) cover Windows x64 and Apple Silicon. GitHub's existing **Auleno desktop checks** workflow does not auto-trigger for this branch. Once the branch is available on GitHub, the workflow can be dispatched manually and can use an earlier successful run to exercise upgrades.

## Manual Preview checklist

- Compare Home in both themes at normal browser zoom, including activity icons, priority rows, exam entries and the task shortcut. Check all summary counts against Tasks and Calendar using the same workspace.
- Open a task with separate planned and due dates. Move it in Calendar, then verify its due date in Tasks and Study. Check Today and selected day independently, and expand unscheduled activities.
- Navigate every Study tab. Check a long course title, a course with no resources, a course with revision items, and a course with separate coursework and exam progress. Collapse and reopen the revision checklist.
- Start Focus, pause and resume, switch between normal and Immersive Focus, and verify the same active session is carried across. Check both the in-app motion control and the operating-system reduced-motion setting.
- In a test Drive account, connect an existing folder, browse and scan, then preview and link one file. Keep a bulk selection while changing filters and folders. Verify course acronym recognition against real filenames, switch the library between list and grid, and open a PDF with an outline.
- On installed Windows and macOS builds, check Welcome, startup, recovery, title bar and fullscreen behavior, local upload, PDF reading and upgrade behavior using a disposable workspace.

## Production configuration matrix

| Surface | Change |
| --- | --- |
| Firebase Auth, Firestore rules and project settings | None |
| Google OAuth clients, callbacks, scopes and Drive integration | None |
| Vercel environment variables, rewrites and production deployment | None |
| Backend storage, database schema and existing user data | None |
| Windows and macOS application identifiers, signing and installer workflow | None |
| Dependency and lockfile versions | None |

Browser PDF uploads require a supported storage path. The existing **Upload file** action is available in the desktop Resources view, and web Resources uses Drive linking.

## Group 01 · Shared design system and Home

The group starts at `bc75a85` and the visual changes are in `a6cbe49` and `5c5c588`. See the [progress checkpoint](auleno-design-fidelity-progress.md) for the execution record. The review ZIP is `Auleno-polish-G01-review.zip`, outside the application repository.

### Changes

- `web/components/common.tsx` and `web/app/auleno-fidelity.css` scope the supporting-label style to the label. Home's figures use the same Manrope hierarchy at 29 CSS px in the reference viewport. `web/lib/focus-display.ts` and `web/app/page.tsx` retain decimal hours and show short sessions in minutes or seconds.
- `web/app/auleno-final.css` and `web/app/globals.css` route the existing **Open course** and **Quick focus** actions through the primary color tokens. Light uses forest and dark uses pale sage. Home's compact checkbox, supporting-text, and footer styles follow the same palette.
- `web/app/auleno-fidelity.css` tightens the Home hero and course cards and keeps the approved 110 px panoramic cover at the reference viewport. `web/app/page.tsx` and `web/components/activity-icon.tsx` keep planned and due dates readable together, show a separate count for true overdue deadlines when present, and distinguish exam questions in the Home rows. Task classification and completion behavior remain shared with Tasks and Calendar.
- `web/tests/home-polish.test.mjs` covers short Focus durations and the metric label selector. `web/tests/v052-polish1-home-study.test.mjs` preserves its semantic checks against the refactored row markup.

### Results and visual review

| Landmark in CSS pixels | Stage C | Before | After |
| --- | ---: | ---: | ---: |
| Toolbar height | 54 | 54 | 54 |
| Sidebar width | 268.8 | 268.8 | 268.8 |
| Weekly Focus figure | 29 | 12 | 29 |
| Course card height | 268.5 | 284.0 | 267.0 |
| Course cover height | 110 | 118 | 110 |
| Priority row height | 49 | 46 | 46 |
| View all tasks bottom | 1041.9 | 1093.2 | 1056.5 |
| Seven-day cell height | 59.1 | 62.0 | 62.0 |

Both themes fit all six priorities and the footer at 1920 × 1080 CSS px, DPR 4/3 and normal browser zoom. The initial corrected screenshot exposed legacy purple on Home. The second commit removes it and reduces all Home figure sizes to match Stage C. The final review inspected both desktop boards and narrow screenshots with full-length course names. The footer is still about 15 px lower than Stage C. The application preserves real controls and natural wrapping. At narrow widths the footer is reachable by scrolling above the fixed navigation.

The gallery compares 88 decoded PNGs, including the other five main pages in each theme and laptop/mobile Home. Stage C's authored Home sample is separate from application data. The true-overdue, empty, long-course, and Quick Focus menu states use actual application captures and explicitly mark the lack of an exact approved equivalent.

### Verification

| Command or check | Actual result |
| --- | --- |
| `npm --prefix web test` | 271 passed. Two focused tests added. An initial assertion tied to repeated calls in the old markup was updated to check the status computation and display separately. |
| `npm --prefix web run lint` | TypeScript passed. |
| `npm --prefix web run desktop:export` then `npm --prefix web run build` | Both passed. The web build used the synthetic Firebase values above. |
| Group 01 Chromium comparison | Passed in both themes. Checked 320, 390, 430, 1366, 1920 and 2560 CSS px, loaded fonts, the 54 px toolbar, primary and secondary colors, sidebar tooltips, theme switching, keyboard completion, the task shortcut, and matching missed/overdue totals across Home, Tasks and Calendar. The mobile footer has a 44 px hit target. |
| Desktop export smoke | Passed in Chromium using the local sidecar and simulated native picker and window calls. Included keyboard navigation, Focus continuity, and existing PDF flows. |
| Backend suite and native release gates | The backend suite was outside Group 01's frontend changes. Current native installers/upgrades and live Google sign-in or Drive writes remain manual checks. |

Run the [PowerShell commands above](#final-iteration-powershell-commands) against this branch. For manual Preview, compare Home in both themes at normal zoom, collapse the sidebar, try Quick Focus, complete a task from Home and compare the totals in Tasks and Calendar. Test a long title and the footer at 390 px, then review the six-priority and true-overdue cases at 1920 px. The [production matrix above](#production-configuration-matrix) records zero configuration changes for this group.

To roll back Group 01, revert its documentation commit, `5c5c588`, and `a6cbe49` in that order. The starting comparison remains available at `bc75a85`.

## Group 02 · Study Overview and Exam Prep

The approved Group 01 checkpoint is `c6e6b4d`. Group 02 visual changes are in `fa389d6`, `d831b38`, `799f716` and `59b154e` on `feat/auleno-design-fidelity`. The [progress checkpoint](auleno-design-fidelity-progress.md) records the verified stopping point. Open `index.html` in the extracted `Auleno-polish-G02-review.zip` for the light and dark comparisons, 154-image manifest and measured landmarks.

### Changes

- `web/components/course-planner.tsx` retains the semester, course, archive and week actions. Overview has real weekly counts, section icons and narrower attachment chips. A populated, completed week shows a completion illustration and a next-week action when available. An empty week offers generation and manual activity creation. The first-semester screen centers a welcome illustration over the actual creation action.
- `web/components/exam-prep.tsx` places the Exam aids disclosure beside the edit action so the paper list fits the reference viewport. The illustrated no-date card retains known exam metadata and provides the date action. Exam Prep has an explicit empty aids message and keeps all paper controls. The exam metrics continue to use separate coursework and revision totals.
- `web/app/auleno-fidelity.css` separates the navigator and course surfaces, wraps long names, restores the banner and progress hierarchy, adjusts the Study file panels and compacts Exam Prep. The 54 px toolbar and Group 01 foundation are preserved. `web/tests/study-overview-polish.test.mjs` covers the empty/completed distinction and exam aids/date actions. The existing `web/tests/illustrated-empty-state-flows.test.mjs` now checks the approved welcome illustration and first-semester action.

### Visual review

| Landmark in CSS pixels | Stage C | Before | After |
| --- | ---: | ---: | ---: |
| Toolbar height | 54 | 54 | 54 |
| Semester navigator width | 233.5 | 233.3 | 233.3 |
| Week banner height | 127.7 | 156.3 | 131.7 |
| First-semester panel height | 502.8 | 688 | 502 |
| Course percentage font size | 32 | 36 | 32 |
| Course progress column width | 245 | 298.7 | 245 |
| Weekly checklist top | 553.5 | 632.1 | 558.1 |
| Exam summary height | 177.3 | 197.4 | 148.4 |
| Collapsed revision row height | 43.6 | 56 | 50 |
| First paper top | 726.5 | 813.5 | 743.0 |
| Bottom of the pagination controls | 1033.8 | 1120.5 | 1049.0 |

Both themes show six papers in three columns at 1920 × 1080 CSS px, 100% browser zoom and DPR 4/3. Both the six-paper view and a seven-paper fixture with active page navigation finish at y=1049. The app keeps visible course objectives and the existing panorama crop. The compact nested empty states keep space for the actual actions and existing progress. The first-semester screen keeps the actual Add semester action as its entry point. The gallery includes expanded revision and missing-aids captures.

The integrated Stage C HTML includes the authored empty Study and Exam Prep states and supplied the approved reference captures. Standalone Study Complete, Study Empty States and Exam Prep Final prototype bundles were unavailable. The app selects an available course automatically, so the authored no-course-selected state has no equivalent app capture. The long-title fixture has no exact authored reference. The gallery labels both gaps.

### Verification

| Check | Actual result |
| --- | --- |
| `npm --prefix web test` | 273 passed, including two new focused assertions. During refinement an existing source assertion still expected the former first-semester asset. It now checks the approved welcome asset and the creation action. |
| Isolated SQLite resource upgrade suite | 17 passed in `backend/tests/test_v06_resource_upgrade.py`. The initial desktop Python environment lacked pytest. The full targeted suite passed using the existing verification environment. |
| `npm --prefix web run lint` | TypeScript passed. |
| `npm --prefix web run desktop:export` and `npm --prefix web run build` | The shared Windows/macOS frontend export and web production build passed sequentially. The web build used synthetic Firebase settings. |
| Chromium, light and dark | Passed at 320, 390, 430, 1366, 1920 and 2560 CSS px in targeted states. Checked loaded fonts, geometry, long titles, mobile navigation clearance, course selection and archives, week navigation, activity completion, separate progress, activity generation/editing/linking, and retention of a separate due date. |
| Chromium, Exam Prep | Passed with a synthetic workspace and real fixture PDFs. Checked the default and saved revision disclosure, keyboard access to exam aids, no-date and no-aids views, question/solution PDF requests, filters, sorting, pagination, recording an attempt, solution pairing and opening the practice dialog. |
| Desktop export smoke | Passed against the real local sidecar with simulated native picker and window calls. Covered first-semester setup, Study, Exam Prep, theme persistence, Focus pause/resume, local PDF links, outline, search, zoom, mini reader and split order. The first run timed out on a PDF outline jump. Two reruns and the final export passed the same outline check. |
| Review evidence | 154 decoded PNGs across both themes. Includes before/after/Stage C comparisons, light and dark boards, scoped measurements, responsive captures, and full-scroll images. The gallery labels now distinguish the reference, laptop and mobile viewport images. |
| Live and native verification | Live Firebase, Google sign-in, Drive writes, native installers, signing and installed upgrade behavior remain manual checks. |

### Group 02 manual Preview checklist

- In Study, compare Overview in both themes at normal zoom. Switch courses and weeks, test a long title, then check separate files/library panels at 390 px and 1366 px.
- Give a week a topic, create or generate one activity and link a material. Complete the week and use **Continue to next week**. Open an empty week and check the generation and manual-add actions.
- In Exam Prep with six or more papers, check three columns and accessible pagination at 1920 × 1080. Expand **Exam aids** and **Revision checklist**, switch tabs and return. Confirm the revision disclosure remembers your choice and its count is separate from coursework.
- Open a question and its solution, try Search, Filters, Attempts and Practice, then check an exam with no details. Use disposable data for saves and a test Drive account for the live integration.

Run these commands from the repository root in PowerShell. Use the [prior synthetic Firebase setup](#final-iteration-powershell-commands) for an authenticated local web build, and the [desktop build instructions](desktop-install.md#build-from-source) for an installer.

```powershell
git switch feat/auleno-design-fidelity
git diff --check c6e6b4d
git log --oneline c6e6b4d..HEAD
npm --prefix web run lint
npm --prefix web test
npm --prefix web run desktop:export
npm --prefix web run build
```

The [production configuration matrix](#production-configuration-matrix) applies with zero changes to Firebase, Google OAuth and Drive, Vercel, data and storage, desktop identities and signing, and dependencies. To roll back this group, revert its documentation commit, `59b154e`, `799f716`, `d831b38` and `fa389d6` in that order. Review Group 02 before authorizing Group 03.

## Group 03 · Study secondary tabs and empty states

The approved Group 02 checkpoint is `ec63f5e`. Group 03 source changes are in `2d2a94e` and `77e8382` on `feat/auleno-design-fidelity`. Open `index.html` in the extracted `Auleno-polish-G03-review.zip` for the light and dark comparisons, screenshot manifest and measured landmarks.

### Changes

- `web/components/course-planner.tsx` now shows distinct, data-driven context for Course Library, Week Resources, and Study Tasks. The library counts only course-wide documents, while weekly files keep their teaching week and share a shortcut back to the library. Study Tasks retains scope and date sorting, adds search and an activity-type filter, and shows planned dates, deadlines, status and completion totals using the existing activity rules.
- `web/components/study-resource-panel.tsx`, `web/components/study-search-field.tsx` and `web/lib/study-search.ts` provide the shared search and resource rows. They use the existing PDF reader, link form, Google Drive entry point and removal dialog. PDF-backed items have a named Preview action, and external resources have Open link.
- `web/components/illustrated-empty-state.tsx` and `web/app/auleno-fidelity.css` provide the opt-in centered treatment. The full secondary empty and no-match panels use larger themed artwork. The weekly checklist and exam revision checklist use a compact form. `web/components/exam-prep.tsx` opts into the centered layout only when its paper library is empty.
- `web/tests/study-search.test.mjs` covers case and whitespace normalization and optional metadata. The existing illustrated-empty and Overview architecture tests now follow the scoped resource panel while keeping their data and action assertions.

### Visual review

Comparisons use 1920 × 1080 CSS px, 100% browser zoom and DPR 4/3 for 2560 × 1440 images. The approved integrated Stage C HTML/CSS supplied the population and empty-state references. The individual Study Complete and Study Empty States bundles were unavailable. The authored reference shows a four-row Study Tasks example and illustrative file actions. The app includes the actual extra task rows, scope and sort controls, and Drive and edit/remove actions. Exact references are unavailable for the long-name fixtures and specific search and type-filter selections. The gallery labels those cases. The app continues to select an available course automatically. Minor remaining Group 02 differences are deferred to Group 10.

| Landmark in CSS pixels | Stage C | Before | After |
| --- | ---: | ---: | ---: |
| Course Library banner height | 120 | 131.7 | 130.7 |
| Study Tasks banner height | 127.7 | 131.7 | 130.7 |
| Populated context heading font size | 25 | 28.1 | 28.1 |
| Context count font size | 32 | 32 | 32 |
| Library file row height | 62.5 | 63.6 | 61.0 |
| Study Tasks first row height | 62.5 | 73.6 | 63.6 |
| Library illustration width | 160 | 112 | 160 |
| Empty exam-paper panel height | 290.9 | 129.4 | 290.0 |
| Empty revision panel height | 204.4 | 82.5 | 224.3 |

The populated resources banners remain about 11 px taller than the prototype. Visible filter labels add height to the toolbar, and the file rows keep the real management actions. The expanded empty revision checklist and weekly checklist use the compact illustration, with room for their actual actions. The 54 px toolbar, 233.3 px navigator, populated Overview checklist and six-paper Exam Prep geometry matched the approved runtime baseline in both themes. All six light and dark resource, activity and exam SVG files matched the approved Stage A assets by hash.

### Verification

| Check | Actual result |
| --- | --- |
| `npm --prefix web test` | 275 passed, including two search tests. |
| `npm --prefix web run lint` | TypeScript passed. |
| Shared Windows/macOS frontend export and web production build | Desktop export and web build ran sequentially. The first web build encountered a Windows permission error in generated Next.js output. The retry passed with synthetic Firebase settings. |
| Isolated SQLite resource upgrade suite | 17 passed in `backend/tests/test_v06_resource_upgrade.py`. |
| Chromium, light and dark | Passed scope and filtered counts, keyboard clearing and focus recovery, PDF preview using a real fixture PDF, link creation, activity attachment, removal and resource moves, archived read-only behavior, task completion and independent exam/course totals. Checked all six centered empty-state actions and measured mobile Preview clearance above the fixed navigation. Captured 390, 1366 and 1920 CSS px and checked long names at 320, 430 and 2560 px as well. A first automation run used an exact label-text selector that timed out on a native select. The accessibility tree confirmed its name and the final run used the named combobox. |
| Desktop smoke | The focused Study run passed in both themes against the real local sidecar with simulated native calls. It covered the exam-paper empty action and Focus continuity. The extended smoke opened a local PDF successfully, then repeatedly timed out at the outline jump from the sample PDF to page 7. The symptom matches a timeout observed during Group 02 verification. Later PDF reader checks in that extended run were not reached. |
| Review evidence | 192 decoded PNGs, including 64 before, 76 after and 52 approved references, with full-scroll captures and an offline light/dark gallery. |
| Live and native verification | Native installers, signing, installed upgrades and live Firebase and Drive accounts remain manual checks. |

### Group 03 manual Preview checklist

- Open Course Library in both themes. Search a title or document type, combine with a type filter, clear a no-result search, and preview a linked PDF. Check that long filenames wrap and that an external resource has an Open link action.
- Switch between adjacent weeks in Week Resources. Check the count, scoped file list, attachment controls and Course Library shortcut. In a disposable workspace, link a file to a weekly activity, edit its scope, and verify removal preview. Use an isolated Drive account for the Goodnotes browse flow.
- In Study Tasks use All, This week, Exam prep, search, activity type and sort. Check that completing an exam task updates revision progress while the coursework total and the assignment deadline are preserved.
- Check the three empty secondary tabs and the empty weekly checklist, exam paper library and revision checklist. Verify their contextual actions at 390 px and 1366 px, then compare populated Overview and Exam Prep at 1920 px in both themes.

Run these commands from the repository root in PowerShell. Use the [prior synthetic Firebase setup](#final-iteration-powershell-commands) for an authenticated local web build and the [desktop build instructions](desktop-install.md#build-from-source) for an installer.

```powershell
git switch feat/auleno-design-fidelity
git diff --check ec63f5e
git log --oneline ec63f5e..HEAD
npm --prefix web run lint
npm --prefix web test
npm --prefix web run desktop:export
npm --prefix web run build
```

The [production configuration matrix](#production-configuration-matrix) applies with zero changes to Firebase, Google OAuth and Drive, Vercel, data and storage, desktop identities and signing, and dependencies. To roll back Group 03, revert its documentation commit, `77e8382` and `2d2a94e` in that order. Review Group 03 before authorizing Group 04.

## Group 04 · Tasks and Calendar

The approved Group 03 checkpoint is `a96075e`. Group 04 source commits are `9bd0a99` and `2e5dc79` on `feat/auleno-design-fidelity`. Open `index.html` in the extracted `Auleno-polish-G04-review.zip` for the light and dark comparisons, screenshot manifest and measured landmarks.

The release targets desktop Web, Windows and macOS. The [progress checklist](auleno-design-fidelity-progress.md#release-scope-for-groups-0410) retains the non-mobile Group 10 backlog and records the PDF outline timeout for Group 07. The [mobile backlog](auleno-mobile-backlog.md) holds deferred mobile-specific design and verification. Group 01–03 evidence remains available in the prior reports and archives.

### Changes

- `web/components/tasks-planner.tsx` now shows distinct Today, Upcoming and Completed summaries. It distinguishes a cleared day, priorities actually completed today, empty upcoming or completed lists, and filtered no matches. Task rows use an explicit Resource action, compact dates and true deadline-overdue labels.
- Calendar retains Monday-first selection and the existing 42-day grid. It now shows distinct Today and selection cues, uses real summary counts as the status legend, exposes the separate overdue and exam counts to assistive technology, and keeps one contextual task-creation action. The unscheduled drawer exposes a count, clear empty state and keyboard Schedule action. Calendar continues to use its existing date and drag handlers.
- `web/app/auleno-fidelity.css` scopes the desktop crop, metric sizes, action alignment, calendar grid and drawer refinements. The existing source tests in `web/tests` now assert the updated display paths and retain scheduling, date independence and resource action checks.

### Evidence

The comparison uses 1366 × 768, 1920 × 1080 and 2560 × 1440 CSS pixels in both themes at normal zoom and DPR 4/3. Before and after use the same fixed-clock synthetic data. Stage C supplies the approved Tasks and Calendar templates and alternate states. The standalone Tasks V3 and Calendar V3 archives were unavailable. The crowded-cell case uses an app fixture with five simultaneous markers and has no exact authored reference. The runtime keeps its real course filters, additional upcoming and unscheduled items, academic exam dates and 42-day Calendar. The reference uses sample rows and a variable week count.

The review includes 58 before, 58 after and 54 approved-reference PNGs. The gallery links to full-resolution captures and shows the matching states side by side. Measurements at 1920 × 1080 were the same in both themes. Values are CSS pixels.

| Landmark | Approved Stage C | Before | After |
| --- | ---: | ---: | ---: |
| Toolbar height | 54 | 54 | 54 |
| Tasks metric figure | 29 | 34 | 29 |
| Tasks first row height | 78.3 | 91.8 | 80.6 |
| Tasks metadata column width | 165 | 160 | 165 |
| Calendar grid width | 909.1 | 868.3 | 907.7 |
| Calendar cell height | 83 | 76.1 | 83 |
| Empty-day illustration width | 190 | 135 | 190 |
| Expanded unscheduled drawer height | 250 | 469.6 | 252.3 |

The Tasks first row begins 30.4 px below Stage C with the app's day context and real scope filter. The Calendar grid begins 19 px lower, and the deadline agenda row is 26.4 px taller with the existing metadata and actions. These remain on the G10 desktop backlog. See the archive's `landmarks.md` and measurement JSON for computed typography, colors and geometry at all three viewport sizes.

### Verification

| Check | Actual result |
| --- | --- |
| `npm --prefix web test` | 275 passed. Existing source assertions were updated for the labeled deadline and contextual empty states. |
| `npm --prefix web run lint` | TypeScript passed. |
| Web production build and shared desktop frontend export | Passed sequentially with isolated synthetic Firebase settings for the web build. |
| Isolated SQLite Tasks and Calendar suite | Six passed in `backend/tests/test_tasks_calendar_v05.py`. |
| Chromium interactions in light and dark | Passed. Verified shared task counts and status across Home, Study, Tasks and Calendar, search and keyboard filter reset, completion and undo, create/edit/delete, PDF preview, Today and selected-day behavior, exam-only counts, and dense Calendar markers at all three widths. Both drag-and-drop and keyboard scheduling changed only the planned date. A drop after the submission deadline sent no update. |
| Desktop frontend with real local sidecar | Passed in Chromium using simulated native dialogs. Verified persisted task creation from Tasks, Calendar date selection and opening the unscheduled drawer by keyboard. The extended PDF outline check is tracked in G07. |
| Review archive | Passed. All 170 PNGs decoded. All 346 gallery links and images resolved locally. Chromium switched themes and opened a full-resolution capture. ZIP integrity and the screenshot manifest passed. |
| Native and live release gates | Native installers, signing, installed upgrades and live Firebase and Drive accounts remain manual checks. |

The automated visual harness was corrected when a request returned 404 during setup and a completion assertion waited for a row that was meant to disappear. The completed run confirmed the row was removed and the state could be undone. Mobile-specific screenshots and verification follow the separate mobile backlog.

### Group 04 manual Preview checklist

- At 1366 × 768, 1920 × 1080 and 2560 × 1440 CSS px, compare both themes. Check metric sizes, compact task rows, aligned dates and actions, month navigation, crowded date markers and the unscheduled drawer.
- Use a fixture with both missed plans and a genuinely overdue deadline. Compare the counts and statuses in Home, Study, Tasks and Calendar. Search and filter tasks, clear a no-result state with the keyboard, then complete and undo an activity.
- In Calendar, select a date other than Today and check the independent Today treatment. Compare a date containing deadlines with an exam-only date and a free day. Check the single selected-day creation action.
- In a disposable workspace, drag an unscheduled task to a permitted date and use **Schedule** with the keyboard for another task. Try a date after the deadline and confirm the planned date and submission deadline stay separate.

Run these commands from the repository root in PowerShell. Use the [prior synthetic Firebase setup](#final-iteration-powershell-commands) for an authenticated local web build and the [desktop build instructions](desktop-install.md#build-from-source) for an installer.

```powershell
git switch feat/auleno-design-fidelity
git diff --check a96075e
git log --oneline a96075e..HEAD
npm --prefix web run lint
npm --prefix web test
npm --prefix web run desktop:export
npm --prefix web run build
```

The [production configuration matrix](#production-configuration-matrix) applies with zero changes to Firebase, Google OAuth and Drive, Vercel, data and storage, desktop identities and signing, and dependencies. To roll back the visual change, revert `2e5dc79` and `9bd0a99` in that order. The scope and backlog decisions are recorded separately from those source commits. Review Group 04 before authorizing Group 05.

## Group 05 · Resources

The approved G04 checkpoint is `d827456`. The G05 source checkpoints are `872cf84`, `20eaa61`, `fef8287` and `73b4e6a` on `feat/auleno-design-fidelity`. The [progress checklist](auleno-design-fidelity-progress.md#release-scope-for-groups-0410) retains G01–G04, including the G10 desktop backlog and the PDF outline investigation for G07. Mobile-specific work stays in [M01](auleno-mobile-backlog.md).

### Changes

- `web/app/page.tsx` consolidates Drive connection status, folder metadata and scan actions. Discovery distinguishes scanning, disconnected, empty index and filtered results. It retains keyboard scrolling, search, folder navigation, and explicit Preview, Link and Review actions.
- Single linking keeps all course, week, activity and exam-paper choices, with a tighter form layout and explicit Cancel. It retains the approved folder illustration. Bulk review shows the filenames selected across folders and filters, keeps per-file overrides, and restores focus on Escape before dismissing the modal. The existing backend requests, file matching and bulk draft rules remain in use.
- `web/components/resources-view.tsx` gives Added PDFs lists and grids the same explicit document actions, source metadata, count and filters. A genuinely empty library uses the supplied bookshelf artwork and points to Drive discovery on web or the file picker on desktop. A filter with no results uses the supplied search illustration and a keyboard-operable reset.
- `web/app/auleno-fidelity.css` and `web/app/globals.css` scope the visual changes to Resources and the bulk-linking dialog. `web/components/desktop-library.tsx` keeps the existing picker and hides the duplicate empty-library action while the upload form is open. The updated assertions in `web/tests` check distinct Resources states and the shared workspace wrapper.

### Comparison method

Open `index.html` in the extracted `Auleno-polish-G05-review.zip`. It includes 54 before, 54 after and 48 approved-reference PNGs. Captures use 1366 × 768, 1920 × 1080 and 2560 × 1440 CSS pixels, both themes, normal zoom and DPR 4/3. The before and after runs share the same fixed-clock synthetic dataset. The approved integrated Stage C HTML includes all nine Resources V3 scenarios. The independent Resources V3 ZIP was unavailable. Stage C uses a smaller discovery fixture, more sample library records, and an inline bulk review. The modal is included as application-only evidence at all three viewport sizes. Before, after and approved-reference comparisons include full-scroll library grid, empty and filtered states.

The app's populated linking panel includes the selected file path, match confidence, attach-to-item field and explicit confirmation. Web links documents from Drive. Desktop retains its actual file picker. Stage C depicts upload on the general Resources surface.

Measurements at 1920 × 1080 in both themes, in CSS pixels.

| Landmark | Approved Stage C | Before | After |
| --- | ---: | ---: | ---: |
| Workspace toolbar height | 54 | 54 | 54 |
| Google Drive source panel width | 957.1 | 963.8 | 957.1 |
| Google Drive source panel height | 145.2 | 166.5 | 145.9 |
| Empty linking panel height | 336.9 | 366.0 | 337.0 |
| Selected linking panel height | 401.6 | 632.0 | 474.9 |
| Discovered PDF row height | 80.5 | 90.7 | 81.0 |
| Added PDF list row height | 58.3 | 61.2 | 58.0 |
| Added PDF grid card width | 366.0 | 240.5 | 366.0 |
| Empty library bookshelf width | 125.0 | — | 125.0 |

The selected linking panel is 73.3 px taller than Stage C with the app's extra match and destination information. The empty Added PDFs panel is about 12 px taller. These differences are documented for G10 desktop review. The archive's `landmarks.md` and measurement JSON include the remaining control dimensions and typography.

### Verification

| Check | Actual result |
| --- | --- |
| `npm --prefix web run lint` and `npm --prefix web test` | TypeScript passed and all 275 web tests passed. |
| Web production build and shared desktop frontend export | Both passed sequentially. Web used synthetic Firebase settings. |
| Isolated SQLite Drive and filename suites | 19 passed with `python -m pytest tests/test_drive_library.py tests/test_filename_matching.py` from `backend`. |
| Chromium interactions in light and dark | Passed. Verified source and status controls, synthetic authorization redirect and disconnect, scanning, filters and keyboard reset, filename acronym recognition, single link, already-linked review, PDF rendering and duplicate-open guard. Bulk selections survived filtering and folder navigation. Escape returned focus, week changes remapped the selected activity, failed save retained per-file choices, and retry sent the expected destinations. |
| Chromium desktop export and local sidecar | Passed with a simulated native picker and isolated SQLite data. Verified a blank library, linking a local PDF, the PDF.js canvas, List/Grid, My PDFs and keyboard filter reset. |
| G05 review archive | Passed. All 156 PNGs decoded, all 318 gallery links and images resolved locally, both themes opened at 1366 CSS px and a full-resolution image opened. ZIP integrity and the comparison manifest passed. |
| Native and live release gates | Installed Windows and macOS builds, upgrades, native file dialogs and live Firebase and Drive remain manual checks. Mobile-specific verification is deferred to M01. |

The first web-suite run found an assertion tied to the old disconnected layout. A later run found one that expected an exact wrapper class string. The updated assertions cover the new Resources states and retain the shared wrapper check. Browser verification found that Escape did not return focus to Review selected and the implementation was corrected. An initial backend run stalled in the isolated test client and the rerun completed all 19 tests. The populated comparison was recaptured after the first Chrome layout settled.

### Group 05 manual Preview checklist

- Review Resources in light and dark at 1366 × 768, 1920 × 1080 and 2560 × 1440 CSS px. Check the Drive status and actions, readable filenames, list/grid alignment, and the folder, bookshelf and search illustrations.
- On the web Preview with a disposable Drive account, connect, choose a backup folder, scan and check the index. Clear filters with the keyboard. Open Preview twice in quick succession and verify that the PDF opens once. Review an already-linked file and confirm that it has no second link submission action.
- Select files in discovery and across two folders. Change the search and status filter, then open bulk review with Enter. Press Escape and verify focus returns and selected files remain. Reopen, apply a shared activity, change one week to another with a matching activity, and set a different file to Course Library. Confirm and verify destinations in Added PDFs and Study.
- Test the simulated failure path manually with disposable data if available, then retry with the same destinations. Disconnect only after checking that existing links should remain listed.
- On installed Windows and macOS builds, use Upload file with a disposable PDF. Check Link to original and Import a copy, My PDFs, both layouts, and Preview. Use the existing upgrade instructions for native upgrade checks.

Run these commands from the repository root in PowerShell. Use the [synthetic Firebase settings](#final-iteration-powershell-commands) for an authenticated local web build and the [desktop build instructions](desktop-install.md#build-from-source) for an installer.

```powershell
git switch feat/auleno-design-fidelity
git diff --check d827456
git log --oneline d827456..HEAD
npm --prefix web run lint
npm --prefix web test
npm --prefix web run desktop:export
npm --prefix web run build
```

The [production configuration matrix](#production-configuration-matrix) applies as written. G05 changes no Firebase, OAuth, Vercel, storage, dependency, signing or app identity configuration. To roll back the G05 implementation, revert `73b4e6a`, `fef8287`, `20eaa61` and `872cf84` in that order. Review G05 before authorizing G06.

## Group 06 · Focus and Immersive Focus

The combined Home and approved G05 checkpoint is `cd50f1a`. G06 source commits are `55fdd67`, `0cbfcae` and `36affb8` on `feat/home-dashboard-spacing`. The [progress checklist](auleno-design-fidelity-progress.md#release-scope-for-groups-0410) retains G01–G05 and the G10 desktop and [M01 mobile](auleno-mobile-backlog.md) backlogs.

### Changes

- The standard timer keeps the 340 px dial and 70 px Manrope numerals at 1920 × 1080. The Focus card follows its content height, the matte ring uses the approved proportions, and the centered controls and stats fit the desktop layout.
- Immersive Focus uses the same mounted timer and the supplied day and evening scenes. A localized scrim and contrast-safe controls keep the artwork visible. Escape and the exit control return to the standard layout.
- The timer outline breathes only during an active timed countdown with motion enabled, over 6500 ms and up to 1.025 scale. Paused and stopwatch states use the static outline. The motion control reflects the system preference without overwriting the user's saved setting. A timed target reaching zero keeps its Finish & review action and announces the target without shifting the layout.
- `web/components/focus-review-dialog.tsx` retains counted-time editing and manual Save or Discard. Save failures appear in the dialog while the chosen time remains available for retry. The supplied medal illustration appears in the existing confirmation after a successful save. Empty history uses the distinct history artwork. Session timing, statistics, backend logging and linked-task completion rules stay in the existing handlers.
- Presentation changes are confined to the Focus styles and components, Focus rendering in `web/app/page.tsx` and the optional illustration rendering in `web/components/feedback-toasts.tsx`. Six existing test files were updated for the native dialog, the separate target and saved-session cues, and the animation settings.

### Comparison method

Open `index.html` in the extracted `Auleno-polish-G06-review.zip`. It includes 40 before, 40 after and 34 approved-reference PNGs. Screenshots use 1366 × 768, 1920 × 1080 and 2560 × 1440 CSS pixels in both themes with normal zoom and DPR 4/3. Before and after use the same fixed-clock synthetic dataset. The integrated Stage C HTML includes all eight Focus V3 states. The standalone Focus V3 archive was unavailable. The synthetic review flow reaches the app's mandatory pre-save dialog, for which Stage C has no equivalent. The approved completed state uses a prototype modal, and the application uses the existing non-blocking confirmation once the save succeeds.

Representative measurements at 1920 × 1080 in both themes. Values are CSS pixels except where noted.

| Landmark | Approved Stage C | Before | After |
| --- | ---: | ---: | ---: |
| Toolbar height | 54 | 54 | 54 |
| Setup dial diameter | 340 | 339.8 | 340 |
| Setup timer numeral size | 70 | 70 | 70 |
| Setup ring stroke thickness | 6.38 | 8.16 | 6.38 |
| Setup dial top | 435.7 | 510.1 | 438.9 |
| Immersive dial diameter | 440 | 440 | 440 |
| Immersive dial top | 312.3 | 372.5 | 314.9 |
| Immersive timer numeral size | 87 | 83 | 87 |
| Empty history illustration width | 140 | 72 | 140 |
| Review dialog width | — | 520 | 440 |

The standard setup card is 708.2 px high against 691.8 px in the reference. The goal card starts 24.8 px earlier in the actual side rail. In standard running and paused mode, the application omits setup controls and places the dial about 34 px above the reference. Immersive retains the app's own controls and mandatory review, including the absence of the prototype's separate Reset action. The remaining desktop spacing differences are recorded for G10.

### Verification

| Check | Actual result |
| --- | --- |
| `npm --prefix web run lint` and `npm --prefix web test` | TypeScript passed and all 275 web tests passed. |
| Web production build and shared desktop frontend export | Both passed sequentially. Web used synthetic Firebase settings. |
| Isolated SQLite Focus suites | All 12 tests passed with `python -m pytest tests/test_phase_c_focus_performance.py tests/test_zero_duration_focus.py` from `backend`. |
| Chromium interactions in light and dark | Passed timed and stopwatch readouts, pause and resume, running and paused state across immersive and page navigation, keyboard Escape and focus return, goal editing, reviewed save and discard, and the linked task staying open. An injected save failure kept the exact count in the modal and retry logged one session. At zero, a timed session retained manual Finish & review. |
| Focus breathing | Measured 6500 ms and 1.025 maximum scale in both themes from the running CSS animation. Manual motion off, system reduced motion, paused, stopwatch and target reached all stopped the breathing outline. The archive includes a 13-frame animated WebP sampled every 500 ms. |
| Chromium desktop export and local sidecar | Passed with simulated Windows fullscreen and real disposable SQLite storage. Verified a paused countdown survived fullscreen and navigation and exactly one reviewed second was saved and counted. |
| G06 offline gallery and ZIP | Passed. All 114 comparison PNGs decoded, the manifest matches the archive, and all 236 gallery links and images resolved locally. Chrome switched gallery themes and opened a full-resolution screenshot. ZIP integrity passed. |
| Native and live release gates | Installed Windows and macOS builds, native fullscreen and live accounts remain manual checks. Mobile-specific verification is deferred to M01. |

During development, the source tests located some labels in the old component and were updated to check the native dialog. Test harness adjustments accounted for the app's compact duration formatting and the compact desktop snapshot endpoint that returns persistent focus statistics. The first strict geometry check caught a fractional dial width and the layout was corrected to reach the exact target at the primary viewport.

### Group 06 manual Preview checklist

- Compare setup, running and paused in both themes at 1366 × 768, 1920 × 1080 and 2560 × 1440 CSS pixels. Check the ring, the 90-minute time readout, selectors, statistics and both background scenes.
- Start a timed session with a disposable linked task. Switch between standard, immersive and another page. Pause and resume, and verify that the same timer continues. Confirm a stopwatch counts up with a static ring. Confirm timed completion still offers Finish & review.
- Toggle motion off and use the operating system's reduced-motion preference. Check that the outline remains visible and still when motion is disabled. On Windows, enter and exit immersive mode to check window restoration.
- Open Finish & review by keyboard. Press Escape and verify the timer stays paused. Review again, adjust the counted time, save and check Recent sessions and the weekly summary. Confirm the linked task is still open. Separately discard a zero-duration entry.
- Test an interrupted save in a disposable workspace. Verify the dialog retains the counted time and displays the error. Use the existing native installer and upgrade checks for Windows and macOS.

Run these commands from the repository root in PowerShell. Use the [synthetic Firebase settings](#final-iteration-powershell-commands) for an authenticated local web build and the [desktop build instructions](desktop-install.md#build-from-source) for an installer.

```powershell
git switch feat/home-dashboard-spacing
git diff --check cd50f1a
git log --oneline cd50f1a..HEAD
npm --prefix web run lint
npm --prefix web test
npm --prefix web run desktop:export
npm --prefix web run build
```

The [production configuration matrix](#production-configuration-matrix) applies as written. G06 changes no Firebase, OAuth, Vercel, storage, dependency, signing or app identity configuration. To roll back the G06 implementation, revert `36affb8`, `0cbfcae` and `55fdd67` in that order. Review G06 before authorizing G07.

## Group 07 · PDF reader

G07 continued the approved G01–G06 history on `feat/home-dashboard-spacing` from `8849e9e`. Source checkpoints are `da20564` and `35c6ff3`. Fit Page preserves the requested sheet through viewport changes. The reader keeps complete, centered pages during search and immersive mode, retains the separate Fit Width and custom zoom paths, and presents real retrieval and preparation state with reversible cancellation.

The original textbook's embedded `/Fit` destination points to page 7. A real Chromium trace showed the reader briefly reach page 7, then scroll to page 12 while switching from Fit Width and shrinking the document. Following the fix, 20 Chromium trials and six Windows desktop-export trials landed on page 7. An actual PDF with a named nested bookmark, a grandchild coordinate destination, and an embedded link passed in both themes. The coordinate destination retained 130% zoom and +289 CSS px. The standard frame measures 1395 CSS px against Stage C's 1394 at the reference viewport.

All 277 frontend tests and the TypeScript check passed. The isolated production Web build and shared desktop frontend export passed. The review archive includes desktop comparisons in both themes, the regression fixture, measured landmarks, trace evidence, and a manual checklist. Native installs and live Firebase and Drive verification remain pending. Production configuration is unchanged.

## Group 08 · Landing, Login and Desktop Welcome

G08 continues the approved G01–G07 history on `feat/home-dashboard-spacing` at `e8d3a77`. The two-line Landing title, single-line Login title and two-line Desktop Welcome title match Stage C at the three desktop widths. The entry changes retain the real Web sign-in and local personal/sample setup paths. The current G01–G07 application supplies the twelve synthetic marketing previews, with responsive WebP variants and no public desktop download endpoints.

The entry layout and asset checkpoints are `b87a5e1` and `f1bd986`. TypeScript, all 277 frontend tests, the production Web build, shared desktop frontend export, native browser lazy-loading check, and isolated Windows sidecar onboarding tests passed. The review archive contains the full desktop comparison matrix, measurements, actual test results and a manual checklist. The G07 outline timeout is resolved in browser and desktop-export testing. Installed Windows and macOS verification, including the outline fixtures, and live OAuth remain release acceptance requirements.

## Group 09 · Splash, notifications and recovery

G09 continues feat/home-dashboard-spacing from G08 checkpoint d25a18c. It preserves the shared splash and switches to the workspace as soon as the real first snapshot is available. Success, info, warning and error notifications use shared semantic styles. Immersive Focus suppresses unrelated messages and exposes actual session failures. The full recovery layout handles unavailable startup, missing routes and rendering errors. Offline, Drive, PDF and refresh failures preserve their usable context.

All 279 frontend tests, TypeScript, the production Web build and shared desktop frontend export passed. Both themes passed Chromium recovery and interaction checks. An isolated Windows sidecar verified actual local setup and persistence. The separate G09 archive includes 338 before, after and approved-reference screenshots and computed measurements across three desktop widths, with narrow startup and recovery checks. G09 does not modify production configuration. Native installation and live service acceptance remain pending.

## G10-A01 · Shared styling and Home

The approved G09 baseline is 6bdf076. G10-A01 source checkpoint abe3d1e refines the existing panorama fade, opts Home into a translucent metric surface, consolidates missed and overdue counts on covers, and distinguishes blank and established workspaces. The approved assets, course progress, 54 px toolbar and sidebar were retained.

All 279 frontend tests, TypeScript, the production Web build and shared desktop frontend export passed. Chromium verified both themes at 1366 × 768, 1920 × 1080 and 2560 × 1440. Home, Study, Tasks and Calendar agreed on the controlled activity counts before and after completion. The five other principal workspace pages retained their measured styling. The local G10-A01 review includes measurements, before and after screenshots, the approved Home reference, both comparison boards, and rollback instructions. Native installation visuals remain a release acceptance check.

## G10-A02 · Study and Exam Prep audit polish

The A02 source checkpoint is 65daedd, based on the approved A01 source abe3d1e and its documentation checkpoint 56709d2. Study uses a higher backdrop crop and softer fade. No-course, empty weekly and empty revision layouts are more compact. Resource filters and document actions align, and Exam Prep summary cards use consistent internal spacing. The existing banner layout, exam aids, tab navigation and approved past-paper artwork are preserved.

All 279 frontend tests, TypeScript, the production Web build and shared desktop export passed. Chromium verified the six desktop viewport/theme combinations, PDF rendering, independent academic progress, and paper and Focus workflows. The local G10-A02 archive contains 318 before, after and approved-reference screenshots, light and dark boards, observed test results and rollback instructions. Installed desktop visuals and live services remain release acceptance checks.

## G10-A03 · Tasks and Calendar audit polish

The source checkpoints e775530 and 77e3169 build on the approved A02 checkpoint ca998ad. Tasks uses the A01 translucent overview treatment and a tighter path to the first row. The selected tab reports filtered results against its total. Calendar uses a single selected-day surface with compact deadline rows and aligned drawer actions.

At 1920 × 1080 in both themes, the Tasks first row starts at y=552.3 CSS px against y=550.9 in Stage C. The Calendar grid starts at y=410.1 against y=408.1. The deadline row is 88.2 CSS px against 88.8. The laptop grid stays at y=385.8, and longer metadata wraps where necessary.

All 279 frontend and six isolated backend regression tests passed. TypeScript, the production Web build and the shared desktop frontend export passed. Chromium verified both themes at all three desktop release widths, real PDF.js opening, drawer and keyboard actions, missed and overdue classifications, cross-page completion and rescheduling, and independent planned and due dates. The review ZIP contains 324 screenshots, separate comparison boards, measured landmarks, a checklist and rollback instructions. Installed desktop rendering and live-account acceptance remain release checks.

## G10-A04 · Resources audit polish

The source checkpoints `3416e50` and `9d1cf7e` build on the approved A03 checkpoint `0cf6dcb`. Bulk review reserves separate space for the heading, scrollable destinations and action footer. Single linking uses a compact two-row layout. Added PDFs preserves grid widths and the empty bookshelf illustration with aligned file actions and tighter empty heading spacing.

At 1366 × 768 the first bulk row shrank from 205.0 to 116.0 CSS px. The footer now sits below the scroll area, and the final row was usable with 30 selected PDFs and after a recoverable interruption. At 1920 × 1080, the selected panel is 403.9 CSS px against 401.6 in Stage C. The empty library is 365.0 CSS px against 362.9.

All 279 frontend tests and 42 isolated backend tests passed. TypeScript, the Web production build and shared desktop export also passed. Chromium verified both themes at the three desktop widths, including single linking, persistent bulk selections, duplicate-open protection, keyboard navigation and focus restoration, and a retry that skipped the first link and added the remaining 29. A desktop export test used the real local sidecar to link and import PDFs with a simulated native picker. The review package includes measurements, before and after comparisons, Stage C, a manual checklist and rollback instructions. Installed platform and live-account verification remain release checks.

## G10-A05 · Focus and Immersive Focus audit polish

The source checkpoints `c39d380` and `9c8b8ed` build on the approved A04 checkpoint `7ac606f`. The Focus dial keeps its center when a session starts, pauses or resumes. The setup controls and live context occupy the same space. Daytime immersive keeps the approved artwork and uses a higher-contrast matte ring. The existing illustrated success toast appears after the editable duration review saves.

At 1920 × 1080, the standard center remains at (806.9, 605.9) CSS px, eliminating the 37 px jump. The dial remains 340 px with 70 px digits. The setup panel shrank from 708.2 to 694.2 CSS px, and the weekly goal now starts at y=527.0 against y=525.9 in Stage C. The lowest tested day ring contrast against adjacent screenshot pixels rose from 2.05:1 to 5.03:1 at that width.

All 279 frontend tests and 26 isolated backend tests passed. TypeScript, the production Web build and shared desktop export passed. Chromium verified geometry and timer continuity in both themes at the three release widths. Quick Focus, Exam Prep, failed-save recovery, reviewed duration, pause and reduced motion were exercised. An isolated desktop export verified SQLite persistence through its local sidecar. The archive includes comparisons, measured landmarks and live timer center positions. Installed fullscreen and live-account acceptance remain release checks.

## G10-A06 · PDF reader audit polish

The source checkpoints `83bdc82`, `83fdab9` and `437c319` build on `baaa872`. Immersive Fit Page uses the available width and height. Additional PDF requests and recovery stay inside the open reader, split failures leave the other pane usable, and search actions align with the result count.

At 2560 × 1440, the landscape PDF grew from 1394 × 783 to 2388 × 1343 CSS px with only the selected page visible. At 1366 × 768 it stays 1193 × 671. Both portrait sizes remain height-limited, and standard Fit Page retains its proportions. The selected page survives the Fit Width and mini-reader transitions.

All 279 frontend and 41 backend tests passed, with TypeScript, the production Web build and the shared Windows/macOS export. In Chromium, ten Web and six desktop-export repetitions reached the original textbook outline's exact page. Nested and named outline destinations, PDF hyperlinks, notes and saved-page restoration also passed. The Web cache test verified conditional responses and permission denial against controlled Drive responses. The review ZIP contains the two comparison boards, landmarks, per-page dimensions, raw traces, a manual checklist and rollback instructions. Live accounts and installed Windows and macOS remain release checks.

## G10-A07 · Landing, Login and Desktop Welcome audit polish

Source checkpoint `0c0cc7f` builds on `57f1697`. Landing uses the existing hero preview with clearer platform availability, feature ledes and a branded footer. The Login and Welcome layouts align independently. The 62 px feedback area keeps the forms and artwork fixed during pending and error states and lets keyboard users scroll long setup errors.

The headings match the Stage C vertical landmarks within 1 CSS px at all three release widths. At 1920 × 1080 their y positions are 298.91, 432.27 and 367.13 CSS px. The app preserves the approved Manrope weight of 650, headline line counts and control dimensions. All twelve marketing images and their responsive variants are retained for G10-F.

All 279 frontend and 14 isolated backend tests passed, along with TypeScript, the production Web build and shared desktop export. Chromium verified both themes at the release widths and at 1366 × 640, including Login failure and recovery, initial personal and sample workspaces, and 36 paired shared-style checks. The review archive includes three-way comparisons, landmarks, logs, the manual Preview checklist and rollback instructions. Installed Windows and macOS, live Google sign-in and screen-reader acceptance remain release checks.

## G10-A08 · Splash, notifications and recovery audit polish

The A08 implementation builds on `a18e205`. The app uses the saved theme before hydration, with a 104 CSS px splash mark and 148 × 3 CSS px progress track. Full recovery retains the approved frame and artwork. Already-loaded workspaces keep their content and return keyboard focus to the workspace during localized retries. Notification width and placement stay at the approved desktop values, with separate live announcements and keyboard dismissal.

All 280 frontend tests and 28 backend tests passed, along with TypeScript, both sequential builds and the npm audit gate. Chromium covered both themes at all three desktop resolutions, including the actual startup gates, synthetic authentication and service failures, notices and Focus continuity. The A06 split-reader and A07 entry regressions passed. The review archive includes the before, after and approved-reference evidence and the native Actions results. Live-account, screen-reader and installed visual acceptance remain release checks.
