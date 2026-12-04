import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const card = read('components/illustrated-empty-state.tsx');
const art = read('components/auleno-art.tsx');
const page = read('app/page.tsx');
const styles = read('app/globals.css');
const motion = read('app/auleno-motion.css');

test('workspace illustrations are local decorative artwork with separate text and actions', () => {
  assert.match(art, /<img[^>]+src=\{[^}]+}\s*[^>]+alt=""/);
  assert.match(card, /<AulenoIllustration scene=\{scene\}/);
  assert.match(card, /<h3>\{title\}<\/h3>/);
  assert.match(card, /<p>\{detail\}<\/p>/);
  assert.match(card, /onClick=\{onAction\}/);
  assert.match(card, /onClick=\{onSecondary\}/);
  assert.doesNotMatch(styles, /url\(['"]\/empty-states\//);
});

test('startup stays visible through authentication and the first real workspace response', () => {
  assert.match(read('app/auleno-final.css'), /splash-day\.webp/);
  assert.match(read('app/auleno-final.css'), /splash-night\.webp/);
  assert.match(art, /role="status">\{status\}/);
  assert.match(page, /!authReady\|\|\(!currentWorkspaceReady&&\(loading\|\|!snapshotIssue\)\)/);
});

test('startup resolves the saved palette before hydration and tolerates blocked storage', () => {
  const bootstrap = read('public/auleno-theme-init.js');
  for (const [value, expected] of [['light','light'], ['dark','dark'], [null,'dark'], ['blocked','dark']]) {
    const root = { dataset: {}, style: {} };
    runInNewContext(bootstrap, {
      document: { documentElement: root },
      localStorage: { getItem() { if (value === 'blocked') throw Error('Unavailable'); return value; } },
    });
    assert.equal(root.dataset.studyHubTheme, expected);
    assert.equal(root.style.colorScheme, expected);
  }
});

test('startup progress honors reduced motion and cannot delay the workspace', () => {
  assert.match(motion, /prefers-reduced-motion:reduce\)[^\n]+\.au-loader-fill[^\n]+animation:none/);
  assert.doesNotMatch(art, /setTimeout|setInterval|useEffect/);
});

test('Home and Study avoid position-based colors and use theme-aware controls', () => {
  assert.doesNotMatch(page, /home-course-tile tile-/);
  assert.match(styles, /\.home-row-action\{[^}]+color:var\(--teal\)/);
  assert.match(styles, /\.planner-study-tabs button\.active\{background:var\(--hero-surface\)/);
});

