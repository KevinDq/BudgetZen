import { getTransactions } from "../data/transactions.js";
import { filterTransactionsByMonth } from "../utils/filters.js";
import { getExpensesByCategory, getInOutTotals } from "../utils/charts-data.js";

let barChart = null;
let pieChart = null;

const monthFilter = document.getElementById("reports-month-filter");

function euro(v) {
  return `${v.toFixed(2)} €`;
}

function renderReports() { 
  const month = monthFilter.value;
  const transactions = filterTransactionsByMonth(
    getTransactions(),
    month
  );  
  const chartsSection = document.querySelector(".charts");
  const noDataMsg = document.getElementById("no-charts-message");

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
      noDataMsg.classList.remove("hidden");
      return;
  }        

  chartsSection.style.display = "grid";
  noDataMsg.classList.add("hidden");  
        
  // BAR CHART
  const expenses = getExpensesByCategory(transactions);
  const labels = expenses.map(e => e.name);
  const values = expenses.map(e => e.total);
  const colors = expenses.map(e => e.color);
  
  barChart = new Chart(
    document.getElementById("reports-bar-chart"),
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
        }
      }
    }
  );

  // PIE CHART
  const totals = getInOutTotals(transactions);
  if (pieChart) pieChart.destroy();
  pieChart = new Chart(
    document.getElementById("reports-pie-chart"),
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

monthFilter.addEventListener("change", renderReports);
renderReports();
