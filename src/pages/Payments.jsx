import React, { useState } from 'react'
import { useApp } from '../context/Context'
import Title from '../components/Title'
import Modal, { Field, Input, Select } from '../components/Modal'
import { BanknoteIcon, Plus, Pencil, Trash2, TrendingUp, Clock, AlertCircle } from 'lucide-react'
import { toast } from 'react-toastify'

const empty = { tenant: '', unit: '', property: '', amount: '', month: '', status: 'pending', notes: '' }

const statusStyle = {
  paid: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  pending: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  overdue: 'bg-red-500/10 text-red-400 border-red-500/20',
}

const Payments = () => {
  const { payments, tenants, units, properties, addPayment, updatePayment, deletePayment } = useApp()
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState(empty)
  const [editId, setEditId] = useState(null)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const openAdd = () => { setForm(empty); setModal('add') }
  const openEdit = (p) => {
    setForm({
      tenant: p.tenant?._id || '',
      unit: p.unit?._id || '',
      property: p.property?._id || '',
      amount: p.amount,
      month: p.month,
      status: p.status,
      notes: p.notes || ''
    })
    setEditId(p._id)
    setModal('edit')
  }

  const handleSave = async () => {
    if (!form.tenant) return toast.error('Please select a tenant')
    if (!form.unit) return toast.error('Please select a unit')
    if (!form.property) return toast.error('Please select a property')
    if (!form.amount) return toast.error('Amount is required')
    if (!form.month) return toast.error('Month is required')
    const payload = {
      tenant: form.tenant,
      unit: form.unit,
      property: form.property,
      amount: Number(form.amount),
      month: form.month,
      status: form.status,
      notes: form.notes,
    }
    if (modal === 'add') await addPayment(payload)
    else await updatePayment(editId, payload)
    setModal(null)
  }

  const totalPaid = payments.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount, 0)
  const totalPending = payments.filter(p => p.status === 'pending').reduce((s, p) => s + p.amount, 0)
  const totalOverdue = payments.filter(p => p.status === 'overdue').reduce((s, p) => s + p.amount, 0)

  return (
    <div className='p-4 sm:p-6 max-w-7xl mx-auto'>
      <div className='flex items-center justify-between'>
        <Title text1='Payments' icon={<BanknoteIcon size={20} />} />
        <button onClick={openAdd} className='flex items-center gap-2 bg-linear-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-red-900/30'>
          <Plus size={16} /> <span className='hidden sm:inline'>Record Payment</span><span className='sm:hidden'>Add</span>
        </button>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6'>
        <div className='bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 flex items-center gap-4'>
          <div className='p-2.5 bg-emerald-500/20 rounded-xl'><TrendingUp size={20} className='text-emerald-400' /></div>
          <div>
            <p className='text-xs text-emerald-400/70 font-medium uppercase tracking-wide'>Collected</p>
            <p className='text-xl font-bold text-emerald-400'>${totalPaid.toLocaleString()}</p>
          </div>
        </div>
        <div className='bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 flex items-center gap-4'>
          <div className='p-2.5 bg-amber-500/20 rounded-xl'><Clock size={20} className='text-amber-400' /></div>
          <div>
            <p className='text-xs text-amber-400/70 font-medium uppercase tracking-wide'>Pending</p>
            <p className='text-xl font-bold text-amber-400'>${totalPending.toLocaleString()}</p>
          </div>
        </div>
        <div className='bg-red-500/10 border border-red-500/20 rounded-2xl p-4 flex items-center gap-4'>
          <div className='p-2.5 bg-red-500/20 rounded-xl'><AlertCircle size={20} className='text-red-400' /></div>
          <div>
            <p className='text-xs text-red-400/70 font-medium uppercase tracking-wide'>Overdue</p>
            <p className='text-xl font-bold text-red-400'>${totalOverdue.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {payments.length === 0 ? (
        <div className='flex flex-col items-center justify-center py-16 text-center'>
          <div className='p-4 bg-gray-800 rounded-2xl mb-4'><BanknoteIcon size={32} className='text-gray-600' /></div>
          <p className='text-gray-400 font-medium'>No payments recorded</p>
          <p className='text-gray-600 text-sm mt-1'>Start recording rent payments</p>
        </div>
      ) : (
        <>
          {/* mobile cards */}
          <div className='sm:hidden space-y-3'>
            {payments.map(p => (
              <div key={p._id} className='bg-gray-800/50 border border-gray-700/50 rounded-2xl p-4'>
                <div className='flex justify-between items-start mb-2'>
                  <div>
                    <p className='font-semibold text-white text-sm'>{p.tenant?.name || '—'}</p>
                    <p className='text-xs text-gray-400'>{p.unit?.unitNumber || '—'} · {p.property?.name || '—'}</p>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full border capitalize font-medium ${statusStyle[p.status]}`}>{p.status}</span>
                </div>
                <div className='flex justify-between items-center mt-3'>
                  <span className='text-xs text-gray-500'>{p.month}</span>
                  <span className='font-bold text-white'>${p.amount?.toLocaleString()}</span>
                </div>
                <div className='flex gap-2 mt-3 pt-3 border-t border-gray-700'>
                  <button onClick={() => openEdit(p)} className='flex-1 py-1.5 rounded-lg bg-gray-700 hover:bg-gray-600 text-xs font-medium transition-colors flex items-center justify-center gap-1'><Pencil size={12} /> Edit</button>
                  <button onClick={() => deletePayment(p._id)} className='flex-1 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-medium transition-colors flex items-center justify-center gap-1'><Trash2 size={12} /> Delete</button>
                </div>
              </div>
            ))}
          </div>

          {/* desktop table */}
          <div className='hidden sm:block bg-gray-800/50 border border-gray-700/50 rounded-2xl overflow-hidden'>
            <table className='w-full text-sm'>
              <thead>
                <tr className='border-b border-gray-700/50'>
                  {['Tenant', 'Unit', 'Property', 'Month', 'Amount', 'Status', 'Actions'].map(h => (
                    <th key={h} className='text-left py-3.5 px-5 text-xs font-medium text-gray-400 uppercase tracking-wide'>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-700/30'>
                {payments.map(p => (
                  <tr key={p._id} className='hover:bg-gray-700/20 transition-colors group'>
                    <td className='py-3.5 px-5 font-medium text-white'>{p.tenant?.name || '—'}</td>
                    <td className='py-3.5 px-5 text-gray-300'>{p.unit?.unitNumber || '—'}</td>
                    <td className='py-3.5 px-5 text-gray-300'>{p.property?.name || '—'}</td>
                    <td className='py-3.5 px-5 text-gray-400'>{p.month}</td>
                    <td className='py-3.5 px-5 font-semibold text-white'>${p.amount?.toLocaleString()}</td>
                    <td className='py-3.5 px-5'>
                      <span className={`text-xs px-2.5 py-1 rounded-full border capitalize font-medium ${statusStyle[p.status]}`}>{p.status}</span>
                    </td>
                    <td className='py-3.5 px-5'>
                      <div className='flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity'>
                        <button onClick={() => openEdit(p)} className='p-1.5 rounded-lg hover:bg-gray-700 text-gray-400 hover:text-white transition-colors'><Pencil size={14} /></button>
                        <button onClick={() => deletePayment(p._id)} className='p-1.5 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors'><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {modal && (
        <Modal title={modal === 'add' ? 'Record Payment' : 'Edit Payment'} onClose={() => setModal(null)} onSave={handleSave}>
          <Field label='Tenant'>
            <Select value={form.tenant} onChange={set('tenant')}>
              <option value=''>Select tenant</option>
              {tenants.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
            </Select>
          </Field>
          <Field label='Unit'>
            <Select value={form.unit} onChange={set('unit')}>
              <option value=''>Select unit</option>
              {units.map(u => <option key={u._id} value={u._id}>{u.unitNumber} — {u.property?.name}</option>)}
            </Select>
          </Field>
          <Field label='Property'>
            <Select value={form.property} onChange={set('property')}>
              <option value=''>Select property</option>
              {properties.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
            </Select>
          </Field>
          <div className='grid grid-cols-2 gap-3'>
            <Field label='Amount ($)'><Input type='number' placeholder='0' value={form.amount} onChange={set('amount')} /></Field>
            <Field label='Month'><Input type='month' value={form.month} onChange={set('month')} /></Field>
          </div>
          <Field label='Status'>
            <Select value={form.status} onChange={set('status')}>
              <option value='pending'>Pending</option>
              <option value='paid'>Paid</option>
              <option value='overdue'>Overdue</option>
            </Select>
          </Field>
          <Field label='Notes'>
            <textarea value={form.notes} onChange={set('notes')} rows={2} placeholder='Optional notes...'
              className='w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/30 transition-all placeholder-gray-600 resize-none' />
          </Field>
        </Modal>
      )}
    </div>
  )
}

export default Payments
