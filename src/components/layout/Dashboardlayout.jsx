import { useState } from 'react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#EFE7EB]">
      <div className="flex min-h-screen flex-col lg:flex-row">

        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main */}
        <div className="flex-1 flex flex-col bg-gray-100 lg:ml-0">
          <Navbar onMenuToggle={() => setSidebarOpen((open) => !open)} />

          <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-100">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}

export default DashboardLayout