import {
  amountInCents, categoryInfo, displayDate, displayMonth, expenseCategories, incomeCategories,
  localDateKey, money, previousMonthKey, summarize, validDate,
} from './ledger.js';
import { expandSampleLedger } from './sample-ledger.js';

const $ = (id) => document.getElementById(id);
const periodSelect = $('period');
const modeSelect = $('ledger-mode');
const typeSelect = $('transaction-type');
const chatLog = $('chat-log');
const questionInput = $('question');
const matchesDialog = $('matches-dialog');
const transactionDialog = $('transaction-dialog');
const transactionForm = $('transaction-form');
const fields = transactionForm.elements;
const preferencesKey = 'pocket-ledger:mode';
const legacySampleKey = 'pocket-ledger:entries:sample';
const ledgerKey = (mode) => `pocket-ledger:entries:${mode === 'sample' ? 'sample-v2' : mode}`;
const modes = { sample: 'Sample ledger', personal: 'My ledger' };
const iconSprite = new URL('./icons.svg', import.meta.url);

function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function readTransactions(mode) {
  const saved = readStorage(ledgerKey(mode));
  if (Array.isArray(saved)) return saved;
  return mode === 'sample' ? expandSampleLedger(readStorage(legacySampleKey)) : [];
}

let mode = readStorage(preferencesKey) === 'personal' ? 'personal' : 'sample';
let transactions = readTransactions(mode);
let period = '';
let view = 'overview';
let editingId = null;
let noticeTimer;

function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  svg.classList.add('icon');
  svg.setAttribute('aria-hidden', 'true');
  use.setAttribute('href', `${iconSprite}#${name}`);
  svg.append(use);
  return svg;
}

document.querySelectorAll('[data-icon]').forEach((element) => element.append(icon(element.dataset.icon)));

function node(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function showNotice(message) {
  const notice = $('notice');
  notice.textContent = message;
  notice.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.hidden = true; }, 5500);
}

function syncPeriods(reselect = false) {
  const currentMonth = localDateKey().slice(0, 7);
  const recordedMonths = transactions.map(({ date }) => date.slice(0, 7));
  const months = [...new Set([currentMonth, ...recordedMonths])].sort().reverse();
  if (reselect || (period && !months.includes(period))) {
    period = mode === 'sample' && recordedMonths.length ? [...recordedMonths].sort().at(-1) : currentMonth;
  }
  periodSelect.replaceChildren(
    new Option('All dates', ''),
    ...months.map((month) => new Option(displayMonth(month), month)),
  );
  periodSelect.value = period;
}

function countLabel(count, singular, plural) {
  return `${count} ${count === 1 ? singular : plural}`;
}

function renderOverview() {
  const summary = summarize(transactions, period);
  $('income-total').textContent = money(summary.income);
  $('spending-total').textContent = money(summary.spending);
  $('savings-total').textContent = money(summary.savings);
  $('savings-total').classList.toggle('negative', summary.savings < 0);
  $('income-note').textContent = countLabel(summary.incomeCount, 'entry', 'entries');
  $('spending-note').textContent = countLabel(summary.expenseCount, 'expense', 'expenses');
  $('chart-total').textContent = money(summary.spending);
  $('breakdown-content').hidden = !summary.spending;
  $('breakdown-empty').hidden = !!summary.spending;
  const legend = $('legend');
  legend.replaceChildren();
  if (!summary.spending) return;

  const stops = [];
  let accumulated = 0;
  for (const [name, values] of summary.ranked) {
    const { color } = categoryInfo(name);
    const start = accumulated / summary.spending * 100;
    accumulated += values.amount;
    const end = accumulated / summary.spending * 100;
    stops.push(`${color} ${start}% ${end}%`);
    const item = node('li');
    const dot = node('span', 'legend-dot');
    dot.style.background = color;
    item.append(dot, node('span', '', name), node('span', 'legend-amount', money(values.amount)));
    legend.append(item);
  }
  $('donut').style.background = `conic-gradient(${stops.join(', ')})`;
}

function latestFirst(entries) {
  return [...entries].reverse().sort((a, b) => b.date.localeCompare(a.date));
}

function transactionRow(entry, { editable = false, shortDate = false } = {}) {
  const row = node('tr');
  const nameCell = node('td');
  const name = node(editable ? 'button' : 'span', 'transaction-label');
  if (editable) {
    name.type = 'button';
    name.title = `Edit ${entry.description}`;
    name.dataset.entryId = entry.id;
  }
  const mark = node('span', `row-icon ${entry.type}`);
  mark.append(icon(categoryInfo(entry.category).icon));
  const label = node('span', '', entry.description);
  label.append(node('span', 'mobile-category', entry.category));
  name.append(mark, label);
  nameCell.append(name);
  const amount = `${entry.type === 'income' ? '+' : '−'}${money(entry.amountCents)}`;
  row.append(nameCell, node('td', '', entry.category), node('td', '', displayDate(entry.date, shortDate)),
    node('td', `transaction-amount ${entry.type}`, amount));
  return row;
}

