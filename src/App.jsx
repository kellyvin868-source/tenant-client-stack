import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import { Route, Routes, Navigate } from 'react-router-dom'
import DashBoard from './pages/DashBoard'
import Payments from './pages/Payments'
import Properties from './pages/Properties'
import Units from './pages/Units'
import Tenants from './pages/Tenants'
import Reports from './pages/Reports'
import Login from './pages/Login'
import { useApp } from './context/Context'

const App = () => {
  const { token } = useApp()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!token) return <Login />

  return (
    <div className='bg-gray-950 text-white w-full min-h-screen flex flex-col'>
      <Navbar onMenuClick={() => setSidebarOpen(true)} />
      <div className='flex flex-1 overflow-hidden'>
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        {/* overlay for mobile */}
        {sidebarOpen && (
          <div
            className='fixed inset-0 bg-black/50 z-20 lg:hidden'
            onClick={() => setSidebarOpen(false)}
          />
        )}
        <main className='flex-1 overflow-y-auto bg-gray-900 min-h-screen'>
          <Routes>
            <Route path='/' element={<DashBoard />} />
            <Route path='/payments' element={<Payments />} />
            <Route path='/properties' element={<Properties />} />
            <Route path='/units' element={<Units />} />
            <Route path='/tenants' element={<Tenants />} />
            <Route path='/reports' element={<Reports />} />
            <Route path='*' element={<Navigate to='/' />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
