# Premium visual experience

Web, Windows and macOS share the Next.js UI and local design assets. The signed-out web route includes a landing view and its Google sign-in panel. Desktop opens its local workspace or first-run welcome. The same splash renders during real initialization and hands off immediately on readiness. It uses compact and wide crops of the supplied interior and falls back to the theme background while artwork loads. The Focus timer uses existing timestamp and persistence logic. Its matte arc shows the elapsed fraction of a timed target. Stopwatch shows elapsed time without a percentage.

## Review checklist

- Web local and Vercel Preview. Review the landing and Google sign-in in both themes. Try keyboard navigation, provider failure and retry. Use a test account on Preview to verify sign-in, sign-out, Drive discovery, linked PDFs, and save and refresh. Confirm an unknown URL returns the recovery page.
- Home, Study, Tasks, Calendar, Resources and Focus. Use populated and blank sample workspaces. Check long course and file names, filters, keyboard focus, expanded and collapsed navigation, modal dialogs, and narrow web layout. Review at 1280×720, 1366×768, 1920×1080 and 2560×1440. Verify PDF outlines, notes, zoom, split view, and opening feedback.
- Launch. Cold-launch the installed Windows and macOS apps in both themes. Look for a single splash, a seamless handoff, and usable retry after simulated backend failure. Review high-DPI Windows, Retina scaling, the Windows taskbar and the macOS Dock.
- Focus and notifications. Start, pause, resume and finish both timed and Stopwatch sessions. Confirm the arc stops while paused and at the target, and Motion off and OS reduced motion stop the pulse. Verify session history and notification actions. Disconnect the browser after loading a workspace and verify its offline status.
- Upgrade. Back up a disposable workspace from the previous test build. Note an activity completion, a linked PDF, an imported PDF, a bookmark and a reading position. Install the Windows package over the prior one or replace Auleno in Applications on macOS. Review the workspace and theme after relaunch. See the [build guide](desktop-install.md) for the automated checks and bundle locations.

## Production configuration

| Area | Change or manual verification |
| --- | --- |
| Firebase and Firestore | Existing project, collections, accounts and rules. Verify sign-in and data access with a preview test account. |
| Vercel | Existing project, domain, routing and environment. Review the protected branch preview. |
| Google OAuth and Drive | Same client IDs, redirects, scopes and folder configuration. Provider branding is an optional console edit. |
| GitHub | Branch checks and optional comparison against an earlier desktop Actions run. |
| Browser storage | Existing keys and data formats. A local timer-motion preference uses a new key. |
| Windows and macOS | Updated bundled artwork with the same application identifier, executable names, app-data locations, installer version and signing setup. |
| PWA | Web manifest with regular and maskable kit icons. Offline web persistence remains under the existing application model. |

For an optional OAuth logo or name update, open Google Cloud Console → Google Auth Platform → Branding in the existing project. Edit the display name or logo in Draft Branding, review the OAuth client and consent screen, and submit verification if Google requires it before publishing. Published external apps with a displayed name or logo require brand verification. Review Firebase-managed sign-in project display settings separately from the Drive OAuth app. [Google brand verification](https://developers.google.com/identity/protocols/oauth2/production-readiness/brand-verification)

Brand, domain and trademark clearance are separate release tasks.
