import React from 'react'
import { FaTimes, FaDatabase, FaUsers, FaFileAlt, FaPlus } from 'react-icons/fa'

const SampleDataDialog = ({ isOpen, onClose, onAddSampleData, loading }) => {
  const handleAddSampleData = async () => {
    await onAddSampleData()
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="dialog-overlay" onClick={onClose}>
      <div className="dialog-content sample-data-dialog" onClick={e => e.stopPropagation()}>
        <div className="dialog-header">
          <h2>Add Sample Data</h2>
          <button className="dialog-close" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <div className="sample-data-content">
          <div className="sample-data-icon">
            <FaDatabase />
          </div>
          
          <p>Add sample data to see how your dashboard looks with real information.</p>
          
          <div className="sample-data-preview">
            <h3>What will be added:</h3>
            <div className="preview-items">
              <div className="preview-item">
                <FaUsers className="preview-icon" />
                <div>
                  <strong>5 Sample Clients</strong>
                  <div className="preview-description">Including company names, contact info, and addresses</div>
                </div>
              </div>
              <div className="preview-item">
                <FaFileAlt className="preview-icon" />
                <div>
                  <strong>6 Sample Documents</strong>
                  <div className="preview-description">Various document types with different statuses</div>
                </div>
              </div>
            </div>
          </div>

          <div className="dialog-actions">
            <button onClick={onClose} className="btn-secondary" disabled={loading}>
              Cancel
            </button>
            <button onClick={handleAddSampleData} className="btn-primary" disabled={loading}>
              <FaPlus className="btn-icon" />
              {loading ? 'Adding Sample Data...' : 'Add Sample Data'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SampleDataDialog