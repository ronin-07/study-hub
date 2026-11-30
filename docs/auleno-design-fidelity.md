# Auleno Stage C design fidelity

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
