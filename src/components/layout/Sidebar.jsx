import { NavLink } from "react-router-dom";
import { LayoutDashboard, Users, Building2, Calendar, TrendingUp, Trash2, UtensilsCrossed, Settings, LogOut } from 'lucide-react';

const mainMenu = [
  { label: "Users", path: "/UserManagement", icon: Users },
  { label: "Vendors", path: "/VendorManagement", icon: Building2 },
  { label: "Attendance", path: "/Attendance", icon: Calendar },
  { label: "Consumption Analytics", path: "/ConsumptionAnalytics", icon: TrendingUp },
  { label: "Food Wastage", path: "/FoodWastage", icon: Trash2 },
  { label: "Vendor Performance", path: "/VendorPerformance", icon: Building2 },
  { label: "Menu Overview", path: "/MenuOverview", icon: UtensilsCrossed },
];

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-black/40 transition-opacity lg:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 max-w-full transform overflow-y-auto bg-[#1a1f2e] transition duration-300 lg:relative lg:translate-x-0 lg:w-56 lg:max-w-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="min-h-screen flex flex-col">
          {/* Logo */}
          <div className="px-6 py-5 border-b border-white/10">
            <h1 className="text-white font-bold text-lg">
              <span className="text-orange-900">MealBells</span>
            </h1>

            <p className="text-white/40 text-xs mt-0.5">Admin Panel</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 flex flex-col gap-1">

        {/* Dashboard */}
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${
              isActive
                ? "bg-[#F5F3EE] text-gray-900 font-medium border-l-4 border-orange-500"
                : "text-white/60 hover:bg-white/5 hover:text-white"
            }`
          }
        >
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </NavLink>

        {/* Main Menu */}
        {mainMenu.map((item) => {
          const Icon = item.icon
          return (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${
                isActive
                  ? "bg-[#F5F3EE] text-gray-900 font-medium border-l-4 border-orange-500"
              
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <Icon size={18} />
            <span>{item.label}</span>
          </NavLink>
        )
        })}
      </nav>

          {/* Settings */}
          <div className="px-3 py-4 border-t border-white/10">
            <NavLink
              to="/Settings/AdminSettings"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${
                  isActive
                    ? "bg-[#6B7280] text-gray-900 font-medium border-l-4 border-orange-500"
                    : "text-white/60 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <Settings size={18} />
              <span>Settings</span>
            </NavLink>

            {/* Logout */}
            <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/60 hover:bg-white/5 hover:text-white transition w-full">
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;