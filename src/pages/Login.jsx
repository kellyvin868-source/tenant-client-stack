import React, { useState } from 'react'
import { useApp } from '../context/Context'
import axios from 'axios'
import { toast } from 'react-toastify'
import { Building2, Mail, Lock, User } from 'lucide-react'

const API = 'https://tenant-client-9y8o.onrender.com/api'

const Login = () => {
  const { login } = useApp()
  const [isRegister, setIsRegister] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    if (isRegister) {
      try {
        await axios.post(`${API}/auth/register`, form)
        toast.success('Account created! Sign in now.')
        setIsRegister(false)
        setForm({ name: '', email: '', password: '' })
      } catch (err) {
        toast.error(err.response?.data?.message || 'Registration failed')
      }
    } else {
      await login(form.email, form.password)
    }
    setLoading(false)
  }

  return (
    <div className='min-h-screen bg-gray-950 flex'>
      {/* left panel — hidden on mobile */}
      <div className='hidden lg:flex flex-col justify-between w-1/2 bg-linear-to-br from-gray-900 via-gray-900 to-red-950 p-12 border-r border-gray-800'>
        <div className='flex items-center gap-3'>
          <div className='p-2 bg-red-500/20 rounded-xl'>
            <Building2 size={24} className='text-red-400' />
          </div>
          <span className='font-bold text-2xl'>Admin<span className='text-red-500'>Aprt</span></span>
        </div>
        <div>
          <h2 className='text-4xl font-bold text-white leading-tight mb-4'>
            Manage your<br />
            <span className='text-red-400'>properties</span><br />
            with ease.
          </h2>
          <p className='text-gray-400 text-sm leading-relaxed'>
            Track tenants, units, payments and generate reports — all in one place.
          </p>
        </div>
        <div className='flex gap-6 text-center'>
          {[['Properties', '🏠'], ['Tenants', '👥'], ['Payments', '💳']].map(([label, emoji]) => (
            <div key={label} className='bg-gray-800/50 rounded-xl px-4 py-3'>
              <p className='text-xl mb-1'>{emoji}</p>
              <p className='text-xs text-gray-400'>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* right panel */}
      <div className='flex-1 flex items-center justify-center p-6'>
        <div className='w-full max-w-sm'>
          <div className='lg:hidden flex items-center gap-2 mb-8'>
            <Building2 size={22} className='text-red-500' />
            <span className='font-bold text-xl'>Admin<span className='text-red-500'>Aprt</span></span>
          </div>

          <h1 className='text-2xl font-bold text-white mb-1'>
            {isRegister ? 'Create account' : 'Welcome back'}
          </h1>
          <p className='text-gray-400 text-sm mb-8'>
            {isRegister ? 'Fill in your details to get started' : 'Sign in to your dashboard'}
          </p>

          <form onSubmit={handleSubmit} className='space-y-4'>
            {isRegister && (
              <div className='relative'>
                <User size={16} className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-500' />
                <input
                  type='text' required placeholder='Full name'
                  value={form.name} onChange={set('name')}
                  className='w-full bg-gray-800 border border-gray-700 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/30 transition-all placeholder-gray-500'
                />
              </div>
            )}
            <div className='relative'>
              <Mail size={16} className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-500' />
              <input
                type='email' required placeholder='Email address'
                value={form.email} onChange={set('email')}
                className='w-full bg-gray-800 border border-gray-700 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/30 transition-all placeholder-gray-500'
              />
            </div>
            <div className='relative'>
              <Lock size={16} className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-500' />
              <input
                type='password' required placeholder='Password'
                value={form.password} onChange={set('password')}
                className='w-full bg-gray-800 border border-gray-700 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/30 transition-all placeholder-gray-500'
              />
            </div>
            <button
              type='submit' disabled={loading}
              className='w-full py-3 rounded-xl bg-linear-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 font-semibold text-sm transition-all shadow-lg shadow-red-900/40 disabled:opacity-50 disabled:cursor-not-allowed'
            >
              {loading ? 'Please wait...' : isRegister ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <p className='text-sm text-gray-500 mt-6 text-center'>
            {isRegister ? 'Already have an account?' : "Don't have an account?"}
            <button
              onClick={() => { setIsRegister(!isRegister); setForm({ name: '', email: '', password: '' }) }}
              className='text-red-400 hover:text-red-300 ml-1.5 font-medium transition-colors'
            >
              {isRegister ? 'Sign In' : 'Register'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
