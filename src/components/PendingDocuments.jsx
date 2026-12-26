import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaClock,
  FaExclamationTriangle,
  FaCheckCircle,
  FaEdit,
  FaEye,
  FaCalendarAlt,
  FaUser,
  FaFileAlt,
  FaSearch,
  FaFilter,
  FaPlus,
  FaSpinner,
  FaTrash,
  FaSave,
} from "react-icons/fa";
import "../styles/PendingDocuments.css";
import "../styles/PendingDocumentsBackend.css";
import usePendingDocuments from "../hooks/usePendingDocuments";
import { createPortal } from "react-dom";

export default function PendingDocuments() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPriority, setFilterPriority] = useState("all");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingDoc, setEditingDoc] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    client: "",
    priority: "Medium",
    submittedDate: new Date().toISOString().split('T')[0],
    dueDate: "",
    reviewer: "",
    status: "Pending Review",
    description: ""
  });

  // Use the custom hook for backend operations
  const {
    documents,
    stats,
    loading,
    error,
    createDocument,
    updateDocument,
    deleteDocument,
    updateStatus,
    updatePriority,
    clearError
  } = usePendingDocuments();

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterPriority === "all" ||
      doc.priority.toLowerCase() === filterPriority.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const handleBackToDashboard = () => {
    navigate("/dashboard");
  };

  // Form handling functions
  const openAddModal = () => {
    setFormData({
      title: "",
      client: "",
      priority: "Medium",
      submittedDate: new Date().toISOString().split('T')[0],
      dueDate: "",
      reviewer: "",
      status: "Pending Review",
      description: ""
    });
    setEditingDoc(null);
    setIsAddOpen(true);
  };

  const openEditModal = (doc) => {
    setFormData({
      title: doc.title,
      client: doc.client,
      priority: doc.priority,
      submittedDate: doc.submittedDate,
      dueDate: doc.dueDate,
      reviewer: doc.reviewer,
      status: doc.status,
      description: doc.description || ""
    });
    setEditingDoc(doc);
    setIsAddOpen(true);
  };

  const closeModal = () => {
    setIsAddOpen(false);
    setEditingDoc(null);
    clearError();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (editingDoc) {
      // Update existing document
      const success = await updateDocument(editingDoc.id, formData);
      if (success) {
        closeModal();
      }
    } else {
      // Create new document
      const success = await createDocument(formData);
      if (success) {
        closeModal();
      }
    }
  };

  const handleDelete = async (docId) => {
    if (window.confirm('Are you sure you want to delete this document?')) {
      await deleteDocument(docId);
    }
  };

  // Quick update functions for inline editing
  const handleStatusChange = async (docId, newStatus) => {
    await updateStatus(docId, newStatus);
  };

  const handlePriorityChange = async (docId, newPriority) => {
    await updatePriority(docId, newPriority);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "#dc2626";
      case "Medium":
        return "#f59e0b";
      case "Low":
        return "#10b981";
      default:
        return "#6b7280";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Urgent":
        return "#dc2626";
      case "In Progress":
        return "#f59e0b";
      case "Pending Review":
        return "#6b7280";
      default:
        return "#6b7280";
    }
  };

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date();
  };

  return (
    <div className="standard-page-container">
      <div className="standard-content-container centered">
        {/* Header */}
        <div className="page-header">
          <button className="back-btn" onClick={handleBackToDashboard}>
            <FaArrowLeft />
            Back to Dashboard
          </button>
          <h1 className="page-title">Pending Documents</h1>
          <p className="page-subtitle">
            Review and manage documents awaiting approval
          </p>
        </div>

        {/* Error Display */}
        {error && (
          <div className="error-banner">
            <span>{error}</span>
            <button onClick={clearError}>×</button>
          </div>
        )}

        {/* Search and Filter Section */}
        <div className="pending-controls">
          <div className="search-container">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search pending documents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="filter-container">
            <FaFilter className="filter-icon" />
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Priorities</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
          </div>
          <button className="add-document-btn" onClick={openAddModal}>
            <FaPlus />
            Add Document
          </button>
        </div>

        {/* Pending Stats */}
        <div className="pending-stats">
          <div className="stat-card urgent">
            <div className="stat-icon">
              <FaExclamationTriangle />
            </div>
            <div className="stat-content">
              <h3>Urgent</h3>
              <p className="stat-number">{stats.urgent}</p>
            </div>
          </div>
          <div className="stat-card in-progress">
            <div className="stat-icon">
              <FaClock />
            </div>
            <div className="stat-content">
              <h3>In Progress</h3>
              <p className="stat-number">{stats.inProgress}</p>
            </div>
          </div>
          <div className="stat-card pending">
            <div className="stat-icon">
              <FaFileAlt />
            </div>
            <div className="stat-content">
              <h3>Pending Review</h3>
              <p className="stat-number">{stats.pendingReview}</p>
            </div>
          </div>
          <div className="stat-card overdue">
            <div className="stat-icon">
              <FaCalendarAlt />
            </div>
            <div className="stat-content">
              <h3>Overdue</h3>
              <p className="stat-number">{stats.overdue}</p>
            </div>
          </div>
        </div>

        {/* Pending Documents List */}
        <div className="pending-list">
          <h2 className="list-title">
            Pending Documents 
            {loading && <FaSpinner className="spinning" style={{ marginLeft: '10px' }} />}
          </h2>
          <div className="documents-grid">
            {filteredDocuments.map((document) => (
              <div
                key={document.id}
                className={`document-card ${
                  isOverdue(document.dueDate) ? "overdue" : ""
                }`}
              >
                <div className="document-header">
                  <div className="document-title-section">
                    <h3 className="document-title">{document.title}</h3>
                    <div className="document-meta">
                      <span className="client-name">{document.client}</span>
                      <span className="days-pending">
                        {document.daysPending} day
                        {document.daysPending !== 1 ? "s" : ""} pending
                      </span>
                    </div>
                  </div>
                  <select 
                    className="priority-badge-select"
                    style={{ backgroundColor: getPriorityColor(document.priority) }}
                    value={document.priority}
                    onChange={(e) => handlePriorityChange(document.id, e.target.value)}
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                <div className="document-details">
                  <div className="detail-row">
                    <FaUser className="detail-icon" />
                    <span>Reviewer: {document.reviewer}</span>
                  </div>
                  <div className="detail-row">
                    <FaCalendarAlt className="detail-icon" />
                    <span>
                      Due: {new Date(document.dueDate).toLocaleDateString()}
                    </span>
                    {isOverdue(document.dueDate) && (
                      <span className="overdue-indicator">OVERDUE</span>
                    )}
                  </div>
                  <div className="detail-row">
                    <FaClock className="detail-icon" />
                    <span>
                      Submitted:{" "}
                      {new Date(document.submittedDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="document-status">
                  <select 
                    className="status-badge-select"
                    style={{ backgroundColor: getStatusColor(document.status) }}
                    value={document.status}
                    onChange={(e) => handleStatusChange(document.id, e.target.value)}
                  >
                    <option value="Pending Review">Pending Review</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Urgent">Urgent</option>
                    <option value="Completed">Completed</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>

                <div className="document-actions">
                  <button 
                    className="action-btn primary"
                    onClick={() => openEditModal(document)}
                  >
                    <FaEdit />
                    Edit
                  </button>
                  <button 
                    className="action-btn danger"
                    onClick={() => handleDelete(document.id)}
                  >
                    <FaTrash />
                    Delete
                  </button>
                </div>
              </div>
            ))}
            
            {filteredDocuments.length === 0 && !loading && (
              <div className="empty-state">
                <FaFileAlt size={48} />
                <h3>No pending documents found</h3>
                <p>Add your first document to get started</p>
                <button className="action-btn primary" onClick={openAddModal}>
                  <FaPlus />
                  Add Document
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Add/Edit Document Modal */}
        {isAddOpen && createPortal(
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal wide-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>{editingDoc ? 'Edit Document' : 'Add New Document'}</h3>
                <button className="close" onClick={closeModal}>×</button>
              </div>
              <form className="modal-body" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label>
                    <span className="form-label">Document Title *</span>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      required
                      placeholder="Enter document title"
                    />
                  </label>
                  <label>
                    <span className="form-label">Client *</span>
                    <input
                      type="text"
                      value={formData.client}
                      onChange={(e) => setFormData({...formData, client: e.target.value})}
                      required
                      placeholder="Enter client name"
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label>
                    <span className="form-label">Priority</span>
                    <select
                      value={formData.priority}
                      onChange={(e) => setFormData({...formData, priority: e.target.value})}
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </label>
                  <label>
                    <span className="form-label">Status</span>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value})}
                    >
                      <option value="Pending Review">Pending Review</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Urgent">Urgent</option>
                      <option value="Completed">Completed</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </label>
                </div>

                <div className="form-row">
                  <label>
                    <span className="form-label">Submitted Date *</span>
                    <input
                      type="date"
                      value={formData.submittedDate}
                      onChange={(e) => setFormData({...formData, submittedDate: e.target.value})}
                      required
                    />
                  </label>
                  <label>
                    <span className="form-label">Due Date *</span>
                    <input
                      type="date"
                      value={formData.dueDate}
                      onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                      required
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label>
                    <span className="form-label">Reviewer</span>
                    <input
                      type="text"
                      value={formData.reviewer}
                      onChange={(e) => setFormData({...formData, reviewer: e.target.value})}
                      placeholder="Enter reviewer name"
                    />
                  </label>
                </div>

                <div className="form-row full-width">
                  <label>
                    <span className="form-label">Description</span>
                    <textarea
                      rows="3"
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      placeholder="Enter document description"
                    />
                  </label>
                </div>

                <div className="modal-footer">
                  <button type="button" className="action-btn secondary" onClick={closeModal}>
                    Cancel
                  </button>
                  <button type="submit" className="action-btn primary" disabled={loading}>
                    {loading ? <><FaSpinner className="spinning" /> Saving...</> : <><FaSave /> {editingDoc ? 'Update' : 'Create'}</>}
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}
      </div>
    </div>
  );
}
