import React, { useState } from 'react'
import { useApp } from '../context/Context'
import Title from '../components/Title'
import Modal, { Field, Input, Select } from '../components/Modal'
import { House, Plus, Pencil, Trash2, MapPin, Building2 } from 'lucide-react'
import { toast } from 'react-toastify'

const empty = { name: '', address: '', city: '', type: 'apartment', totalUnits: '' }

const typeColors = {
  apartment: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  house: 'bg-green-500/10 text-green-400 border-green-500/20',
  commercial: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
}

const Properties = () => {
  const { properties, addProperty, updateProperty, deleteProperty } = useApp()
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState(empty)
  const [editId, setEditId] = useState(null)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const openAdd = () => { setForm(empty); setModal('add') }
  const openEdit = (p) => {
    setForm({ name: p.name, address: p.address, city: p.city, type: p.type, totalUnits: p.totalUnits })
    setEditId(p._id)
    setModal('edit')
  }

  const handleSave = async () => {
    if (!form.name.trim()) return toast.error('Property name is required')
    if (!form.address.trim()) return toast.error('Address is required')
    if (!form.city.trim()) return toast.error('City is required')
    if (modal === 'add') await addProperty(form)
    else await updateProperty(editId, form)
    setModal(null)
  }

  return (
    <div className='p-4 sm:p-6 max-w-7xl mx-auto'>
      <div className='flex items-center justify-between'>
        <Title text1='Properties' icon={<House size={20} />} />
        <button onClick={openAdd} className='flex items-center gap-2 bg-linear-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-red-900/30'>
          <Plus size={16} /> <span className='hidden sm:inline'>Add Property</span><span className='sm:hidden'>Add</span>
        </button>
      </div>

      {properties.length === 0 ? (
        <div className='flex flex-col items-center justify-center py-20 text-center'>
          <div className='p-4 bg-gray-800 rounded-2xl mb-4'><House size={32} className='text-gray-600' /></div>
          <p className='text-gray-400 font-medium'>No properties yet</p>
          <p className='text-gray-600 text-sm mt-1'>Add your first property to get started</p>
        </div>
      ) : (
        <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4'>
          {properties.map(p => (
            <div key={p._id} className='bg-gray-800/50 border border-gray-700/50 rounded-2xl p-5 hover:border-gray-600 transition-all group'>
              <div className='flex justify-between items-start mb-3'>
                <div className='p-2.5 bg-red-500/10 rounded-xl'>
                  <House size={20} className='text-red-400' />
                </div>
                <div className='flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity'>
                  <button onClick={() => openEdit(p)} className='p-1.5 rounded-lg hover:bg-gray-700 text-gray-400 hover:text-white transition-colors'><Pencil size={14} /></button>
                  <button onClick={() => deleteProperty(p._id)} className='p-1.5 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors'><Trash2 size={14} /></button>
                </div>
              </div>
              <h3 className='font-semibold text-white mb-1'>{p.name}</h3>
              <div className='flex items-center gap-1 text-gray-400 text-xs mb-3'>
                <MapPin size={12} />
                <span>{p.address}, {p.city}</span>
              </div>
              <div className='flex items-center justify-between'>
                <span className={`text-xs px-2.5 py-1 rounded-full border capitalize font-medium ${typeColors[p.type]}`}>{p.type}</span>
                <div className='flex items-center gap-1 text-gray-400 text-xs'>
                  <Building2 size={12} />
                  <span>{p.totalUnits} units</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <Modal title={modal === 'add' ? 'Add Property' : 'Edit Property'} onClose={() => setModal(null)} onSave={handleSave}>
          <Field label='Property Name'><Input placeholder='e.g. Sunset Apartments' value={form.name} onChange={set('name')} /></Field>
          <Field label='Address'><Input placeholder='123 Main St' value={form.address} onChange={set('address')} /></Field>
          <Field label='City'><Input placeholder='Nairobi' value={form.city} onChange={set('city')} /></Field>
          <Field label='Type'>
            <Select value={form.type} onChange={set('type')}>
              <option value='apartment'>Apartment</option>
              <option value='house'>House</option>
              <option value='commercial'>Commercial</option>
            </Select>
          </Field>
          <Field label='Total Units'><Input type='number' placeholder='0' value={form.totalUnits} onChange={set('totalUnits')} /></Field>
        </Modal>
      )}
    </div>
  )
}

export default Properties
