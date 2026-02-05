import { getTransactions, addTransaction, deleteTransaction } from "../data/transactions.js";
import { getCategories } from "../data/categories.js";
import { filterTransactionsByMonth } from "../utils/filters.js";
import { transactionsToCSV } from "../utils/csv.js";
import { csvToTransactions } from "../utils/csv.js";

const form = document.getElementById("transaction-form");
const tbody = document.getElementById("transactions-body");
const categorySelect = document.getElementById("tx-category");
const monthFilter = document.getElementById("month-filter");
const exportBtn = document.getElementById("export-csv");

document.getElementById("tx-date").value =
  new Date().toISOString().slice(0, 10);

exportBtn.addEventListener("click", () => {
  const transactions = getTransactions();
  const csv = transactionsToCSV(transactions);

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "budgetzen-transactions.csv";
  link.click();

  URL.revokeObjectURL(url);
});

const importInput = document.getElementById("import-csv");

importInput.addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = event => {
    const imported = csvToTransactions(event.target.result);
    imported.forEach(tx => addTransaction(tx));
    renderTransactions();
    showToast("CSV importé avec succès 📊");
  };

  reader.readAsText(file);
});


function formatAmount(amount, type) {
  const sign = type === "out" ? "-" : "+";
  return `${sign}${amount.toFixed(2)} €`;
}

function renderCategories() {
  const categories = getCategories();
  categorySelect.innerHTML = categories
    .map(cat => `<option value="${cat.id}">${cat.name}</option>`)
    .join("");
}

function getCategoryName(categoryId) {
  const categories = getCategories();
  const category = categories.find(cat => cat.id === categoryId);
  return category ? category.name : "—";
}


function renderTransactions() {
  const month = monthFilter.value;
  const allTransactions = getTransactions();
  const transactions = filterTransactionsByMonth(allTransactions, month);

  tbody.innerHTML = "";

  if (transactions.length === 0) {
    tbody.innerHTML = `
        <tr>
        <td colspan="5" style="text-align:center; opacity:0.6;">
            Aucune transaction pour ce mois
        </td>
        </tr>
    `;
    return;
  }

  transactions.forEach(tx => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${tx.date}</td>
      <td>${tx.label}</td>
      <td>${getCategoryName(tx.categoryId)}</td>
      <td class="amount ${tx.type}">
        ${formatAmount(tx.amount, tx.type)}
      </td>
      <td>
        <button type="button" data-id="${tx.id}">🗑</button>
      </td>
    `;

    row.querySelector("button").addEventListener("click", () => {
      if (confirm(`Supprimer la transaction "${tx.label}" ?`)) {
        deleteTransaction(tx.id);
        renderTransactions();      
      }
    });

    tbody.appendChild(row);
  });
}

monthFilter.addEventListener("change", renderTransactions);

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");

  setTimeout(() => {
    toast.classList.add("hidden");
  }, 2000);
}

form.addEventListener("submit", e => {
  e.preventDefault();

  const tx = {
    id: Date.now(),
    date: document.getElementById("tx-date").value,
    label: document.getElementById("tx-label").value,
    amount: parseFloat(document.getElementById("tx-amount").value),
    categoryId: parseInt(categorySelect.value),
    type: document.getElementById("tx-type").value
  };

  addTransaction(tx);
  showToast("Transaction ajoutée ✅");
  form.reset();
  renderTransactions();
});

renderCategories();
renderTransactions();
