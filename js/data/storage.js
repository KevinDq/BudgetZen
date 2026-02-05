const STORAGE_KEYS = {
  TRANSACTIONS: "budgetzen_transactions",
  CATEGORIES: "budgetzen_categories"
};

export function loadData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

export function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}
