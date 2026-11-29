"""Test the prototype API in a fresh process with isolated SQLite state."""
import subprocess
import sys
from pathlib import Path
from textwrap import dedent


def test_desktop_prototype_workspace_and_pdf_cache(tmp_path):
    fixture = tmp_path / 'fixture.pdf'
    fixture.write_bytes(b'%PDF-1.4\nfixture')
    backend = Path(__file__).resolve().parents[1]
    result = subprocess.run(
        [sys.executable, '-c', dedent(r'''
            import sys
            from pathlib import Path
            from threading import Event
            from fastapi.testclient import TestClient
            from desktop_prototype import CLIENT_MARKER, create_app, validate_pdfs

            root = Path(sys.argv[1])
            reopen = sys.argv[2] == 'reopen'
            files = validate_pdfs([root / 'fixture.pdf'])
            origin = 'tauri://localhost' if reopen else 'http://tauri.localhost'
            headers = {'X-Study-Hub-Desktop': CLIENT_MARKER, 'Origin': origin}
            snapshot_read = Event()
            with TestClient(create_app(files, root, snapshot_read), base_url='http://127.0.0.1') as client:
                assert client.get('/health').json()['profile'] == CLIENT_MARKER
                assert client.get('/api/snapshot').status_code == 403
                assert client.get('/api/snapshot', headers={'Origin': origin}).status_code == 403
                assert client.get('/api/snapshot', headers={'X-Study-Hub-Desktop': CLIENT_MARKER}).status_code == 403
                assert client.get('/api/snapshot', headers={**headers, 'Origin': 'https://example.org'}).status_code == 403
                assert client.get('/api/snapshot', headers={**headers, 'Host': 'example.org'}).status_code == 400
                assert not snapshot_read.is_set()
                snapshot = client.get('/api/snapshot', headers=headers).json()
                assert snapshot_read.is_set()
                assert 'access-control-allow-origin' not in client.get('/api/snapshot', headers=headers).headers
                assert snapshot['resources'][0]['title'] == 'fixture.pdf'
                assert client.get('/api/items', headers=headers).json()[0]['done'] == reopen
                if reopen:
                    sys.exit(0)
                task = client.patch('/api/items/prototype-check/with-successor', json={'done': True}, headers=headers)
                assert task.is_success, task.text
                assert client.get('/api/items', headers=headers).json()[0]['done']
                assert client.get('/api/drive/connect', headers=headers).status_code == 404
                assert client.get('/api/drive/files/unknown/pdf', headers=headers).status_code == 404

                route = '/api/drive/files/' + snapshot['resources'][0]['drive_file_id'] + '/pdf'
                response = client.get(route, headers=headers)
                assert response.status_code == 200
                assert response.content == files[0].read_bytes()
                assert response.headers['content-type'] == 'application/pdf'
                cached = client.get(route, headers={**headers, 'If-None-Match': response.headers['etag']})
                assert cached.status_code == 304 and cached.content == b''
                files[0].write_bytes(b'%PDF-1.4\nreplacement')
                replaced = client.get(route, headers={**headers, 'If-None-Match': response.headers['etag']})
                assert replaced.status_code == 200 and replaced.headers['etag'] != response.headers['etag']
        '''), str(tmp_path), 'first'],
        cwd=backend,
        capture_output=True,
        text=True,
        timeout=20,
    )
    assert result.returncode == 0, result.stdout + result.stderr
    reopened = subprocess.run([*result.args[:-1], 'reopen'], cwd=backend, capture_output=True, text=True, timeout=20)
    assert reopened.returncode == 0, reopened.stdout + reopened.stderr
