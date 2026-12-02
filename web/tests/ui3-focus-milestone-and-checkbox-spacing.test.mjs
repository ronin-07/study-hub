import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const css = read('app/globals.css');
const focus = read('components/focus-elapsed.tsx');
const workspace = read('app/page.tsx');
const progress = read('components/progress-motion.tsx');

test('weekly checklist task rows have the same comfortable insets before and during completion',()=>{
  const row=css.match(/\.planner-learning-checklist \.planner-study-task\{([^}]+)\}/)?.[1];
  assert.ok(row);
  assert.match(row,/margin:4px 0/);
  assert.match(row,/padding:12px 14px/);
  assert.match(row,/border-radius:10px/);
  const overdue=css.match(/\.planner-learning-checklist \.planner-study-task\.overdue\{([^}]+)\}/)?.[1];
  assert.ok(overdue);
  assert.match(overdue,/padding:12px 14px/);
  assert.doesNotMatch(overdue,/border-left:3px/);
});

test('Home course checklist rows always keep the tick inset from their highlight',()=>{
  const row=css.match(/\.home-course-task\{([^}]+)\}/)?.[1];
  assert.ok(row);
  assert.match(row,/padding:7px 10px/);
  assert.match(row,/border-radius:10px/);
  assert.match(row,/gap:10px/);
  assert.match(css,/\.app-shell \.task-completion-row\.is-completing\{/);
});

test('100% course and card milestones stay visible long enough without replay on initial render',()=>{
  assert.match(progress,/setTimeout\(\(\) => setCelebrating\(false\), 2200\)/);
  assert.match(progress,/previousRef = useRef\(\{identity, percentage\}\)/);
  assert.match(progress,/reachedMilestone\(previous\.percentage, percentage\)/);
  assert.match(css,/progress-course-milestone 2\.2s/);
  assert.match(css,/progress-milestone-sheen 2\.2s/);
  assert.match(css,/progress-milestone-sparkle 2\.2s/);
});

test('Focus target shows one short completion message on a timed crossing',()=>{
  assert.match(focus,/!stopwatch && progress >= 1/);
  assert.match(focus,/useRef\(\{sessionId:session\.id, reached:targetReached\}\)/);
  assert.match(focus,/if \(previous\.reached \|\| !targetReached\) return/);
  assert.match(focus,/role="status">Focus target reached/);
  assert.doesNotMatch(focus,/session-complete/);
  assert.match(workspace,/illustration:'session-complete',title:'Focus session saved'/);
  assert.match(focus,/setTimeout\(\(\) => setShowCompletion\(false\), 2100\)/);
  assert.doesNotMatch(css,/focus-target-(halo|ring-glow)/);
});

test('Focus motion is optional and independent of authoritative timing',()=>{
  const motion=readFileSync(new URL('../app/auleno-motion.css',import.meta.url),'utf8');
  assert.match(motion,/@media \(prefers-reduced-motion:reduce\)/);
  assert.match(motion,/\[data-running="true"\]\[data-motion="true"\] \.au-focus-pulse/);
  assert.match(focus,/running=\{clock\.status==='running'&&!targetReached\}/);
  assert.match(focus,/motion=\{motion&&!stopwatch\}/);
  assert.match(motion,/animation:au-breathe 6500ms ease-in-out infinite/);
  assert.match(motion,/50%\{transform:scale\(1\.025\)/);
  assert.match(css,/\.progress-motion-track\.progress-celebrating::after\{animation:none!important;display:none\}/);
  assert.match(focus,/focusClockProgress\(clock, session\.mode, wallMs, monoMs\)/);
  assert.match(focus,/focusClockDisplaySeconds\(clock, session\.mode, wallMs, monoMs\)/);
});
