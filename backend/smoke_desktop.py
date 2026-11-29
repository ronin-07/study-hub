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
    picker = secrets.token_hex(32)
    started = monotonic()
    with subprocess.Popen([str(executable), '--data-dir', str(data)], env=packaged_environment(),
                          stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True) as child:
        try:
            child.stdin.write(token + '\n' + picker + '\n')
            child.stdin.flush()
            status = Queue()
            reader = Thread(target=lambda: status.put(child.stdout.readline().strip()), daemon=True)
            reader.start()
            ready = status.get(timeout=15)
            if ready != 'READY':
                raise RuntimeError(ready or 'The bundled backend stopped before it was ready.')
            print(f'Bundled backend ready in {monotonic() - started:.2f}s.')
            yield token, picker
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
    def call(path, headers, *, method='GET', body=None, status=200, raw=False):
        request = Request(base + '/api' + path, method=method, headers={**caller, **headers, 'Content-Type': 'application/json'},
                          data=json.dumps(body).encode('utf-8') if body is not None else None)
        try:
            response = opener.open(request, timeout=6)
        except HTTPError as error:
            response = error
        with response:
            assert response.status == status, (path, response.status, response.read())
            if raw:
                assert response.headers.get_content_type() == 'application/pdf'
                return response.read()
            return json.load(response) if status != 204 else None

    with run_backend(executable, data) as (token, picker):
        headers = {'X-Study-Hub-Session': token}
        native = {**headers, 'X-Study-Hub-Picker': picker}
        call('/snapshot', {}, status=403)
        assert not call('/desktop/setup', headers)['initialized']
        assert call('/desktop/setup', headers, method='POST', body={'mode': 'sample'})['initialized']
        resources = call('/snapshot', headers)['resources']
        sample = resources[0]['drive_file_id']
        pdf = call(f'/drive/files/{sample}/pdf', headers, raw=True)
        assert pdf.startswith(b'%PDF-')
        call('/items/prototype-check/with-successor', headers, method='PATCH', body={'done': True})

        original, second = data / 'Original study PDF.pdf', data / 'Second PDF.pdf'
        for path in (original, second):
            path.write_bytes(pdf)
        batch = {'paths': [str(original), str(second)], 'mode': 'link', 'course_id': 'prototype-course', 'week_number': 1}
        call('/desktop/pdfs', headers, method='POST', body=batch, status=403)
        assert call('/desktop/pdfs', native, method='POST', body=batch)['added'] == 2
        assert call('/desktop/pdfs', native, method='POST', body=batch)['skipped'] == 2
        assert not (data / 'pdfs').exists()
        assert call('/desktop/pdfs', native, method='POST',
                    body={**batch, 'paths': [str(original)], 'mode': 'copy'})['added'] == 1
        resources = call('/snapshot', headers)['resources']
        candidates = [entry for entry in resources if entry['source'] == 'local' and entry['title'] == original.name]
        linked, copied = (next(entry['id'] for entry in candidates if entry['local_mode'] == mode) for mode in ('link', 'copy'))
        edited = pdf + b'\n% replacement\n'
        original.write_bytes(edited)
        assert call(f'/desktop/pdfs/{linked}', headers, raw=True) == edited
        assert call(f'/desktop/pdfs/{copied}', headers, raw=True) == pdf
        call(f'/resources/{linked}/reading-position', headers, method='PATCH', body={'page': 3})
        call(f'/resources/{linked}/pdf-mark', headers, method='PATCH', body={'page': 3, 'bookmarked': True})

        moved = original.with_name('Moved original.pdf')
        original.rename(moved)
        call(f'/desktop/pdfs/{linked}', headers, status=404)
        call(f'/desktop/pdfs/{linked}/relink', native, method='POST', body={'path': str(moved)})
        assert call(f'/desktop/pdfs/{linked}', headers, raw=True) == edited
        call(f'/resources/{copied}', headers, method='DELETE', status=204)
        assert not (data / 'pdfs' / f'{copied}.pdf').exists() and moved.read_bytes() == edited

    with run_backend(executable, data) as (token, _):
        headers = {'X-Study-Hub-Session': token}
        assert call('/desktop/setup', headers)['initialized']
        assert any(item['id'] == 'prototype-check' and item['done'] for item in call('/items', headers))
        assert any(entry['id'] == linked and entry['last_page'] == 3 for entry in call('/snapshot', headers)['resources'])
        assert call(f'/resources/{linked}/pdf-marks', headers)[0]['bookmarked']

    with run_backend(executable, data / 'blank-profile') as (token, _):
        headers = {'X-Study-Hub-Session': token}
        assert not call('/desktop/setup', headers)['initialized']
        assert call('/desktop/setup', headers, method='POST', body={'mode': 'blank'})['initialized']
        assert call('/snapshot', headers)['courses'] == []
        assert not (data / 'blank-profile' / 'samples').exists()
    print('Bundled backend, first-run choices, PDF linking and copying, relinking, persistence, and shutdown passed.')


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
