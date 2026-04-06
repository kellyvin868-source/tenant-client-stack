import React from 'react'
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, PersonStanding, House, BanknoteIcon, ReceiptText, Building2, X } from 'lucide-react'

const links = [
  { to: '/', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { to: '/properties', label: 'Properties', icon: <House size={18} /> },
  { to: '/units', label: 'Units', icon: <Building2 size={18} /> },
  { to: '/tenants', label: 'Tenants', icon: <PersonStanding size={18} /> },
  { to: '/payments', label: 'Payments', icon: <BanknoteIcon size={18} /> },
  { to: '/reports', label: 'Reports', icon: <ReceiptText size={18} /> },
]

const Sidebar = ({ open, onClose }) => {
  return (
    <aside className={`
      fixed lg:static inset-y-0 left-0 z-30
      w-60 bg-gray-900 border-r border-gray-800
      flex flex-col
      transform transition-transform duration-300 ease-in-out
      ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
    `}>
      {/* mobile close */}
      <div className='flex items-center justify-between px-4 py-4 lg:hidden border-b border-gray-800'>
        <span className='font-bold text-lg'>Admin<span className='text-red-500'>Aprt</span></span>
        <button onClick={onClose} className='p-1.5 rounded-lg hover:bg-gray-800 transition-colors'>
          <X size={18} />
        </button>
      </div>

      <nav className='flex-1 px-3 py-4 space-y-1'>
        <p className='text-xs text-gray-500 uppercase tracking-widest px-3 mb-3'>Main Menu</p>
        {links.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl py-2.5 px-3 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-linear-to-r from-red-600 to-red-500 text-white shadow-lg shadow-red-900/30'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`
            }
          >
            {icon}
            {label}
          </NavLink>
        ))}
      </nav>

      <div className='px-4 py-4 border-t border-gray-800'>
        <p className='text-xs text-gray-600 text-center'>AdminAprt v1.0</p>
      </div>
    </aside>
  )
}

export default Sidebar
