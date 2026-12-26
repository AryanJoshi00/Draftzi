import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaFileAlt,
  FaDownload,
  FaEye,
  FaEdit,
  FaTrash,
  FaSearch,
  FaFilter,
  FaCalendarAlt,
  FaUser,
} from "react-icons/fa";
import "../styles/DocumentsOverview.css";
import DocumentDialog from "./DocumentDialog";
import { loadDocuments, saveDocuments } from "../lib/store";
import { parseLocalDate, toISODate } from "../lib/dates";
import { downloadDocument, getDocumentType } from "../lib/documentText";

const MISSING_TEXT = "The text of this document was not saved by an earlier version of Draftzi. Draft it again, or type it here with Edit.";
const STATUSES = ["Draft", "In Review", "Approved", "Rejected"];
const OLD_STATUSES = { "Pending Review": "In Review", Completed: "Approved", Unapproved: "Rejected" };
const withText = (doc) => ({
  ...doc,
  status: OLD_STATUSES[doc.status] || doc.status || "Draft",
  type: getDocumentType(doc.title),
  content: doc.content ?? MISSING_TEXT,
});

export default function DocumentsOverview() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [documents, setDocuments] = useState(() => loadDocuments().map(withText));
  const [openDocument, setOpenDocument] = useState(null); // { id, editing }
  const [showTour, setShowTour] = useState(false);
  const justGenerated = location.state?.justGenerated;
  const tourSeen = (typeof window !== 'undefined') && localStorage.getItem('documentsTourSeen') === 'true';
  
  useEffect(() => {
    if (justGenerated && !tourSeen) {
      setShowTour(true);
    }
  }, [justGenerated, tourSeen]);

  const updateDocuments = (next) => {
    setDocuments(next);
    saveDocuments(next);
  };

  const documentTypes = [...new Set(documents.map((doc) => doc.type))].sort();
  const thisMonth = toISODate().slice(0, 7);
  const activeDocument = documents.find((doc) => doc.id === openDocument?.id);

  const handleSaveText = (content) => {
    updateDocuments(documents.map((doc) => (doc.id === activeDocument.id ? { ...doc, content, lastModified: toISODate() } : doc)));
    setOpenDocument({ id: activeDocument.id, editing: false });
  };

  const handleDelete = (doc) => {
    if (window.confirm(`Delete "${doc.title}" for ${doc.client}? This cannot be undone.`)) {
      updateDocuments(documents.filter((d) => d.id !== doc.id));
    }
  };

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterType === "all" ||
      doc.type.toLowerCase() === filterType.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const handleBackToDashboard = () => {
    navigate("/dashboard");
  };

  const handleStatusChange = (documentId, newStatus) => {
    updateDocuments(documents.map((d) => (d.id === documentId ? { ...d, status: newStatus } : d)));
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
          <h1 className="page-title">Documents Overview</h1>
          <p className="page-subtitle">
            Manage and track all your generated documents
          </p>
        </div>

        {/* Removed inline success banner per request */}

        {/* Search and Filter Section */}
        <div className="overview-controls">
          <div className="search-container">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search documents..."
              aria-label="Search documents"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="filter-container">
            <FaFilter className="filter-icon" />
            <select
              aria-label="Filter by type"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Types</option>
              {documentTypes.map((type) => <option key={type} value={type}>{type}</option>)}
            </select>
          </div>
        </div>

        {/* Document Stats */}
        <div className="document-stats">
          <div className="stat-card">
            <div className="stat-icon">
              <FaFileAlt />
            </div>
            <div className="stat-content">
              <p className="stat-name">Total Documents</p>
              <p className="stat-number">{documents.length}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <FaCalendarAlt />
            </div>
            <div className="stat-content">
              <p className="stat-name">This Month</p>
              <p className="stat-number">
                {
                  documents.filter((doc) => doc.createdDate.startsWith(thisMonth)).length
                }
              </p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <FaUser />
            </div>
            <div className="stat-content">
              <p className="stat-name">Active Clients</p>
              <p className="stat-number">
                {new Set(documents.map((doc) => doc.client)).size}
              </p>
            </div>
          </div>
        </div>

        {justGenerated && (
          <div className="inline-success-banner">
            <strong>Document generated successfully.</strong> Please review the document and approve it to finalize.
          </div>
        )}

        {/* Documents List */}
        <div className="documents-list">
          <h2 className="list-title">All Documents</h2>
          <div className="documents-table">
            <div className="table-header">
              <div className="header-cell">Document</div>
              <div className="header-cell">Type</div>
              <div className="header-cell">Client</div>
              <div className="header-cell">Created</div>
              <div className="header-cell">Status</div>
              <div className="header-cell">Actions</div>
            </div>
            <div className="table-body">
              {filteredDocuments.length === 0 && (
                <div className="documents-empty">
                  <p>{documents.length ? "No documents match your search." : "You haven't drafted anything yet."}</p>
                  {documents.length === 0 && (
                    <button className="tour-primary" onClick={() => navigate("/drafting")}>Draft a document</button>
                  )}
                </div>
              )}
              {filteredDocuments.map((document, idx) => (
                <div key={document.id} className={`table-row ${(justGenerated && !tourSeen && idx === 0) ? 'tour-highlight' : ''}`}>
                  <div className="table-cell document-info">
                    <div className="document-icon">
                      <FaFileAlt />
                    </div>
                    <div className="document-details">
                      <h3 className="document-title">{document.title}</h3>
                      <p className="document-size">Edited {parseLocalDate(document.lastModified || document.createdDate).toLocaleDateString("en-IN")}</p>
                    </div>
                  </div>
                  <div className="table-cell" data-label="Type">
                    <span className="document-type">{document.type}</span>
                  </div>
                  <div className="table-cell" data-label="Client">
                    <span className="client-name">{document.client}</span>
                  </div>
                  <div className="table-cell" data-label="Created">
                    <span className="created-date">
                      {parseLocalDate(document.createdDate).toLocaleDateString("en-IN")}
                    </span>
                  </div>
                  <div className="table-cell" data-label="Status">
                    <select
                      className="status-select"
                      data-status={document.status}
                      aria-label={`Status of ${document.title} for ${document.client}`}
                      value={document.status}
                      onChange={(e) => handleStatusChange(document.id, e.target.value)}
                    >
                      {STATUSES.map((status) => <option key={status}>{status}</option>)}
                    </select>
                  </div>
                  <div className="table-cell" data-label="Actions">
                    <div className="action-buttons">
                      <button className="action-btn view" title="View" aria-label={`View ${document.title} for ${document.client}`} onClick={() => setOpenDocument({ id: document.id, editing: false })}>
                        <FaEye />
                      </button>
                      <button className="action-btn edit" title="Edit" aria-label={`Edit ${document.title} for ${document.client}`} onClick={() => setOpenDocument({ id: document.id, editing: true })}>
                        <FaEdit />
                      </button>
                      <button className="action-btn download" title="Download" aria-label={`Download ${document.title} for ${document.client}`} onClick={() => downloadDocument(document)}>
                        <FaDownload />
                      </button>
                      <button className="action-btn delete" title="Delete" aria-label={`Delete ${document.title} for ${document.client}`} onClick={() => handleDelete(document)}>
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {activeDocument && (
          <DocumentDialog
            key={`${activeDocument.id}-${openDocument.editing}`}
            document={activeDocument}
            editing={openDocument.editing}
            onEdit={() => setOpenDocument({ id: activeDocument.id, editing: true })}
            onSave={handleSaveText}
            onClose={() => setOpenDocument(null)}
          />
        )}

        {/* First-run tutorial modal */}
        {showTour && (
          <div className="tour-overlay" role="dialog" aria-modal="true" onClick={() => {
            setShowTour(false);
            try { localStorage.setItem('documentsTourSeen', 'true'); } catch { /* storage blocked */ }
          }}>
            <div className="tour-modal" onClick={(e) => e.stopPropagation()}>
              <h3>Review & Approve</h3>
              <ol className="tour-steps">
                <li>Open the latest document (highlighted).</li>
                <li>Skim key details for accuracy.</li>
                <li>Set its status to <strong>Approved</strong> to finalize.</li>
              </ol>
              <div className="tour-actions">
                <button
                  className="tour-primary"
                  onClick={() => {
                    setShowTour(false);
                    try { localStorage.setItem('documentsTourSeen', 'true'); } catch { /* storage blocked */ }
                  }}
                >
                  Got it
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
