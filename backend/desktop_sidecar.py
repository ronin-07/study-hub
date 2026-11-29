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
from desktop_storage import activate_workspace, load_workspaces, move_personal_workspace


class DesktopServer(uvicorn.Server):
    report_port = False

    async def startup(self, sockets=None):
        await super().startup(sockets=sockets)
        if self.started:
            print(f'READY {self.config.port}' if self.report_port else 'READY', flush=True)


def serve(data_dir: Path, token: str, picker_token: str, smoke: bool, managed: bool, beta: bool,
          test_port: int | None) -> None:
    port = PORT if test_port is None else test_port
    with socket.socket() as listener:
        if os.name == 'nt':
            listener.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
        else:
            # Allow an immediate relaunch while closed loopback connections expire.
            listener.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        try:
            listener.bind((HOST, port))
        except OSError as error:
            raise RuntimeError(f'Could not open local port {port}. Close any other Study Hub window and retry.') from error

        workspaces = load_workspaces(data_dir) if managed else None
        if workspaces is not None:
            data_dir = workspaces.directory(beta)
        source_dir = Path(__file__).parent / ('sample-pdfs' if getattr(sys, 'frozen', False)
                                              else 'tests/fixtures/desktop')
        sources = validate_pdfs(sorted(source_dir.glob('*.pdf')))
        files = [(data_dir / 'samples' / source.name).resolve() for source in sources]
        snapshot_read = Event() if smoke else None
        app = create_app(files, data_dir, snapshot_read, session_token=token, picker_token=picker_token,
                         sample_directory=source_dir, workspaces=workspaces, beta=beta)
        config = uvicorn.Config(app, host=HOST, port=listener.getsockname()[1], loop='asyncio', http='h11', ws='none',
                                lifespan='on', proxy_headers=False, access_log=False,
                                timeout_graceful_shutdown=3)
        server = DesktopServer(config)
        server.report_port = test_port is not None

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
    parser.add_argument('--managed', action='store_true')
    parser.add_argument('--beta', action='store_true')
    parser.add_argument('--test-port', type=int, help=argparse.SUPPRESS)
    actions = parser.add_mutually_exclusive_group()
    actions.add_argument('--activate-workspace', choices=['personal', 'sample'])
    actions.add_argument('--move-workspace', type=Path)
    arguments = parser.parse_args()
    if arguments.activate_workspace or arguments.move_workspace:
        try:
            if arguments.activate_workspace:
                activate_workspace(arguments.data_dir, arguments.activate_workspace)
            else:
                move_personal_workspace(arguments.data_dir, arguments.move_workspace)
        except Exception as error:
            print(f'ERROR {error}', flush=True)
            return 1
        return 0
    token = sys.stdin.readline(66).strip()
    picker_token = sys.stdin.readline(66).strip()
    if not all(re.fullmatch('[a-f0-9]{64}', key) for key in (token, picker_token)):
        parser.error('The app must supply desktop session keys.')
    try:
        serve(arguments.data_dir, token, picker_token, arguments.smoke, arguments.managed, arguments.beta,
              arguments.test_port)
    except (OSError, ValueError, RuntimeError) as error:
        print(f'ERROR {error}', flush=True)
        return 1
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
