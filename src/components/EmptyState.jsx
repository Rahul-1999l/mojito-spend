function EmptyState({ title, subtitle }) {
  return (
    <div className="bg-white border-2 border-dashed border-gray-300 p-10 md:p-16 flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 bg-black mb-6 flex items-center justify-center">
        <span className="text-white text-3xl font-black">!</span>
      </div>

      <h2 className="text-2xl md:text-3xl font-black mb-3">
        {title}
      </h2>

      <p className="text-gray-500 font-bold max-w-[420px] leading-relaxed">
        {subtitle}
      </p>

      <p className="text-xs font-black text-[#c2410c] mt-6">
        GO TO DASHBOARD TO ADD A NEW EXPENSE
      </p>
    </div>
  )
}

export default EmptyState