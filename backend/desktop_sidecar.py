"""Bundled local API. The desktop app owns the process and its stdin pipe."""
from __future__ import annotations

import argparse
import os
import re
import socket
import sys
from pathlib import Path
from threading import Event, Thread

import uvicorn

from desktop_prototype import HOST, PORT, create_app, validate_pdfs


class DesktopServer(uvicorn.Server):
    async def startup(self, sockets=None):
        await super().startup(sockets=sockets)
        if self.started:
            print('READY', flush=True)


def serve(data_dir: Path, token: str, picker_token: str, smoke: bool) -> None:
    with socket.socket() as listener:
        if os.name == 'nt':
            listener.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
        else:
            # Allow an immediate relaunch while closed loopback connections expire.
            listener.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        try:
            listener.bind((HOST, PORT))
        except OSError as error:
            raise RuntimeError(f'Could not open local port {PORT}. Close any other Study Hub window and retry.') from error

        source_dir = Path(__file__).parent / ('sample-pdfs' if getattr(sys, 'frozen', False)
                                              else 'tests/fixtures/desktop')
        sources = validate_pdfs(sorted(source_dir.glob('*.pdf')))
        files = [(data_dir / 'samples' / source.name).resolve() for source in sources]
        snapshot_read = Event() if smoke else None
        app = create_app(files, data_dir, snapshot_read, session_token=token, picker_token=picker_token,
                         sample_directory=source_dir)
        config = uvicorn.Config(app, host=HOST, port=PORT, loop='asyncio', http='h11', ws='none',
                                lifespan='on', proxy_headers=False, access_log=False,
                                timeout_graceful_shutdown=3)
        server = DesktopServer(config)

        def stop_on_parent_exit():
            try:
                sys.stdin.read()
            finally:
                server.should_exit = True

        Thread(target=stop_on_parent_exit, daemon=True).start()
        if snapshot_read is not None:
            def report_snapshot():
                if snapshot_read.wait(30):
                    print('SNAPSHOT', flush=True)

            Thread(target=report_snapshot, daemon=True).start()
        server.run(sockets=[listener])


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--data-dir', required=True, type=Path)
    parser.add_argument('--smoke', action='store_true')
    arguments = parser.parse_args()
    token = sys.stdin.readline(66).strip()
    picker_token = sys.stdin.readline(66).strip()
    if not all(re.fullmatch('[a-f0-9]{64}', key) for key in (token, picker_token)):
        parser.error('The app must supply desktop session keys.')
    try:
        serve(arguments.data_dir, token, picker_token, arguments.smoke)
    except (OSError, ValueError, RuntimeError) as error:
        print(f'ERROR {error}', flush=True)
        return 1
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
