import toast from "react-hot-toast"

import {
  User,
  Shield,
  Bell,
  Database,
  Download,
  Trash2,
} from "lucide-react"

import TopbarProfile from "../components/TopbarProfile"

function Settings({
  clearAllExpenses,
  setActivePage,
}) {
  const exportData = () => {
    const expenses =
      JSON.parse(
        localStorage.getItem(
          "mojito-spend-expenses"
        )
      ) || []

    if (expenses.length === 0) {
      toast.error(
        "No expenses available to export"
      )
      return
    }

    const csvRows = [
      [
        "ID",
        "Name",
        "Category",
        "Amount",
        "Date",
        "Note",
      ],

      ...expenses.map((expense) => [
        expense.id,
        expense.name,
        expense.category,
        expense.amount,
        expense.date,
        expense.note,
      ]),
    ]

    const csvContent = csvRows
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    })

    const link =
      document.createElement("a")

    link.href = URL.createObjectURL(blob)

    link.download = "mojito-expenses.csv"

    link.click()

    toast.success(
      "CSV exported successfully"
    )
  }

  const clearData = () => {
    clearAllExpenses()

    toast.success("All expenses cleared")
  }

  return (
    <div className="p-4 sm:p-5 md:p-8">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">
            SETTINGS
          </h1>

          <p className="text-sm text-gray-400 font-medium mt-1">
            Configure your application
          </p>
        </div>

        <TopbarProfile
          setActivePage={setActivePage}
        />
      </div>

      {/* PROFILE */}
      <section className="bg-white border border-gray-200 p-6 mb-8">
        <div className="flex items-start justify-between gap-6 flex-col md:flex-row">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 bg-[#f3f3f3] border border-gray-200 flex items-center justify-center">
              <User size={34} />
            </div>

            <div>
              <h2 className="text-2xl font-black">
                Rahul Pithani
              </h2>

              <p className="text-gray-500 font-medium mt-1">
                rahul@example.com
              </p>

              <p className="text-sm text-gray-400 mt-2">
                System Administrator
              </p>
            </div>
          </div>

          <button className="border border-black px-6 py-3 font-bold hover:bg-black hover:text-white transition-all">
            EDIT PROFILE
          </button>
        </div>
      </section>

      {/* PREFERENCES */}
      <section className="bg-white border border-gray-200 p-6 mb-8">
        <div className="flex items-center gap-3 mb-8">
          <Shield size={20} />

          <h2 className="text-2xl font-black">
            SYSTEM PREFERENCES
          </h2>
        </div>

        <div className="space-y-6">
          {/* ROW */}
          <div className="flex justify-between items-center border-b border-gray-100 pb-5">
            <div>
              <p className="font-black">
                DEFAULT CURRENCY
              </p>

              <p className="text-sm text-gray-400 mt-1">
                Preferred app currency
              </p>
            </div>

            <select className="border border-gray-200 px-5 py-3 bg-white font-bold">
              <option>USD</option>
              <option>INR</option>
              <option>EUR</option>
            </select>
          </div>

          {/* ROW */}
          <div className="flex justify-between items-center border-b border-gray-100 pb-5">
            <div>
              <p className="font-black">
                NOTIFICATIONS
              </p>

              <p className="text-sm text-gray-400 mt-1">
                Expense tracking alerts
              </p>
            </div>

            <button className="bg-black text-white px-5 py-3 font-bold">
              ENABLED
            </button>
          </div>

          {/* ROW */}
          <div className="flex justify-between items-center">
            <div>
              <p className="font-black">
                STORAGE MODE
              </p>

              <p className="text-sm text-gray-400 mt-1">
                Local browser storage
              </p>
            </div>

            <button className="border border-black px-5 py-3 font-bold">
              ACTIVE
            </button>
          </div>
        </div>
      </section>

      {/* DATA */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        {/* EXPORT */}
        <div className="bg-white border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <Download size={20} />

            <h2 className="text-xl font-black">
              EXPORT DATA
            </h2>
          </div>

          <p className="text-gray-500 mb-8">
            Download all expense records
            as CSV spreadsheet format.
          </p>

          <button
            onClick={exportData}
            className="bg-black text-white px-6 py-4 font-bold hover:bg-[#c2410c] transition-all"
          >
            EXPORT CSV
          </button>
        </div>

        {/* RESET */}
        <div className="bg-white border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <Trash2 size={20} />

            <h2 className="text-xl font-black">
              CLEAR DATA
            </h2>
          </div>

          <p className="text-gray-500 mb-8">
            Permanently remove all stored
            expense records.
          </p>

          <button
            onClick={clearData}
            className="bg-[#c2410c] text-white px-6 py-4 font-bold hover:opacity-90 transition-all"
          >
            DELETE ALL
          </button>
        </div>
      </section>

      {/* SYSTEM */}
      <section className="bg-white border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-8">
          <Database size={20} />

          <h2 className="text-2xl font-black">
            APPLICATION STATUS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="border border-gray-100 p-5">
            <p className="text-xs font-black text-gray-400 mb-3">
              VERSION
            </p>

            <h2 className="text-2xl font-black">
              V2.1
            </h2>
          </div>

          <div className="border border-gray-100 p-5">
            <p className="text-xs font-black text-gray-400 mb-3">
              STORAGE
            </p>

            <h2 className="text-2xl font-black">
              LOCAL
            </h2>
          </div>

          <div className="border border-gray-100 p-5">
            <p className="text-xs font-black text-gray-400 mb-3">
              STATUS
            </p>

            <h2 className="text-2xl font-black">
              ACTIVE
            </h2>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Settings