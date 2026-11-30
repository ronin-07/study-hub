import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { shortHomeFocusDuration } from '../lib/focus-display.ts';

test('Home shows short focus sessions precisely before using decimal hours', () => {
  assert.equal(shortHomeFocusDuration(0), null);
  assert.equal(shortHomeFocusDuration(13), '13 sec');
  assert.equal(shortHomeFocusDuration(60), '1 min');
  assert.equal(shortHomeFocusDuration(90), '1 min 30s');
  assert.equal(shortHomeFocusDuration(359), '5 min 59s');
  assert.equal(shortHomeFocusDuration(360), null);
  assert.equal(shortHomeFocusDuration(1800), null);
});

test('workspace metric label styling targets only the label', () => {
  const component = readFileSync(new URL('../components/common.tsx', import.meta.url), 'utf8');
  const styles = readFileSync(new URL('../app/auleno-fidelity.css', import.meta.url), 'utf8');
  assert.match(component, /<strong>\{value\}<\/strong><span className="workspace-metric-label">\{label\}/);
  assert.match(styles, /\.workspace-metric-label\s*\{[^}]*font-size/);
  assert.doesNotMatch(styles, /\.workspace-metric-copy span(?![\w-])/);
});
