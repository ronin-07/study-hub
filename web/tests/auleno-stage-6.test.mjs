import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const card = read('components/illustrated-empty-state.tsx');
const art = read('components/auleno-art.tsx');
const page = read('app/page.tsx');
const styles = read('app/globals.css');

test('workspace illustrations are local decorative vectors with separate text and actions', () => {
  assert.match(art, /<svg[^>]+aria-hidden="true" focusable="false"/);
  assert.match(card, /<AulenoIllustration scene=\{scene\}/);
  assert.match(card, /<h3>\{title\}<\/h3>/);
  assert.match(card, /<p>\{detail\}<\/p>/);
  assert.match(card, /onClick=\{onAction\}/);
  assert.match(card, /onClick=\{onSecondary\}/);
  assert.doesNotMatch(styles, /url\(['"]\/empty-states\//);
});

test('startup uses the shared local landscape during workspace initialization', () => {
  assert.match(art, /<AulenoLandscape\/>/);
  assert.match(art, /role="status">\{status\}/);
  assert.match(page, /useFirebase&&!authReady\)\|\|\(desktopBuild&&!desktopSetup&&loading/);
});

test('startup progress honors reduced motion and cannot delay the workspace', () => {
  assert.match(styles, /prefers-reduced-motion:reduce\)\{\.auleno-loading-track span\{animation:none/);
  assert.doesNotMatch(art, /setTimeout|setInterval|useEffect/);
});

test('Home and Study avoid position-based colors and use theme-aware controls', () => {
  assert.doesNotMatch(page, /home-course-tile tile-/);
  assert.match(styles, /\.home-row-action\{[^}]+color:var\(--teal\)/);
  assert.match(styles, /\.planner-study-tabs button\.active\{background:var\(--hero-surface\)/);
});

