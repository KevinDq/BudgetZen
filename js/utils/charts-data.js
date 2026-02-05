import { getCategories } from "../data/categories.js";

export function getExpensesByCategory(transactions) {
  const categories = getCategories();
  const result = {};

  categories.forEach(cat => {
    result[cat.id] = {
      name: cat.name,
      color: cat.color,
      total: 0
    };
  });

  transactions
    .filter(tx => tx.type === "out")
    .forEach(tx => {
      if (result[tx.categoryId]) {
        result[tx.categoryId].total += tx.amount;
      }
    });

  return Object.values(result).filter(c => c.total > 0);
}

export function getInOutTotals(transactions) {
  return transactions.reduce(
    (acc, tx) => {
      acc[tx.type] += tx.amount;
      return acc;
    },
    { in: 0, out: 0 }
  );
}
