// Run with Node 24+ using node --test tests/quizAnswers.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import { getQuizIssue, hasValidChoices, isCorrectAnswer } from '../src/quizAnswers.ts';

test('a choice must match the actual selection', () => {
  const item = { type: 'multipleChoice', answer: 'New York' };
  assert.equal(isCorrectAnswer(item, 'New York'), true);
  assert.equal(isCorrectAnswer(item, 'New  York'), false);
  assert.equal(isCorrectAnswer(item, 'London'), false);
  assert.equal(isCorrectAnswer(item, ''), false);
});

test('identification accepts equivalent keyboard input without dropping accents', () => {
  const item = { type: 'identification', answer: 'Café au lait' };
  assert.equal(isCorrectAnswer(item, '  CAFE\u0301   AU LAIT  '), true);
  assert.equal(isCorrectAnswer(item, 'Cafe au lait'), false);
  assert.equal(isCorrectAnswer(item, '   '), false);
});

test('ambiguous choices cannot get past the editor or the quiz player', () => {
  const choices = ['New York', 'London', 'Paris'];
  for (const label of ['new york', 'New  York', 'New\u00a0York', ' ', 'New York']) {
    assert.equal(hasValidChoices([...choices, label], 'New York'), false);
  }
  assert.equal(hasValidChoices(['Café', 'Cafe\u0301'], 'Café'), false);
  assert.equal(hasValidChoices([...choices, 'Rome'], 'Tokyo'), false);
  assert.equal(hasValidChoices([...choices, 'Rome'], 'Rome'), true);
  assert.equal(hasValidChoices(['Yes', 'No'], 'No'), true);
  assert.equal(hasValidChoices(['Yes'], 'Yes'), false);
});

test('a saved quiz points to the first question that needs editing', () => {
  const card = { type: 'identification', question: 'Capital of France?', answer: 'Paris' };
  const choice = { ...card, type: 'multipleChoice', choices: ['Paris', 'PARIS'] };
  assert.match(getQuizIssue([card, choice]), /Question 2/);
  assert.match(getQuizIssue([{ ...card, answer: ' ' }]), /Question 1/);
  assert.match(getQuizIssue([]), /no questions/);
  assert.equal(getQuizIssue([card, { ...choice, choices: ['Paris', 'Bern'] }]), '');
});
