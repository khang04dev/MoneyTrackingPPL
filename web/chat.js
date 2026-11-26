import { displayDate, displayMonth, money } from './ledger.js';
import { parseSyntax } from './parser.js';
import { buildAst } from './ast.js';
import { analyzeQuery } from './semantic.js';
import { evaluateQuery } from './evaluator.js';

// Keep the existing public API while making each language stage explicit.
export function parseQuestion(input, selectedMonth = '', today = new Date()) {
  const syntax = parseSyntax(input);
  if (syntax.error) return syntax;
  return analyzeQuery(buildAst(syntax.tree), selectedMonth, today);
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

function formatComparison(result) {
  const matches = result.periods.map(({ month, entries }) => ({
    label: displayMonth(month),
    entries,
  }));
  const [first, second] = matches;
  const { difference } = result;
  if (!first.entries.length && !second.entries.length) {
    return { text: `No expenses were recorded in ${first.label} or ${second.label}.` };
  }
  const detail = matches.map(({ label, entries }, index) =>
    `${label}: ${money(result.periods[index].total)}${entries.length ? '' : ' (no expenses recorded)'}`).join(' · ');
  const direction = difference > 0 ? 'more' : 'less';
  return {
    text: difference
      ? `You spent ${money(Math.abs(difference))} ${direction} in ${first.label} than in ${second.label}.`
      : `You spent the same amount in ${first.label} and ${second.label}.`,
    detail,
    matches,
  };
}

export function answerQuestion(input, transactions, selectedMonth = '', today = new Date()) {
  const query = parseQuestion(input, selectedMonth, today);
  if (query.error) return { text: query.error };
  const result = evaluateQuery(query, transactions);
  if (result.intent === 'comparison') return formatComparison(result);

  const period = describePeriod(query.prefix);
  const savings = query.intent === 'savings';
  const { entries, summary } = result;
  const matches = [{ label: `${savings ? 'Income and expenses' : 'Expenses'} ${period}`, entries }];
  if (savings) {
    if (!summary.incomeCount && !summary.expenseCount) {
      return { text: `There are no transactions ${period}. Your recorded net savings are ${money(0)}.` };
    }
    return {
      text: `Your net savings ${period} were ${money(summary.savings)}.`,
      detail: `${money(summary.income)} income minus ${money(summary.spending)} in expenses.`,
      matches,
    };
  }
  if (query.intent === 'topSpending') {
    if (!summary.ranked.length) return { text: `There are no expenses ${period}.` };
    const [, top] = summary.ranked[0];
    const names = result.topCategories;
    const label = joinedCategories(names);
    const share = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 1 })
      .format(top.amount / summary.spending);
    return names.length === 1 ? {
      text: `${label} was your highest spending category ${period} at ${money(top.amount)}.`,
      detail: `That’s ${share} of your total spending for the period.`,
      matches,
    } : {
      text: `${label} tied for highest spending ${period} at ${money(top.amount)} each.`,
      detail: `Each accounted for ${share} of your total spending for the period.`,
      matches,
    };
  }

  const categoryName = query.category ? ` on ${query.category.toLowerCase()}` : '';
  return {
    text: `You spent ${money(summary.spending)}${categoryName} ${period}.`,
    detail: entries.length ? `From ${entries.length} expense ${entries.length === 1 ? 'entry' : 'entries'}.` :
      `There are no matching expenses for that period.`,
    matches,
  };
}
