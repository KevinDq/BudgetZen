export function filterTransactionsByMonth(transactions, month) {
  if (!month) return transactions;

  return transactions.filter(tx =>
    tx.date.startsWith(month)
  );
}
