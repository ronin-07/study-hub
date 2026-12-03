import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL(`../${p}`,import.meta.url),'utf8');
const home=read('app/page.tsx');
const study=read('components/course-planner.tsx');
const css=read('app/globals.css');
const menu=read('components/task-actions-menu.tsx');

test('Home keeps all four metrics while giving courses/priorities the left column',()=>{
  for(const heading of ['Planned today','Missed plans','Upcoming deadlines','Focus this week','Today’s study courses','Today’s priorities','Next 7 days']) assert.ok(home.includes(heading));
  assert.match(home,/<div className="home-layout">\s*<div className="home-stats-grid workspace-metrics-over-art"[\s\S]*?<div className="home-main-column">/);
  assert.match(css,/\.home-stats-grid\{display:grid;grid-column:1\/-1;/);
  assert.match(css,/\.home-course-grid\.course-count-1\{grid-auto-columns:100%\}/);
});
test('Home avoids empty deadline repetition and redundant Today badges',()=>{
  assert.match(home,/\{upcoming\.length>0&&<section className="home-panel home-deadlines"/);
  assert.doesNotMatch(home,/No upcoming deadlines\./);
  assert.match(home,/status\.overdue>0&&<span className="home-cover-status semantic-status" data-tone="overdue"/);
  assert.match(home,/status\.missed>0&&<span className="home-cover-status semantic-status" data-tone="missed"/);
  assert.doesNotMatch(home,/to catch up on/);
  assert.doesNotMatch(home,/home-today-pill">Today/);
  assert.match(home,/const status=activityStatus\(i,today\)/);
  assert.match(home,/status==='overdue'\|\|status==='past-plan'/);
  assert.match(home,/activityStatusLabel\(status\)/);
});
test('Study header is contextual and the weekly checklist hides duplicated checklist-only labels',()=>{
  assert.match(study,/in this semester/);
  assert.doesNotMatch(study,/Choose a course to continue your week/);
  assert.doesNotMatch(study,/planner-activity-pill checklist-only/);
  assert.match(study,/hidden_from_tasks/);
});
test('Study Tasks has correct current-week and exam filters without duplicating activities',()=>{
  assert.match(study,/courseTaskFilter==='week'\?i\.week_number===weekNumber:i\.week_number===null/);
  assert.match(study,/filteredCourseTasks\.map\(item=>renderCourseTask\(item\)\)/);
  assert.match(study,/All':filter==='week'\?'This week':'Exam prep'/);
  assert.match(study,/activityReference\(i\)/);
  assert.match(menu,/Remove from Tasks/);
  assert.match(menu,/Delete permanently/);
  assert.match(study,/toggleItem\(i\)/);
});
test('Exam Prep keeps one shared row style and uses on-demand creation with progress',()=>{
  assert.match(study,/examItems\.map\(item=>renderCourseTask\(item,true\)\)/);
  assert.match(study,/planner-exam-progress/);
  assert.match(study,/examEntryOpen\?<form/);
  assert.match(study,/Add revision task/);
  assert.match(study,/setExamEntryOpen\(false\)/);
});
test('Course form uses full-width title/goals, semester naming and dirty-form protection',()=>{
  assert.match(study,/planner-course-form-grid/);
  assert.match(study,/planner-form-full"><FormRow label="Course title"/);
  assert.match(study,/planner-form-full"><FormRow label="Study goals \(optional\)"/);
  assert.match(study,/Edit semester':'Add semester'/);
  assert.match(study,/Discard your unsaved changes\?/);
  assert.match(study,/onClick=\{closeDialog\}>Cancel/);
  assert.match(css,/\.planner-dialog \.planner-course-form-grid/);
  assert.match(css,/@media\(max-height:760px\)/);
});
