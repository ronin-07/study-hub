# Auleno desktop test installers

The branding preview shows product version `0.9.0-alpha.1` and uses native installer version `0.9.1`. The bundle identifier remains `app.studyhub.desktop`. Use a clean Windows or macOS installation for this preview. Upgrade and uninstall verification are part of 5.5G.

Auleno includes its local backend and opens without a sign-in, Python setup,
or terminal commands. The test installers offer a personal workspace and a
separate sample workspace with two PDFs and a task. Public builds open the
personal workspace directly. The workspace location is under **Settings → Storage**.

## Install

In the successful **Study Hub desktop (5.5B–D)** run under **GitHub Actions**,
download and unzip the artifact for your platform.

- **Windows 11 x64** — Run the setup EXE in `studyhub-desktop-windows-x64`.
  Open **Auleno** from Start. Windows 11 includes WebView2, which the app uses
  to display the interface. The setup can download WebView2 if it is missing.
- **Apple Silicon Mac** — Open the DMG in `studyhub-desktop-macos-arm64`,
  drag **Auleno** into **Applications**, then open it from there. This test
  build uses ad-hoc signing with hardened runtime disabled so the packaged
  Python backend can load its bundled libraries. For a build you have verified,
  follow any [macOS approval prompt](https://support.apple.com/en-us/102445).

## Test the installed app

1. Disconnect from the internet and launch Study Hub. Choose **Try sample
   workspace** and confirm the dashboard opens. On an existing beta install,
   open **Settings → Workspace** to switch. A workspace previously created with
   sample data stays available as the sample workspace.
2. In **Tasks**, complete **Desktop smoke test**. Quit and reopen Study Hub
   offline. The task should still be complete.
3. Open **Study → Desktop prototype PDFs → Week resources**. Use the open
   buttons next to the sample textbook and scan. Check outline navigation,
   PDF search, zoom, split view, and minimizing and expanding the reader.
4. In **Resources → Upload file**, select **Link to original**, choose two PDFs,
   and check their names before adding them. Remove one from the selection if
   needed. Choose a course and week, a course-wide location, or **My PDFs**.
   Repeat with **Import a copy** and one of the same originals. Use the
   **All PDFs**, **My PDFs**, and course filters to check where they landed.
   The picker supports 30 files at a time and 100 MiB per PDF.
   Drop PDFs from Explorer or Finder onto **Resources** and confirm they appear
   in the same review form. Check that the library changes after **Add PDFs**.
   Drop a PDF on **Home** or **Study**, then return to **Resources**. The drop
   should leave the page and the PDF selection unchanged.
   Try a non-PDF and check that the previous selection remains available.
   Use the Course menu by mouse and keyboard in both themes.
5. Close the reader tab and edit or replace the original PDF at the same path.
   Reopen the linked PDF to see the change. Open the imported copy and confirm
   it still has the earlier contents. Move the original, reopen its link, and
   use **Locate file** to choose the new path. The link keeps its reading position
   and notes.
6. Switch to your personal workspace, then back to the sample. Verify that
   adding PDFs or completing tasks in one workspace leaves the other separate.
7. In your personal workspace, use **Settings → Storage → Change location…**.
   Choose a test location where Study Hub can create a **Study Hub Workspace**
   folder. After the app reloads, verify the new path under Storage, the reading
   position of an imported PDF, and that your linked PDF still opens from its
   original location.
8. On Windows 11, toggle the app theme and check the native title bar. Drag the
   window and hover over Maximize to verify Snap Layouts.
9. Quit and reopen several times. Study Hub should reconnect each time.
   If startup fails, use **Retry loading** and check the diagnostic text on
   that screen.

Actions records installer size and the time to the first successful native
workspace request. The provisional target is **50 MB per installer**.

## Build from source

Use native Python 3.12 and Node.js 24, plus the
[Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your OS.
From the repository root, install the locked desktop requirements into a
dedicated build environment. Run the following using that environment's Python.
Set `STUDY_HUB_DESKTOP_BETA=1` in your shell when building a beta installer.

```sh
python -m pip install -r backend/requirements-desktop.txt
python backend/build_desktop_sidecar.py
npm --prefix web ci
```

- Windows x64
  `npm --prefix web run desktop:build -- --target x86_64-pc-windows-msvc --bundles nsis -- --locked`.
- Apple Silicon
  `npm --prefix web run desktop:build -- --target aarch64-apple-darwin --bundles app,dmg -- --locked`.

Builds are under `web/src-tauri/target/<target>/release/bundle/`. The workflow
tests the frozen backend, including setup and local PDF storage, then runs the
native startup and shutdown check from the installed Windows app and the signed
macOS app bundle.
