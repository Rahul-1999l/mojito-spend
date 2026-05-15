export const formatCurrency = (amount) => {
  return `$${Number(amount).toLocaleString()}`
}

export const getTotalExpenses = (expenses) => {
  return expenses.reduce((total, item) => {
    return total + Number(item.amount)
  }, 0)
}

export const getCategoryTotals = (expenses) => {
  const totals = {}

  expenses.forEach((expense) => {
    if (totals[expense.category]) {
      totals[expense.category] += Number(expense.amount)
    } else {
      totals[expense.category] = Number(expense.amount)
    }
  })

  return totals
}

export const getTransactionCount = (expenses) => {
  return expenses.length
}

export const getBudgetPercentage = (expenses, budget = 20000) => {
  const total = getTotalExpenses(expenses)
  return Math.min(Math.round((total / budget) * 100), 100)
}

export const getCategoryStyle = (category) => {
  const styles = {
    Food: "bg-green-100 text-green-800 border-green-300",
    Transport: "bg-blue-100 text-blue-800 border-blue-300",
    Entertainment: "bg-purple-100 text-purple-800 border-purple-300",
    Rent: "bg-orange-100 text-orange-800 border-orange-300",
    Utilities: "bg-yellow-100 text-yellow-800 border-yellow-300",
    Shopping: "bg-pink-100 text-pink-800 border-pink-300",
    Other: "bg-gray-100 text-gray-800 border-gray-300",
  }

  return styles[category] || styles.Other
}