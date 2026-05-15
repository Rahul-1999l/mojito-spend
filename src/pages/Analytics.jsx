import { useState } from "react"
import TopbarProfile from "../components/TopbarProfile"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

import {
  formatCurrency,
  getCategoryStyle,
  getCategoryTotals,
  getTotalExpenses,
} from "../utils/helpers"

function Analytics({ expenses, setActivePage }){
  const [view, setView] = useState("MONTHLY")

  const total = getTotalExpenses(expenses)

  const budget = 20000

  const budgetPercent = Math.min(
    Math.round((total / budget) * 100),
    100
  )

  const categoryTotals = getCategoryTotals(expenses)

  const generateChartData = () => {
    if (view === "DAILY") {
      return [
        { name: "Mon", amount: 120 },
        { name: "Tue", amount: 250 },
        { name: "Wed", amount: 180 },
        { name: "Thu", amount: 420 },
        { name: "Fri", amount: total },
        { name: "Sat", amount: 300 },
        { name: "Sun", amount: 210 },
      ]
    }

    if (view === "WEEKLY") {
      return [
        { name: "Week 1", amount: Math.round(total * 0.2) },
        { name: "Week 2", amount: Math.round(total * 0.25) },
        { name: "Week 3", amount: Math.round(total * 0.3) },
        { name: "Week 4", amount: Math.round(total * 0.25) },
      ]
    }

    return [
      { name: "Jan", amount: 3200 },
      { name: "Feb", amount: 4200 },
      { name: "Mar", amount: 3800 },
      { name: "Apr", amount: 5200 },
      { name: "May", amount: total },
    ]
  }

  const topCategory = Object.entries(categoryTotals).sort(
    (a, b) => b[1] - a[1]
  )[0]

  return (
    <div className="p-4 sm:p-5 md:p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">
          ANALYTICS_V1.0
        </h1>
        <TopbarProfile setActivePage={setActivePage} />
      </div>

      {/* HEADER */}
      <section className="mb-8">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="text-[#c2410c] font-black">
              01.
            </span>

            <h2 className="text-lg sm:text-xl md:text-2xl font-black">
              SPENDING ANALYSIS
            </h2>

            <div className="hidden md:block h-[3px] w-64 bg-black"></div>
          </div>

          <div className="flex gap-3 flex-wrap">
            {["DAILY", "WEEKLY", "MONTHLY"].map((item) => (
              <button
                key={item}
                onClick={() => setView(item)}
                className={`px-5 md:px-6 py-3 font-black text-xs md:text-sm border border-black transition-all ${
                  view === item
                    ? "bg-black text-white"
                    : "bg-white text-black"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
          <div className="bg-white p-5 md:p-6">
            <p className="text-xs font-bold text-gray-500 mb-3">
              TOTAL SPENT
            </p>

            <h2 className="text-3xl md:text-4xl font-black break-words">
              {formatCurrency(total)}
            </h2>
          </div>

          <div className="bg-white p-5 md:p-6">
            <p className="text-xs font-bold text-gray-500 mb-3">
              TRANSACTIONS
            </p>

            <h2 className="text-3xl md:text-4xl font-black">
              {expenses.length}
            </h2>
          </div>

          <div className="bg-white p-5 md:p-6">
            <p className="text-xs font-bold text-gray-500 mb-3">
              VIEW MODE
            </p>

            <h2 className="text-2xl md:text-3xl font-black text-[#c2410c]">
              {view}
            </h2>
          </div>

          <div className="bg-white p-5 md:p-6">
            <p className="text-xs font-bold text-gray-500 mb-3">
              TOP CATEGORY
            </p>

            <h2 className="text-2xl md:text-3xl font-black break-words">
              {topCategory ? topCategory[0] : "NONE"}
            </h2>
          </div>
        </div>

        {/* CHART */}
        <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6">
          <div className="bg-white p-4 md:p-8 h-[320px] md:h-[380px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={generateChartData()}>
                <XAxis
                  dataKey="name"
                  stroke="#111"
                  fontWeight={800}
                  tick={{ fontSize: 12 }}
                />

                <YAxis
                  stroke="#111"
                  fontWeight={800}
                  tick={{ fontSize: 12 }}
                />

                <Tooltip />

                <Bar
                  dataKey="amount"
                  fill="#111111"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* BUDGET */}
          <div className="bg-white p-5 md:p-8">
            <p className="text-xs font-bold text-gray-500 mb-5">
              BUDGET VS SPEND
            </p>

            <div className="mb-8">
              <div className="flex justify-between mb-3">
                <p className="font-black">Budget</p>

                <p className="font-black">
                  {formatCurrency(budget)}
                </p>
              </div>

              <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-black w-full"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-3">
                <p className="font-black">Spent</p>

                <p className="font-black">
                  {formatCurrency(total)}
                </p>
              </div>

              <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#c2410c]"
                  style={{ width: `${budgetPercent}%` }}
                ></div>
              </div>
            </div>

            <p className="text-sm font-bold text-gray-500 mt-6">
              {budgetPercent}% of budget used.
            </p>
          </div>
        </div>
      </section>

      {/* BREAKDOWN */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[#c2410c] font-black">
            02.
          </span>

          <h2 className="text-lg sm:text-xl md:text-2xl font-black">
            CATEGORY BREAKDOWN
          </h2>

          <div className="h-[3px] flex-1 bg-black"></div>
        </div>

        <div className="bg-white p-5 md:p-8">
          {Object.keys(categoryTotals).length === 0 ? (
            <p className="font-bold text-gray-500">
              No analytics available yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(categoryTotals).map(([category, amount]) => {
                const percent = total
                  ? Math.round((amount / total) * 100)
                  : 0

                return (
                  <div
                    key={category}
                    className="border border-gray-200 p-5"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <p
                        className={`border px-3 py-1 text-xs w-fit font-bold uppercase ${getCategoryStyle(
                          category
                        )}`}
                      >
                        {category}
                      </p>

                      <p className="font-black text-2xl md:text-3xl">
                        {percent}%
                      </p>
                    </div>

                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden mb-3">
                      <div
                        className="h-full bg-black"
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>

                    <p className="font-bold text-gray-500">
                      {formatCurrency(amount)}
                    </p>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Analytics