import { useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts'

const barData = [
  { day: 'Mon', present: 248 },
  { day: 'Tue', present: 252 },
  { day: 'Wed', present: 230 },
  { day: 'Thu', present: 260 },
  { day: 'Fri', present: 245 },
]

const pieData = [
  { name: 'Present', value: 84 },
  { name: 'Absent', value: 16 },
]

const COLORS = ['#f97316', '#e5e7eb']

const dailyDetails = [
  { date: 'Oct 24, 2023', present: 248, absent: 42, total: 290, compliance: 85 },
  { date: 'Oct 23, 2023', present: 252, absent: 38, total: 290, compliance: 87 },
  { date: 'Oct 22, 2023', present: 230, absent: 60, total: 290, compliance: 79 },
]

function ComplianceBar({ value }) {
  const color = value >= 85 ? '#22c55e' : value >= 75 ? '#f97316' : '#ef4444'

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 bg-gray-200 rounded-full h-1.5">
        <div
          className="h-1.5 rounded-full transition-all"
          style={{ width: `${value}%`, background: color }}
        />
      </div>
      <span className="text-gray-500 text-xs w-8">{value}%</span>
    </div>
  )
}

function Attendance() {
  const [dateRange, setDateRange] = useState('Last 7 Days')
  const [department, setDepartment] = useState('All Departments')
  const [vendor, setVendor] = useState('All Vendors')
  const [mealType, setMealType] = useState('All Types')

  return (
    <DashboardLayout>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 text-2xl font-bold">
            Attendance Summary
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Real-time meal attendance and meal requirement analytics.
          </p>
        </div>

        <button className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition">
          Export Report
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        {[
          { label: dateRange, options: ['Last 7 Days', 'Last 30 Days', 'Last 3 Months'], setter: setDateRange },
          { label: department, options: ['All Departments', 'Engineering', 'Marketing', 'Sales'], setter: setDepartment },
          { label: vendor, options: ['All Vendors', 'Urban Harvest', 'Zen Sushi', 'Rustic Crust'], setter: setVendor },
          { label: mealType, options: ['All Types', 'Veg', 'Non-Veg', 'Vegan'], setter: setMealType },
        ].map((filter, i) => (
          <select
            key={i}
            value={filter.label}
            onChange={(e) => filter.setter(e.target.value)}
            className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 transition shadow-sm"
          >
            {filter.options.map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        ))}

        <button className="text-orange-500 text-sm hover:underline">
          Clear Filters
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Attendance Percentage', value: '84.2%', sub: '+3.8%', positive: true },
          { label: 'Total Present', value: '1,248', sub: '', positive: true },
          { label: 'Total Absent', value: '234', sub: '', positive: false },
          { label: 'Total Boxes Required', value: '1,482', sub: '', positive: true },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm"
          >
            <p className="text-gray-500 text-xs mb-2">{stat.label}</p>
            <p className="text-gray-900 text-2xl font-bold">{stat.value}</p>
            {stat.sub && (
              <p className={`text-xs mt-1 ${stat.positive ? 'text-green-500' : 'text-red-500'}`}>
                {stat.sub}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">

        {/* Bar Chart */}
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <p className="text-gray-900 font-semibold mb-4">Attendance by Day</p>

          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData}>
              <XAxis dataKey="day" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
               <Tooltip 
        cursor={false}
        contentStyle={{ backgroundColor:'#fff', border: '1px solid #fff', borderRadius: '8px',
          padding: '6px 6px', fontSize: '12px', color: '#111827'
         }}/>
               
              <Bar dataKey="present" fill="#f97316" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <p className="text-gray-900 font-semibold mb-4">Present vs Absent</p>

          <div className="flex items-center justify-center gap-8">
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  dataKey="value"
                >
                  {pieData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            <div>
              <p className="text-gray-900 text-3xl font-bold">84%</p>
              <p className="text-gray-500 text-xs mb-3">Present</p>

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                  <span className="text-gray-500 text-xs">Present</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                  <span className="text-gray-500 text-xs">Absent</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">

        <div className="px-5 py-4 flex justify-between border-b border-gray-200">
          <p className="text-gray-900 font-semibold">Daily Attendance Details</p>
        </div>

        <table className="w-full">
          <thead>
            <tr className="text-gray-500 text-xs border-b border-gray-200">
              <th className="text-left px-5 py-3">Date</th>
              <th className="text-left px-5 py-3">Present</th>
              <th className="text-left px-5 py-3">Absent</th>
              <th className="text-left px-5 py-3">Total Meals</th>
              <th className="text-left px-5 py-3">Compliance</th>
              <th className="text-left px-5 py-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {dailyDetails.map((row, i) => (
              <tr key={i} className="border-b border-gray-100 hover:bg-gray-50 transition">
                <td className="px-5 py-4 text-gray-700 text-sm">{row.date}</td>
                <td className="px-5 py-4 text-gray-900 text-sm font-medium">{row.present}</td>
                <td className="px-5 py-4 text-gray-500 text-sm">{row.absent}</td>
                <td className="px-5 py-4 text-gray-700 text-sm">{row.total}</td>
                <td className="px-5 py-4 w-40">
                  <ComplianceBar value={row.compliance} />
                </td>
                <td className="px-5 py-4">
                  <button className="text-orange-500 text-xs hover:underline">
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </DashboardLayout>
  )
}

export default Attendance
