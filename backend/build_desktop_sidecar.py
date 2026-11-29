"""Build the bundled local backend using the desktop requirements lock."""
from pathlib import Path
import platform
import subprocess
import sys


def main() -> None:
    backend = Path(__file__).resolve().parent
    app = backend.parent / 'web' / 'src-tauri'
    target = {
        ('win32', 'amd64'): 'x86_64-pc-windows-msvc',
        ('darwin', 'arm64'): 'aarch64-apple-darwin',
    }.get((sys.platform, platform.machine().lower()))
    if target is None or sys.version_info[:2] != (3, 12):
        raise SystemExit('Build on Windows x64 or Apple Silicon using native Python 3.12.')
    work = app / 'target' / 'desktop-sidecar'
    work.mkdir(parents=True, exist_ok=True)
    subprocess.run([
        sys.executable, '-m', 'PyInstaller', '--onefile', '--noupx', '--noconfirm',
        '--name', f'studyhub-backend-{target}', '--distpath', str(app / 'binaries'),
        '--workpath', str(work), '--specpath', str(work),
        '--add-data', f'{backend / "tests/fixtures/desktop"}:sample-pdfs',
        '--hidden-import', 'uvicorn.loops.asyncio',
        '--hidden-import', 'uvicorn.protocols.http.h11_impl',
        '--hidden-import', 'uvicorn.lifespan.on',
        'desktop_sidecar.py',
    ], cwd=backend, check=True)


if __name__ == '__main__':
    main()
