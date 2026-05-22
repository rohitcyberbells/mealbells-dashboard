import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Salmon from '../../assets/Images/Salmon.jpg'
import BBQRibs from '../../assets/Images/BBQRibs.jpg'
import PaneerTikka from '../../assets/Images/PaneerTikka.jpg'
import AvocadoBuddhaBowl from '../../assets/Images/AvocadoBuddhaBowl.jpg'

const initialDishes = [
  {
    id: 1,
    name: 'Grilled Salmon Teriyaki',
    vendor: 'The Healthy Kitchen',
    category: 'Non-Veg',
    image: Salmon,

  },
  {
    id: 2,
    name: 'Paneer Tikka',
    vendor: 'Spice Route',
    category: 'Veg',
    image: PaneerTikka,

  },
  {
    id: 3,
    name: 'Avocado Buddha Bowl',
    vendor: 'Green Gourmet',
    category: 'Veg',
    image: AvocadoBuddhaBowl,

  },
  {
    id: 4,
    name: 'Smoked BBQ Ribs',
    vendor: 'Spice Route',
    category: 'Non-Veg',
    image: BBQRibs,
  },

]

const categories = ['All', 'Veg', 'Non-Veg']

function StarRating({ value }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={`text-xs ${s <= Math.round(value) ? 'text-orange-400' : 'text-white/20'}`}>
          ★
        </span>
      ))}
      <span className="text-white/40 text-xs ml-1">{value}</span>
    </div>
  )
}

function MenuOverview() {
  const navigate = useNavigate()
  const [dishes, setDishes] = useState(initialDishes)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [vendorFilter, setVendorFilter] = useState('All Vendors')

  const vendors = ['All Vendors', ...new Set(initialDishes.map((d) => d.vendor))]

  const filtered = dishes.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase())
    const matchCategory = category === 'All' || d.category === category
    const matchVendor = vendorFilter === 'All Vendors' || d.vendor === vendorFilter
    return matchSearch && matchCategory && matchVendor
  })

  const toggleAvailability = (id) => {
    setDishes(dishes.map((d) =>
      d.id === id ? { ...d, available: !d.available } : d
    ))
  }

  const handleDelete = (id) => {
    setDishes(dishes.filter((d) => d.id !== id))
  }

  return (
    <DashboardLayout>

      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h1 className="text-gray-900 text-2xl font-bold">Menu Overview</h1>
          <p className="text-gray-500 text-sm mt-1">
            Manage and organize your catering menu across vendors.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <select
            value={vendorFilter}
            onChange={(e) => setVendorFilter(e.target.value)}
            className="bg-white border border-black/10 text-black text-sm rounded-lg px-4 py-2 outline-none"
          >
            {vendors.map((v) => <option key={v}>{v}</option>)}
          </select>
          <button
            onClick={() => navigate('/MenuOverview/AddDish')}
            className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
          >
            + Add Dish
          </button>
        </div>
      </div>

      {/* Search Category Filter */}
      <div className="flex flex-col gap-3 mb-6 sm:flex-row sm:items-center">
        <input
          type="text"
          placeholder="Search dishes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 transition w-full sm:w-72 placeholder-gray-400"
        />
        <div className="flex flex-wrap bg-white rounded-lg border border-gray-200 overflow-hidden">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 text-xs font-medium transition ${
                category === cat
                  ? 'bg-orange-500 text-black'
                  : 'text-black hover:text-black hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Dish Cards Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 mb-6">
        {filtered.map((dish) => (
          <div
            key={dish.id}
            className={`bg-white border-gray-200 rounded-xl border overflow-hidden transition ${
              dish.available ? 'border-white/5' : 'border-red-500/20 opacity-70'
            }`}
          >
          
          {/* Image Area */}
<div className="h-52 relative overflow-hidden bg-gray-100">
  <img
    src={dish.image}
    alt={dish.name}
    className="w-full h-full min-w-full min-h-full object-cover object-center"
  />

  <span
    className={`absolute top-3 left-2 text-xs px-2 py-1 rounded-full font-medium ${
      dish.category === 'Veg'
        ? 'bg-green-300 text-green-700 '
        : 'bg-red-300 text-red-700 '
    }`}
  >
    {dish.category}
  </span>
</div>

            {/* Content */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-1">
               <h3 className="text-gray-900 text-sm font-semibold">{dish.name}</h3>
              </div>

              <p className="text-orange-500 text-xs mb-2">{dish.vendor}</p>
               <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                
                {/*Para */}
                <p className="text-gray-500 text-sm leading-relaxed mb-3">
                
                </p>
      

  
                
                <div className="flex items-center justify-end w-full gap-2">
                  <button
                    onClick={() => handleDelete(dish.id)}
                    className="bg-orange-500 rounded-lg text-white px-4 py-2.5 hover:text-white hover:bg-orange-600 transition text-sm" >
                    Edit
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Add New Card */}
        <button
          onClick={() => navigate('/MenuOverview/AddDish')}
          className="bg-white border-2 border-dashed border-gray-300 rounded-xl h-90 flex flex-col items-center justify-center gap-2 hover:border-orange-500/50 hover:bg-orange-500/5 transition"
        >
          <span className="text-3xl text-gray-400">+</span>
          <span className="text-black text-sm">Add New Item</span>
          <span className="text-gray-500 text-xs">Create a new dish entry</span>
        </button>
      </div>

    </DashboardLayout>
  )
}

export default MenuOverview