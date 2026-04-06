import React from 'react'
import { X } from 'lucide-react'

const Modal = ({ title, onClose, onSave, children }) => (
  <div className='fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4'>
    <div className='bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-md shadow-2xl max-h-[90vh] flex flex-col'>
      <div className='flex justify-between items-center px-6 py-4 border-b border-gray-800'>
        <h2 className='text-base font-semibold text-white'>{title}</h2>
        <button onClick={onClose} className='p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors'>
          <X size={18} />
        </button>
      </div>
      <div className='overflow-y-auto flex-1 px-6 py-4'>
        {children}
      </div>
      <div className='flex gap-3 px-6 py-4 border-t border-gray-800'>
        <button onClick={onClose} className='flex-1 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-sm font-medium transition-colors'>
          Cancel
        </button>
        <button onClick={onSave} className='flex-1 py-2.5 rounded-xl bg-linear-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-sm font-semibold transition-all shadow-lg shadow-red-900/30'>
          Save
        </button>
      </div>
    </div>
  </div>
)

export const Field = ({ label, children }) => (
  <div className='mb-3'>
    <label className='text-xs font-medium text-gray-400 block mb-1.5 uppercase tracking-wide'>{label}</label>
    {children}
  </div>
)

export const Input = (props) => (
  <input {...props} className='w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/30 transition-all placeholder-gray-600' />
)

export const Select = ({ children, ...props }) => (
  <select {...props} className='w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/30 transition-all'>
    {children}
  </select>
)

export default Modal
