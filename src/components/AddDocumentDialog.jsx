import React, { useState } from 'react'
import { FaTimes, FaFileAlt, FaUser, FaClipboardList } from 'react-icons/fa'

const AddDocumentDialog = ({ isOpen, onClose, onAdd, loading, clients = [] }) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    document_type: '',
    status: 'draft',
    client_id: ''
  })
  const [errors, setErrors] = useState({})

  const documentTypes = [
    'Employment Contract',
    'Non-Disclosure Agreement',
    'Service Agreement',
    'Lease Agreement',
    'Consulting Agreement',
    'Partnership Agreement',
    'Terms of Service',
    'Privacy Policy',
    'Sales Agreement',
    'License Agreement'
  ]

  const statusOptions = [
    { value: 'draft', label: 'Draft' },
    { value: 'in_review', label: 'In Review' },
    { value: 'completed', label: 'Completed' },
    { value: 'archived', label: 'Archived' }
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    }

    if (!formData.document_type) {
      newErrors.document_type = 'Document type is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return

    const { error } = await onAdd(formData)
    
    if (!error) {
      setFormData({
        title: '',
        content: '',
        document_type: '',
        status: 'draft',
        client_id: ''
      })
      onClose()
    }
  }

  const handleClose = () => {
    setFormData({
      title: '',
      content: '',
      document_type: '',
      status: 'draft',
      client_id: ''
    })
    setErrors({})
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="dialog-overlay" onClick={handleClose}>
      <div className="dialog-content" onClick={e => e.stopPropagation()}>
        <div className="dialog-header">
          <h2>Add New Document</h2>
          <button className="dialog-close" onClick={handleClose}>
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="dialog-form">
          <div className="form-group">
            <label>
              <FaFileAlt className="input-icon" />
              Document Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter document title"
              className={errors.title ? 'error' : ''}
              disabled={loading}
            />
            {errors.title && <div className="error-message">{errors.title}</div>}
          </div>

          <div className="form-group">
            <label>
              <FaClipboardList className="input-icon" />
              Document Type *
            </label>
            <select
              name="document_type"
              value={formData.document_type}
              onChange={handleChange}
              className={errors.document_type ? 'error' : ''}
              disabled={loading}
            >
              <option value="">Select document type</option>
              {documentTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            {errors.document_type && <div className="error-message">{errors.document_type}</div>}
          </div>

          {clients.length > 0 && (
            <div className="form-group">
              <label>
                <FaUser className="input-icon" />
                Client (Optional)
              </label>
              <select
                name="client_id"
                value={formData.client_id}
                onChange={handleChange}
                disabled={loading}
              >
                <option value="">Select client (optional)</option>
                {clients.map(client => (
                  <option key={client.id} value={client.id}>{client.name}</option>
                ))}
              </select>
            </div>
          )}

          <div className="form-group">
            <label>
              <FaClipboardList className="input-icon" />
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              disabled={loading}
            >
              {statusOptions.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>
              <FaFileAlt className="input-icon" />
              Content/Notes
            </label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Enter document content or notes"
              rows="4"
              disabled={loading}
            />
          </div>

          <div className="dialog-actions">
            <button type="button" onClick={handleClose} className="btn-secondary" disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Adding...' : 'Add Document'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddDocumentDialog