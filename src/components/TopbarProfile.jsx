function TopbarProfile({ setActivePage }) {
  return (
    <button
      onClick={() => setActivePage("SETTINGS")}
      className="w-12 h-12 rounded-2xl bg-white border border-gray-200 shadow-sm flex items-center justify-center hover:bg-black hover:text-white transition-all"
    >
      <span className="text-sm font-bold tracking-tight">
        RP
      </span>
    </button>
  )
}

export default TopbarProfile