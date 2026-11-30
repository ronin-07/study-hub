# Approved scope tracker

The 94 rows follow the supplied final implementation checklist. Implemented describes code scope. The acceptance report tracks actual verification and outstanding release gates separately.

| ID | Phase | Requirement | Status |
| --- | --- | --- | --- |
| 01 | 1 | Manrope headings, Inter UI, tabular numerals; verify real licensed font loading. | Implemented |
| 02 | 1 | Warm ivory light theme using approved tokens. | Implemented |
| 03 | 1 | Forest-neutral dark theme with semantic contrast. | Implemented |
| 04 | 1 | Consistent primary, secondary, icon and disabled buttons. | Implemented |
| 05 | 1 | Neutral surfaces and selective important-card hierarchy. | Implemented |
| 06 | 1 | Shared spacing, responsive density; do not globally shrink text. | Implemented |
| 07 | 1 | Consistent icon family and accessible icon labels. | Partial — Existing labels and controls retained. A complete icon-by-icon audit remains open. |
| 08 | 1 | Shared expandable sidebar, forest landscape, tooltip containment. | Partial — Expand, collapse and sizing are implemented. Profile tooltip coverage across collapsed, zoomed and narrow layouts is pending. |
| 09 | 1 | Keyboard, contrast, focus visibility, reduced motion and responsive accessibility. | Partial — Keyboard, selected contrasts and reduced motion were checked in Chromium. Full WCAG AA and assistive technology review remains open. |
| 10 | 6 | Public landing page using approved Entry layout. | Implemented |
| 11 | 6 | Cinematic landing hero, live heading and tagline. | Implemented |
| 12 | 6 | Feature previews, platform section and factual footer links. | Implemented |
| 13 | 6 | Enable release downloads only for verified available builds. | Release-gated — Public download pages and links require a verified approved release. |
| 14 | 6 | Minimal Google-only sign-in; keep existing auth. | Implemented |
| 15 | 6 | Desktop welcome choices preserve supported setup and sample options; no forced re-onboarding. | Implemented |
| 16 | 3 | Home greeting hero, no decorative emoji. | Implemented |
| 17 | 3 | Home overview tiles, accurate counts. | Implemented |
| 18 | 3 | Panoramic fixed course cards, weekly catch-up progress and existing actions. | Implemented |
| 19 | 3 | Next seven days calendar strip. | Implemented |
| 20 | 3 | Restrained status accents; missed plan distinct from overdue deadline. | Implemented |
| 21 | 7 | Unified splash across web and desktop. | Implemented |
| 22 | 7 | Centered logo, tagline and restrained progress indicator. | Implemented |
| 23 | 7 | Readiness-driven fade, never artificial delay. | Implemented |
| 24 | 7 | Theme-aware startup and failure fallback. | Implemented |
| 25 | 5 | Focus setup course/task selection and existing duration presets. | Implemented |
| 26 | 5 | Standard and immersive Focus. | Implemented |
| 27 | 5 | Hide shell and nonessential statistics in immersive mode. | Implemented |
| 28 | 5 | Matte timer ring; no glow or endpoint. | Implemented |
| 29 | 5 | Separate faint 6.5s pulse, scale <= 1.025, active only. | Implemented |
| 30 | 5 | Large timer digits, MM:SS under an hour and HH:MM:SS otherwise. | Implemented |
| 31 | 5 | Preserve start/pause/resume/end and existing timer semantics. | Implemented |
| 32 | 5 | Reduced motion and approved motion-off control. | Implemented |
| 33 | 5 | Single authoritative timer across routes and immersive mode. | Implemented |
| 34 | 5 | Restrained completion feedback, independent task completion. | Implemented |
| 35 | 4 | Resources header and source context. | Implemented — Resources presents existing source state in context. |
| 36 | 4 | Retain supported upload/drop actions. | Implemented |
| 37 | 4 | Document rows and metadata, actual source and links. | Implemented |
| 38 | 4 | Optional compact grid; no costly automatic thumbnail rendering. | Optional deferred — Existing list, search and filters ship. The optional compact grid and automatic thumbnails are omitted. |
| 39 | 4 | Contextual resource empty and no-match states. | Implemented |
| 40 | 7 | Semantic toast feedback with accessible text. | Implemented |
| 41 | 7 | Subtle transitions; no unnecessary animation. | Implemented |
| 42 | 7 | Restyle notification center if it exists; otherwise defer. | Not applicable — There is no notification center in the existing app. |
| 43 | 7 | Defer nonessential messages in immersive Focus, keep critical feedback. | Implemented |
| 44 | 7 | 404 with safe return. | Implemented |
| 45 | 7 | Contextual recovery states with real retry/exit. | Partial — Established recovery paths are styled. Live provider, storage, and all failure scenarios remain to be exercised. |
| 46 | 3 | Full Study workspace restyling. | Implemented — All five Study tabs share the new shell. The existing Study feature set is retained. |
| 47 | 8 | Minimal PDF reader, preserve real engine. | Implemented |
| 48 | 1 | Coordinated imagery across page environments. | Implemented |
| 49 | 1 | Day/evening landing courtyard. | Implemented |
| 50 | 1 | Authentication interior, stable framing. | Implemented |
| 51 | 1 | Desktop welcome artwork consistent with authentication. | Implemented |
| 52 | 1 | Genuine evening image variants; accept documented residual Focus mismatch. | Implemented |
| 53 | 1 | Morning and evening Focus artwork only; no rainy mode. | Implemented |
| 54 | 1 | Seamless Home single-layer artwork and panoramic covers. | Implemented |
| 55 | 1 | Consistent transparent academic illustrations. | Implemented |
| 56 | 9 | Responsive web, desktop and narrow-window composition. | Partial — Chromium narrow and desktop sizes were exercised. Native device scaling remains open. |
| 57 | 9 | Windows presentation and packaging assets; keep identity. | Blocked — Windows native linkage is unavailable on this host. Static frontend and the Windows bundled backend were verified separately. |
| 58 | 9 | macOS presentation and packaging assets; keep identity. | Blocked — No macOS host or authorized remote build for this branch. |
| 59 | 1 | Asset bytes, startup and rendering performance; compare baseline. | Partial — Asset bytes, Windows sidecar time and synthetic PDF timing recorded. A repeatable whole-app memory and cold startup comparison is pending. |
| 60 | 1 | Data compatibility, upgrade and existing preferences preserved. | Partial — Windows backend prior-bundle workspace smoke passed. Native complete install and live existing-account upgrade require dedicated verification. |
| 61 | 2 | Reusable shell across six workspace pages. | Implemented |
| 62 | 2 | Adaptive content width, avoid excessive margins. | Implemented |
| 63 | 2 | Consistent page headings and context. | Implemented |
| 64 | 2 | Different immersion levels according to page purpose. | Implemented |
| 65 | 2 | Page-specific environment photography. | Implemented |
| 66 | 2 | Seamless background fade below persistent toolbar. | Implemented |
| 67 | 2 | Consistent surface hierarchy. | Implemented |
| 68 | 2 | Restrained transparency with readable text. | Implemented |
| 69 | 2 | Dedicated persistent 54px toolbar; breadcrumb, 24h date/time, Quick Focus and current utilities. | Implemented |
| 70 | 3 | Home V4 composition: overview, courses, priorities, exams, deadlines, week strip. | Implemented |
| 71 | 3 | Study composition with semester/course tree and five tabs. | Implemented |
| 72 | 3 | Study activity and file icons; retain all edit/link/focus/delete actions. | Implemented |
| 73 | 4 | Compact Tasks rows; aligned date/status/resource actions. | Implemented |
| 74 | 4 | Separate missed plans and actual overdue deadlines across pages. | Implemented |
| 75 | 4 | Calendar month grid, selected-day panel and unscheduled drawer. | Implemented |
| 76 | 4 | Distinct today, selected, outside-month, plan/deadline and drop states. | Implemented |
| 77 | 4 | Calendar empty month/day and unscheduled drawer empty states. | Partial — Selected day and unscheduled drawer use contextual artwork. The month retains its usable blank grid with no distinct empty-month artwork. |
| 78 | 5 | Focus setup/statistics/history/goal composition. | Implemented |
| 79 | 5 | Theme-specific Focus environments, no glow, no picker. | Implemented |
| 80 | 4 | Resources Drive source, discovered backups, linking panel and added PDFs. | Implemented |
| 81 | 4 | Contextual linking and discovery empty states. | Implemented — Discovery and linking use source-aware empty and no-match states. |
| 82 | 6 | Landing product previews based on implemented app before public release. | Implemented |
| 83 | 6 | Google sign-in button and real supported controls. | Implemented |
| 84 | 6 | P0: fix sign-in image crop/zoom issue. | Implemented — Day and night authentication use the same fixed frame. Responsive compact crops match the desktop welcome. |
| 85 | 6 | Persistent authentication background layer; fade content only. | Implemented — AuthFrame keeps imagery outside the animated content. Windows desktop welcome stays local and has no Google sign-in transition. |
| 86 | 1 | Text-free coordinated artwork, canonical Stage A assets. | Implemented |
| 87 | 1 | Matched Home, Splash and Focus evening replacements. | Implemented |
| 88 | 1 | Responsive image framing and fallback. | Implemented |
| 89 | 2 | Shared dialog layout, focus trapping and safe dismissal. | Partial — Task modal uses native focus trapping, Escape and restored focus. Existing custom dialogs require individual keyboard review. |
| 90 | 1 | Consistent density across layouts; preserve usable controls. | Implemented |
| 91 | 1 | Shared motion primitives and reduced motion. | Implemented |
| 92 | 1 | Optimize, lazy-load noncritical assets; do not ship review assets. | Partial — Site uses optimized runtime art and excludes prototype and reference files. The common desktop export still carries the web-only preview art. |
| 93 | 1 | Web/Windows/macOS visual cohesion without framework or identity changes. | Partial — The frontend is shared across all targets. Actual installed Windows and macOS visual checks remain open. |
| 94 | 9 | Full final regression, visual, accessibility and performance review. | Partial — Local regression, browser and build checks run. Native UI, live integration and full accessibility/performance gates remain open. |