function renderTransactions() {
  const overview = view === 'overview';
  const type = overview ? 'all' : typeSelect.value;
  const rows = latestFirst(transactions.filter(
    (entry) => entry.date.startsWith(period) && (type === 'all' || type === entry.type),
  ));
  $('transactions-description').textContent = overview ? 'Your latest income and expenses.' :
    countLabel(rows.length, 'matching transaction', 'matching transactions');
  $('transactions-empty').textContent = type === 'all' ? 'No transactions in this period.' :
    `No ${type === 'income' ? 'income entries' : 'expenses'} in this period.`;
  $('transactions-empty').hidden = !!rows.length;
  const body = $('transaction-rows');
  body.replaceChildren();
  const visibleRows = overview ? rows.slice(0, 5) : rows;
  for (const entry of visibleRows) {
    body.append(transactionRow(entry, { editable: true, shortDate: !!period }));
  }
}

function showMatches(groups) {
  const table = $('matches-table');
  for (const body of [...table.tBodies]) body.remove();
  let entryCount = 0;
  for (const { label, entries } of groups) {
    entryCount += entries.length;
    const body = table.createTBody();
    const heading = node('th', '', label);
    heading.scope = 'rowgroup';
    heading.colSpan = 4;
    const headingRow = node('tr', 'match-group');
    headingRow.append(heading);
    body.append(headingRow);
    if (!entries.length) {
      const blank = node('td', 'match-empty', 'No expenses recorded.');
      blank.colSpan = 4;
      body.insertRow().append(blank);
    }
    for (const entry of latestFirst(entries)) body.append(transactionRow(entry));
  }
  $('matches-count').textContent = countLabel(entryCount, 'transaction used in this answer', 'transactions used in this answer');
  matchesDialog.showModal();
}

function renderChatContext() {
  const expense = [...transactions].reverse().find((entry) => entry.type === 'expense' && entry.date.startsWith(period));
  const dailyPrompt = expense ? `How much did I spend on ${displayDate(expense.date, true)}?` : 'How much did I spend today?';
  const month = period || localDateKey().slice(0, 7);
  const previousMonth = previousMonthKey(month);
  const prompts = [dailyPrompt, 'How much did I save?', 'What did I spend the most on?'];
  if (validDate(`${previousMonth}-01`)) {
    prompts.push(`Compare ${displayMonth(month)} to ${displayMonth(previousMonth)}`);
  }
  const buttons = prompts.map((prompt) => {
    const button = node('button', 'prompt', prompt);
    button.type = 'button';
    button.dataset.question = expense && prompt === dailyPrompt ? `How much did I spend on ${expense.date}?` : prompt;
    return button;
  });
  $('chat-examples').replaceChildren(...buttons);
  $('chat-note').textContent = period
    ? `Spending totals default to ${displayMonth(period)}. Savings and top categories default to all dates.`
    : 'Questions without a date use all dates.';
}

function render() {
  if (view === 'overview') renderOverview();
  renderTransactions();
  renderChatContext();
}

