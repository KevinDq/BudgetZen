import { loadData, saveData } from "./storage.js";

const KEY = "budgetzen_transactions";

export function getTransactions() {
  return loadData(KEY);
}

export function addTransaction(tx) {
  const transactions = getTransactions();
  transactions.push(tx);
  saveData(KEY, transactions);
}

export function deleteTransaction(id) {
  const transactions = getTransactions().filter(tx => tx.id !== id);
  saveData(KEY, transactions);
}
