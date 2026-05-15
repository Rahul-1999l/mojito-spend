import { useMemo, useState } from "react"

import toast from "react-hot-toast"

import {
  Search,
  Trash2,
  Pencil,
  Download,
  Plus,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

import TopbarProfile from "../components/TopbarProfile"

import { categories } from "../data/seedData"

import {
  formatCurrency,
  getCategoryStyle,
} from "../utils/helpers"

function Expenses({
  expenses,
  deleteExpense,
  deleteSelectedExpenses,
  updateExpense,
  setActivePage,
}) {
  const [searchTerm, setSearchTerm] = useState("")

  const [selectedIds, setSelectedIds] = useState([])

  const [filter, setFilter] = useState("ALL")

  const [timeFilter, setTimeFilter] =
  useState("CUSTOM RANGE")

  const [currentPage, setCurrentPage] =
    useState(1)

  const ITEMS_PER_PAGE = 6

 

  const filteredExpenses = useMemo(() => {
  return expenses.filter((expense) => {
    const matchesSearch =
      expense.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      expense.category
        .toLowerCase()
        .includes(searchTerm.toLowerCase())

    const matchesFilter =
      filter === "ALL"
        ? true
        : expense.category === filter

    let matchesTime = true

    const expenseDate = new Date(expense.date)

    const today = new Date()

    // TODAY
    if (timeFilter === "TODAY") {
      matchesTime =
        expenseDate.toDateString() ===
        today.toDateString()
    }

    // THIS WEEK
    if (timeFilter === "THIS WEEK") {
      const weekAgo = new Date()

      weekAgo.setDate(today.getDate() - 7)

      matchesTime = expenseDate >= weekAgo
    }

    // THIS MONTH
    if (timeFilter === "THIS MONTH") {
      matchesTime =
        expenseDate.getMonth() ===
          today.getMonth() &&
        expenseDate.getFullYear() ===
          today.getFullYear()
    }

    // CUSTOM RANGE
    if (timeFilter === "CUSTOM RANGE") {
      matchesTime = true
    }

    return (
      matchesSearch &&
      matchesFilter &&
      matchesTime
    )
  })
}, [
  expenses,
  searchTerm,
  filter,
  timeFilter,
])

  const totalPages = Math.ceil(
    filteredExpenses.length / ITEMS_PER_PAGE
  )

  const paginatedExpenses =
    filteredExpenses.slice(
      (currentPage - 1) * ITEMS_PER_PAGE,
      currentPage * ITEMS_PER_PAGE
    )

  const totalExpenseAmount =
    filteredExpenses.reduce(
      (acc, item) =>
        acc + Number(item.amount),
      0
    )

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    )
  }

  const bulkDelete = () => {
  if (selectedIds.length === 0) {
    toast.error(
      "No expenses selected"
    )
    return
  }

  deleteSelectedExpenses(selectedIds)

  toast.success(
    "Selected expenses deleted"
  )

  setSelectedIds([])
}

 const exportCSV = () => {
  if (filteredExpenses.length === 0) {
    toast.error(
      "No expenses available to export"
    )
    return
  }

  toast.success("Report exported")
}

  return (
    <div className="p-4 md:p-8">
      {/* HEADER */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-4xl font-black">
            EXPENSES
          </h1>

          <p className="text-gray-400 mt-2">
            Manage and organize your
            transactions
          </p>
        </div>

        <TopbarProfile
          setActivePage={setActivePage}
        />
      </div>

      {/* STATS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        <div className="bg-white border border-gray-200 p-6">
          <p className="text-xs font-black text-gray-400 mb-5">
            TOTAL EXPENSES
          </p>

          <h2 className="text-5xl font-black">
            {filteredExpenses.length}
          </h2>
        </div>

        <div className="bg-white border border-gray-200 p-6">
          <p className="text-xs font-black text-gray-400 mb-5">
            TOTAL VALUE
          </p>

          <h2 className="text-5xl font-black">
            {formatCurrency(
              totalExpenseAmount
            )}
          </h2>
        </div>

        <div className="bg-white border border-gray-200 p-6">
          <p className="text-xs font-black text-gray-400 mb-5">
            SELECTED
          </p>

          <h2 className="text-5xl font-black">
            {selectedIds.length}
          </h2>
        </div>
      </section>

      {/* FILTER AREA */}
      <section className="bg-white border border-gray-200 p-5 mb-8">
        {/* TOP */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 mb-5">
          <div className="flex flex-wrap gap-4">
            <button className="bg-black text-white px-6 py-4 font-bold flex items-center gap-2 hover:opacity-90 transition-all">
              <Plus size={18} />
              Add Category
            </button>

            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(
                    e.target.value
                  )
                }
                placeholder="Search expenses..."
                className="w-[340px] border border-gray-200 bg-white pl-12 pr-5 py-4 outline-none"
              />
            </div>
          </div>

          <button
            onClick={exportCSV}
            className="border border-gray-200 px-6 py-4 font-bold flex items-center gap-3 hover:bg-black hover:text-white transition-all"
          >
            <Download size={18} />
            Export Report
          </button>
        </div>

        {/* TIME FILTER */}
        <div className="flex flex-wrap gap-3 mb-5">
          {[
            "TODAY",
            "THIS WEEK",
            "THIS MONTH",
            "CUSTOM RANGE",
          ].map((item) => (
            <button
              key={item}
              onClick={() =>
                setTimeFilter(item)
              }
              className={`px-6 py-3 border font-bold transition-all ${
                timeFilter === item
                  ? "bg-black text-white border-black"
                  : "bg-white border-gray-200 hover:border-black"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* CATEGORY FILTER */}
        <div className="flex flex-wrap gap-3">
          {["ALL", ...categories].map(
            (item) => (
              <button
                key={item}
                onClick={() =>
                  setFilter(item)
                }
                className={`px-6 py-3 border font-bold transition-all ${
                  filter === item
                    ? "bg-black text-white border-black"
                    : "bg-white border-gray-200 hover:border-black"
                }`}
              >
                {item}
              </button>
            )
          )}
        </div>
      </section>

      {/* TABLE */}
      <section className="bg-white border border-gray-200 overflow-hidden">
        {/* TABLE TOP */}
        <div className="flex justify-between items-center p-5 border-b border-gray-200">
          <h2 className="text-2xl font-black">
            EXPENSE LIST
          </h2>

          <button
            onClick={bulkDelete}
            className="border border-[#fca5a5] text-[#dc2626] px-5 py-3 font-bold flex items-center gap-2 hover:bg-[#fff5f5] transition-all"
          >
            Delete Selected (
            {selectedIds.length})
          </button>
        </div>

        {/* HEADER */}
        <div className="grid grid-cols-[60px_2fr_1.2fr_1.2fr_1fr_1fr_140px] gap-4 bg-[#f7f7f7] px-5 py-4 border-b border-gray-200 text-sm font-black">
          <div></div>

          <div>EXPENSE</div>

          <div>CATEGORY</div>

          <div>DATE</div>

          <div>AMOUNT</div>

          <div>NOTE</div>

          <div>ACTIONS</div>
        </div>

        {/* ROWS */}
        {/* ROWS */}
         
         {/* ROWS */}
<div>
  {paginatedExpenses.length === 0 ? (
    <div className="flex flex-col items-center justify-center py-24 border-b border-gray-100">
      <div className="w-28 h-28 border-2 border-dashed border-gray-300 flex items-center justify-center text-5xl mb-8">
        📂
      </div>

      <h2 className="text-4xl font-black mb-4 text-center">
        NO EXPENSES YET
      </h2>

      <p className="text-gray-400 text-lg text-center max-w-[420px] leading-relaxed">
        Get started by adding your first
        expense and begin tracking your
        spending activity.
      </p>

      <button
        onClick={() =>
          setActivePage("DASHBOARD")
        }
        className="mt-8 bg-black text-white px-8 py-4 font-black hover:bg-[#c2410c] transition-all"
      >
        ADD YOUR FIRST EXPENSE
      </button>
    </div>
  ) : (
    paginatedExpenses.map((expense) => (
      <div
        key={expense.id}
        className="grid grid-cols-[60px_2fr_1.2fr_1.2fr_1fr_1fr_140px] gap-4 items-center px-5 py-5 border-b border-gray-100 transition-all duration-200 hover:bg-[#fff5f5] hover:border-[#fca5a5]"
      >
        {/* CHECKBOX */}
        <div>
          <input
            type="checkbox"
            checked={selectedIds.includes(
              expense.id
            )}
            onChange={() =>
              toggleSelect(expense.id)
            }
          />
        </div>

        {/* EXPENSE */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 border border-gray-200 flex items-center justify-center text-xl">
            {expense.category === "Food" &&
              "🍔"}
            {expense.category ===
              "Transport" && "🚌"}
            {expense.category ===
              "Entertainment" && "🎬"}
            {expense.category === "Rent" &&
              "🏠"}
            {expense.category ===
              "Utilities" && "⚡"}
            {expense.category ===
              "Shopping" && "🛒"}
            {expense.category === "Other" &&
              "💼"}
          </div>

          <div>
            <h3 className="font-black text-lg">
              {expense.name}
            </h3>

            <p className="text-gray-400 text-sm mt-1">
              {expense.note ||
                "No description"}
            </p>
          </div>
        </div>

        {/* CATEGORY */}
        <div>
          <span
            className={`px-4 py-2 rounded-full text-xs font-black uppercase border inline-flex items-center justify-center min-w-[120px] ${getCategoryStyle(
              expense.category
            )}`}
          >
            {expense.category}
          </span>
        </div>

        {/* DATE */}
        <div>
          <p className="font-bold">
            {new Date(
              expense.date
            ).toLocaleDateString()}
          </p>

          <p className="text-gray-400 text-sm mt-1">
            {new Date(
              expense.date
            ).toLocaleTimeString()}
          </p>
        </div>

        {/* AMOUNT */}
        <div>
          <h2 className="text-3xl font-black text-[#dc2626]">
            -
            {formatCurrency(
              expense.amount
            )}
          </h2>
        </div>

        {/* NOTE */}
        <div>
          <p className="text-sm">
            {expense.note || "No note"}
          </p>
        </div>

        {/* ACTIONS */}
        <div className="flex gap-3">
          <button className="w-12 h-12 border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-all">
            <Pencil size={18} />
          </button>

          <button
            onClick={() => {
              deleteExpense(expense.id)

              toast.success(
                "Expense deleted"
              )
            }}
            className="w-12 h-12 border border-[#fca5a5] text-[#dc2626] flex items-center justify-center hover:bg-[#dc2626] hover:text-white transition-all"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    ))
  )}
</div>




        {/* FOOTER */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-5 p-5">
          <p className="text-gray-500 font-medium">
            Showing 1 to{" "}
            {paginatedExpenses.length} of{" "}
            {filteredExpenses.length} entries
          </p>

          <div className="flex items-center gap-3">
            <button
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage(
                  (prev) => prev - 1
                )
              }
              className="w-12 h-12 border border-gray-200 flex items-center justify-center disabled:opacity-40"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-black">
              {currentPage}
            </div>

            <button
              disabled={
                currentPage === totalPages
              }
              onClick={() =>
                setCurrentPage(
                  (prev) => prev + 1
                )
              }
              className="w-12 h-12 border border-gray-200 flex items-center justify-center disabled:opacity-40"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Expenses