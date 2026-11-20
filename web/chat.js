import antlr4 from 'antlr4';
import MoneyChatLexer from './generated/MoneyChatLexer.js';
import MoneyChatParser from './generated/MoneyChatParser.js';
import { dateKey, displayDate, displayMonth, localDateKey, money, monthKey, summarize, validDate } from './ledger.js';

const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const categoryAliases = new Map([
  ['housing', 'Housing'], ['rent', 'Housing'],
  ['food', 'Food & drink'], ['food & drink', 'Food & drink'], ['food and drink', 'Food & drink'],
  ['groceries', 'Food & drink'], ['dining', 'Food & drink'],
  ['transport', 'Transport'], ['transportation', 'Transport'],
  ['shopping', 'Shopping'], ['bills', 'Bills'], ['utilities', 'Bills'],
  ['entertainment', 'Entertainment'], ['health', 'Health'], ['healthcare', 'Health'], ['other', 'Other'],
]);

function readPeriod(context, selectedMonth, today) {
  if (!context) return selectedMonth;
  const current = localDateKey(today);
  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const relative = context.relative();
  if (relative) {
    switch (relative.getText().toLowerCase()) {
      case 'alltime': return '';
      case 'today': return current;
      case 'yesterday': {
        const date = new Date(`${current}T00:00:00Z`);
        date.setUTCDate(date.getUTCDate() - 1);
        return date.toISOString().slice(0, 10);
      }
      case 'thismonth': return monthKey(year, month);
      case 'lastmonth': return month === 1 ? monthKey(year - 1, 12) : monthKey(year, month - 1);
      case 'thisyear': return String(year);
      case 'lastyear': return String(year - 1);
    }
  }

  const named = context.namedDate();
  if (named) {
    const namedMonth = months.indexOf(named.MONTH().getText().slice(0, 3).toLowerCase()) + 1;
    const namedYear = Number(named.YEAR()?.getText() ?? (selectedMonth.slice(0, 4) || year));
    const namedDay = named.DAY()?.getText();
    return namedDay ? dateKey(namedYear, namedMonth, Number(namedDay)) : monthKey(namedYear, namedMonth);
  }
  const numeric = context.ISO_DATE() ?? context.ISO_MONTH();
  if (!numeric) return context.YEAR().getText();

  const [inputYear, inputMonth, inputDay] = numeric.getText().split('-').map(Number);
  return inputDay === undefined
    ? monthKey(inputYear, inputMonth)
    : dateKey(inputYear, inputMonth, inputDay);
}

export function parseQuestion(input, selectedMonth = '', today = new Date()) {
  const normalized = input.trim().toLowerCase().replace(/\s+/g, ' ').replace(/\bwhat['’]s\b/g, 'what is');
  const lexer = new MoneyChatLexer(new antlr4.InputStream(normalized));
  const parser = new MoneyChatParser(new antlr4.CommonTokenStream(lexer));
  let invalid = false;
  const errors = new class extends antlr4.error.ErrorListener {
    syntaxError() { invalid = true; }
  }();
  lexer.removeErrorListeners();
  parser.removeErrorListeners();
  lexer.addErrorListener(errors);
  parser.addErrorListener(errors);
  const tree = parser.question();
  if (invalid) return { error: 'I couldn’t read that question. Try one of the examples below, or use a full date such as 2026-11-13.' };

  const spending = tree.spending();
  const savings = tree.savings();
  const query = spending ?? savings ?? tree.topSpending();
  const prefix = readPeriod(query.period(), selectedMonth, today);
  if (prefix && !validDate(
    prefix.length === 4 ? `${prefix}-01-01` : prefix.length === 7 ? `${prefix}-01` : prefix,
  )) {
    return { error: 'That date isn’t on the calendar. Try a date such as 2026-11-13.' };
  }
  const category = spending?.categoryFilter()?.CATEGORY().getText().toLowerCase();
  return {
    intent: spending ? 'spending' : savings ? 'savings' : 'topSpending',
    prefix,
    category: categoryAliases.get(category),
  };
}

function describePeriod(prefix) {
  if (!prefix) return 'across all dates';
  if (prefix.length === 4) return `in ${prefix}`;
  if (prefix.length === 7) return `in ${displayMonth(prefix)}`;
  return `on ${displayDate(prefix)}`;
}

function joinedCategories(names) {
  if (names.length < 2) return names[0];
  return new Intl.ListFormat('en-US', { style: 'long', type: 'conjunction' }).format(names);
}

export function answerQuestion(input, transactions, selectedMonth = '', today = new Date()) {
  const query = parseQuestion(input, selectedMonth, today);
  if (query.error) return { text: query.error };
  const period = describePeriod(query.prefix);
  const summary = summarize(transactions, query.prefix);
  if (query.intent === 'savings') {
    if (!summary.incomeCount && !summary.expenseCount) {
      return { text: `There are no transactions ${period}. Your recorded net savings are ${money(0)}.` };
    }
    return {
      text: `Your net savings ${period} were ${money(summary.savings)}.`,
      detail: `${money(summary.income)} income minus ${money(summary.spending)} in expenses.`,
    };
  }
  if (query.intent === 'topSpending') {
    if (!summary.ranked.length) return { text: `There are no expenses ${period}.` };
    const [, top] = summary.ranked[0];
    const names = summary.ranked.filter(([, category]) => category.amount === top.amount).map(([name]) => name);
    const label = joinedCategories(names);
    const share = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 1 })
      .format(top.amount / summary.spending);
    return names.length === 1 ? {
      text: `${label} was your highest spending category ${period} at ${money(top.amount)}.`,
      detail: `That’s ${share} of your total spending for the period.`,
    } : {
      text: `${label} tied for highest spending ${period} at ${money(top.amount)} each.`,
      detail: `Each accounted for ${share} of your total spending for the period.`,
    };
  }

  const amounts = query.category
    ? summary.byCategory.get(query.category) ?? { amount: 0, count: 0 }
    : { amount: summary.spending, count: summary.expenseCount };
  const categoryName = query.category ? ` on ${query.category.toLowerCase()}` : '';
  return {
    text: `You spent ${money(amounts.amount)}${categoryName} ${period}.`,
    detail: amounts.count ? `From ${amounts.count} expense ${amounts.count === 1 ? 'entry' : 'entries'}.` :
      `There are no matching expenses for that period.`,
  };
}
