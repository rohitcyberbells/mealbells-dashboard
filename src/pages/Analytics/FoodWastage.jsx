import { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { Utensils, AlertCircle, Percent, TrendingDown } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid
} from 'recharts'

const summaryStats = [
  { label: 'Recent Meals', value: '682', icon: Utensils },
  { label: 'Extra Meals', value: '48', icon: AlertCircle },
  { label: 'Avg Wastage', value: '7%', icon: Percent },
  { label: 'Wastage', value: '8.4%', icon: TrendingDown, alert: true },
]

const chartData = [
  { date: 'Oct 18', expected: 290, actual: 260 },
  { date: 'Oct 19', expected: 280, actual: 275 },
  { date: 'Oct 20', expected: 295, actual: 250 },
  { date: 'Oct 21', expected: 300, actual: 290 },
  { date: 'Oct 22', expected: 290, actual: 230 },
  { date: 'Oct 23', expected: 285, actual: 268 },
  { date: 'Oct 24', expected: 292, actual: 280 },
]

const wastageLog = [
  { date: 'Oct 25, 2023', ordered: 142, delivered: 138, consumed: 125, wasted: 13, pct: '9.4%', alert: true },
  { date: 'Oct 24, 2023', ordered: 156, delivered: 154, consumed: 148, wasted: 6, pct: '3.9%', alert: false },
  { date: 'Oct 23, 2023', ordered: 148, delivered: 145, consumed: 132, wasted: 13, pct: '8.9%', alert: true },
  { date: 'Oct 22, 2023', ordered: 162, delivered: 160, consumed: 155, wasted: 5, pct: '3.1%', alert: false },
  { date: 'Oct 21, 2023', ordered: 138, delivered: 135, consumed: 112, wasted: 23, pct: '17.0%', alert: true },
]

function FoodWastage() {
  return (
    <DashboardLayout>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 text-2xl font-bold">
            Food Wastage Report
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Track meal distribution efficiency and reduce food waste.
          </p>
        </div>

        <button className="bg-orange-500 text-white text-sm hover:bg-orange-600 px-4 py-2 rounded-lg transition">
           Share
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {summaryStats.map((stat) => {
  const Icon = stat.icon

  return (
    <div
      key={stat.label}
      className={`bg-white rounded-xl p-4 border shadow-sm ${
        stat.alert ? 'border-red-200 bg-red-50' : 'border-gray-200'
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <p className="text-gray-500 text-xs">{stat.label}</p>
        <Icon className="text-lg text-gray-600" />
      </div>

      <p className={`text-2xl font-bold ${
        stat.alert ? 'text-red-500' : 'text-gray-900'
      }`}>
        {stat.value}
      </p>
    </div>
  )
})}
      </div>

      {/* Chart */}
      <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm mb-6">
        <div className="flex items-center justify-between mb-4">
          <p className="text-gray-900 font-semibold">
            Expected vs Actual Meals
          </p>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <span className="w-2 h-2 rounded-full bg-orange-500 inline-block" />
              Expected
            </span>

            <span className="flex items-center gap-1 text-xs text-gray-500">
              <span className="w-2 h-2 rounded-full bg-orange-200 inline-block" />
              Actual
            </span>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData} barGap={4}>
            <CartesianGrid stroke="#e5e7eb" />

            <XAxis
              dataKey="date"
              tick={{ fill: '#6b7280', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fill: '#6b7280', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip 
            cursor={false}
            contentStyle={{ backgroundColor:'#fff', border: '1px solid #000', borderRadius: '8px',
            padding: '6px 6px', fontSize: '12px', color: '#111827'
            }}/>

            <Bar
              dataKey="expected"
              fill="#f97316"
              radius={[4, 4, 0, 0]}
            />

            <Bar
              dataKey="actual"
              fill="#fed7aa"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Wastage*/}
      <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm mb-6">
        <div className="px-5 py-4 flex items-center justify-between border-b border-gray-200">
          <p className="text-gray-900 font-semibold">
            Detailed Wastage Log
          </p>

          <button className="text-orange-500 text-xs hover:underline">
            Export Report
          </button>
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 text-gray-900 text-xs">
              <th className="text-left px-5 py-3">Date</th>
              <th className="text-left px-5 py-3">Ordered Meals</th>
              <th className="text-left px-5 py-3">Delivered Meals</th>
              <th className="text-left px-5 py-3">Consumed</th>
              <th className="text-left px-5 py-3">Wasted</th>
              <th className="text-left px-5 py-3">Waste %</th>
            </tr>
          </thead>

          <tbody>
            {wastageLog.map((row, i) => (
              <tr
                key={i}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="px-5 py-3 text-gray-900 text-sm">
                  {row.date}
                </td>
                <td className="px-5 py-3 text-gray-900 text-sm">
                  {row.ordered}
                </td>
                <td className="px-5 py-3 text-gray-900 text-sm">
                  {row.delivered}
                </td>
                <td className="px-5 py-3 text-gray-900 text-sm">
                  {row.consumed}
                </td>
                <td className="px-5 py-3 text-gray-900 text-sm">
                  {row.wasted}
                </td>

                <td className="px-5 py-3">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      row.alert
                        ? 'bg-red-100 text-red-500'
                        : 'bg-green-100 text-green-600'
                    }`}
                  >
                    {row.pct}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    

    <div className="grid grid-cols-2 gap-4 mb-6">

  {/* Card 1 */}
  <div className="bg-orange-50 rounded-xl p-5 border border-orange-200 shadow-sm flex flex-col">
    <div>
      <p className="text-gray-900 font-semibold mb-2">
        Optimize Your Next Week
      </p>

      <p className="text-gray-600 text-sm">
        Based on current wastage patterns, reducing Thursday's lunch
        order by 15% could save an estimated $1200 this month.
      </p>
    </div>

    <button className="mt-auto w-fit bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold px-4 py-2 rounded-lg transition">
      Adjust Orders
    </button>
  </div>

  {/* Card 2 */}
  <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm flex flex-col">
    <div>
      <h3 className="text-gray-900 font-semibold mb-2">
        AI Insight
      </h3>

      <p className="text-gray-700 text-sm">
        "Wastage typically peaks on Thursdays due to high remote-work
        attendance. Consider implementing a 'Confirm Lunch'
        notification for Thursdays."
      </p>
    </div>

    <button className="mt-4 w-fit bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold px-4 py-2 rounded-lg transition">
      Enable Notifications
    </button>
  </div>

</div>

    </DashboardLayout>
    
  )
}

export default FoodWastage