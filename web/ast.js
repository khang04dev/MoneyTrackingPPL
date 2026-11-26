/**
 * AST nodes are plain data, independent of ANTLR and the active ledger.
 * Query types: SpendingQuery, SavingsQuery, TopSpendingQuery, ComparisonQuery.
 * Period types: RelativePeriod, NamedPeriod, DatePeriod, MonthPeriod, YearPeriod.
 * A missing period/year/day is null. Relative values retain the grammar spelling
 * (e.g. "lastmonth"); semantic analysis supplies dates, defaults, and aliases.
 */
function buildPeriod(context) {
  const relative = context.relative();
  if (relative) return { type: 'RelativePeriod', value: relative.getText() };

  const named = context.namedDate();
  if (named) {
    return {
      type: 'NamedPeriod',
      month: named.MONTH().getText(),
      year: named.YEAR() ? Number(named.YEAR().getText()) : null,
      day: named.DAY() ? Number(named.DAY().getText()) : null,
    };
  }

  const numeric = context.ISO_DATE() ?? context.ISO_MONTH();
  if (!numeric) return { type: 'YearPeriod', year: Number(context.YEAR().getText()) };
  const [year, month, day] = numeric.getText().split('-').map(Number);
  return day === undefined
    ? { type: 'MonthPeriod', year, month }
    : { type: 'DatePeriod', year, month, day };
}

/** Build an unresolved AST from a successfully parsed question. */
export function buildAst(tree) {
  const comparison = tree.comparison();
  if (comparison) {
    return { type: 'ComparisonQuery', periods: comparison.period().map(buildPeriod) };
  }

  const spending = tree.spending();
  const savings = tree.savings();
  const query = spending ?? savings ?? tree.topSpending();
  const ast = {
    type: spending ? 'SpendingQuery' : savings ? 'SavingsQuery' : 'TopSpendingQuery',
    period: query.period() ? buildPeriod(query.period()) : null,
  };
  if (spending) {
    const category = spending.categoryFilter()?.CATEGORY();
    ast.category = category ? { type: 'CategoryFilter', name: category.getText() } : null;
  }
  return ast;
}
