import { useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { Utensils, TrendingUp, Flame, Clock } from 'lucide-react'
import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, PieChart, Pie, Cell
} from 'recharts'

const mealsOverTime = [
  { day: 'Mon', veg: 120, nonVeg: 200 },
  { day: 'Tue', veg: 150, nonVeg: 220 },
  { day: 'Wed', veg: 130, nonVeg: 180 },
  { day: 'Thu', veg: 170, nonVeg: 250 },
  { day: 'Fri', veg: 160, nonVeg: 230 },
  { day: 'Sat', veg: 80, nonVeg: 100 },
  { day: 'Sun', veg: 60, nonVeg: 80 },
]

const vegPieData = [
  { name: 'Non Veg', value: 75 },
  { name: 'Vegetarian', value: 25 },

]

const PIE_COLORS = ['#f97316', '#fb923c', '#fed7aa']

const activeUsers = [
  { day: 'Mon', users: 180 },
  { day: 'Tue', users: 220 },
  { day: 'Wed', users: 195 },
  { day: 'Thu', users: 240 },
  { day: 'Fri', users: 260 },
  { day: 'Sat', users: 120 },
  { day: 'Sun', users: 90 },
]

const heatmapData = [
  { label: 'Mon', slots: [3, 5, 8, 7, 4, 2, 6] },
  { label: 'Tue', slots: [6, 8, 9, 5, 7, 3, 4] },
  { label: 'Wed', slots: [4, 6, 7, 8, 5, 4, 3] },
  { label: 'Thu', slots: [7, 9, 6, 4, 8, 5, 7] },
  { label: 'Fri', slots: [5, 7, 8, 9, 6, 4, 5] },
]

const liveFeed = [
  { time: '12:45 PM', employee: 'Arjun Sharma', department: 'Engineering', item: 'Chicken Teriyaki Bento', status: 'Served' },
  { time: '12:42 PM', employee: 'Elena Rodriguez', department: 'Product Design', item: 'Classic Veg Thali', status: 'Served' },
  { time: '12:38 PM', employee: 'Marcus Chen', department: 'Human Resources', item: 'Mediterranean Salad', status: 'Error' },
]

const statusColors = {
  Served: 'bg-green-100 text-green-600',
  Pending: 'bg-yellow-100 text-yellow-600',
  Error: 'bg-red-100 text-red-600',
}

function HeatmapCell({ value }) {
  const intensity = value / 9
  const bg = `rgba(249, 115, 22, ${0.15 + intensity * 0.7})`

  return (
    <div
      className="w-7 h-7 rounded"
      style={{ background: bg }}
      title={`Value: ${value}`}
    />
  )
}

function ConsumptionAnalytics() {
  return (
    <DashboardLayout>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 text-2xl font-bold">
            Consumption Analytics
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Detailed breakdown of food utilization and employee demand.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            {['Last Week', 'This Month'].map((opt) => (
              <button
                key={opt}
                className="px-4 py-2 text-xs text-gray-600 hover:bg-orange-300 transition"
              >
                {opt}
              </button>
            ))}
          </div>

          <button className="bg-orange-500 text-white text-sm hover:bg-orange-600 px-4 py-2 rounded-lg transition">
            Export CSV
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Meals', value: '4,892', icon: Utensils, change: '+12.4%' },
          { label: 'Popularity', value: '98%', icon: TrendingUp, change: '+2.1%' },
          { label: 'Most Ordered', value: 'Chicken Teriyaki', icon: Flame, change: '' },
          { label: 'Peak Day', value: 'Fridays', icon: Clock, change: '' },
        ].map((card) => {
          const Icon = card.icon
          return (
          <div
            key={card.label}
            className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-500 text-xs">{card.label}</p>
              <Icon size={20} className="text-orange-500" />
            </div>
            <p className="text-gray-900 font-bold text-lg">{card.value}</p>
            {card.change && (
              <p className="text-green-500 text-xs mt-1">{card.change}</p>
            )}
          </div>
        )
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">

        {/* Line Chart */}
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <p className="text-gray-900 font-semibold mb-4">
            Meals Consumed Over Time
          </p>

          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={mealsOverTime}>
              <CartesianGrid stroke="#f3f4f6" />
              <XAxis dataKey="day" tick={{ fill: '#6b7280', fontSize: 12 }} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
          
              
              <Line type="monotone" dataKey="veg" stroke="#f97316" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="nonVeg" stroke="#fb923c" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <p className="text-gray-900 font-semibold mb-4">
            Veg vs Non-Veg Consumption
          </p>

          <div className="flex items-center justify-around">
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie data={vegPieData} innerRadius={55} outerRadius={80} dataKey="value">
                  {vegPieData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            <div>
              <p className="text-gray-900 text-3xl font-bold">4,892</p>

              <div className="flex flex-col gap-2 mt-2">
                {vegPieData.map((item, i) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: PIE_COLORS[i] }} />
                    <span className="text-gray-500 text-xs">{item.name}</span>
                    <span className="text-gray-700 text-xs ml-auto">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">

        {/* Bar Chart */}
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <p className="text-gray-900 font-semibold mb-4">
            Most Active Users by Day
          </p>

          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={activeUsers}>
              <XAxis dataKey="day" tick={{ fill: '#6b7280', fontSize: 12 }} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
              <Tooltip 
        cursor={false}
        contentStyle={{ backgroundColor:'#fff', border: '1px solid #000', borderRadius: '8px',
          padding: '6px 6px', fontSize: '12px', color: '#111827'
         }}/>
              <Bar dataKey="users" fill="#f97316" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Heatmap */}
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <p className="text-gray-900 font-semibold mb-4">
            Peak Consumption Days
          </p>

          <div className="flex flex-col gap-2">
            {heatmapData.map((row) => (
              <div key={row.label} className="flex items-center gap-2">
                <span className="text-gray-500 text-xs w-8">{row.label}</span>
                <div className="flex gap-1.5">
                  {row.slots.map((val, i) => (
                    <HeatmapCell key={i} value={val} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Live Feed */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">

        <div className="px-5 py-4 border-b border-gray-200">
          <p className="text-gray-900 font-semibold">
            Live Consumption Feed
          </p>
        </div>

        <table className="w-full">
          <thead>
            <tr className="text-gray-500 text-xs border-b border-gray-200">
              <th className="text-left px-5 py-3">Time</th>
              <th className="text-left px-5 py-3">Employee</th>
              <th className="text-left px-5 py-3">Department</th>
              <th className="text-left px-5 py-3">Item</th>
              <th className="text-left px-5 py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {liveFeed.map((row, i) => (
              <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="px-5 py-3 text-gray-500 text-sm">{row.time}</td>
                <td className="px-5 py-3 text-gray-900 text-sm font-medium">{row.employee}</td>
                <td className="px-5 py-3 text-gray-500 text-sm">{row.department}</td>
                <td className="px-5 py-3 text-gray-700 text-sm">{row.item}</td>
                <td className="px-5 py-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[row.status]}`}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </DashboardLayout>
  )
}

export default ConsumptionAnalytics