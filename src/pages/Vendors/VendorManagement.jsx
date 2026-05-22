import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'

const initialVendors = [
  { id: 1, name: 'Urban Harvest Kitchen', email: 'contact@urbanharvest.com', phone: '+1 (555) 012 3456', capacity: 850, rating: 4.8, status: 'Active' },
  { id: 2, name: 'Zen Sushi Bar', email: 'order@zensushi.jp', phone: '+1 (555) 987 6543', capacity: 400, rating: 4.9, status: 'Active' },
  { id: 3, name: 'Rustic Crust Pizza', email: 'hello@rusticcrust.ca', phone: '+1 (555) 234 5678', capacity: 1000, rating: 4.2, status: 'Inactive' },
]

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`text-sm ${star <= Math.round(rating) ? 'text-orange-400' : 'text-white/20'}`}
        >
          ★
        </span>
      ))}
      <span className="text-white/50 text-xs ml-1">{rating}</span>
    </div>
  )
}

function VendorManagement() {
  const Navigate = useNavigate()
  const [vendors, setVendors] = useState(initialVendors)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All Status')
  const [ratingFilter, setRatingFilter] = useState('All Ratings')

  const filtered = vendors.filter((v) => {
    const matchSearch = v.name.toLowerCase().includes(search.toLowerCase()) ||
      v.email.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'All Status' || v.status === statusFilter
    const matchRating = ratingFilter === 'All Ratings' ||
      (ratingFilter === '4+' && v.rating >= 4) ||
      (ratingFilter === '3+' && v.rating >= 3)
    return matchSearch && matchStatus && matchRating
  })

  const handleDelete = (id) => {
    setVendors(vendors.filter((v) => v.id !== id))
  }

  return (
    <DashboardLayout>

      {/* Header */}
      <div className="flex items-center justify-between mb-6 ">
        <div>
          <h1 className="text-gray-900 text-2xl font-bold">Vendor Management</h1>
          <p className="text-gray-500 text-sm mt-1">
            Manage your restaurant partners, their capacities, and operational status.
          </p>
        </div>
        <button
          onClick={() => Navigate('/AddVendor')}
          className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
        >
          + Add Vendor
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-5">
        <input
          type="text"
          placeholder="Search by name, email or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 transition w-72 placeholder-gray-400"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none"
        >
          <option>All Status</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
        <select
          value={ratingFilter}
          onChange={(e) => setRatingFilter(e.target.value)}
          className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none"
        >
          <option>All Ratings</option>
          <option value="4+">4+ Stars</option>
          <option value="3+">3+ Stars</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-4">
        <table className="w-full">
          <thead>
            <tr className="text-gray-500 text-xs uppercase tracking-wide bg-gray-50">
              <th className="text-left px-5 py-4">Vendor</th>
              <th className="text-left px-5 py-4">Contact Info</th>
              <th className="text-left px-5 py-4">Capacity</th>
              <th className="text-left px-5 py-4">Rating</th>
              <th className="text-left px-5 py-4">Status</th>
              <th className="text-left px-5 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((vendor) => (
              <tr key={vendor.id} className="border-b border-gray-200 hover:bg-gray-100 transition">

                {/* Vendor */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-orange-500/20 flex items-center justify-center text-orange-400 font-bold text-sm">
                      {vendor.name.charAt(0)}
                    </div>
                    <span className="text-gray-900 text-sm font-medium">{vendor.name}</span>
                  </div>
                </td>

                {/* Contact */}
                <td className="px-5 py-4">
                  <p className="text-gray-900">{vendor.email}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{vendor.phone}</p>
                </td>

                {/* Capacity */}
                <td className="px-5 py-4">
                  <span className="text-gray-900 text-sm">{vendor.capacity.toLocaleString()}</span>
                  <span className="text-gray-500 text-xs ml-1">meals</span>
                </td>

                {/* Rating */}
                <td className="px-5 py-4">
                  <StarRating rating={vendor.rating} />
                </td>

                {/* Status */}
                <td className="px-5 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                    vendor.status === 'Active'
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-red-500/20 text-red-400'
                  }`}>
                    {vendor.status}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <button className="text-gray-500 hover:text-orange-500 transition">✏️</button>
                    <button
                      onClick={() => handleDelete(vendor.id)}
                      className="text-gray-500 hover:text-red-400 transition"
                    >
                      X
                    </button>
                  </div>
                </td>

              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer */}
        <div className="px-5 py-4 flex items-center justify-between text-gray-500 text-xs">
          <p className="text-gray-500 text-xs">
            Showing {filtered.length} of {vendors.length} vendors
          </p>
          <div className="flex gap-2">
            <button className="text-gray-500 text-xs hover:text-gray-900 px-2 py-1">Previous</button>
            <button className="bg-orange-500 text-white text-xs px-3 py-1 rounded">1</button>
            <button className="text-gray-500 text-xs hover:text-gray-900  px-2 py-1">Next</button>
          </div>
        </div>
      </div>

      {/* Bottom Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <p className="text-gray-500 text-xs mb-1">Total Registered Vendors</p>
          <p className="text-gray-900 text-xl font-bold">42</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <p className="text-gray-500 text-xs mb-1">Total Daily Capacity</p>
          <p className="text-gray-900 text-xl font-bold">15.2k <span className="text-green-400 text-xs">+15%</span></p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <p className="text-gray-500 text-xs mb-1">Top Performer</p>
          <p className="text-gray-900 text-sm font-bold">Fresh Bowls Co.</p>
        </div>
      </div>

    </DashboardLayout>
  )
}

export default VendorManagement
        
