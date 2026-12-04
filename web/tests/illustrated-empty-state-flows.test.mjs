import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=path=>readFileSync(new URL(`../${path}`,import.meta.url),'utf8');
const page=read('app/page.tsx');
const course=read('components/course-planner.tsx');
const studyResources=read('components/study-resource-panel.tsx');
const tasks=read('components/tasks-planner.tsx');
const resources=read('components/resources-view.tsx');
const menu=read('components/course-actions-menu.tsx');
const css=read('app/globals.css');

test('Home illustrations appear only for empty course/day projections, without altering live task rows',()=>{
  assert.match(page,/studyGroups\.length\?<\>/);
  assert.match(page,/<IllustratedEmptyState compact scene="empty-activities" title="Your day is clear"/);
  assert.match(page,/filteredPriorities\.length\?<div className="home-priority-list"/);
  assert.match(page,/priorityFilter==='all'\?<IllustratedEmptyState compact scene="empty-activities"/);
  assert.match(page,/onAction=\{\(\)=>\{setTaskForm\(true\);setTab\('tasks'\);\}\}/);
});

test('Study shows the welcome illustration and the semester action before the first semester exists',()=>{
  assert.match(course,/!semester \? <div className="planner-empty-main"><IllustratedEmptyState scene="welcome"[^>]+actionLabel="Add semester" onAction=\{\(\)=>editSemester\(\)\}/);
  assert.match(course,/semesterOptions\.length>0&&<aside className="planner-rail planner-study-rail"/);
  assert.match(course,/: !selected \? showArchived\?<div/);
  assert.match(course,/workspaceTab==='course-library'/);
  assert.match(studyResources,/resources\.length > 0 \? <>/);
  assert.match(studyResources,/title=\{week === undefined \? 'Your academic library starts here\.' : 'Add material for this week\.'\}/);
  assert.match(studyResources,/actionLabel=\{linkLabel\} onAction=\{onLink\}/);
});

test('Calendar and Tasks illustrations are conditional and only expose existing add-task flow',()=>{
  assert.match(tasks,/const selectedDayIsEmpty=!scheduled\.length&&!due\.length&&!dayExams\.length/);
  assert.match(tasks,/selectedDayIsEmpty\?<IllustratedEmptyState compact scene="calendar-empty"/);
  assert.match(tasks,/currentPriorities\.map\(i=>showRow/);
  assert.match(tasks,/!hasTaskResults\?<IllustratedEmptyState centered scene=\{caughtUp\?'tasks-complete':'tasks-empty'/);
  assert.match(tasks,/item\.done&&item\.completed_at!=null&&dateKey\(new Date\(item\.completed_at\*1000\)\)===today&&belongsToToday/);
  assert.match(tasks,/onAction=\{\(\)=>selectionHasHiddenEvents\?setSelectedCourse\('all'\):startCreate\(selectedDay\)\}/);
});

test('Resources illustration does not incorrectly describe filtered or populated index as empty',()=>{
  assert.match(page,/driveStatusState==='ready'&&!drive\.connected&&<Card className="resources-index-card">/);
  assert.match(page,/discoveryLoading\?<div className="resources-discovery-loading" role="status"/);
  assert.match(page,/indexedVisible\.length>0\?<><div className="resources-index-rows"/);
  assert.match(page,/driveIndex\.length===0\?<IllustratedEmptyState centered scene="empty-drive"/);
  assert.match(page,/<IllustratedEmptyState centered scene="empty-search" title=\{indexSearch\.trim\(\)/);
  assert.match(resources,/total > 0 && \(query \|\| filter\)[\s\S]+?scene="empty-search"[\s\S]+?scene="empty-library"/);
});

test('course actions menu has three contextual actions, escape/outside dismiss, and accessible keyboard navigation',()=>{
  assert.match(page,/<CourseActionsMenu courseId=\{group\.course\.id\}/);
  assert.match(page,/onViewTasks=\{\(\)=>openCourse\(group\.course\.id,undefined,undefined,'tasks'\)\}/);
  assert.match(page,/onFocus=\{\(\)=>focusOnCourse\(group\.course\.id\)\}/);
  assert.match(page,/if\(!active&&!busy&&!focusBusyRef\.current\)void startFocus\(id,'',focusMode\)/);
  assert.match(page,/onLibrary=\{\(\)=>openCourse\(group\.course\.id,undefined,undefined,'course-library'\)\}/);
  assert.match(menu,/aria-haspopup="menu"/);
  assert.match(menu,/createPortal\(/);
  assert.match(menu,/document\.addEventListener\('pointerdown',dismiss\)/);
  assert.match(menu,/event\.key==='Escape'/);
  assert.match(menu,/ArrowDown','ArrowUp','Home','End'/);
  for(const action of ['View course tasks','Start focus session','Open course library'])assert.ok(menu.includes(action));
  assert.match(course,/if\(sectionJump\?\.courseId===selectedId\)setWorkspaceTab\(sectionJump\.section\)/);
});

test('illustrated cards and the course menu remain responsive',()=>{
  assert.match(css,/\.illustrated-empty\.is-compact/);
  assert.match(css,/\.home-course-menu\{position:fixed/);
  assert.match(css,/@media\(max-width:410px\)/);
});
