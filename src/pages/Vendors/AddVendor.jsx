import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'

function AddVendor() {
  const navigate = useNavigate()

  const [formData, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    capacity: '',
    deliveryTime: '',
    status: true,
    foodType: 'Both',
    logo: null,
  })

  const [logoPreview, setLogoPreview] = useState(null)

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleLogoUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      handleChange('logo', file)
      setLogoPreview(URL.createObjectURL(file))
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) {
      handleChange('logo', file)
      setLogoPreview(URL.createObjectURL(file))
    }
  }

  const handleSave = () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.capacity) {
      alert('Please fill in all required fields!')
      return
    }
    console.log('New Vendor:', formData)
    alert('Vendor saved successfully!')
    navigate('/vendors')
  }

  return (
    <DashboardLayout>

      {/* Header */}
      <div className="flex items-center justify-between mb-6 ">
        <div>
          <h1 className="text-gray-900 text-2xl font-bold">
            Add New Food Vendor
          </h1>
          <p className="text-gray-500 text-sm mt-1">
          Enter the vendor's details to onboard them to the MealBells platform.
          </p>
        </div>
        <button 
        onClick={() => navigate("/dashboard")}
        className="bg-orange-500 text-sm  hover:bg-orange-600 text-white px-4 py-4 rounded-lg"
        >
          ← Back to Dashboard
        </button>

     
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">

        {/* Form Grid */}
        <div className="grid grid-cols-2 gap-5 mb-6">

          {/* Vendor Name */}
          <div className="flex flex-col gap-1.5">
            <label className="text-gray-500 text-xs font-medium uppercase tracking-wide">
              Vendor Name
            </label>
            <input
              type="text"
              placeholder="e.g. Gourmet Kitchens"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 placeholder-gray-400"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label className="text-gray-500 text-xs font-medium uppercase tracking-wide">
              Business Email
            </label>
            <input
              type="email"
              placeholder="vendor@example.com"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 placeholder-gray-400"
            />
          </div>

          {/* Phone */}
          <div className="flex flex-col gap-1.5">
            <label className="text-gray-500 text-xs font-medium uppercase tracking-wide">
              Phone Number
            </label>
            <input
              type="text"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 placeholder-gray-400"
            />
          </div>

          {/* Capacity */}
          <div className="flex flex-col gap-1.5">
            <label className="text-gray-500 text-xs font-medium uppercase tracking-wide">
              Daily Meal Capacity
            </label>
            <input
              type="number"
              placeholder="e.g. 500"
              value={formData.capacity}
              onChange={(e) => handleChange('capacity', e.target.value)}
              className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 placeholder-gray-400"
            />
          </div>

          {/* Delivery Time */}
          <div className="flex flex-col gap-1.5">
            <label className="text-gray-500 text-xs font-medium uppercase tracking-wide">
              Delivery Timing
            </label>
            <input
              type="text"
              placeholder="e.g. 11:30 AM - 1:30 PM"
              value={formData.deliveryTime}
              onChange={(e) => handleChange('deliveryTime', e.target.value)}
              className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 placeholder-gray-400"
            />
          </div>

          {/* Status */}
          <div className="flex flex-col gap-1.5">
            <label className="text-gray-500 text-xs font-medium uppercase tracking-wide">
              Vendor Status
            </label>

            <div className="flex items-center gap-3 mt-1">

              <span className="text-gray-500 text-sm">Inactive</span>

              <button
                onClick={() => handleChange('status', !formData.status)}
                className={`w-11 h-6 rounded-full relative transition ${
                  formData.status ? 'bg-orange-500' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    formData.status ? 'left-6' : 'left-1'
                  }`}
                />
              </button>

              <span className="text-gray-500 text-sm">Active</span>

            </div>
          </div>

        </div>

        {/* Food Type */}
        <div className="mb-6">
          <label className="text-gray-500 text-xs font-medium uppercase tracking-wide mb-3 block">
            Food Type Selection
          </label>

          <div className="flex gap-3">
            {['Veg', 'Non-Veg', 'Both'].map((type) => (
              <button
                key={type}
                onClick={() => handleChange('foodType', type)}
                className={`px-5 py-2 rounded-lg text-sm font-medium border transition ${
                  formData.foodType === type
                    ? 'bg-orange-500 border-orange-500 text-white'
                    : 'border-gray-200 text-gray-900 hover:border-gray-300'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Logo Upload */}
        <div className="mb-6">
          <label className="text-gray-500 text-xs font-medium uppercase tracking-wide mb-3 block">
            Company Logo
          </label>

          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => document.getElementById('logoInput').click()}
            className="border-2 border-dashed border-gray-300 rounded-xl p-10 text-center hover:border-orange-500 transition cursor-pointer"
          >
            {logoPreview ? (
              <img
                src={logoPreview}
                className="w-24 h-24 object-contain mx-auto rounded-lg"
              />
            ) : (
              <>
                <p className="text-gray-500 text-sm">
                  Click to upload or drag and drop
                </p>
                <p className="text-gray-400 text-xs mt-1">
                  SVG, PNG, JPG
                </p>
              </>
            )}

            <input
              id="logoInput"
              type="file"
              className="hidden"
              onChange={handleLogoUpload}
            />
          </div>
        </div>

         {/* Buttons */}
        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">

          <button
            onClick={() => navigate('/VendorManagement')}
            className="px-5 py-2.5 rounded-lg text-sm text-gray-600 border border-gray-300 hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-lg text-sm bg-orange-500 hover:bg-orange-600 text-white transition"
          >
            Save Vendor
          </button>

        </div>
        </div>

        {/* Bottom Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-6">

        {[
        { title: 'Auto-Onboarding', desc: 'New Vendors receive a temporary password via email instantly.' },
        { title: 'Compliance Check', desc: 'All vendor documentation is stored in the central secure vault.' },
        { title: 'Priority Listing', desc: 'High capacity vendors get priority placement on user homepages.' },
        ].map((item) => (
        <div
         key={item.title}
        className="bg-white border border-gray-200 rounded-xl p-6" >
        <p className="text-gray-900 text-xs font-semibold mb-1">
        {item.title}
        </p>
        <p className="text-gray-500 text-xs">{item.desc}</p>
       </div>
     ))}
     </div>
    </DashboardLayout>
  )
}

export default AddVendor