import DashboardLayout from '../components/layout/DashboardLayout'
import StatCard from '../components/ui/StatCard'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const stats = [
  { title: 'Total Users', value: '1,284', change: '+12.5% this month', icon: '', positive: true },
  { title: 'Total Vendors', value: '42', change: '100% delivery rate', icon: '', positive: true },
  { title: 'Meals Today', value: '856', change: '+7.84% daily avg', icon: '', positive: true },
  { title: 'Attendance %', value: '92.4%', change: '-3.1% from average', icon: '', positive: false },
]

const mealsData = [
  { day: 'Mon', meals: 620 },
  { day: 'Tue', meals: 780 },
  { day: 'Wed', meals: 700 },
  { day: 'Thu', meals: 850 },
  { day: 'Fri', meals: 920 },
  { day: 'Sat', meals: 400 },
  { day: 'Sun', meals: 300 },
]

const attendanceData = [
  { day: 'Mon', present: 80, absent: 20 },
  { day: 'Tue', present: 88, absent: 12 },
  { day: 'Wed', present: 75, absent: 25 },
  { day: 'Thu', present: 92, absent: 8 },
  { day: 'Fri', present: 95, absent: 5 },
  { day: 'Sat', present: 40, absent: 60 },
  { day: 'Sun', present: 30, absent: 70 },
]

const recentActivity = [
  { date: 'Oct 24, 2023', user: 'Sarah Jenkins', action: 'Meal Choice Updated', status: 'Success' },
  { date: 'Oct 24, 2023', user: 'Michael K.', action: 'Menu Inventory Sync', status: 'Pending' },
  { date: 'Oct 24, 2023', user: 'David Lee', action: 'Refund Requested', status: 'Critical' },
]

const statusColors = {
  Success: 'bg-green-100 text-green-600',
  Pending: 'bg-yellow-100 text-yellow-600',
  Critical: 'bg-red-100 text-red-600',
}

function Dashboard() {
  return (
    <DashboardLayout>

    {/* Header */}
<div className="flex items-center justify-between mb-6 ">
  <div>
    <h1 className="text-gray-900 text-2xl font-bold">
      Analytics Dashboard
    </h1>

    <p className="text-gray-500 text-sm mt-1">
      Real-time overview of business operations and user activity.
    </p>
  </div>

  <button className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition">
    Export Data
  </button>
</div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>
{/* Charts Row */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">

  {/* Meals Bar Chart */}
  <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
    <div className="flex items-center justify-between mb-4">
      <p className="text-gray-900 font-semibold">
        Meals Delivered This Week
      </p>

      <span className="text-gray-500 text-xs">
        Last 7 Days
      </span>
    </div>

    <ResponsiveContainer width="100%" height={200}>
      <BarChart
        data={mealsData}
        barSize={25}
        barCategoryGap="30%" >
        <XAxis
          dataKey="day"
          tick={{ fill: '#6B7280', fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />

        <YAxis hide />

        <Tooltip 
        cursor={false}
        contentStyle={{ backgroundColor:'#fff', border: '1px solid #000', borderRadius: '8px',
          padding: '6px 6px', fontSize: '12px', color: '#111827'
         }}/>
         
        <Bar
          dataKey="meals"
          fill="#f97316"
          radius={[4, 4, 0, 0]}

        />
      </BarChart>
    </ResponsiveContainer>
  </div>

  {/* Attendance Bar Chart */}
  <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
    <div className="flex items-center justify-between mb-4">
      <p className="text-gray-900 font-semibold">
        Daily Attendance Trend
      </p>

      <span className="text-gray-500 text-xs">
        Last 7 Days
      </span>
    </div>

    <ResponsiveContainer width="100%" height={200}>
      <BarChart
        data={attendanceData}
        barSize={25}
        barCategoryGap="30%"
      >
        <XAxis
          dataKey="day"
          tick={{ fill: '#6B7280', fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />

        <YAxis hide />

         <Tooltip 
        cursor={false}
        contentStyle={{ backgroundColor:'#fff', border: '1px solid #000', borderRadius: '8px',
          padding: '6px 6px', fontSize: '12px', color: '#111827'
         }}/>

        <Bar
          dataKey="present"
          fill="#f97316"
          radius={[4, 4, 0, 0]}
        />

      </BarChart>
    </ResponsiveContainer>
  </div>

</div>
      {/* Recent Activity */}
      <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <p className="text-gray-900 font-semibold">
            Recent Activity
          </p>

          <button className="text-orange-500 text-xs hover:underline">
            Filter
          </button>
        </div>

        <table className="w-full">
          <thead>
            <tr className="text-gray-500 text-xs border-b border-gray-200">
              <th className="text-left pb-3">Date & Time</th>
              <th className="text-left pb-3">User</th>
              <th className="text-left pb-3">Action</th>
              <th className="text-left pb-3">Status</th>
              <th className="text-left pb-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {recentActivity.map((row, i) => (
              <tr key={i} className="border-b border-gray-100 text-sm">
                <td className="py-3 text-gray-500">
                  {row.date}
                </td>

                <td className="py-3 text-gray-900">
                  {row.user}
                </td>

                <td className="py-3 text-gray-700">
                  {row.action}
                </td>

                <td className="py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[row.status]}`}>
                    {row.status}
                  </span>
                </td>

                <td className="py-3">
                  <button className="text-gray-400 hover:text-gray-700 transition text-lg">
                    ⋯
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

export default Dashboard