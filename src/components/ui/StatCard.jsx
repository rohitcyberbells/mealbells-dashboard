function StatCard({ title, value, change, icon, positive }) {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">

      <div className="flex items-center justify-between mb-3">
        <p className="text-gray-500 text-sm">
          {title}
        </p>

        <span className="text-2xl">
          {icon}
        </span>
      </div>

      <p className="text-gray-900 text-2xl font-bold mb-1">
        {value}
      </p>

      <p
        className={`text-xs ${
          positive ? 'text-green-500' : 'text-red-500'
        }`}
      >
        {change}
      </p>

    </div>
  )
}

export default StatCard