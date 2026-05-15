import { useState } from "react"
import toast from "react-hot-toast"
import TopbarProfile from "../components/TopbarProfile"

import { categories } from "../data/seedData"

import {
  formatCurrency,
  getBudgetPercentage,
  getCategoryStyle,
  getCategoryTotals,
  getTotalExpenses,
} from "../utils/helpers"

function Dashboard({
  expenses,
  addExpense,
  setActivePage,
}){
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    category: "Food",
    note: "",
  })

  const total = getTotalExpenses(expenses)
  const budgetPercent = getBudgetPercentage(expenses)
  const categoryTotals = getCategoryTotals(expenses)
  const recentExpenses = expenses.slice(0, 4)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.name.trim()) {
      toast.error("Expense name is required.")
      return
    }

    if (!formData.amount || Number(formData.amount) <= 0) {
      toast.error("Enter an amount greater than 0.")
      return
    }

    addExpense(formData)

    toast.success("Expense added successfully")

    setFormData({
      name: "",
      amount: "",
      category: "Food",
      note: "",
    })
  }

  return (
    <div className="p-4 sm:p-5 md:p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">
          DASHBOARD_V1.0
        </h1>

        <TopbarProfile setActivePage={setActivePage} />
      </div>

      {/* OVERVIEW */}
      <section className="mb-10">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[#c2410c] font-black">01.</span>

          <h2 className="text-lg sm:text-xl md:text-2xl font-black">
            SYSTEM OVERVIEW
          </h2>

          <div className="h-[3px] flex-1 bg-black"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white p-5 md:p-6 min-h-[160px] flex flex-col justify-between">
            <p className="text-xs font-bold text-gray-500">
              TOTAL EXPENSE MONTHLY
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black break-words leading-none">
              {formatCurrency(total)}
            </h1>

            <p className="text-xs font-bold text-[#c2410c]">
              LIVE TOTAL FROM EXPENSES
            </p>
          </div>

          <div className="bg-white p-5 md:p-6 min-h-[160px] flex flex-col justify-between">
            <p className="text-xs font-bold text-gray-500">
              TRANSACTIONS
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-none">
              {expenses.length}
            </h1>

            <p className="text-xs font-bold">
              UPDATED IN REAL TIME
            </p>
          </div>

          <div className="bg-white p-5 md:p-6 min-h-[160px]">
            <p className="text-xs font-bold text-gray-500 mb-5">
              BUDGET STATUS
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 leading-none">
              {budgetPercent}%
            </h1>

            <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-black"
                style={{ width: `${budgetPercent}%` }}
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* FORM + BREAKDOWN */}
      <section className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6 mb-10">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[#c2410c] font-black">02.</span>

            <h2 className="text-lg sm:text-xl md:text-2xl font-black">
              ADD EXPENSE
            </h2>

            <div className="h-[3px] flex-1 bg-black"></div>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-5 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
              <div>
                <label className="text-xs font-black block mb-2">
                  AMOUNT (USD)
                </label>

                <input
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  type="number"
                  min="1"
                  placeholder="0.00"
                  className="w-full border-[3px] border-black p-4 text-2xl md:text-3xl font-black outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-black block mb-2">
                  CATEGORY
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border-[3px] border-black p-4 text-lg md:text-xl font-black outline-none bg-white"
                >
                  {categories.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mb-6">
              <label className="text-xs font-black block mb-2">
                EXPENSE NAME
              </label>

              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="UBER RIDE..."
                className="w-full border border-gray-500 p-4 text-base md:text-lg outline-none mb-4"
              />

              <label className="text-xs font-black block mb-2">
                DESCRIPTION
              </label>

              <input
                name="note"
                value={formData.note}
                onChange={handleChange}
                placeholder="ADD A NOTE..."
                className="w-full border border-gray-500 p-4 text-base md:text-lg outline-none"
              />
            </div>

            <button className="w-full bg-black text-white py-4 md:py-5 text-xl md:text-2xl font-black hover:bg-[#c2410c] transition-all">
              ADD EXPENSE
            </button>
          </form>
        </div>

        {/* BREAKDOWN */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[#c2410c] font-black">03.</span>

            <h2 className="text-lg sm:text-xl md:text-2xl font-black">
              CATEGORY BREAKDOWN
            </h2>
          </div>

          <div className="bg-white p-5 md:p-8">
            {Object.keys(categoryTotals).length === 0 ? (
              <p className="font-bold text-gray-500">
                No category data yet.
              </p>
            ) : (
              Object.entries(categoryTotals).map(([category, amount]) => {
                const percent = total
                  ? Math.round((amount / total) * 100)
                  : 0

                return (
                  <div key={category} className="mb-7 last:mb-0">
                    <div className="flex justify-between mb-3">
                      <p className="font-black text-sm uppercase">
                        {category}
                      </p>

                      <p className="font-black text-2xl md:text-3xl">
                        {percent}%
                      </p>
                    </div>

                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden mb-2">
                      <div
                        className="h-full bg-black"
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>

                    <p className="font-bold text-xs text-gray-500">
                      {formatCurrency(amount)}
                    </p>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </section>

      {/* RECENT */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[#c2410c] font-black">04.</span>

          <h2 className="text-lg sm:text-xl md:text-2xl font-black">
            RECENT TRANSACTIONS
          </h2>

          <div className="h-[3px] flex-1 bg-black"></div>
        </div>

        <div className="bg-white overflow-x-auto">
          <div className="min-w-[760px]">
            <div className="grid grid-cols-4 border-b border-gray-300 p-5 font-black text-sm">
              <p>ID_CODE</p>
              <p>ENTITY_NAME</p>
              <p>CATEGORY</p>
              <p>VALUE_AMOUNT</p>
            </div>

            {recentExpenses.map((expense) => (
              <div
                key={expense.id}
                className="grid grid-cols-4 p-5 border-b border-gray-200 items-center"
              >
                <p className="font-bold">
                  #EXP-{String(expense.id).slice(-3)}
                </p>

                <p className="font-black">
                  {expense.name}
                </p>

                <p
                  className={`border px-3 py-1 text-xs w-fit font-bold uppercase ${getCategoryStyle(
                    expense.category
                  )}`}
                >
                  {expense.category}
                </p>

                <p className="font-black text-xl md:text-2xl">
                  -{formatCurrency(expense.amount)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Dashboard