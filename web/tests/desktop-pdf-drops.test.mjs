import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { listenDesktopPdfDrops, takeDesktopPdfDrop } from '../lib/desktop.ts';

test('Tauri routes main-window drops through the native window event handler', () => {
  const readNative = path => readFileSync(new URL(`../src-tauri/src/${path}`, import.meta.url), 'utf8');
  assert.match(readNative('main.rs'), /\.on_window_event\(local_files::on_pdf_drop\)/);
  const files = readNative('local_files.rs');
  assert.match(files, /WindowEvent::DragDrop\(event\)/);
  assert.match(files, /let Some\(target\) = selection\.drop_target else \{\s*return;/);
});

test('the PDF drop listener claims its current target and closes it when Resources leaves', async t => {
  const events = [];
  const calls = [];
  let deliver;
  let close;
  const closed = new Promise(resolve => { close = resolve; });
  t.after(() => { delete globalThis.window; });
  globalThis.window = {
    __TAURI_EVENT_PLUGIN_INTERNALS__: { unregisterListener() {} },
    __TAURI_INTERNALS__: {
      transformCallback(handle) { deliver = event => handle({ payload: event }); return 1; },
      async invoke(command, args) {
        calls.push([command, args]);
        if (command === 'desktop_set_pdf_drop_target' && !args.enabled) close();
        if (command === 'desktop_take_pdf_drop') return { id: 3, names: ['Lecture.pdf'] };
        return 1;
      },
    },
  };
  const controller = new AbortController();
  await listenDesktopPdfDrops(event => events.push(event), controller.signal);
  const target = calls.find(([command]) => command === 'desktop_set_pdf_drop_target')[1].target;
  deliver({ type: 'drop', target: target + 1, id: 8 });
  deliver({ type: 'drop', target, id: 9 });
  assert.deepEqual(events, [{ type: 'drop', target, id: 9 }]);
  assert.deepEqual(await takeDesktopPdfDrop(target, 9, false), { id: 3, names: ['Lecture.pdf'] });
  assert.deepEqual(calls.at(-1), ['desktop_take_pdf_drop', { target, dropId: 9, single: false }]);

  controller.abort();
  deliver({ type: 'drop', target, id: 10 });
  await closed;
  assert.equal(events.length, 1);
  assert.ok(calls.some(([name, args]) =>
    name === 'desktop_set_pdf_drop_target' && args.target === target && !args.enabled));
});
