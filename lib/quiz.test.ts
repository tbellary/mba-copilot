import { test } from 'node:test';
import assert from 'node:assert/strict';
import { awaitingQuizAnswers, chatHistory, quizRequest } from './quiz.ts';

const quiz = {
  role: 'assistant' as const,
  content: '1. What is a moat?',
  quiz: true,
  sources: [{ filename: 'strategy.pdf', text: 'A moat is a durable advantage.' }],
};

test('a quiz asks for five questions and holds the answers back', () => {
  assert.match(quizRequest(0), /exactly five/);
  assert.match(quizRequest(0), /Do not give the answers/);
});

test('different random numbers pick different angles', () => {
  assert.notEqual(quizRequest(0), quizRequest(0.99));
});

test('history sends the full quiz request, not the short label', () => {
  const history = chatHistory([{ role: 'user', content: 'Quiz me', sent: 'full request' }]);
  assert.deepEqual(history, [{ role: 'user', content: 'full request' }]);
});

test("history carries the quiz's passages, as a user turn", () => {
  const [material, questions] = chatHistory([quiz]);
  assert.equal(material.role, 'user');
  assert.match(material.content, /strategy\.pdf\]\nA moat is a durable advantage\./);
  assert.deepEqual(questions, { role: 'assistant', content: quiz.content });
});

test("other answers don't add their passages", () => {
  assert.equal(chatHistory([{ ...quiz, quiz: false }]).length, 1);
});

test('only the turn right after the questions answers a quiz', () => {
  assert.equal(awaitingQuizAnswers([quiz]), true);
  assert.equal(awaitingQuizAnswers([quiz, { role: 'user', content: '1. An advantage' }]), false);
  assert.equal(awaitingQuizAnswers([]), false);
});
