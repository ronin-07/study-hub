# Study Hub desktop prototype (5.5A)

For the one-click installers, see the [5.5B–D desktop guide](desktop-install.md).
This page describes the earlier 5.5A test artifacts.

The Windows x64 and Apple Silicon Mac test builds use Study Hub’s existing interface
and PDF.js. A Python launcher starts the test API on `127.0.0.1:8766`, then opens
the app. The test workspace opens without an account and serves only the PDF files
passed to the launcher. It reads the originals in place. Use sample data in this
prototype because another process on the same machine can reach the test API.

## Download and launch

Open **Actions → Desktop prototype (5.5A)** in GitHub and select the run for the
prototype commit. Download **studyhub-desktop-windows-x64** or
**studyhub-desktop-macos-arm64** from the run’s artifacts. Unzip the artifact and
then unzip the test ZIP inside it. Open a terminal in the folder containing
`backend`, `samples`, and the desktop app.

### Windows x64

Use Windows 11 x64 with the Edge WebView2 Runtime and Python 3.12. Run the first
two commands once with an internet connection. The launcher can run offline.

```powershell
python -m venv .venv-desktop
.\.venv-desktop\Scripts\python.exe -m pip install -r .\backend\requirements.txt
.\.venv-desktop\Scripts\python.exe .\backend\desktop_prototype.py --app .\StudyHubPrototype.exe --test-data .\test-workspace .\samples\sample-textbook.pdf .\samples\sample-scan.pdf
```

### Apple Silicon Mac

Use an Apple Silicon Mac with macOS 15 and Python 3.12. The test app uses an ad-hoc
signature. After verifying the download came from your own build, follow any
[macOS approval prompt](https://support.apple.com/en-us/102445). Run the first two
commands once with an internet connection.

```sh
python3.12 -m venv .venv-desktop
.venv-desktop/bin/python -m pip install -r backend/requirements.txt
.venv-desktop/bin/python backend/desktop_prototype.py --app "Study Hub Desktop Prototype.app/Contents/MacOS/studyhub-prototype" --test-data test-workspace samples/sample-textbook.pdf samples/sample-scan.pdf
```

The commands keep test tasks and saved pages in `test-workspace`. Omit
`--test-data` and its directory for a fresh, disposable workspace each launch.
The WebView profile can still remember preferences such as zoom. To try larger
documents, supply one to four PDF paths totaling at most 100 MiB. A different
set of paths gets a separate test workspace.

If port 8766 is already in use, close the other test session. Close the Study Hub
window to stop the API and return to the terminal prompt.

## Native checks

1. **Offline startup and saving.** Disconnect Wi-Fi and Ethernet after setting up
   the Python environment. Launch the app and confirm that the dashboard loads
   without sign-in. In **Tasks**, complete **Desktop smoke test** and check
   **Completed**. Quit, relaunch with the same command, and confirm it stays complete.
2. **Textbook.** Open **Study → Desktop prototype PDFs → Week resources** and
   open `sample-textbook.pdf`. Search for `gradient`, open **Outline**, and use
   **2. Practice problems** to jump to page 7. Check Ctrl/Cmd+F and Ctrl/Cmd+wheel
   zoom. Close and reopen the PDF to verify the saved page and zoom.
3. **Scan.** Open `sample-scan.pdf` using the PDF picker. Zoom in and check that
   the raster page renders clearly. This sample has no searchable text.
4. **Split and mini-reader.** With both tabs open, select the tab you want on
   the right and use **Split view** to open the other PDF. Check the top tab
   order and that the shared toolbar controls the selected PDF. Resize the
   split, minimize, and expand. Check that each pane retains its page and zoom.
5. **Appearance and shutdown.** Check focus rings with Tab, fonts in dark and
   light themes, and rendering at the system’s normal and higher display scale.
   Close the app and confirm the terminal returns to its prompt.

The Actions job also launches the native window and checks that it successfully
requests the dashboard from the local API. The interactive checks above cover
PDF rendering, controls, and visual parity.

## Record the comparison

Use the same PDF files, page, window size, and zoom on both systems. Record the
machine model, OS version, and WebView version. Use the sample PDFs to check
functionality, then repeat the measurements with the same representative large
textbook and scan on both machines.

| Measurement | How to record it |
| --- | --- |
| Startup | Time from launching with the API already running to the dashboard. Take three first launches after a restart and three repeat launches. Record the median of each. The CI job separately logs time to the first successful snapshot request. |
| PDF display | Time from clicking the PDF to a visible first page. Record first open and reopen separately. |
| Split view | After both documents settle, scroll each pane and record any visible stutter and the combined app and WebView memory. |
| Size | Take the compressed test ZIP size and the extracted app size from the workflow summary. The Python runtime and its installed dependencies are separate. |
| Shutdown | Confirm the launcher exits and you can restart it immediately. |

The **50 MB per installer** target will be evaluated after the backend is bundled
in 5.5B. These downloads are compatibility test builds.

## Build from source

Install Node.js 24, Python 3.12, and the
[Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your system.
From the repository root, install the locked frontend dependencies with
`npm --prefix web ci`.

- Windows x64 with Visual Studio C++ Build Tools and Rust
  `npm --prefix web run desktop:build -- --target x86_64-pc-windows-msvc --no-bundle`.
  The executable is `web/src-tauri/target/x86_64-pc-windows-msvc/release/studyhub-prototype.exe`.
- Apple Silicon with Xcode Command Line Tools and Rust
  `npm --prefix web run desktop:build -- --target aarch64-apple-darwin --bundles app`.
  The app is under `web/src-tauri/target/aarch64-apple-darwin/release/bundle/macos/`.

To test a locally built app, pass its executable to the launcher using the
platform commands above. In the checkout the sample PDF files are under
`backend/tests/fixtures/desktop/`.
