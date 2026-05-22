import {useNavigate} from 'react-router-dom'
import { Menu, Bell, Settings } from 'lucide-react'
  
function Navbar({ onMenuToggle }) {
  const navigate = useNavigate();

  return (
    <div className="sticky top-0 z-20 h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6">

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuToggle}
          className="text-gray-600 hover:text-gray-900 lg:hidden"
        >
          <span className="sr-only">Toggle navigation</span>
          <Menu size={20} />
        </button>

        <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2 w-full max-w-md">
          <span className="text-gray-400 text-sm"></span>

          <input
            type="text"
            placeholder="Search resources..."
            className="bg-transparent text-sm text-gray-700 outline-none placeholder-gray-400 w-full  "
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="text-gray-500 hover:text-gray-800 transition">
          <Bell size={18} />
        </button>

        <button className="text-gray-500 hover:text-gray-800 transition">
          <Settings size={18} />
        </button>

        <div
          onClick={() => navigate('/settings/Profile')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
            A
          </div>

          <div className="hidden sm:block">
            <p className="text-gray-800 text-xs font-medium">Admin User</p>
            <p className="text-gray-500 text-xs">Super Admin</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar