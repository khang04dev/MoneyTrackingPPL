import { summarize } from './ledger.js';

/** Execute a semantically validated query. All amounts remain integer cents. */
export function evaluateQuery(query, transactions) {
  if (query.intent === 'comparison') {
    const periods = query.months.map((month) => {
      const entries = transactions.filter((entry) => entry.type === 'expense' && entry.date.startsWith(month));
      return { month, entries, total: entries.reduce((sum, entry) => sum + entry.amountCents, 0) };
    });
    return { intent: 'comparison', periods, difference: periods[0].total - periods[1].total };
  }

  const savings = query.intent === 'savings';
  const entries = transactions.filter((entry) =>
    entry.date.startsWith(query.prefix) &&
    (savings || entry.type === 'expense') &&
    (!query.category || entry.category === query.category),
  );
  const summary = summarize(entries);
  const topAmount = summary.ranked[0]?.[1].amount;
  const topCategories = query.intent === 'topSpending'
    ? summary.ranked.filter(([, category]) => category.amount === topAmount).map(([name]) => name)
    : [];
  return { ...query, entries, summary, topCategories };
}
