import React, { useState } from 'react'
import { useApp } from '../context/Context'
import Title from '../components/Title'
import Modal, { Field, Input, Select } from '../components/Modal'
import { Building2, Plus, Pencil, Trash2 } from 'lucide-react'
import { toast } from 'react-toastify'

const empty = { unitNumber: '', property: '', floor: 1, bedrooms: 1, bathrooms: 1, rentAmount: '', status: 'vacant' }

const statusStyle = {
  vacant: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  occupied: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  maintenance: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
}

const Units = () => {
  const { units, properties, addUnit, updateUnit, deleteUnit } = useApp()
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState(empty)
  const [editId, setEditId] = useState(null)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const openAdd = () => { setForm(empty); setModal('add') }
  const openEdit = (u) => {
    setForm({
      unitNumber: u.unitNumber,
      property: u.property?._id || u.property || '',
      floor: u.floor,
      bedrooms: u.bedrooms,
      bathrooms: u.bathrooms,
      rentAmount: u.rentAmount,
      status: u.status
    })
    setEditId(u._id)
    setModal('edit')
  }

  const handleSave = async () => {
    if (!form.unitNumber.trim()) return toast.error('Unit number is required')
    if (!form.property) return toast.error('Please select a property')
    if (!form.rentAmount) return toast.error('Rent amount is required')
    if (modal === 'add') await addUnit(form)
    else await updateUnit(editId, form)
    setModal(null)
  }

  return (
    <div className='p-4 sm:p-6 max-w-7xl mx-auto'>
      <div className='flex items-center justify-between'>
        <Title text1='Units' icon={<Building2 size={20} />} />
        <button onClick={openAdd} className='flex items-center gap-2 bg-linear-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-red-900/30'>
          <Plus size={16} /> <span className='hidden sm:inline'>Add Unit</span><span className='sm:hidden'>Add</span>
        </button>
      </div>

      {units.length === 0 ? (
        <div className='flex flex-col items-center justify-center py-20 text-center'>
          <div className='p-4 bg-gray-800 rounded-2xl mb-4'><Building2 size={32} className='text-gray-600' /></div>
          <p className='text-gray-400 font-medium'>No units yet</p>
          <p className='text-gray-600 text-sm mt-1'>Add units to your properties</p>
        </div>
      ) : (
        <>
          {/* mobile cards */}
          <div className='sm:hidden space-y-3'>
            {units.map(u => (
              <div key={u._id} className='bg-gray-800/50 border border-gray-700/50 rounded-2xl p-4'>
                <div className='flex justify-between items-start mb-2'>
                  <div>
                    <p className='font-semibold text-white'>Unit {u.unitNumber}</p>
                    <p className='text-xs text-gray-400'>{u.property?.name || '—'}</p>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full border capitalize font-medium ${statusStyle[u.status]}`}>{u.status}</span>
                </div>
                <div className='flex items-center justify-between mt-3'>
                  <p className='text-sm text-gray-300'>{u.bedrooms}bd · {u.bathrooms}ba · Floor {u.floor}</p>
                  <p className='font-semibold text-white'>${u.rentAmount?.toLocaleString()}</p>
                </div>
                <div className='flex gap-2 mt-3 pt-3 border-t border-gray-700'>
                  <button onClick={() => openEdit(u)} className='flex-1 py-1.5 rounded-lg bg-gray-700 hover:bg-gray-600 text-xs font-medium transition-colors flex items-center justify-center gap-1'><Pencil size={12} /> Edit</button>
                  <button onClick={() => deleteUnit(u._id)} className='flex-1 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-medium transition-colors flex items-center justify-center gap-1'><Trash2 size={12} /> Delete</button>
                </div>
              </div>
            ))}
          </div>

          {/* desktop table */}
          <div className='hidden sm:block bg-gray-800/50 border border-gray-700/50 rounded-2xl overflow-hidden'>
            <table className='w-full text-sm'>
              <thead>
                <tr className='border-b border-gray-700/50'>
                  {['Unit', 'Property', 'Floor', 'Beds/Baths', 'Rent', 'Status', 'Actions'].map(h => (
                    <th key={h} className='text-left py-3.5 px-5 text-xs font-medium text-gray-400 uppercase tracking-wide'>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-700/30'>
                {units.map(u => (
                  <tr key={u._id} className='hover:bg-gray-700/20 transition-colors group'>
                    <td className='py-3.5 px-5 font-medium text-white'>#{u.unitNumber}</td>
                    <td className='py-3.5 px-5 text-gray-300'>{u.property?.name || '—'}</td>
                    <td className='py-3.5 px-5 text-gray-400'>{u.floor}</td>
                    <td className='py-3.5 px-5 text-gray-400'>{u.bedrooms}bd / {u.bathrooms}ba</td>
                    <td className='py-3.5 px-5 font-semibold text-white'>${u.rentAmount?.toLocaleString()}</td>
                    <td className='py-3.5 px-5'>
                      <span className={`text-xs px-2.5 py-1 rounded-full border capitalize font-medium ${statusStyle[u.status]}`}>{u.status}</span>
                    </td>
                    <td className='py-3.5 px-5'>
                      <div className='flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity'>
                        <button onClick={() => openEdit(u)} className='p-1.5 rounded-lg hover:bg-gray-700 text-gray-400 hover:text-white transition-colors'><Pencil size={14} /></button>
                        <button onClick={() => deleteUnit(u._id)} className='p-1.5 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors'><Trash2 size={14} /></button>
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
        <Modal title={modal === 'add' ? 'Add Unit' : 'Edit Unit'} onClose={() => setModal(null)} onSave={handleSave}>
          <Field label='Unit Number'><Input placeholder='e.g. A101' value={form.unitNumber} onChange={set('unitNumber')} /></Field>
          <Field label='Property'>
            <Select value={form.property} onChange={set('property')}>
              <option value=''>Select property</option>
              {properties.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
            </Select>
          </Field>
          <div className='grid grid-cols-3 gap-3'>
            <Field label='Floor'><Input type='number' value={form.floor} onChange={set('floor')} /></Field>
            <Field label='Bedrooms'><Input type='number' value={form.bedrooms} onChange={set('bedrooms')} /></Field>
            <Field label='Bathrooms'><Input type='number' value={form.bathrooms} onChange={set('bathrooms')} /></Field>
          </div>
          <Field label='Rent Amount ($)'><Input type='number' placeholder='0' value={form.rentAmount} onChange={set('rentAmount')} /></Field>
          <Field label='Status'>
            <Select value={form.status} onChange={set('status')}>
              <option value='vacant'>Vacant</option>
              <option value='occupied'>Occupied</option>
              <option value='maintenance'>Maintenance</option>
            </Select>
          </Field>
        </Modal>
      )}
    </div>
  )
}

export default Units
