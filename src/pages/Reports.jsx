import React from 'react'
import { useApp } from '../context/Context'
import Title from '../components/Title'
import { ReceiptText, TrendingUp, AlertTriangle, Building2, BanknoteIcon } from 'lucide-react'

const ProgressBar = ({ label, value, max, color, suffix = '' }) => {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0
  return (
    <div className='mb-4'>
      <div className='flex justify-between text-sm mb-1.5'>
        <span className='text-gray-300 capitalize'>{label}</span>
        <span className='text-gray-400 font-medium'>{suffix}{typeof value === 'number' && suffix === '$' ? value.toLocaleString() : value} <span className='text-gray-600'>({pct}%)</span></span>
      </div>
      <div className='bg-gray-700 rounded-full h-2'>
        <div className={`${color} h-2 rounded-full transition-all duration-700`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

const Reports = () => {
  const { properties, units, tenants, payments } = useApp()

  const totalRevenue = payments.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount, 0)
  const totalPending = payments.filter(p => p.status === 'pending').reduce((s, p) => s + p.amount, 0)
  const totalOverdue = payments.filter(p => p.status === 'overdue').reduce((s, p) => s + p.amount, 0)
  const occupancyRate = units.length > 0 ? Math.round((units.filter(u => u.status === 'occupied').length / units.length) * 100) : 0

  const revenueByProperty = properties.map(prop => ({
    name: prop.name,
    total: payments.filter(p => (p.property?._id || p.property) === prop._id && p.status === 'paid').reduce((s, p) => s + p.amount, 0),
  })).sort((a, b) => b.total - a.total)

  const maxPropertyRevenue = Math.max(...revenueByProperty.map(r => r.total), 1)

  const now = new Date()
  const expiringSoon = tenants.filter(t => {
    if (!t.leaseEnd) return false
    const diff = (new Date(t.leaseEnd) - now) / (1000 * 60 * 60 * 24)
    return diff >= 0 && diff <= 30
  })

  return (
    <div className='p-4 sm:p-6 max-w-7xl mx-auto'>
      <Title text1='Reports' icon={<ReceiptText size={20} />} />

      {/* summary cards */}
      <div className='grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6'>
        {[
          { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20', icon: <TrendingUp size={18} className='text-emerald-400' /> },
          { label: 'Pending', value: `$${totalPending.toLocaleString()}`, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20', icon: <BanknoteIcon size={18} className='text-amber-400' /> },
          { label: 'Overdue', value: `$${totalOverdue.toLocaleString()}`, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20', icon: <AlertTriangle size={18} className='text-red-400' /> },
          { label: 'Occupancy', value: `${occupancyRate}%`, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20', icon: <Building2 size={18} className='text-blue-400' /> },
        ].map(({ label, value, color, bg, icon }) => (
          <div key={label} className={`${bg} border rounded-2xl p-4`}>
            <div className='flex items-center gap-2 mb-2'>{icon}<p className='text-xs text-gray-400 font-medium'>{label}</p></div>
            <p className={`text-xl font-bold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6'>
        {/* revenue by property */}
        <div className='bg-gray-800/50 border border-gray-700/50 rounded-2xl p-5'>
          <h2 className='font-semibold text-gray-200 mb-5 flex items-center gap-2'>
            <TrendingUp size={16} className='text-red-400' /> Revenue by Property
          </h2>
          {revenueByProperty.length === 0
            ? <p className='text-gray-500 text-sm'>No data yet.</p>
            : revenueByProperty.map(({ name, total }) => (
              <ProgressBar key={name} label={name} value={total} max={maxPropertyRevenue} color='bg-linear-to-r from-red-600 to-red-400' suffix='$' />
            ))
          }
        </div>

        {/* expiring leases */}
        <div className='bg-gray-800/50 border border-gray-700/50 rounded-2xl p-5'>
          <h2 className='font-semibold text-gray-200 mb-5 flex items-center gap-2'>
            <AlertTriangle size={16} className='text-amber-400' /> Leases Expiring Soon
            {expiringSoon.length > 0 && <span className='ml-auto text-xs bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full'>{expiringSoon.length}</span>}
          </h2>
          {expiringSoon.length === 0
            ? <p className='text-gray-500 text-sm'>No leases expiring in the next 30 days.</p>
            : expiringSoon.map(t => (
              <div key={t._id} className='flex justify-between items-center bg-gray-700/50 rounded-xl px-4 py-3 mb-2'>
                <div>
                  <p className='font-medium text-sm text-white'>{t.name}</p>
                  <p className='text-xs text-gray-400'>{t.unit?.unitNumber || '—'} · {t.property?.name || '—'}</p>
                </div>
                <span className='text-xs text-amber-400 font-medium'>{new Date(t.leaseEnd).toLocaleDateString()}</span>
              </div>
            ))
          }
        </div>

        {/* unit status */}
        <div className='bg-gray-800/50 border border-gray-700/50 rounded-2xl p-5'>
          <h2 className='font-semibold text-gray-200 mb-5 flex items-center gap-2'>
            <Building2 size={16} className='text-blue-400' /> Unit Status
          </h2>
          {[
            { status: 'occupied', color: 'bg-blue-500' },
            { status: 'vacant', color: 'bg-emerald-500' },
            { status: 'maintenance', color: 'bg-amber-500' },
          ].map(({ status, color }) => {
            const count = units.filter(u => u.status === status).length
            return <ProgressBar key={status} label={status} value={count} max={units.length || 1} color={color} />
          })}
        </div>

        {/* payment status */}
        <div className='bg-gray-800/50 border border-gray-700/50 rounded-2xl p-5'>
          <h2 className='font-semibold text-gray-200 mb-5 flex items-center gap-2'>
            <BanknoteIcon size={16} className='text-emerald-400' /> Payment Status
          </h2>
          {[
            { status: 'paid', color: 'bg-emerald-500' },
            { status: 'pending', color: 'bg-amber-500' },
            { status: 'overdue', color: 'bg-red-500' },
          ].map(({ status, color }) => {
            const count = payments.filter(p => p.status === status).length
            return <ProgressBar key={status} label={status} value={count} max={payments.length || 1} color={color} />
          })}
        </div>
      </div>
    </div>
  )
}

export default Reports