function updateView() {
  view = location.hash === '#transactions' ? 'transactions' :
    location.hash === '#overview' || !location.hash ? 'overview' : view;
  const overview = view === 'overview';
  $('page-title').textContent = overview ? 'Overview' : 'Transactions';
  $('page-description').textContent = overview ? 'See what came in, what went out, and what you kept.' :
    'Review or edit the entries in your ledger.';
  $('metrics').hidden = !overview;
  $('breakdown').hidden = !overview;
  $('view-all').hidden = !overview;
  $('filter-wrap').hidden = overview;
  $('transactions-heading').textContent = overview ? 'Recent transactions' : 'All transactions';
  document.querySelectorAll('[data-view]').forEach((link) => {
    if (link.dataset.view === view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  render();
}

function renderChatMessage(message, { text, detail, matches }) {
  message.replaceChildren(node('p', '', text));
  if (detail) message.append(node('p', 'message-detail', detail));
  if (matches?.some(({ entries }) => entries.length)) {
    const button = node('button', 'button secondary match-button', 'View matching transactions');
    button.type = 'button';
    button.setAttribute('aria-haspopup', 'dialog');
    button.addEventListener('click', () => showMatches(matches));
    message.append(button);
  }
}

function appendChatMessage(kind, answer) {
  const message = node('div', `chat-message ${kind}-message`);
  renderChatMessage(message, answer);
  chatLog.append(message);
  return message;
}

async function askQuestion(question) {
  const input = question.trim();
  if (!input) return;

  const entries = transactions;
  const selectedMonth = period;
  const askedAt = new Date();
  appendChatMessage('user', { text: input });
  const reply = appendChatMessage('assistant', { text: 'Checking your transactions…' });
  questionInput.value = '';
  chatLog.scrollTop = chatLog.scrollHeight;

  let answer;
  try {
    const { answerQuestion } = await import('./chat.js');
    answer = answerQuestion(input, entries, selectedMonth, askedAt);
  } catch (error) {
    console.error('Ledger chat failed to answer.', error);
    answer = { text: 'I couldn’t answer that question. Refresh the page and try again.' };
  }

  // A ledger switch clears the chat, including any answers that are still loading.
  if (reply.isConnected) {
    renderChatMessage(reply, answer);
    chatLog.scrollTop = chatLog.scrollHeight;
  }
}

function resetChat() {
  chatLog.replaceChildren();
  appendChatMessage('assistant', {
    text: `You’re using ${mode === 'personal' ? 'your personal ledger' : 'the sample ledger'}. Ask about spending, savings, or how two months compare.`,
  });
  questionInput.value = '';
}

function updateFormCategories(selected) {
  const categories = fields.type.value === 'income' ? incomeCategories : expenseCategories;
  fields.category.replaceChildren(...categories.map(({ name }) => new Option(name, name)));
  if (selected) fields.category.value = selected;
}

function openTransaction(entry) {
  transactionForm.reset();
  $('transaction-error').hidden = true;
  editingId = entry?.id ?? null;
  $('delete-transaction').hidden = !entry;
  $('dialog-title').textContent = entry ? 'Edit transaction' : 'Add transaction';
  $('dialog-ledger').textContent = modes[mode];
  const today = localDateKey();
  fields.date.value = entry?.date ?? (period && !today.startsWith(period) ? `${period}-01` : today);
  fields.type.value = entry?.type ?? 'expense';
  fields.description.value = entry?.description ?? '';
  fields.amount.value = entry ? (entry.amountCents / 100).toFixed(2) : '';
  updateFormCategories(entry?.category);
  transactionDialog.showModal();
}

function showFormError(message) {
  $('transaction-error').textContent = message;
  $('transaction-error').hidden = false;
}

function commitTransactions(next, message, date) {
  try {
    localStorage.setItem(ledgerKey(mode), JSON.stringify(next));
  } catch {
    showFormError('The browser couldn’t save your changes. Check that local storage is available and try again.');
    return;
  }
  transactions = next;
  if (date && period) period = date.slice(0, 7);
  if (date && typeSelect.value !== 'all') typeSelect.value = 'all';
  transactionDialog.close();
  syncPeriods();
  render();
  showNotice(message);
}

transactionForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const entry = {
    id: editingId ?? crypto.randomUUID(),
    date: fields.date.value,
    description: fields.description.value.trim(),
    category: fields.category.value,
    type: fields.type.value,
    amountCents: amountInCents(fields.amount.value),
  };
  if (!entry.description || !entry.amountCents || !validDate(entry.date)) {
    showFormError('Enter a description, a valid date, and a positive amount with up to two decimal places.');
    return;
  }
  const latest = readTransactions(mode);
  if (editingId && !latest.some(({ id }) => id === editingId)) {
    showFormError('This transaction was removed in another tab. Close the form to refresh your view.');
    return;
  }
  const next = editingId ? latest.map((previous) => previous.id === editingId ? entry : previous) : [...latest, entry];
  commitTransactions(next, editingId ? 'Transaction updated.' : 'Transaction added.', entry.date);
});

$('delete-transaction').addEventListener('click', () => {
  if (window.confirm('Delete this transaction?')) {
    commitTransactions(readTransactions(mode).filter(({ id }) => id !== editingId), 'Transaction deleted.');
  }
});
$('add-transaction').addEventListener('click', () => openTransaction());
$('close-dialog').addEventListener('click', () => transactionDialog.close());
$('cancel-dialog').addEventListener('click', () => transactionDialog.close());
fields.type.addEventListener('change', () => updateFormCategories());
$('transaction-rows').addEventListener('click', (event) => {
  const button = event.target.closest('[data-entry-id]');
  if (!button) return;
  const entry = transactions.find(({ id }) => id === button.dataset.entryId);
  if (entry) openTransaction(entry);
});
$('chat-form').addEventListener('submit', (event) => {
  event.preventDefault();
  askQuestion(questionInput.value);
  questionInput.focus();
});
$('chat-examples').addEventListener('click', (event) => {
  const button = event.target.closest('[data-question]');
  if (button) askQuestion(button.dataset.question);
});
periodSelect.addEventListener('change', () => {
  period = periodSelect.value;
  render();
});
typeSelect.addEventListener('change', renderTransactions);
modeSelect.addEventListener('change', () => {
  mode = modeSelect.value;
  try {
    localStorage.setItem(preferencesKey, JSON.stringify(mode));
  } catch {
    showNotice('This browser couldn’t remember your ledger selection.');
  }
  transactions = readTransactions(mode);
  typeSelect.value = 'all';
  syncPeriods(true);
  resetChat();
  render();
});
window.addEventListener('hashchange', updateView);
window.addEventListener('storage', (event) => {
  if (event.key === ledgerKey(mode) || event.key === null || (mode === 'sample' && event.key === legacySampleKey)) {
    transactions = readTransactions(mode);
    syncPeriods();
    render();
  }
});

modeSelect.value = mode;
syncPeriods(true);
updateView();
