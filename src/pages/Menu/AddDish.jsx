import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'

const vendors = [
  'Urban Harvest Kitchen',
  'Zen Sushi Bar',
  'Rustic Crust Pizza',
  'Fresh Bowls Co.',
  'Spice Garden',
]

const dietTypes = ['Veg', 'Non-Veg']


function AddDish() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    description: '',
    vendor: '',
    diet: 'Veg',
    allergens: [],
    available: 'Monday - Friday',
    photo: null,
  })

  const [photoPreview, setPhotoPreview] = useState(null)

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const toggleAllergen = (allergen) => {
    setForm((prev) => ({
      ...prev,
      allergens: prev.allergens.includes(allergen)
        ? prev.allergens.filter((a) => a !== allergen)
        : [...prev.allergens, allergen],
    }))
  }

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0]

    if (file) {
      handleChange('photo', file)
      setPhotoPreview(URL.createObjectURL(file))
    }
  }

  const handleSave = () => {
    console.log(form)
    alert('Dish Saved!')
  }

  return (
    <DashboardLayout>
         <div className="p-8 bg-[#F7F8FC] min-h-screen">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Add/Edit Dish
          </h1>
           <p className="text-gray-500 text-sm mt-1">
            Configure dish details, dietary preferences, and availability.
          </p>
        </div>

        <button
          onClick={() => navigate('/Dashboard')}
          className="bg-orange-500 text-sm text-white rounded-lg p-4 m-2 hover:text-white transition"
      > ← Back To DashBoard
        </button>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-lg border border-orange-100 shadow-sm p-8">

        {/* Top Row */}
        <div className="grid grid-cols-2 gap-6 mb-6">

          {/* Dish Name */}
          <div>
            <label className="text-xs uppercase tracking-wide text-gray-400 font-medium mb-2 block">
              Dish Name
            </label>

            <input
              type="text"
              value={form.name}
              onChange={(e) =>
                handleChange('name', e.target.value)
              }
              placeholder="Enter dish name"
              className="w-full bg-[#FAFAFC] border border-gray-200 rounded-lg px-4 py-3 text-gray-900 outline-none focus:border-orange-500"
            />
          </div>

          {/* Dish Type */}
          <div>
            <label className="text-xs uppercase tracking-wide text-gray-400 font-medium mb-2 block rounded-lg">
              Dish Type
            </label>

            <div className="flex gap-3">
              {dietTypes.map((type) => (
                <button
                  key={type}
                  onClick={() =>
                    handleChange('diet', type)
                  }
                  className={`flex-1 rounded-lg py-3 text-sm font-medium transition ${
                    form.diet === type
                      ? 'bg-orange-500 text-white'
                      : 'bg-[#FAFAFC] border border-gray-200 text-gray-600'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mb-8">
          <label className="text-xs uppercase tracking-wide text-gray-400 font-medium mb-2 block">
            Description
          </label>

          <textarea
            rows={4}
            value={form.description}
            onChange={(e) =>
              handleChange(
                'description',
                e.target.value
              )
            }
            placeholder="Enter dish description"
            className="w-full bg-[#FAFAFC] border border-gray-200 rounded-lg px-4 py-4 text-gray-900 outline-none resize-none focus:border-orange-500"
          />
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-2 gap-8 mb-8">

          {/* Upload */}
          <div>
            <label className="text-xs uppercase tracking-wide text-gray-400 font-medium mb-3 block">
              Dish Image
            </label>

            <div
              onClick={() =>
                document
                  .getElementById('photoInput')
                  .click()
              }
              className="bg-[#FAFAFC] border-2 border-dashed border-orange-200 rounded-lg h-[320px] flex items-center justify-center cursor-pointer overflow-hidden hover:border-orange-400 transition"
            >
              {photoPreview ? (
                <img
                  src={photoPreview}
                  alt="dish"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center">
                  <p className="text4xl text-orange-400 mb-4">

                  </p>

                  <p className="font-medium text-gray-700">
                    Upload Dish Photo
                  </p>

                  <p className="text-sm text-gray-400 mt-1">
                    PNG, JPG up to 5MB
                  </p>
                </div>
              )}
            </div>

            <input
              id="photoInput"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoUpload}
            />
          </div>

          {/* Right Side */}
          <div className="space-y-6">

            {/* Vendor */}
            <div>
              <label className="text-xs uppercase tracking-wide text-gray-400 font-medium mb-2 block">
                Vendor
              </label>

              <select
                value={form.vendor}
                onChange={(e) =>
                  handleChange(
                    'vendor',
                    e.target.value
                  )
                }
                className="w-full bg-[#FAFAFC] border border-gray-200 rounded-lg px-4 py-3 text-gray-700 outline-none focus:border-orange-500"
              >
                <option value="">
                  Select Vendor
                </option>

                {vendors.map((v) => (
                  <option key={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            {/* Availability */}
            <div>
              <label className="text-xs uppercase tracking-wide text-gray-400 font-medium mb-2 block">
                Availability Day
              </label>

              <select
                value={form.available}
                onChange={(e) =>
                  handleChange(
                    'available',
                    e.target.value
                  )
                }
                className="w-full bg-[#FAFAFC] border border-gray-200 rounded-lg px-4 py-3 text-gray-700 outline-none focus:border-orange-500"
              >
                <option>
                  Monday - Friday
                </option>
                <option>
                  Saturday - Sunday
                </option>
                <option>
                  Everyday
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-4 pt-6 border-t border-gray-100">
          <button
            onClick={() => navigate('/menu')}
            className="px-6 py-3 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-8 py-3 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-medium transition"
          >
            Save Dish
          </button>
        </div>
      </div>
    </div>
    </DashboardLayout>
  )
}



export default AddDish