export const expenses = [
  { id: 1, category: "food", amount: 450 },
  { id: 2, category: "travel", amount: 1200 },
  { id: 3, category: "shopping", amount: 2500 },
  { id: 4, category: "food", amount: 800 },
  { id: 5, category: "entertainment", amount: 1500 },
  { id: 6, category: "travel", amount: 600 },
  { id: 7, category: "food", amount: 950 },
  { id: 8, category: "shopping", amount: 3000 },
  { id: 9, category: "utilities", amount: 1800 },
  { id: 10, category: "entertainment", amount: 700 },
];

export const monthlyBudget = 20000;

export function calculateTotalExpenses() {
  const total = expenses.reduce((sum, item) => sum + item.amount, 0);
  return { currency: "INR", totalExpenses: total };
}

export function calculateCategoryExpenses(category) {
  const normalized = String(category || "").trim().toLowerCase();
  if (!normalized) {
    return { found: false, message: "Category is required." };
  }

  const matching = expenses.filter(
    (item) => item.category.toLowerCase() === normalized
  );

  if (matching.length === 0) {
    return {
      found: false,
      currency: "INR",
      category: normalized,
      total: 0,
      message: `No recorded expenses found for category "${normalized}".`,
    };
  }

  const total = matching.reduce((sum, item) => sum + item.amount, 0);
  return {
    found: true,
    currency: "INR",
    category: normalized,
    transactionCount: matching.length,
    total,
  };
}

export function calculateExpenseBreakdown() {
  const breakdown = {};
  for (const item of expenses) {
    const key = item.category.toLowerCase();
    breakdown[key] = (breakdown[key] || 0) + item.amount;
  }

  let highestCategory = null;
  for (const [category, amount] of Object.entries(breakdown)) {
    if (!highestCategory || amount > highestCategory.amount) {
      highestCategory = { category, amount };
    }
  }

  return {
    currency: "INR",
    breakdown,
    highestCategory,
  };
}

export function calculateBudgetStatus(proposedAmount) {
  const { totalExpenses } = calculateTotalExpenses();
  const remainingBudget = monthlyBudget - totalExpenses;

  const result = {
    currency: "INR",
    monthlyBudget,
    totalExpenses,
    remainingBudget,
  };

  if (typeof proposedAmount === "number" && Number.isFinite(proposedAmount)) {
    const newRemaining = remainingBudget - proposedAmount;
    result.proposedAmount = proposedAmount;
    result.withinBudget = newRemaining >= 0;
    result.remainingAfterPurchase = newRemaining >= 0 ? newRemaining : 0;
    result.exceedsBudgetBy = newRemaining < 0 ? Math.abs(newRemaining) : 0;
  }

  return result;
}
