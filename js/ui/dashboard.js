import { getTransactions } from "../data/transactions.js";
import { getCategories } from "../data/categories.js";
import { filterTransactionsByMonth } from "../utils/filters.js";
import { getExpensesByCategory, getInOutTotals } from "../utils/charts-data.js";

const balanceEl = document.getElementById("balance-value");
const monthFilter = document.getElementById("dashboard-month-filter");

if (balanceEl) {
  let barChart = null;
  let pieChart = null;

  function formatAmount(value) {
    return `${value.toFixed(2)} €`;
  }

  function renderDashboard() {
    const month = monthFilter?.value;
    const allTransactions = getTransactions();
    const transactions = filterTransactionsByMonth(allTransactions, month);

    const totalIn = transactions
        .filter(tx => tx.type === "in")
        .reduce((s, tx) => s + tx.amount, 0);

    const totalOut = transactions
        .filter(tx => tx.type === "out")
        .reduce((s, tx) => s + tx.amount, 0);

    balanceEl.textContent = formatAmount(totalIn - totalOut);
    document.getElementById("out-value").textContent = formatAmount(totalOut);
    document.getElementById("in-value").textContent = formatAmount(totalIn);

    renderCharts(transactions);
    renderLastTransactions(transactions);
    }

    function getCategoryName(categoryId) {
        const categories = getCategories();
        const category = categories.find(cat => cat.id === categoryId);
        return category ? category.name : "—";
    }

    function formatTxAmount(amount, type) {
        const sign = type === "out" ? "-" : "+";
        return `${sign}${amount.toFixed(2)} €`;
    }

    function renderLastTransactions(transactions) {
        const tbody = document.getElementById("last-transactions-body");
        if (!tbody) return;

        const last = transactions
            .slice()
            .sort((a, b) => b.id - a.id)
            .slice(0, 5);

        tbody.innerHTML = "";    

        if (transactions.length === 0) {
            tbody.innerHTML = `
                <tr>
                <td colspan="5" style="text-align:center; opacity:0.6;">
                    Aucune transaction pour ce mois. Voulez-vous en <a class="ask-data" href="transactions.html">ajouter une</a> ?
                </td>
                </tr>
            `;
            return;
        }

        last.forEach(tx => {
            const row = document.createElement("tr");
            row.innerHTML = `
            <td>${tx.date}</td>
            <td>${tx.label}</td>
            <td>${getCategoryName(tx.categoryId)}</td>
            <td>${formatTxAmount(tx.amount, tx.type)}</td>
            `;
            tbody.appendChild(row);
        });
    }

    function euro(value) {
        return `${value.toFixed(2)} €`;
    }

    function renderCharts(transactions) {
        const chartsSection = document.querySelector(".charts");        

        if (!transactions || transactions.length === 0) {
        // Détruire les graphes si existants
        if (barChart) {
            barChart.destroy();
            barChart = null;
        }
        if (pieChart) {
            pieChart.destroy();
            pieChart = null;
        }

        // Cacher les graphiques
        chartsSection.style.display = "none";

        // Afficher le message
        
        return;
        }
        const data = getExpensesByCategory(transactions);

        const labels = data.map(d => d.name);
        const values = data.map(d => d.total);
        const colors = data.map(d => d.color);
        const totals = getInOutTotals(transactions);
        
        // BAR CHART
        if (barChart) barChart.destroy();

        barChart = new Chart(
            document.getElementById("expenses-bar-chart"),
            {
                type: "bar",
                data: {
                labels,
                datasets: [{
                    label: "Dépenses par catégorie",
                    data: values,
                    backgroundColor: colors
                }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false,
                            labels: {
                                font: {
                                size: 14
                                }
                            }
                        },
                        tooltip: {
                            callbacks: {
                                label: context => euro(context.raw)
                            }
                        }
                    },
                    scales: {
                        x: {
                            ticks: {
                                font: {
                                size: 13
                                },
                                maxRotation: 45,
                                minRotation: 0
                            }
                        },
                        y: {                            
                            beginAtZero: true,
                            ticks: {
                                callback: value => euro(value),
                                font: {
                                    size: 13
                                }
                            }
                        }
                    },
                    layout: {
                        padding: {
                            top: 20,
                            bottom: 20,
                            left: 20,
                            right: 20
                        }
                    }
                }
            }
        );
        
        // PIE CHART
        if (pieChart) pieChart.destroy();

        pieChart = new Chart(
            document.getElementById("expenses-pie-chart"),
            {
                type: "pie",
                data: {
                labels: ["Revenus", "Dépenses"],
                datasets: [{
                    data: [totals.in, totals.out],
                    backgroundColor: ["#00b894", "#d63031"]
                }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        tooltip: {
                            callbacks: {
                                label: ctx => {
                                    const value = ctx.raw;
                                    const total = totals.in + totals.out;
                                    const percent = total
                                        ? ((value / total) * 100).toFixed(1)
                                        : 0;
                                    return `${ctx.label} : ${value.toFixed(2)} € (${percent} %)`;
                                }
                            },
                            bodyFont: {
                                size: 14
                            }
                        },
                        legend: {
                            position: "bottom",
                            labels: {
                                padding: 20,
                                font: {
                                    size: 14
                                }
                            }
                        },
                    }
                }
            }
        );
    }

    monthFilter.addEventListener("change", renderDashboard);
  
  renderDashboard();
}


