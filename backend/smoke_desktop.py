"""Smoke-test the packaged desktop backend or the installed Tauri app."""
import argparse
from contextlib import contextmanager
import json
import os
from pathlib import Path
from queue import Queue
import secrets
import subprocess
from tempfile import TemporaryDirectory
from threading import Thread
from time import monotonic
from urllib.error import HTTPError
from urllib.request import ProxyHandler, Request, build_opener


def packaged_environment() -> dict[str, str]:
    return {**{key: value for key, value in os.environ.items() if not key.upper().startswith('PYTHON')},
            'PATH': os.defpath}


@contextmanager
def run_backend(executable: Path, data: Path):
    token = secrets.token_hex(32)
    started = monotonic()
    with subprocess.Popen([str(executable), '--data-dir', str(data)], env=packaged_environment(),
                          stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True) as child:
        try:
            child.stdin.write(token + '\n')
            child.stdin.flush()
            status = Queue()
            reader = Thread(target=lambda: status.put(child.stdout.readline().strip()), daemon=True)
            reader.start()
            ready = status.get(timeout=15)
            if ready != 'READY':
                raise RuntimeError(ready or 'The bundled backend stopped before it was ready.')
            print(f'Bundled backend ready in {monotonic() - started:.2f}s.')
            yield token
        finally:
            child.stdin.close()
            try:
                code = child.wait(timeout=8)
            except subprocess.TimeoutExpired:
                child.kill()
                child.wait()
                raise
        if code:
            raise RuntimeError(f'The bundled backend exited with code {code}.')


def check_backend(executable: Path, data: Path) -> None:
    opener = build_opener(ProxyHandler({}))
    base = 'http://127.0.0.1:8766'
    origin = 'http://tauri.localhost' if os.name == 'nt' else 'tauri://localhost'
    caller = {'Origin': origin, 'X-Study-Hub-Desktop': 'prototype-5.5a'}
    with run_backend(executable, data) as token:
        try:
            opener.open(Request(base + '/api/snapshot', headers=caller), timeout=3).close()
        except HTTPError as error:
            assert error.code == 403, error
            error.close()
        else:
            raise RuntimeError('The bundled API accepted a request without its session key.')

        headers = {**caller, 'X-Study-Hub-Session': token, 'Content-Type': 'application/json'}
        with opener.open(Request(base + '/api/snapshot', headers=headers), timeout=3) as response:
            sample = json.load(response)['resources'][0]['drive_file_id']
        with opener.open(Request(base + f'/api/drive/files/{sample}/pdf', headers=headers), timeout=3) as response:
            assert response.headers.get_content_type() == 'application/pdf'
            assert response.read(5) == b'%PDF-'
        complete = Request(base + '/api/items/prototype-check/with-successor', method='PATCH',
                           data=b'{"done": true}', headers=headers)
        with opener.open(complete, timeout=3) as response:
            assert response.status == 200

    # Reopening exercises the same persistent test workspace with a fresh key.
    with run_backend(executable, data) as token:
        request = Request(base + '/api/items', headers={**caller, 'X-Study-Hub-Session': token})
        with opener.open(request, timeout=3) as response:
            assert any(item['id'] == 'prototype-check' and item['done'] for item in json.load(response))
    print('Bundled PDF, task persistence, session validation, and shutdown passed.')


def check_app(executable: Path, scratch: Path) -> None:
    report = scratch / 'result.txt'
    result = subprocess.run([str(executable), '--smoke', str(report)], env=packaged_environment(),
                            timeout=60)
    if report.is_file():
        print(report.read_text(encoding='utf-8'), flush=True)
    if result.returncode or not report.is_file():
        raise RuntimeError(f'The packaged app smoke test failed with exit code {result.returncode}.')


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    target = parser.add_mutually_exclusive_group(required=True)
    target.add_argument('--backend', type=Path)
    target.add_argument('--app', type=Path)
    args = parser.parse_args()
    with TemporaryDirectory(prefix='studyhub-desktop-smoke-') as directory:
        if args.backend:
            check_backend(args.backend.resolve(strict=True), Path(directory))
        else:
            check_app(args.app.resolve(strict=True), Path(directory))


if __name__ == '__main__':
    main()
