import { useState, useEffect } from 'react'
import { supabase } from '../config/supabase'
import { useAuth } from '../contexts/AuthContext'

export const useDocuments = () => {
  const { user } = useAuth()
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (user) {
      fetchDocuments()
    } else {
      setDocuments([])
      setLoading(false)
    }
  }, [user])

  const fetchDocuments = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false })

      if (error) throw error

      setDocuments(data || [])
    } catch (error) {
      setError(error.message)
      console.error('Error fetching documents:', error)
    } finally {
      setLoading(false)
    }
  }

  const createDocument = async (documentData) => {
    try {
      const { data, error } = await supabase
        .from('documents')
        .insert([{
          user_id: user.id,
          ...documentData
        }])
        .select()
        .single()

      if (error) throw error

      setDocuments(prev => [data, ...prev])
      return { data, error: null }
    } catch (error) {
      setError(error.message)
      return { data: null, error }
    }
  }

  const updateDocument = async (id, updates) => {
    try {
      const { data, error } = await supabase
        .from('documents')
        .update(updates)
        .eq('id', id)
        .eq('user_id', user.id)
        .select()
        .single()

      if (error) throw error

      setDocuments(prev => 
        prev.map(doc => doc.id === id ? data : doc)
      )
      return { data, error: null }
    } catch (error) {
      setError(error.message)
      return { data: null, error }
    }
  }

  const deleteDocument = async (id) => {
    try {
      const { error } = await supabase
        .from('documents')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id)

      if (error) throw error

      setDocuments(prev => prev.filter(doc => doc.id !== id))
      return { error: null }
    } catch (error) {
      setError(error.message)
      return { error }
    }
  }

  return {
    documents,
    loading,
    error,
    fetchDocuments,
    createDocument,
    updateDocument,
    deleteDocument
  }
}