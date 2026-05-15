import { useEffect, useState } from "react"

import Sidebar from "./components/Sidebar"

import Dashboard from "./pages/Dashboard"
import Expenses from "./pages/Expenses"
import Analytics from "./pages/Analytics"
import Currency from "./pages/Currency"
import Settings from "./pages/Settings"

import { seedExpenses } from "./data/seedData"

const STORAGE_KEY =
  "mojito-spend-expenses"

function App() {
  const [activePage, setActivePage] =
    useState("DASHBOARD")

  const [expenses, setExpenses] =
    useState(() => {
      const savedExpenses =
        localStorage.getItem(
          STORAGE_KEY
        )

      return savedExpenses
        ? JSON.parse(savedExpenses)
        : seedExpenses
    })

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(expenses)
    )
  }, [expenses])

  const addExpense = (expense) => {
    const newExpense = {
      id: Date.now(),

      ...expense,

      amount: Number(expense.amount),

      date: new Date().toISOString(),
    }

    setExpenses([
      newExpense,
      ...expenses,
    ])
  }

  const deleteExpense = (id) => {
    setExpenses(
      expenses.filter(
        (expense) =>
          expense.id !== id
      )
    )
  }

  const deleteSelectedExpenses = (
    ids
  ) => {
    setExpenses(
      expenses.filter(
        (expense) =>
          !ids.includes(expense.id)
      )
    )
  }

  const updateExpense = (
    id,
    updatedExpense
  ) => {
    setExpenses(
      expenses.map((expense) =>
        expense.id === id
          ? {
              ...expense,
              ...updatedExpense,

              amount: Number(
                updatedExpense.amount
              ),
            }
          : expense
      )
    )
  }

  const clearAllExpenses = () => {
    setExpenses([])
  }

  const renderPage = () => {
    switch (activePage) {
      case "DASHBOARD":
        return (
          <Dashboard
            expenses={expenses}
            addExpense={addExpense}
            setActivePage={
              setActivePage
            }
          />
        )

      case "EXPENSES":
        return (
          <Expenses
            expenses={expenses}
            deleteExpense={
              deleteExpense
            }
            deleteSelectedExpenses={
              deleteSelectedExpenses
            }
            updateExpense={
              updateExpense
            }
            setActivePage={
              setActivePage
            }
          />
        )

      case "ANALYTICS":
        return (
          <Analytics
            expenses={expenses}
            setActivePage={
              setActivePage
            }
          />
        )

      case "CURRENCY":
        return (
          <Currency
            setActivePage={
              setActivePage
            }
          />
        )

      case "SETTINGS":
        return (
          <Settings
            clearAllExpenses={
              clearAllExpenses
            }
            setActivePage={
              setActivePage
            }
          />
        )

      default:
        return (
          <Dashboard
            expenses={expenses}
            addExpense={addExpense}
            setActivePage={
              setActivePage
            }
          />
        )
    }
  }

  return (
    <div className="bg-[#d9d9d9] min-h-screen lg:h-screen overflow-hidden">
      <div className="w-full max-w-[1700px] mx-auto h-screen lg:p-4">
        <div className="w-full h-full bg-[#efefef] lg:border-[8px] lg:border-[#9ca3af] overflow-hidden flex flex-col lg:flex-row">
          <Sidebar
            activePage={activePage}
            setActivePage={
              setActivePage
            }
          />

          <main className="flex-1 bg-[#e7e7e7] overflow-y-auto pt-16 lg:pt-0">
            {renderPage()}
          </main>
        </div>
      </div>
    </div>
  )
}

export default App