import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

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
  assert.match(art, /<EnvironmentArtwork scene="splash" theme=\{theme\} compact priority/);
  assert.match(art, /role="status">\{status\}/);
  assert.match(page, /!authReady\|\|\(!currentWorkspaceReady&&\(loading\|\|!snapshotIssue\)\)/);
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

