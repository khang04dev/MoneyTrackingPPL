export const expenseCategories = [
  { name: 'Housing', color: '#6459e8', icon: 'house' },
  { name: 'Food & drink', color: '#f39a78', icon: 'coffee' },
  { name: 'Shopping', color: '#af83e8', icon: 'shopping-bag' },
  { name: 'Transport', color: '#55bda6', icon: 'car-front' },
  { name: 'Bills', color: '#efbb5c', icon: 'zap' },
  { name: 'Entertainment', color: '#629be7', icon: 'sparkles' },
  { name: 'Health', color: '#d66a9e', icon: 'plus' },
  { name: 'Other', color: '#a1a9bf', icon: 'receipt-text' },
];

export const incomeCategories = [
  { name: 'Salary', color: '#15846a', icon: 'wallet' },
  { name: 'Freelance', color: '#15846a', icon: 'wallet' },
  { name: 'Other income', color: '#15846a', icon: 'wallet' },
];

const categories = [...expenseCategories, ...incomeCategories];
const categoryByName = new Map(categories.map((category) => [category.name, category]));
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const fullDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
const shortDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const monthYear = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export const money = (cents) => currency.format(cents / 100);
const utcDate = (iso) => new Date(`${iso}T00:00:00Z`);
export const displayDate = (iso, short = false) => (short ? shortDate : fullDate).format(utcDate(iso));
export const displayMonth = (isoMonth) => monthYear.format(utcDate(`${isoMonth}-01`));
export const categoryInfo = (name) => categoryByName.get(name) ?? categoryByName.get('Other');

const pad = (number, width = 2) => String(number).padStart(width, '0');
export const monthKey = (year, month) => `${pad(year, 4)}-${pad(month)}`;
export const dateKey = (year, month, day) => `${monthKey(year, month)}-${pad(day)}`;
export const localDateKey = (date = new Date()) =>
  dateKey(date.getFullYear(), date.getMonth() + 1, date.getDate());

export function previousMonthKey(isoMonth) {
  const [year, month] = isoMonth.split('-').map(Number);
  return month === 1 ? monthKey(year - 1, 12) : monthKey(year, month - 1);
}

export function validDate(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || iso.startsWith('0000-')) return false;
  const date = utcDate(iso);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === iso;
}

export function amountInCents(amount) {
  const match = amount.trim().match(/^(\d{1,7})(?:\.(\d{1,2}))?$/);
  return match ? Number(match[1]) * 100 + Number((match[2] || '').padEnd(2, '0')) : 0;
}

export function summarize(transactions, prefix = '') {
  let income = 0;
  let spending = 0;
  let expenseCount = 0;
  let incomeCount = 0;
  const byCategory = new Map();
  for (const entry of transactions) {
    if (!entry.date.startsWith(prefix)) continue;
    if (entry.type === 'income') {
      income += entry.amountCents;
      incomeCount += 1;
    } else {
      spending += entry.amountCents;
      expenseCount += 1;
      const category = byCategory.get(entry.category) ?? { amount: 0, count: 0 };
      category.amount += entry.amountCents;
      category.count += 1;
      byCategory.set(entry.category, category);
    }
  }
  const ranked = [...byCategory.entries()].sort(
    ([firstName, first], [secondName, second]) =>
      second.amount - first.amount || firstName.localeCompare(secondName),
  );
  return { income, spending, savings: income - spending, incomeCount, expenseCount, byCategory, ranked };
}
