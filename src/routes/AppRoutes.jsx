import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from '../pages/Login'
import Dashboard from '../pages/Dashboard'
import UserManagement from '../pages/Users/UserManagement'
import AddUser from '../pages/Users/AddUser'
import VendorManagement from '../pages/Vendors/VendorManagement'
import AddVendor from '../pages/Vendors/AddVendor'
import Attendance from '../pages/Attendance/Attendance'
import ConsumptionAnalytics from '../pages/Analytics/ConsumptionAnalytics'
import FoodWastage from '../pages/Analytics/FoodWastage'
import VendorPerformance from '../pages/Analytics/VendorPerformance'
import MenuOverview from '../pages/Menu/MenuOverview'
import AddDish from '../pages/Menu/AddDish'
import Profile from '../pages/Settings/Profile'
import AdminSettings from '../pages/Settings/AdminSettings'
import Landing from '../pages/Landing'


function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/UserManagement" element={<UserManagement />} />
        <Route path="/AddUser" element={<AddUser />} />
        <Route path="/VendorManagement" element={<VendorManagement />} />
        <Route path="/VendorPerformance" element={<VendorPerformance />} />
        <Route path="/AddVendor" element={<AddVendor />} />
        <Route path="/Attendance" element={<Attendance />} />
        <Route path="/MenuOverview" element={<MenuOverview />} />
        <Route path="/ConsumptionAnalytics" element={<ConsumptionAnalytics />} />
        <Route path="/FoodWastage" element={<FoodWastage />} />
        <Route path="/MenuOverview/AddDish" element={<AddDish />} />
        <Route path="/Settings/Profile" element={<Profile />} />
        <Route path="/Settings/AdminSettings" element={<AdminSettings />} />
        
      </Routes>
      

       
      
    </BrowserRouter>
  )
}

export default AppRoutes