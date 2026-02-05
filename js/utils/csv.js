export function transactionsToCSV(transactions) {
  const headers = ["date", "label", "amount", "categoryId", "type"];

  const rows = transactions.map(tx =>
    [
      tx.date,
      tx.label,
      tx.amount,
      tx.categoryId,
      tx.type
    ].join(",")
  );

  return [headers.join(","), ...rows].join("\n");
}

export function csvToTransactions(csvText) {
  const [headerLine, ...lines] = csvText.trim().split("\n");
  const headers = headerLine.split(",");

  return lines.map(line => {
    const values = line.split(",");

    const tx = {};
    headers.forEach((h, i) => {
      tx[h] = values[i];
    });

    return {
      id: Date.now() + Math.random(),
      date: tx.date,
      label: tx.label,
      amount: parseFloat(tx.amount),
      categoryId: parseInt(tx.categoryId),
      type: tx.type
    };
  });
}

// exportBtn.disabled = getTransactions().length === 0;
