import assert from 'node:assert/strict';
import test from 'node:test';
import { matchesStudySearch } from '../lib/study-search.ts';

test('Study search ignores case and surrounding spaces across user-visible fields', () => {
  const fields = ['Lecture 10.pdf', 'Google Drive', 'Chapter 18', null, undefined];
  assert.equal(matchesStudySearch('  LECTURE 10  ', fields), true);
  assert.equal(matchesStudySearch('google drive', fields), true);
  assert.equal(matchesStudySearch('Chapter 18', fields), true);
  assert.equal(matchesStudySearch('Week 11', fields), false);
  assert.equal(matchesStudySearch('10.pdf Google', fields), false);
});

test('Empty Study search retains the current scope and tolerates missing metadata', () => {
  assert.equal(matchesStudySearch(' ', [null, undefined]), true);
  assert.equal(matchesStudySearch('notes', [null, undefined]), false);
});
