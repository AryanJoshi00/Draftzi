import { useState, useEffect } from 'react'
import { supabase } from '../config/supabase'
import { useAuth } from '../contexts/AuthContext'

export const useDashboardData = () => {
  const { user, isConfigured } = useAuth()
  const [data, setData] = useState({
    clients: [],
    documents: [],
    dashboardStats: {
      totalClients: 0,
      documentsGenerated: 0,
      pendingDocuments: 0,
      upcomingDeadlines: 0,
      savedTime: 0
    }
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (isConfigured && user) {
      fetchAllData()
    } else {
      // Use sample data when not configured
      setData({
        clients: generateSampleClients(),
        documents: generateSampleDocuments(),
        dashboardStats: {
          totalClients: 8,
          documentsGenerated: 24,
          pendingDocuments: 3,
          upcomingDeadlines: 2,
          savedTime: 45
        }
      })
      setLoading(false)
    }
  }, [user, isConfigured])

  const fetchAllData = async () => {
    try {
      setLoading(true)
      
      // Fetch clients
      const { data: clientsData, error: clientsError } = await supabase
        .from('clients')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (clientsError) throw clientsError

      // Fetch documents
      const { data: documentsData, error: documentsError } = await supabase
        .from('documents')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (documentsError) throw documentsError

      // Calculate stats
      const stats = calculateStats(clientsData || [], documentsData || [])

      setData({
        clients: clientsData || [],
        documents: documentsData || [],
        dashboardStats: stats
      })
    } catch (error) {
      setError(error.message)
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const calculateStats = (clients, documents) => {
    const pendingDocs = documents.filter(doc => doc.status === 'draft' || doc.status === 'in_review')
    const upcomingDeadlines = documents.filter(doc => {
      const deadline = new Date(doc.deadline || doc.created_at)
      const now = new Date()
      const threeDaysFromNow = new Date(now.getTime() + (3 * 24 * 60 * 60 * 1000))
      return deadline <= threeDaysFromNow && deadline >= now
    })

    return {
      totalClients: clients.length,
      documentsGenerated: documents.length,
      pendingDocuments: pendingDocs.length,
      upcomingDeadlines: upcomingDeadlines.length,
      savedTime: Math.floor(documents.length * 2.5) // Estimate 2.5 hours saved per document
    }
  }

  const addClient = async (clientData) => {
    if (!isConfigured || !user) {
      // Add to local state for demo mode
      const newClient = {
        id: Date.now().toString(),
        ...clientData,
        created_at: new Date().toISOString()
      }
      setData(prev => ({
        ...prev,
        clients: [newClient, ...prev.clients],
        dashboardStats: {
          ...prev.dashboardStats,
          totalClients: prev.clients.length + 1
        }
      }))
      return { data: newClient, error: null }
    }

    try {
      const { data: newClient, error } = await supabase
        .from('clients')
        .insert([{
          user_id: user.id,
          ...clientData
        }])
        .select()
        .single()

      if (error) throw error

      await fetchAllData() // Refresh all data
      return { data: newClient, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }

  const addDocument = async (documentData) => {
    if (!isConfigured || !user) {
      // Add to local state for demo mode
      const newDocument = {
        id: Date.now().toString(),
        ...documentData,
        created_at: new Date().toISOString()
      }
      setData(prev => ({
        ...prev,
        documents: [newDocument, ...prev.documents],
        dashboardStats: {
          ...prev.dashboardStats,
          documentsGenerated: prev.documents.length + 1,
          pendingDocuments: documentData.status === 'draft' ? prev.dashboardStats.pendingDocuments + 1 : prev.dashboardStats.pendingDocuments,
          savedTime: Math.floor((prev.documents.length + 1) * 2.5)
        }
      }))
      return { data: newDocument, error: null }
    }

    try {
      const { data: newDocument, error } = await supabase
        .from('documents')
        .insert([{
          user_id: user.id,
          ...documentData
        }])
        .select()
        .single()

      if (error) throw error

      await fetchAllData() // Refresh all data
      return { data: newDocument, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }

  const addSampleData = async () => {
    const sampleClients = generateSampleClients()
    const sampleDocuments = generateSampleDocuments()

    for (const client of sampleClients) {
      await addClient(client)
    }

    for (const document of sampleDocuments) {
      await addDocument(document)
    }
  }

  return {
    data,
    loading,
    error,
    addClient,
    addDocument,
    addSampleData,
    refreshData: fetchAllData
  }
}

// Sample data generators
const generateSampleClients = () => [
  {
    name: "Acme Corporation",
    email: "contact@acme.com",
    phone: "+1 (555) 123-4567",
    company: "Acme Corporation",
    address: "123 Business St, New York, NY 10001"
  },
  {
    name: "Tech Innovations LLC",
    email: "info@techinnovations.com",
    phone: "+1 (555) 234-5678",
    company: "Tech Innovations LLC",
    address: "456 Technology Ave, San Francisco, CA 94107"
  },
  {
    name: "Global Services Inc",
    email: "hello@globalservices.com",
    phone: "+1 (555) 345-6789",
    company: "Global Services Inc",
    address: "789 Service Blvd, Chicago, IL 60601"
  },
  {
    name: "Marketing Masters",
    email: "team@marketingmasters.com",
    phone: "+1 (555) 456-7890",
    company: "Marketing Masters",
    address: "321 Marketing Way, Los Angeles, CA 90210"
  },
  {
    name: "Financial Advisors Group",
    email: "advisors@fingroup.com",
    phone: "+1 (555) 567-8901",
    company: "Financial Advisors Group",
    address: "654 Finance St, Boston, MA 02101"
  }
]

const generateSampleDocuments = () => [
  {
    title: "Employment Contract - John Smith",
    content: "Standard employment agreement template...",
    document_type: "Employment Contract",
    status: "completed"
  },
  {
    title: "NDA - Tech Innovations Project",
    content: "Non-disclosure agreement for technology project...",
    document_type: "Non-Disclosure Agreement",
    status: "completed"
  },
  {
    title: "Service Agreement - Marketing Campaign",
    content: "Service agreement for digital marketing services...",
    document_type: "Service Agreement",
    status: "draft"
  },
  {
    title: "Lease Agreement - Office Space",
    content: "Commercial lease agreement template...",
    document_type: "Lease Agreement",
    status: "in_review"
  },
  {
    title: "Consulting Agreement - Financial Advisory",
    content: "Professional consulting services agreement...",
    document_type: "Consulting Agreement",
    status: "completed"
  },
  {
    title: "Partnership Agreement - Joint Venture",
    content: "Business partnership agreement template...",
    document_type: "Partnership Agreement",
    status: "draft"
  }
]