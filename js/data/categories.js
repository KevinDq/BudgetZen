import { loadData, saveData } from "./storage.js";

const KEY = "budgetzen_categories";

export function getCategories() {
  const data = loadData(KEY);
  if (data.length) return data;

  const defaults = [
    { id: 1, name: "Alimentation", color: "#ff7675" },
    { id: 2, name: "Logement", color: "#74b9ff" },
    { id: 3, name: "Revenus", color: "#55efc4" }
  ];

  saveData(KEY, defaults);
  return defaults;
}

export function addCategory(category) {
  const categories = getCategories();
  categories.push(category);
  saveData("budgetzen_categories", categories);
}

export function deleteCategory(id) {
  const categories = getCategories().filter(cat => cat.id !== id);
  saveData("budgetzen_categories", categories);
}
