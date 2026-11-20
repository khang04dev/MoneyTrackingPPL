import assert from 'node:assert/strict';
import test from 'node:test';
import { answerQuestion, parseQuestion } from '../web/chat.js';
import { amountInCents, summarize } from '../web/ledger.js';
import sample from '../web/sample-transactions.json' with { type: 'json' };

const today = new Date(2026, 10, 20, 12);
const ask = (question, month = '2026-11', entries = sample) => answerQuestion(question, entries, month, today);

test('ANTLR grammar accepts the user’s three question patterns', () => {
  const time = [
    ['How much I spend on Nov 13?', '2026-11-13'],
    ['TOTAL SPENDING IN SEPTEMBER 2026.', '2026-09'],
    ['How much did I spend in 2025?', '2025'],
    ['How much did I spend on 13th Nov 2026?', '2026-11-13'],
    ['How much did I spend on Nov 13, 2026?', '2026-11-13'],
    ['How much did I spend in 2026-10?', '2026-10'],
    ['How much did I spend yesterday?', '2026-11-19'],
    ['How much did I spend last month?', '2026-10'],
    ['How much did I spend this year?', '2026'],
  ];
  for (const [question, prefix] of time) {
    assert.deepEqual(parseQuestion(question, '2026-11', today), { intent: 'spending', prefix, category: undefined });
  }
  assert.equal(parseQuestion('How much money I saving?', '2026-11', today).intent, 'savings');
  assert.equal(parseQuestion('What the highest spending on for?', '2026-11', today).intent, 'topSpending');
  assert.equal(parseQuestion('What’s my highest spending category?', '2026-11', today).intent, 'topSpending');
  assert.equal(parseQuestion('What did I spend the most on last year?', '2026-11', today).prefix, '2025');
});

test('spending uses one day, a month, a year, and a category', () => {
  assert.equal(ask('How much did I spend on 2026-11-13?').text, 'You spent $180.85 on Nov 13, 2026.');
  assert.equal(ask('How much did I spend in October 2026?').text, 'You spent $1,415.75 in October 2026.');
  assert.equal(ask('How much did I spend in 2025?').text, 'You spent $1,404.95 in 2025.');
  assert.equal(ask('How much did I spend in November on food & drink?').text,
    'You spent $375.20 on food & drink in November 2026.');
  assert.equal(ask('Total spending on groceries in 2026-11').text,
    'You spent $375.20 on food & drink in November 2026.');
});

test('numeric dates and months accept single-digit components', () => {
  const november9 = ask('How much did I spend on 2026-11-9?');
  assert.equal(november9.text, 'You spent $81.70 on Nov 9, 2026.');
  assert.deepEqual(november9, ask('How much did I spend on 2026-11-09?'));
  assert.equal(parseQuestion('Spending on 2026-9-7').prefix, '2026-09-07');
  assert.equal(ask('Spending in 2026-9').text, 'You spent $1,422.30 in September 2026.');
  assert.equal(parseQuestion('Spending on 2024-2-29').prefix, '2024-02-29');
  assert.match(ask('Spending on 2026-2-29').text, /isn’t on the calendar/);
});

test('savings and category ranking use the dashboard’s default period', () => {
  assert.equal(ask('How much did I save?').text, 'Your net savings in November 2026 were $2,589.55.');
  assert.equal(ask('What did I spend the most on?').text,
    'Housing was your highest spending category in November 2026 at $900.00.');
  assert.match(ask('What is my net savings?', '').text, /across all dates/);
});

test('empty dates, negative savings, and ties have distinct answers', () => {
  assert.match(ask('What did I spend the most on in 2020?').text, /no expenses/);
  assert.match(ask('Savings this month', '2026-11', []).text, /no transactions/);
  const tied = [
    { date: '2026-11-20', category: 'Bills', type: 'expense', amountCents: 1005 },
    { date: '2026-11-20', category: 'Transport', type: 'expense', amountCents: 1005 },
  ];
  assert.match(ask('What did I spend the most on?', '2026-11', tied).text, /Bills and Transport tied/);
  assert.match(ask('Savings', '2026-11', tied).text, /-\$20\.10/);
});

test('invalid dates and extra text never produce financial totals', () => {
  assert.match(ask('How much did I spend on February 29, 2026?').text, /isn’t on the calendar/);
  assert.match(ask('How much did I spend in 2026-13?').text, /isn’t on the calendar/);
  assert.match(ask('Savings???').text, /couldn’t read/);
  assert.match(ask('What is the weather?').text, /couldn’t read/);
  assert.match(ask('Spending 2026-11 $').text, /couldn’t read/);
  assert.equal(parseQuestion('Spending on 2024-02-29', '', today).prefix, '2024-02-29');
});

test('the ledger accumulates exact cents', () => {
  assert.equal(amountInCents('1234.5'), 123450);
  assert.equal(amountInCents('0.01'), 1);
  assert.equal(amountInCents('1.005'), 0);
  assert.equal(amountInCents('-10'), 0);
  const result = summarize([
    { date: '2026-11-01', amountCents: 30, type: 'income', category: 'Salary' },
    { date: '2026-11-02', amountCents: 10, type: 'expense', category: 'Bills' },
    { date: '2026-11-03', amountCents: 20, type: 'expense', category: 'Bills' },
    { date: '2026-10-02', amountCents: 1, type: 'expense', category: 'Bills' },
  ], '2026-11');
  assert.equal(result.savings, 0);
  assert.deepEqual(result.ranked, [['Bills', { amount: 30, count: 2 }]]);
});
