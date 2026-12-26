import { useState, useEffect } from 'react'
import { supabase } from '../config/supabase'
import { useAuth } from '../contexts/AuthContext'

export const useClients = () => {
  const { user } = useAuth()
  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (user) {
      fetchClients()
    } else {
      setClients([])
      setLoading(false)
    }
  }, [user])

  const fetchClients = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('clients')
        .select('*')
        .eq('user_id', user.id)
        .order('name', { ascending: true })

      if (error) throw error

      setClients(data || [])
    } catch (error) {
      setError(error.message)
      console.error('Error fetching clients:', error)
    } finally {
      setLoading(false)
    }
  }

  const createClient = async (clientData) => {
    try {
      const { data, error } = await supabase
        .from('clients')
        .insert([{
          user_id: user.id,
          ...clientData
        }])
        .select()
        .single()

      if (error) throw error

      setClients(prev => [...prev, data].sort((a, b) => a.name.localeCompare(b.name)))
      return { data, error: null }
    } catch (error) {
      setError(error.message)
      return { data: null, error }
    }
  }

  const updateClient = async (id, updates) => {
    try {
      const { data, error } = await supabase
        .from('clients')
        .update(updates)
        .eq('id', id)
        .eq('user_id', user.id)
        .select()
        .single()

      if (error) throw error

      setClients(prev => 
        prev.map(client => client.id === id ? data : client)
            .sort((a, b) => a.name.localeCompare(b.name))
      )
      return { data, error: null }
    } catch (error) {
      setError(error.message)
      return { data: null, error }
    }
  }

  const deleteClient = async (id) => {
    try {
      const { error } = await supabase
        .from('clients')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id)

      if (error) throw error

      setClients(prev => prev.filter(client => client.id !== id))
      return { error: null }
    } catch (error) {
      setError(error.message)
      return { error }
    }
  }

  return {
    clients,
    loading,
    error,
    fetchClients,
    createClient,
    updateClient,
    deleteClient
  }
}