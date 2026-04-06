import { createContext, useContext, useState, useEffect, useCallback } from "react"
import axios from "axios"
import { toast } from "react-toastify"

export const AppContext = createContext()

const API = 'https://tenant-client-9y8o.onrender.com/api'

export const AppProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token') || '')
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'))
  const [properties, setProperties] = useState([])
  const [units, setUnits] = useState([])
  const [tenants, setTenants] = useState([])
  const [payments, setPayments] = useState([])
  const [dashStats, setDashStats] = useState(null)
  const [loading, setLoading] = useState(false)

  const getHeaders = () => ({ Authorization: `Bearer ${localStorage.getItem('token') || ''}` })

  const login = async (email, password) => {
    try {
      const { data } = await axios.post(`${API}/auth/login`, { email, password })
      setToken(data.token)
      setUser(data.user)
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      return true
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed')
      return false
    }
  }

  const logout = () => {
    setToken('')
    setUser(null)
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  // individual fetchers so we can refresh just one list after mutations
  const fetchProperties = async () => {
    const { data } = await axios.get(`${API}/properties`, { headers: getHeaders() })
    setProperties(data)
  }
  const fetchUnits = async () => {
    const { data } = await axios.get(`${API}/units`, { headers: getHeaders() })
    setUnits(data)
  }
  const fetchTenants = async () => {
    const { data } = await axios.get(`${API}/tenants`, { headers: getHeaders() })
    setTenants(data)
  }
  const fetchPayments = async () => {
    const { data } = await axios.get(`${API}/payments`, { headers: getHeaders() })
    setPayments(data)
  }
  const fetchDash = async () => {
    const { data } = await axios.get(`${API}/dashboard`, { headers: getHeaders() })
    setDashStats(data)
  }

  const fetchAll = useCallback(async () => {
    if (!localStorage.getItem('token')) return
    setLoading(true)
    try {
      await Promise.all([fetchProperties(), fetchUnits(), fetchTenants(), fetchPayments(), fetchDash()])
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load data')
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => { fetchAll() }, [fetchAll])

  // --- Properties ---
  const addProperty = async (data) => {
    try {
      await axios.post(`${API}/properties`, data, { headers: getHeaders() })
      await fetchProperties()
      toast.success('Property added')
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to add property') }
  }
  const updateProperty = async (id, data) => {
    try {
      await axios.put(`${API}/properties/${id}`, data, { headers: getHeaders() })
      await fetchProperties()
      toast.success('Property updated')
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to update property') }
  }
  const deleteProperty = async (id) => {
    try {
      await axios.delete(`${API}/properties/${id}`, { headers: getHeaders() })
      setProperties(prev => prev.filter(p => p._id !== id))
      toast.success('Property deleted')
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to delete property') }
  }

  // --- Units ---
  const addUnit = async (data) => {
    try {
      await axios.post(`${API}/units`, data, { headers: getHeaders() })
      await fetchUnits()
      toast.success('Unit added')
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to add unit') }
  }
  const updateUnit = async (id, data) => {
    try {
      await axios.put(`${API}/units/${id}`, data, { headers: getHeaders() })
      await fetchUnits()
      toast.success('Unit updated')
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to update unit') }
  }
  const deleteUnit = async (id) => {
    try {
      await axios.delete(`${API}/units/${id}`, { headers: getHeaders() })
      setUnits(prev => prev.filter(u => u._id !== id))
      toast.success('Unit deleted')
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to delete unit') }
  }

  // --- Tenants ---
  const addTenant = async (data) => {
    try {
      await axios.post(`${API}/tenants`, data, { headers: getHeaders() })
      await fetchTenants()
      toast.success('Tenant added')
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to add tenant') }
  }
  const updateTenant = async (id, data) => {
    try {
      await axios.put(`${API}/tenants/${id}`, data, { headers: getHeaders() })
      await fetchTenants()
      toast.success('Tenant updated')
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to update tenant') }
  }
  const deleteTenant = async (id) => {
    try {
      await axios.delete(`${API}/tenants/${id}`, { headers: getHeaders() })
      setTenants(prev => prev.filter(t => t._id !== id))
      toast.success('Tenant deleted')
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to delete tenant') }
  }

  // --- Payments ---
  const addPayment = async (data) => {
    try {
      await axios.post(`${API}/payments`, data, { headers: getHeaders() })
      await Promise.all([fetchPayments(), fetchDash()])
      toast.success('Payment recorded')
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to record payment') }
  }
  const updatePayment = async (id, data) => {
    try {
      await axios.put(`${API}/payments/${id}`, data, { headers: getHeaders() })
      await Promise.all([fetchPayments(), fetchDash()])
      toast.success('Payment updated')
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to update payment') }
  }
  const deletePayment = async (id) => {
    try {
      await axios.delete(`${API}/payments/${id}`, { headers: getHeaders() })
      await Promise.all([fetchPayments(), fetchDash()])
      toast.success('Payment deleted')
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to delete payment') }
  }

  return (
    <AppContext.Provider value={{
      token, user, login, logout, loading,
      properties, addProperty, updateProperty, deleteProperty,
      units, addUnit, updateUnit, deleteUnit,
      tenants, addTenant, updateTenant, deleteTenant,
      payments, addPayment, updatePayment, deletePayment,
      dashStats, fetchAll,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
