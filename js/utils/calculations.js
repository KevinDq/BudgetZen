import { getTransactions } from "../data/transactions.js";

export function getTotal(type) {
  return getTransactions()
    .filter(tx => tx.type === type)
    .reduce((sum, tx) => sum + tx.amount, 0);
}

export function getBalance() {
  return getTotal("in") - getTotal("out");
}
