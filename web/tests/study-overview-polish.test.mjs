import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const study=readFileSync(new URL('../components/course-planner.tsx',import.meta.url),'utf8');
const exam=readFileSync(new URL('../components/exam-prep.tsx',import.meta.url),'utf8');

test('Study only shows a completed week when it contains completed coursework', () => {
  assert.match(study,/weekCompletion===100&&progressWeekItems\.length>0&&<div className="planner-week-complete">/);
  assert.match(study,/weekNumber<selected\.week_count\?\(\)=>selectWeek\(weekNumber\+1\):undefined/);
  assert.match(study,/title="A fresh week"[\s\S]*?onAction=\{isReadOnly\?undefined:\(\)=>setGenerator/);
});

test('Exam aids remains a named disclosure with an explicit empty message', () => {
  assert.match(exam,/<details className="exam-hero-aids">\s*<summary>Exam aids<\/summary>/);
  assert.match(exam,/examAids\|\|'No exam aids added\./);
  assert.match(exam,/course\.exam_date\?'Edit exam details':'Set exam date'/);
});
