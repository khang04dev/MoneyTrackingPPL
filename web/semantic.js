import { dateKey, localDateKey, monthKey, previousMonthKey, validDate } from './ledger.js';

const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const categoryAliases = new Map([
  ['housing', 'Housing'], ['rent', 'Housing'],
  ['food', 'Food & drink'], ['food & drink', 'Food & drink'], ['food and drink', 'Food & drink'],
  ['groceries', 'Food & drink'], ['dining', 'Food & drink'],
  ['transport', 'Transport'], ['transportation', 'Transport'],
  ['shopping', 'Shopping'], ['bills', 'Bills'], ['utilities', 'Bills'],
  ['entertainment', 'Entertainment'], ['health', 'Health'], ['healthcare', 'Health'], ['other', 'Other'],
]);

function resolvePeriod(period, selectedMonth, today, yearHint) {
  const year = today.getFullYear();
  switch (period.type) {
    case 'RelativePeriod': {
      const current = localDateKey(today);
      switch (period.value) {
        case 'alltime': return '';
        case 'today': return current;
        case 'yesterday': {
          const date = new Date(`${current}T00:00:00Z`);
          date.setUTCDate(date.getUTCDate() - 1);
          return date.toISOString().slice(0, 10);
        }
        case 'thismonth': return monthKey(year, today.getMonth() + 1);
        case 'lastmonth': return previousMonthKey(current.slice(0, 7));
        case 'thisyear': return String(year);
        case 'lastyear': return String(year - 1);
        default: throw new TypeError(`Unknown relative period: ${period.value}`);
      }
    }
    case 'NamedPeriod': {
      const namedMonth = months.indexOf(period.month.slice(0, 3)) + 1;
      const namedYear = Number(period.year ?? yearHint ?? (selectedMonth.slice(0, 4) || year));
      return period.day === null
        ? monthKey(namedYear, namedMonth)
        : dateKey(namedYear, namedMonth, period.day);
    }
    case 'DatePeriod': return dateKey(period.year, period.month, period.day);
    case 'MonthPeriod': return monthKey(period.year, period.month);
    case 'YearPeriod': return String(period.year).padStart(4, '0');
    default: throw new TypeError(`Unknown period node: ${period.type}`);
  }
}

/** Resolve an AST into a validated executable query, or a semantic error. */
export function analyzeQuery(ast, selectedMonth = '', today = new Date()) {
  if (ast.type === 'ComparisonQuery') {
    // A stated year applies to an otherwise undated named month in the pair.
    const yearHint = ast.periods.find((period) =>
      (period.type === 'NamedPeriod' && period.year !== null) || period.type === 'MonthPeriod',
    )?.year;
    const months = ast.periods.map((period) => resolvePeriod(period, selectedMonth, today, yearHint));
    if (months.some((month) => month.length !== 7 || !validDate(`${month}-01`))) {
      return { error: 'Choose two calendar months to compare, such as November 2026 and October 2026.' };
    }
    if (months[0] === months[1]) return { error: 'Choose two different months to compare.' };
    return { intent: 'comparison', months };
  }

  const intents = { SpendingQuery: 'spending', SavingsQuery: 'savings', TopSpendingQuery: 'topSpending' };
  const intent = intents[ast.type];
  if (!intent) throw new TypeError(`Unknown query node: ${ast.type}`);
  const prefix = ast.period
    ? resolvePeriod(ast.period, selectedMonth, today)
    : intent === 'spending' ? selectedMonth : '';
  if (prefix && !validDate(
    prefix.length === 4 ? `${prefix}-01-01` : prefix.length === 7 ? `${prefix}-01` : prefix,
  )) {
    return { error: 'That date isn’t on the calendar. Try a date such as 2026-11-13.' };
  }
  const category = categoryAliases.get(ast.category?.name);
  if (ast.category && !category) return { error: 'That spending category isn’t supported.' };
  return { intent, prefix, category };
}
