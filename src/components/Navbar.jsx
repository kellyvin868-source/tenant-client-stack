import React from 'react'
import { useApp } from '../context/Context'
import { LogOut, Menu } from 'lucide-react'

const Navbar = ({ onMenuClick }) => {
  const { user, logout } = useApp()
  const today = new Date().toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })

  return (
    <header className='bg-gray-900 border-b border-gray-800 px-4 py-3 flex items-center justify-between sticky top-0 z-30'>
      <div className='flex items-center gap-3'>
        <button
          onClick={onMenuClick}
          className='lg:hidden p-2 rounded-lg hover:bg-gray-800 transition-colors'
        >
          <Menu size={20} />
        </button>
        <span className='font-bold text-2xl tracking-tight'>
          Mandere<span className='text-red-500'>Rentals</span>
        </span>
      </div>

      <div className='flex items-center gap-4'>
        <span className='hidden sm:block text-xs text-gray-400 bg-gray-800 px-3 py-1.5 rounded-full'>{today}</span>
        {user && (
          <div className='flex items-center gap-3'>
            <div className='hidden sm:flex items-center gap-2'>
              <div className='w-8 h-8 rounded-full bg-linear-to-br from-red-500 to-orange-500 flex items-center justify-center text-sm font-bold'>
                {user.name.charAt(0).toUpperCase()}
              </div>
              <span className='text-sm text-gray-300'>{user.name}</span>
            </div>
            <button
              onClick={logout}
              className='flex items-center gap-1.5 text-sm text-gray-400 hover:text-red-400 transition-colors bg-gray-800 hover:bg-gray-700 px-3 py-1.5 rounded-lg'
            >
              <LogOut size={15} />
              <span className='hidden sm:inline'>Logout</span>
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar
