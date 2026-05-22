import DashboardLayout from '../../components/layout/DashboardLayout'
import { TrendingUp, Star, CheckCircle, Award } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts'

const topStats = [
  { label: 'Delivery Timeliness', value: '94.8%', positive: true, icon: TrendingUp },
  { label: 'Avg Rating', value: '4.7', stars: true, icon: Star },
  { label: 'Menu Accuracy', value: '98.2%', positive: true, icon: CheckCircle },
  { label: 'Quality Score', value: '88', icon: Award },
]

const deliveryData = [
  { days: 'Mon', onTime: 92 },
  { days: 'Tue', onTime: 98 },
  { days: 'Wed', onTime: 85 },
  { days: 'Thu', onTime: 96 },
  { days: 'Fri', onTime: 89 },
]

const ratingTrend = [
  { month: 'Jun', rating: 4.2 },
  { month: 'Jul', rating: 4.4 },
  { month: 'Aug', rating: 4.3 },
  { month: 'Sep', rating: 4.6 },
  { month: 'Oct', rating: 4.7 },
]

const feedbackData = [
  { name: 'Excellent', value: 60 },,
  { name: 'Average', value: 10 },,
]

const FEEDBACK_COLORS = ['#f97316', '#fb923c', '#fed7aa', '#e5e7eb']

const recentFeedback = [
  { dish: 'Chicken Teriyaki Bento', date: 'Oct 24', rating: 5, complaints: 'None', deliverystatus: 'On Time' },
  { dish: 'Superfood Quinoa Salad', date: 'Oct 24', rating: 4, complaints: 'slightly cold on arrival', deliverystatus: 'Delayed' },
  { dish: 'Red Thai Curry', date: 'Oct 23', rating: 5, complaints: 'None', deliverystatus: 'On Time' },
]

function StarRating({ value }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={`text-sm ${s <= value ? 'text-orange-400' : 'text-gray-300'}`}>★</span>
      ))}
    </div>
  )
}

function VendorPerformance() {
  return (
    <DashboardLayout>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 text-2xl font-bold">Vendor Performance</h1>
          <p className="text-gray-500 text-sm mt-1">
            Monitor vendor delivery metrics, ratings, and active menu items.
          </p>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {topStats.map((stat) => {
          const Icon = stat.icon
          return (
          <div key={stat.label} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-500 text-xs">{stat.label}</p>
              <Icon size={20} className="text-orange-500" />
            </div>

            {stat.stars ? (
              <div>
                <p className="text-gray-900 text-2xl font-bold mb-1">
                  {stat.value}
                </p>
                <StarRating value={Math.round(parseFloat(stat.value))} />
              </div>
            ) : (
              <p className={`text-2xl font-bold ${stat.positive ? 'text-green-500' : 'text-gray-900'}`}>
                {stat.value}
              </p>
            )}
          </div>
        )
        })}
      </div>

      {/* MAIN CHART ROW */}
      <div className="flex flex-col lg:flex-row gap-4 items-start mb-4">
        {/* LEFT */}
<div className="flex-1 w-full flex flex-col gap-4">

  {/* Delivery Chart */}
  <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
    <p className="text-gray-900 font-semibold mb-4">Delivery Times</p>
     <div className=" sm:h-[200px] lg:h-[400px]">
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={deliveryData}>

       
       <defs>
       <linearGradient id="orangeGradient" x1="0" y1="1" x2="0" y2="0">
       <stop offset="0%" stopColor="#FF7A00" stopOpacity={0.05} />
        <stop offset="100%" stopColor="#FF7A00" stopOpacity={0.8} />
        </linearGradient>
        </defs>

        <XAxis dataKey="days" tick={{ fill: '#9ca3af', fontSize: 12 }} />
        <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} />
        
        <Tooltip 
        cursor={false}
        contentStyle={{ backgroundColor:'#fff', border: '1px solid #000', borderRadius: '8px',
          padding: '6px 6px', fontSize: '12px', color: '#111827'
         }}/>

         
        <Bar dataKey="onTime" fill="url(#orangeGradient)" radius={[4, 4, 0, 0]} />

      </BarChart>
    </ResponsiveContainer>
    </div>
  </div>
</div>
    

        {/* RIGHT */}
        <div className="lg:w-[420px] flex flex-col gap-4 w-full">

          {/* Rating Trend */}
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <p className="text-gray-900 font-semibold mb-4">Star Rating Trend</p>

            <ResponsiveContainer width="100%" height={150}>
              <BarChart data={ratingTrend}>
                <XAxis dataKey="month" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <YAxis domain={[3.5, 5]} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                
                <Tooltip 
        cursor={false}
        contentStyle={{ backgroundColor:'#fff', border: '1px solid #000', borderRadius: '8px',
          padding: '6px 6px', fontSize: '12px', color: '#111827'
         }}/>
                <Bar dataKey="rating" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* PIE CHART */}
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm flex flex-col">
            <p className="text-gray-900 font-semibold mb-3">Feedback Ratio</p>

            <div className="h-[150px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={feedbackData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={65}
                    dataKey="value"
                  >
                    {feedbackData.map((_, i) => (
                      <Cell key={i} fill={FEEDBACK_COLORS[i]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/*  */}
            <div className="flex flex-col gap-2 mt-2">
              {feedbackData.map((item, i) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ background: FEEDBACK_COLORS[i] }}
                    />
                    <span className="text-xs text-gray-500">{item.name}</span>
                  </div>
                  <span className="text-xs font-medium text-gray-700">
                    {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

    {/* Recent Feedback & Delivery */}
<div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
  <p className="text-gray-900 font-semibold mb-4">
    Recent Feedback & Delivery
  </p>

  {/* TABLE HEADER */}
  <div className="grid grid-cols-5 text-xs text-gray-500 font-semibold border-b pb-2 mb-2">
    <span>Date</span>
    <span>Dish</span>
    <span>Rating</span>
    <span>Complaints</span>
    <span>Delivery Status</span>
  </div>

   {/* TABLE ROWS */}
<div className="flex col-1  lg:flex-col gap-2">
  {recentFeedback.map((fb, i) => (
    <div
      key={i}
      className="grid grid-cols-5 items-center bg-gray-50 rounded-lg px-3 py-2 text-sm"
    >
      {/* Date */}
      <span className="text-gray-600">{fb.date}</span>

      {/* Dish */}
      <span className="text-gray-900 font-medium truncate">
        {fb.dish}
      </span>

      {/* Rating */}
      <StarRating value={fb.rating} />

      {/* Complaints */}
      <span className="text-gray-500 text-xs truncate">
        {fb.complaints}
      </span>

      {/* Delivery Status */}
      <span
        className={`text-xs px-2 py-1 rounded-full w-fit ${
          fb.deliverystatus === 'On Time'
            ? 'bg-green-100 text-green-600'
            : 'bg-red-100 text-red-500'
        }`}
      >
        {fb.deliverystatus}
      </span>
    </div>
  ))}
</div>
</div>

    </DashboardLayout>
  )
}

export default VendorPerformance