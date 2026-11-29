# Study Hub desktop test installers (5.5B–D)

Study Hub includes its local backend and opens without a sign-in, Python setup,
or terminal commands. On first launch, choose a blank workspace or try one with
two sample PDFs and a task. Study Hub displays the workspace location on the
welcome screen and in **Resources**.

## Install

In the successful **Study Hub desktop (5.5B–D)** run under **GitHub Actions**,
download and unzip the artifact for your platform.

- **Windows 11 x64** — Run the setup EXE in `studyhub-desktop-windows-x64`.
  Open **Study Hub** from Start. Windows 11 includes WebView2, which the app uses
  to display the interface. The setup can download WebView2 if it is missing.
- **Apple Silicon Mac** — Open the DMG in `studyhub-desktop-macos-arm64`,
  drag **Study Hub** into **Applications**, then open it from there. This test
  build uses ad-hoc signing with hardened runtime disabled so the packaged
  Python backend can load its bundled libraries. For a build you have verified,
  follow any [macOS approval prompt](https://support.apple.com/en-us/102445).

## Test the installed app

1. Disconnect from the internet and launch Study Hub. Choose **Try sample
   workspace** and confirm the dashboard opens. Use a separate OS user profile
   to try **Start blank** on an existing test device.
2. In **Tasks**, complete **Desktop smoke test**. Quit and reopen Study Hub
   offline. The task should still be complete.
3. Open **Study → Desktop prototype PDFs → Week resources**. Use the open
   buttons next to the sample textbook and scan. Check outline navigation,
   PDF search, zoom, split view, and minimizing and expanding the reader.
4. In **Resources**, choose **My PDFs**, a course, or a teaching week. Select
   **Link to original** and choose two PDFs in the native file picker. Select
   **Import a copy** and pick one of the same originals. These actions support
   up to 30 files at a time and 100 MiB per PDF.
5. Close the reader tab and edit or replace the original PDF at the same path.
   Reopen the linked PDF to see the change. Open the imported copy and confirm
   it still has the earlier contents. Move the original, reopen its link, and
   use **Locate file** to choose the new path. The link keeps its reading position
   and notes.
6. Use **Open folder** in Resources to see the workspace. A link stores the
   file reference, with no additional PDF copy. Imported files are in the
   `pdfs` folder. Remove an imported resource to reclaim its managed copy.
7. Quit and reopen several times. Study Hub should reconnect each time.
   If startup fails, use **Retry loading** and check the diagnostic text on
   that screen.

Actions records installer size and the time to the first successful native
workspace request. The provisional target is **50 MB per installer**.

## Build from source

Use native Python 3.12 and Node.js 24, plus the
[Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your OS.
From the repository root, install the locked desktop requirements into a
dedicated build environment. Run the following using that environment's Python.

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
