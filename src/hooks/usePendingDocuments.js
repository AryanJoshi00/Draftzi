import { useState, useEffect, useCallback } from 'react';
import pendingDocumentsService from '../services/pendingDocumentsService';

export const usePendingDocuments = () => {
  const [documents, setDocuments] = useState([]);
  const [stats, setStats] = useState({
    urgent: 0,
    inProgress: 0,
    pendingReview: 0,
    overdue: 0,
    total: 0
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load documents from backend
  const loadDocuments = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await pendingDocumentsService.loadDocuments();
      
      if (result.success) {
        setDocuments(result.data);
        
        // Also update stats
        const statsResult = await pendingDocumentsService.getStats();
        if (statsResult.success) {
          setStats(statsResult.data);
        }
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Create a new document
  const createDocument = useCallback(async (documentData) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await pendingDocumentsService.createDocument(documentData);
      
      if (result.success) {
        // Reload all documents to get updated list
        await loadDocuments();
        return result.data;
      } else {
        setError(result.error);
        return null;
      }
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, [loadDocuments]);

  // Update an existing document
  const updateDocument = useCallback(async (documentId, updates) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await pendingDocumentsService.updateDocument(documentId, updates);
      
      if (result.success) {
        // Reload all documents to get updated list
        await loadDocuments();
        return result.data;
      } else {
        setError(result.error);
        return null;
      }
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, [loadDocuments]);

  // Delete a document
  const deleteDocument = useCallback(async (documentId) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await pendingDocumentsService.deleteDocument(documentId);
      
      if (result.success) {
        // Reload all documents to get updated list
        await loadDocuments();
        return true;
      } else {
        setError(result.error);
        return false;
      }
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  }, [loadDocuments]);

  // Quick status update
  const updateStatus = useCallback(async (documentId, newStatus) => {
    return updateDocument(documentId, { status: newStatus });
  }, [updateDocument]);

  // Quick priority update
  const updatePriority = useCallback(async (documentId, newPriority) => {
    return updateDocument(documentId, { priority: newPriority });
  }, [updateDocument]);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Load documents on mount
  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  return {
    // State
    documents,
    stats,
    loading,
    error,
    
    // Actions
    loadDocuments,
    createDocument,
    updateDocument,
    deleteDocument,
    updateStatus,
    updatePriority,
    clearError
  };
};

export default usePendingDocuments;