import React from 'react'
import { useApp } from '../context/Context'
import Title from '../components/Title'
import { LayoutDashboard, House, Building2, PersonStanding, BanknoteIcon, AlertCircle, TrendingUp } from 'lucide-react'

const StatCard = ({ label, value, icon, gradient, sub }) => (
  <div className={`relative overflow-hidden rounded-2xl p-5 ${gradient} border border-white/5`}>
    <div className='flex items-start justify-between'>
      <div>
        <p className='text-xs font-medium text-white/60 uppercase tracking-wide mb-1'>{label}</p>
        <p className='text-2xl font-bold text-white'>{value ?? '—'}</p>
        {sub && <p className='text-xs text-white/50 mt-1'>{sub}</p>}
      </div>
      <div className='p-2.5 bg-white/10 rounded-xl'>
        {icon}
      </div>
    </div>
    <div className='absolute -bottom-4 -right-4 w-20 h-20 bg-white/5 rounded-full' />
  </div>
)

const DashBoard = () => {
  const { dashStats, loading } = useApp()

  if (loading) return (
    <div className='flex items-center justify-center h-64'>
      <div className='flex flex-col items-center gap-3'>
        <div className='w-8 h-8 border-2 border-red-500 border-t-transparent rounded-full animate-spin' />
        <p className='text-gray-400 text-sm'>Loading dashboard...</p>
      </div>
    </div>
  )

  return (
    <div className='p-4 sm:p-6 max-w-7xl mx-auto'>
      <Title text1='Dashboard' icon={<LayoutDashboard size={20} />} />

      <div className='grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4'>
        <StatCard label='Properties' value={dashStats?.totalProperties} icon={<House size={20} className='text-white' />} gradient='bg-linear-to-br from-blue-600 to-blue-800' />
        <StatCard label='Total Units' value={dashStats?.totalUnits} icon={<Building2 size={20} className='text-white' />} gradient='bg-linear-to-br from-purple-600 to-purple-800' sub={`${dashStats?.vacantUnits ?? 0} vacant`} />
        <StatCard label='Active Tenants' value={dashStats?.totalTenants} icon={<PersonStanding size={20} className='text-white' />} gradient='bg-linear-to-br from-emerald-600 to-emerald-800' />
        <StatCard label='Total Revenue' value={dashStats ? `$${dashStats.totalRevenue.toLocaleString()}` : '—'} icon={<BanknoteIcon size={20} className='text-white' />} gradient='bg-linear-to-br from-amber-600 to-amber-800' />
      </div>

      <div className='grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-3 sm:mt-4'>
        <StatCard label='Occupied' value={dashStats?.occupiedUnits} icon={<Building2 size={20} className='text-white' />} gradient='bg-linear-to-br from-gray-700 to-gray-800' />
        <StatCard label='Vacant' value={dashStats?.vacantUnits} icon={<Building2 size={20} className='text-white' />} gradient='bg-linear-to-br from-gray-700 to-gray-800' />
        <StatCard label='Pending' value={dashStats?.pendingPayments} icon={<AlertCircle size={20} className='text-white' />} gradient='bg-linear-to-br from-orange-600 to-orange-800' />
        <StatCard label='Overdue' value={dashStats?.overduePayments} icon={<AlertCircle size={20} className='text-white' />} gradient='bg-linear-to-br from-red-700 to-red-900' />
      </div>

      {/* Revenue Chart */}
      <div className='mt-6 bg-gray-800/50 border border-gray-700/50 rounded-2xl p-5'>
        <div className='flex items-center gap-2 mb-6'>
          <TrendingUp size={18} className='text-red-400' />
          <h2 className='font-semibold text-gray-200'>Monthly Revenue</h2>
          <span className='text-xs text-gray-500 ml-auto'>Last 6 months</span>
        </div>
        <div className='flex items-end gap-2 sm:gap-3 h-40'>
          {dashStats?.monthlyRevenue?.map(({ month, total }) => {
            const max = Math.max(...(dashStats.monthlyRevenue.map(m => m.total)), 1)
            const height = Math.max((total / max) * 100, 3)
            const isMax = total === max && total > 0
            return (
              <div key={month} className='flex flex-col items-center flex-1 gap-1.5 group'>
                <span className='text-xs text-gray-500 group-hover:text-gray-300 transition-colors hidden sm:block'>
                  ${total > 999 ? `${(total/1000).toFixed(1)}k` : total}
                </span>
                <div className='w-full relative'>
                  <div
                    className={`w-full rounded-t-lg transition-all duration-500 ${isMax ? 'bg-linear-to-t from-red-600 to-red-400' : 'bg-gray-600 group-hover:bg-gray-500'}`}
                    style={{ height: `${(height / 100) * 120}px` }}
                  />
                </div>
                <span className='text-xs text-gray-500'>{month.slice(5)}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default DashBoard
