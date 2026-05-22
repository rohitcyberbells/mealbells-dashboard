import { useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'

const permissions = [
  { label: 'Manage Users', desc: 'Add, edit, delete users', enabled: true },
  { label: 'Manage Vendors', desc: 'Onboard and manage vendors', enabled: true },
  { label: 'View Reports', desc: 'Access all analytics reports', enabled: true },
  { label: 'Edit Menu', desc: 'Add and modify menu items', enabled: false },
  { label: 'Billing Access', desc: 'View and manage invoices', enabled: false },
]

function Profile() {
  const [form, setForm] = useState({
    firstName: 'Marcus',
    lastName: 'Chen',
    email: 'marcus.chen@mealbells.admin',
    phone: '+1 (555) 012 1493',
    role: 'Super Admin',
    bio: 'Managing corporate meal operations across all departments.',
  })

  const [photoPreview, setPhotoPreview] = useState(null)
  const [saved, setSaved] = useState(false)

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0]

    if (file) {
      const imageUrl = URL.createObjectURL(file)
      setPhotoPreview(imageUrl)
    }
  }

  const handleSave = () => {
    setSaved(true)

    setTimeout(() => {
      setSaved(false)
    }, 2500)
  }

  return (
    <DashboardLayout>
      <div className="p-6">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-gray-900 text-2xl font-bold">
              Profile Settings
            </h1>

            <p className="text-gray-500 text-sm mt-1">
              Manage your personal information, role details,
              and platform preferences.
            </p>
          </div>

          {saved && (
            <span className="bg-green-100 text-green-600 text-sm px-4 py-2 rounded-lg">
              Changes saved!
            </span>
          )}
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {/* Left Column */}
          <div className="flex flex-col gap-4">

            {/* Avatar Card */}
            <div className="bg-white rounded-xl border border-gray-200 p-5 text-center shadow-sm">
              <div className="relative inline-block mb-4">

                {/* Avatar */}
                <div className="w-24 h-24 rounded-full bg-orange-500 border-2 border-orange-500 flex items-center justify-center mx-auto overflow-hidden">
                  {photoPreview ? (
                    <img
                      src={photoPreview}
                      alt="avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-3xl text-white font-semibold">
                      {form.firstName?.charAt(0)}
                      {form.lastName?.charAt(0)}
                    </span>
                  )}
                </div>

                {/* Upload Button */}
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('avatarInput').click()
                  }
                  className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full flex items-center justify-center text-white hover:bg-orange-600 transition shadow-md"
                > </button>

                {/* Hidden Input */}
                <input
                  id="avatarInput"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoUpload}
                />
              </div>

              {/* User Info */}
              <p className="text-black font-semibold text-lg">
                {form.firstName} {form.lastName}
              </p>

              <p className="text-gray-500 text-sm mt-1">
                {form.role}
              </p>

              <span className="inline-block mt-3 bg-orange-100 text-orange-600 text-xs font-medium px-3 py-1 rounded-full">
                Active
              </span>
            </div>
          </div>

          {/* Right Column */}
          <div className="col-span-2 flex flex-col gap-4">

            {/* Personal Details */}
            <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <p className="text-gray-900 font-semibold mb-4">
                Personal Details
              </p>

              <div className="grid grid-cols-2 gap-4">

                {/* First Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-gray-500 text-xs uppercase tracking-wide">
                    First Name
                  </label>

                  <input
                    type="text"
                    value={form.firstName}
                    onChange={(e) =>
                      handleChange('firstName', e.target.value)
                    }
                    className="border border-gray-300 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500"
                  />
                </div>

                {/* Last Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-gray-500 text-xs uppercase tracking-wide">
                    Last Name
                  </label>

                  <input
                    type="text"
                    value={form.lastName}
                    onChange={(e) =>
                      handleChange('lastName', e.target.value)
                    }
                    className="border border-gray-300 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-gray-500 text-xs uppercase tracking-wide">
                    Email
                  </label>

                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      handleChange('email', e.target.value)
                    }
                    className="border border-gray-300 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-gray-500 text-xs uppercase tracking-wide">
                    Phone
                  </label>

                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) =>
                      handleChange('phone', e.target.value)
                    }
                    className="border border-gray-300 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500"
                  />
                </div>

                {/* Bio */}
                <div className="col-span-2 flex flex-col gap-1.5">
                  <label className="text-gray-500 text-xs uppercase tracking-wide">
                    Bio
                  </label>

                  <textarea
                    rows={4}
                    value={form.bio}
                    onChange={(e) =>
                      handleChange('bio', e.target.value)
                    }
                    className="border border-gray-300 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between">
              <button className="text-red-500 text-sm hover:text-red-600 transition">
                Delete Account
              </button>

              <div className="flex gap-3">
                <button className="px-5 py-2.5 rounded-lg text-sm border border-gray-300 text-gray-600 hover:bg-gray-100 transition">
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-orange-500 hover:bg-orange-600 text-white transition">
                    Save Changes
                    </button>
                    
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Profile