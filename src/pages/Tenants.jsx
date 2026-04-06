import React, { useState } from 'react'
import { useApp } from '../context/Context'
import Title from '../components/Title'
import Modal, { Field, Input, Select } from '../components/Modal'
import { PersonStanding, Plus, Pencil, Trash2, Phone, Mail } from 'lucide-react'
import { toast } from 'react-toastify'

const empty = { name: '', email: '', phone: '', unit: '', property: '', leaseStart: '', leaseEnd: '', status: 'active' }

const Tenants = () => {
  const { tenants, units, properties, addTenant, updateTenant, deleteTenant } = useApp()
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState(empty)
  const [editId, setEditId] = useState(null)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const openAdd = () => { setForm(empty); setModal('add') }
  const openEdit = (t) => {
    setForm({
      name: t.name,
      email: t.email,
      phone: t.phone,
      unit: t.unit?._id || '',
      property: t.property?._id || '',
      leaseStart: t.leaseStart ? t.leaseStart.slice(0, 10) : '',
      leaseEnd: t.leaseEnd ? t.leaseEnd.slice(0, 10) : '',
      status: t.status,
    })
    setEditId(t._id)
    setModal('edit')
  }

  const handleSave = async () => {
    if (!form.name.trim()) return toast.error('Name is required')
    if (!form.email.trim()) return toast.error('Email is required')
    if (!form.phone.trim()) return toast.error('Phone is required')
    // strip empty ObjectId fields so backend doesn't get empty strings
    const payload = { name: form.name, email: form.email, phone: form.phone, status: form.status }
    if (form.unit) payload.unit = form.unit
    if (form.property) payload.property = form.property
    if (form.leaseStart) payload.leaseStart = form.leaseStart
    if (form.leaseEnd) payload.leaseEnd = form.leaseEnd
    if (modal === 'add') await addTenant(payload)
    else await updateTenant(editId, payload)
    setModal(null)
  }

  return (
    <div className='p-4 sm:p-6 max-w-7xl mx-auto'>
      <div className='flex items-center justify-between'>
        <Title text1='Tenants' icon={<PersonStanding size={20} />} />
        <button onClick={openAdd} className='flex items-center gap-2 bg-linear-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-red-900/30'>
          <Plus size={16} /> <span className='hidden sm:inline'>Add Tenant</span><span className='sm:hidden'>Add</span>
        </button>
      </div>

      {tenants.length === 0 ? (
        <div className='flex flex-col items-center justify-center py-20 text-center'>
          <div className='p-4 bg-gray-800 rounded-2xl mb-4'><PersonStanding size={32} className='text-gray-600' /></div>
          <p className='text-gray-400 font-medium'>No tenants yet</p>
          <p className='text-gray-600 text-sm mt-1'>Add tenants and assign them to units</p>
        </div>
      ) : (
        <>
          {/* mobile cards */}
          <div className='sm:hidden space-y-3'>
            {tenants.map(t => (
              <div key={t._id} className='bg-gray-800/50 border border-gray-700/50 rounded-2xl p-4'>
                <div className='flex justify-between items-start mb-3'>
                  <div className='flex items-center gap-3'>
                    <div className='w-10 h-10 rounded-full bg-linear-to-br from-red-500 to-orange-500 flex items-center justify-center font-bold text-sm shrink-0'>
                      {t.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className='font-semibold text-white text-sm'>{t.name}</p>
                      <p className='text-xs text-gray-400'>{t.unit?.unitNumber || '—'} · {t.property?.name || '—'}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${t.status === 'active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-gray-700 text-gray-400'}`}>{t.status}</span>
                </div>
                <div className='space-y-1 mb-3'>
                  <div className='flex items-center gap-2 text-xs text-gray-400'><Mail size={11} />{t.email}</div>
                  <div className='flex items-center gap-2 text-xs text-gray-400'><Phone size={11} />{t.phone}</div>
                </div>
                <div className='flex gap-2 pt-3 border-t border-gray-700'>
                  <button onClick={() => openEdit(t)} className='flex-1 py-1.5 rounded-lg bg-gray-700 hover:bg-gray-600 text-xs font-medium transition-colors flex items-center justify-center gap-1'><Pencil size={12} /> Edit</button>
                  <button onClick={() => deleteTenant(t._id)} className='flex-1 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-medium transition-colors flex items-center justify-center gap-1'><Trash2 size={12} /> Delete</button>
                </div>
              </div>
            ))}
          </div>

          {/* desktop table */}
          <div className='hidden sm:block bg-gray-800/50 border border-gray-700/50 rounded-2xl overflow-hidden'>
            <table className='w-full text-sm'>
              <thead>
                <tr className='border-b border-gray-700/50'>
                  {['Tenant', 'Contact', 'Unit', 'Property', 'Lease End', 'Status', 'Actions'].map(h => (
                    <th key={h} className='text-left py-3.5 px-5 text-xs font-medium text-gray-400 uppercase tracking-wide'>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-700/30'>
                {tenants.map(t => (
                  <tr key={t._id} className='hover:bg-gray-700/20 transition-colors group'>
                    <td className='py-3.5 px-5'>
                      <div className='flex items-center gap-3'>
                        <div className='w-8 h-8 rounded-full bg-linear-to-br from-red-500 to-orange-500 flex items-center justify-center font-bold text-xs shrink-0'>
                          {t.name.charAt(0).toUpperCase()}
                        </div>
                        <span className='font-medium text-white'>{t.name}</span>
                      </div>
                    </td>
                    <td className='py-3.5 px-5'>
                      <p className='text-gray-300 text-xs'>{t.email}</p>
                      <p className='text-gray-500 text-xs'>{t.phone}</p>
                    </td>
                    <td className='py-3.5 px-5 text-gray-300'>{t.unit?.unitNumber || '—'}</td>
                    <td className='py-3.5 px-5 text-gray-300'>{t.property?.name || '—'}</td>
                    <td className='py-3.5 px-5 text-gray-400 text-xs'>{t.leaseEnd ? new Date(t.leaseEnd).toLocaleDateString() : '—'}</td>
                    <td className='py-3.5 px-5'>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${t.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-gray-700 text-gray-400 border border-gray-600'}`}>{t.status}</span>
                    </td>
                    <td className='py-3.5 px-5'>
                      <div className='flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity'>
                        <button onClick={() => openEdit(t)} className='p-1.5 rounded-lg hover:bg-gray-700 text-gray-400 hover:text-white transition-colors'><Pencil size={14} /></button>
                        <button onClick={() => deleteTenant(t._id)} className='p-1.5 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors'><Trash2 size={14} /></button>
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
        <Modal title={modal === 'add' ? 'Add Tenant' : 'Edit Tenant'} onClose={() => setModal(null)} onSave={handleSave}>
          <Field label='Full Name'><Input placeholder='John Doe' value={form.name} onChange={set('name')} /></Field>
          <Field label='Email'><Input type='email' placeholder='john@example.com' value={form.email} onChange={set('email')} /></Field>
          <Field label='Phone'><Input placeholder='+1 234 567 8900' value={form.phone} onChange={set('phone')} /></Field>
          <Field label='Property'>
            <Select value={form.property} onChange={set('property')}>
              <option value=''>Select property (optional)</option>
              {properties.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
            </Select>
          </Field>
          <Field label='Unit'>
            <Select value={form.unit} onChange={set('unit')}>
              <option value=''>Select unit (optional)</option>
              {units.map(u => <option key={u._id} value={u._id}>{u.unitNumber} — {u.property?.name}</option>)}
            </Select>
          </Field>
          <div className='grid grid-cols-2 gap-3'>
            <Field label='Lease Start'><Input type='date' value={form.leaseStart} onChange={set('leaseStart')} /></Field>
            <Field label='Lease End'><Input type='date' value={form.leaseEnd} onChange={set('leaseEnd')} /></Field>
          </div>
          <Field label='Status'>
            <Select value={form.status} onChange={set('status')}>
              <option value='active'>Active</option>
              <option value='inactive'>Inactive</option>
            </Select>
          </Field>
        </Modal>
      )}
    </div>
  )
}

export default Tenants
