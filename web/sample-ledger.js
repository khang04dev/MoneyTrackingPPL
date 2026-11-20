import sampleTransactions from './sample-transactions.json' with { type: 'json' };

const additions = sampleTransactions.filter(({ id }) => id.startsWith('sample-v2-'));

export function expandSampleLedger(legacyEntries) {
  if (!Array.isArray(legacyEntries)) return sampleTransactions;

  // A missing original entry may have been deleted. Only add the new sample rows.
  const existingIds = new Set(legacyEntries.map(({ id }) => id));
  return [...additions.filter(({ id }) => !existingIds.has(id)), ...legacyEntries];
}
