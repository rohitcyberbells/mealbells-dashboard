import { useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { Mail, MessageSquare, BarChart3, Bell, AlertTriangle, Lock } from 'lucide-react'

const tabs = ['General', 'Meal Settings', 'Notifications', 'Security']

function Toggle({ enabled, onChange }) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={`w-11 h-6 rounded-full relative transition-colors ${
        enabled ? 'bg-orange-500' : 'bg-gray-500'
      }`}
    >
      <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
        enabled ? 'left-6' : 'left-1'
      }`} />
    </button>
  )
}

function AdminSettings() {
  const [activeTab, setActiveTab] = useState('General')
  const [saved, setSaved] = useState(false)

  // General
  const [general, setGeneral] = useState({
    companyName: 'Corporate Admin',
    adminEmail: 'vendor@techcorp.com',
    billingAddress: '123 Business Drive, Suite 456, Foodington, CA 94101',
    timezone: 'UTC-8 Pacific Time',
  })

  // Meal Settings
  const [mealSettings, setMealSettings] = useState({
    defaultMealTime: '12:30',
    cutoffTime: '10:30',
    autoRollover: true,
    vegDefault: false,
  })

  // Notifications
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    smsAlerts: false,
    dailySummary: true,
    vendorUpdates: true,
    wasteAlerts: true,
  })

  // Security
  const [security, setSecurity] = useState({
    twoFactor: true,
    sessionTimeout: '30',
  })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <DashboardLayout>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 text-2xl font-bold">Settings</h1>
          <p className="text-gray-500 text-sm mt-1">
            Configure your MealBells system, notifications, and security preferences.
          </p>
        </div>
        {saved && (
          <span className="bg-green-500/20 text-green-400 text-sm px-4 py-2 rounded-lg">
            ✓ Settings saved!
          </span>
        )}
      </div>

      {/* Tabs */}
      <div className="flex bg-white rounded-xl border border-white/5 p-1 w-fit mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition ${
              activeTab === tab
                ? 'bg-orange-500 text-white'
                : 'text-gray-500 hover:text-black'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-xl border border-white/5 p-6">

        {/* GENERAL */}
        {activeTab === 'General' && (
          <div className="flex flex-col gap-5">
            <p className="text-gray-900 font-semibold">General Settings</p>

            <div className="grid grid-cols-2 gap-5">

              <div className="flex flex-col gap-1.5">
                <label className="text-gray-500 text-xs uppercase tracking-wide">Company Name</label>
                <input
                  type="text"
                  value={general.companyName}
                  onChange={(e) => setGeneral({ ...general, companyName: e.target.value })}
                  className="bg-white border border-gray-500 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 transition"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-gray-500 text-xs uppercase tracking-wide">Admin Email</label>
                <input
                  type="email"
                  value={general.adminEmail}
                  onChange={(e) => setGeneral({ ...general, adminEmail: e.target.value })}
                  className="bg-white border border-gray-500 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 transition"
                />
              </div>

              <div className="col-span-2 flex flex-col gap-1.5">
                <label className="text-gray-500 text-xs uppercase tracking-wide">Billing Address</label>
                <input
                  type="text"
                  value={general.billingAddress}
                  onChange={(e) => setGeneral({ ...general, billingAddress: e.target.value })}
                  className="bg-white border border-gray-500 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 transition"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-gray-500 text-xs uppercase tracking-wide">Timezone</label>
                <select
                  value={general.timezone}
                  onChange={(e) => setGeneral({ ...general, timezone: e.target.value })}
                  className="bg-white border border-gray-500 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none"
                >
                  <option>UTC-8 Pacific Time</option>
                  <option>UTC-5 Eastern Time</option>
                  <option>UTC+0 GMT</option>
                  <option>UTC+5:30 IST</option>
                </select>
              </div>

            </div>
          </div>
        )}

        {/* MEAL SETTINGS */}
        {activeTab === 'Meal Settings' && (
          <div className="flex flex-col gap-5">
            <p className="text-gray-900 font-semibold">Meal Settings</p>

            <div className="grid grid-cols-2 gap-5">

              <div className="flex flex-col gap-1.5">
                <label className="text-gray-500 text-xs uppercase tracking-wide">Default Meal Time</label>
                <input
                  type="time"
                  value={mealSettings.defaultMealTime}
                  onChange={(e) => setMealSettings({ ...mealSettings, defaultMealTime: e.target.value })}
                  className="bg-white border border-gray-500 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 transition"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-gray-500 text-xs uppercase tracking-wide">Order Cutoff Time</label>
                <input
                  type="time"
                  value={mealSettings.cutoffTime}
                  onChange={(e) => setMealSettings({ ...mealSettings, cutoffTime: e.target.value })}
                  className="bg-white border border-gray-500 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 transition"
                />
              </div>

            </div>

            <div className="flex flex-col gap-4 mt-2">
              {[
                { label: 'Auto Meal Rollover', desc: 'Automatically roll over unselected meals to next day', key: 'autoRollover' },
                { label: 'Veg Default', desc: 'Set vegetarian as default meal preference for new users', key: 'vegDefault' },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between py-3 border-b border-white/5">
                  <div>
                    <p className="text-black text-sm font-medium">{item.label}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{item.desc}</p>
                  </div>
                  <Toggle
                    enabled={mealSettings[item.key]}
                    onChange={(val) => setMealSettings({ ...mealSettings, [item.key]: val })}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* NOTIFICATIONS */}
        {activeTab === 'Notifications' && (
          <div className="flex flex-col gap-5">
            <p className="text-black font-semibold">Notification Preferences</p>
            <div className="flex flex-col gap-1">
              {[
                { label: 'Email Alerts', desc: 'Receive important alerts via email', key: 'emailAlerts', icon: Mail },
                { label: 'SMS Alerts', desc: 'Get text message notifications for urgent updates', key: 'smsAlerts', icon: MessageSquare },
                { label: 'Daily Summary', desc: 'Get a daily meal and attendance summary report', key: 'dailySummary', icon: BarChart3 },
                { label: 'Vendor Updates', desc: 'Notifications when vendors update their menu', key: 'vendorUpdates', icon: Bell },
                { label: 'Waste Alerts', desc: 'Alert when food waste exceeds threshold', key: 'wasteAlerts', icon: AlertTriangle },
              ].map((item) => {
                const Icon = item.icon
                return (
                <div key={item.key} className="flex items-center justify-between py-4 border-b border-white/5 last:border-0">
                  <div className="flex items-center gap-3">
                    <Icon size={20} className="text-orange-500" />
                    <div>
                      <p className="text-black text-sm font-medium">{item.label}</p>
                      <p className="text-gray-500 text-xs mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                  <Toggle
                    enabled={notifications[item.key]}
                    onChange={(val) => setNotifications({ ...notifications, [item.key]: val })}
                  />
                </div>
              )
              })}
            </div>
          </div>
        )}

        {/* SECURITY */}
        {activeTab === 'Security' && (
          <div className="flex flex-col gap-5">
            <p className="text-black font-semibold">Security Settings</p>

            <div className="flex items-center justify-between py-4 border-b border-white/5">
              <div className="flex items-center gap-3">
                <Lock size={20} className="text-orange-500" />
                <div>
                  <p className="text-black text-sm font-medium">Two-Factor Authentication</p>
                  <p className="text-gray-500 text-xs mt-0.5">Add an extra layer of security to your account</p>
                </div>
              </div>
              <Toggle
                enabled={security.twoFactor}
                onChange={(val) => setSecurity({ ...security, twoFactor: val })}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-gray-500 text-xs uppercase tracking-wide">
                Session Timeout (minutes)
              </label>
              <select
                value={security.sessionTimeout}
                onChange={(e) => setSecurity({ ...security, sessionTimeout: e.target.value })}
                className="bg-white border border-gray-500 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none w-64"
              >
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="60">1 hour</option>
                <option value="120">2 hours</option>
              </select>
            </div>

            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mt-2">
              <p className="text-red-400 font-semibold text-sm mb-1">Danger Zone</p>
              <p className="text-gray-500 text-xs mb-3">
                These actions are irreversible. Please proceed with caution.
              </p>
              <button className="bg-red-500/20 hover:bg-red-500/30 text-red-400 text-sm px-4 py-2 rounded-lg transition">
                Reset All Settings
              </button>
            </div>

          </div>
        )}

        {/* Save Button */}
        <div className="flex justify-end mt-6 pt-4 border-t border-white/5">
          <button
            onClick={handleSave}
            className="px-6 py-2.5 rounded-lg text-sm font-semibold bg-orange-500 hover:bg-orange-600 text-white transition"
          >
            Save Settings
          </button>
        </div>

      </div>

    </DashboardLayout>
  )
}

export default AdminSettings