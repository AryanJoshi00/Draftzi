import { useState, useEffect, useCallback } from 'react';
import complianceService from '../services/complianceService';

/**
 * Custom hook for managing compliance deadlines
 * Provides state management and CRUD operations for compliance calendar
 */
export const useComplianceDeadlines = () => {
  const [deadlines, setDeadlines] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    completed: 0,
    overdue: 0,
    dueThisWeek: 0,
    highPriority: 0
  });

  // Fetch all deadlines
  const fetchDeadlines = useCallback(async (filters = {}) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await complianceService.getDeadlines(filters);
      
      if (result.success) {
        setDeadlines(result.data);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch deadlines for a specific date
  const fetchDeadlinesForDate = useCallback(async (date) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await complianceService.getDeadlinesForDate(date);
      
      if (result.success) {
        return result.data;
      } else {
        setError(result.error);
        return [];
      }
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Create a new deadline
  const createDeadline = useCallback(async (deadlineData) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await complianceService.createDeadline(deadlineData);
      
      if (result.success) {
        // Add the new deadline to the current list
        setDeadlines(prev => [...prev, result.data]);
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
  }, []);

  // Update an existing deadline
  const updateDeadline = useCallback(async (deadlineId, updates) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await complianceService.updateDeadline(deadlineId, updates);
      
      if (result.success) {
        // Update the deadline in the current list
        setDeadlines(prev => prev.map(deadline => 
          deadline.id === deadlineId ? result.data : deadline
        ));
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
  }, []);

  // Delete a deadline
  const deleteDeadline = useCallback(async (deadlineId) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await complianceService.deleteDeadline(deadlineId);
      
      if (result.success) {
        // Remove the deadline from the current list
        setDeadlines(prev => prev.filter(deadline => deadline.id !== deadlineId));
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
  }, []);

  // Mark a deadline as completed
  const completeDeadline = useCallback(async (deadlineId) => {
    return updateDeadline(deadlineId, { status: 'completed' });
  }, [updateDeadline]);

  // Fetch upcoming deadlines
  const fetchUpcomingDeadlines = useCallback(async (days = 30) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await complianceService.getUpcomingDeadlines(days);
      
      if (result.success) {
        return result.data;
      } else {
        setError(result.error);
        return [];
      }
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch overdue deadlines
  const fetchOverdueDeadlines = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await complianceService.getOverdueDeadlines();
      
      if (result.success) {
        return result.data;
      } else {
        setError(result.error);
        return [];
      }
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch deadline statistics
  const fetchStats = useCallback(async () => {
    try {
      const result = await complianceService.getDeadlineStats();
      
      if (result.success) {
        setStats(result.data);
      } else {
        console.error('Error fetching stats:', result.error);
      }
    } catch (err) {
      console.error('Error fetching stats:', err.message);
    }
  }, []);

  // Update overdue deadlines
  const updateOverdueDeadlines = useCallback(async () => {
    try {
      const result = await complianceService.updateOverdueDeadlines();
      
      if (result.success) {
        // Refresh deadlines to show updated statuses
        await fetchDeadlines();
        await fetchStats();
        return result.data.updatedCount;
      } else {
        setError(result.error);
        return 0;
      }
    } catch (err) {
      setError(err.message);
      return 0;
    }
  }, [fetchDeadlines, fetchStats]);

  // Transform deadlines for calendar view
  const getCalendarEvents = useCallback(() => {
    return deadlines.map(deadline => ({
      id: deadline.id,
      title: `${deadline.type} - ${deadline.client_name}`,
      date: new Date(deadline.due_date + 'T00:00:00'), // Parse as local date
      priority: deadline.priority,
      type: 'deadline',
      status: deadline.status,
      description: deadline.description
    }));
  }, [deadlines]);

  // Get deadlines for a specific date (for calendar view)
  const getDeadlinesForCalendarDate = useCallback((date) => {
    const dateStr = date.toISOString().split('T')[0];
    return deadlines.filter(deadline => deadline.due_date === dateStr);
  }, [deadlines]);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    // State
    deadlines,
    loading,
    error,
    stats,
    
    // Actions
    fetchDeadlines,
    fetchDeadlinesForDate,
    createDeadline,
    updateDeadline,
    deleteDeadline,
    completeDeadline,
    fetchUpcomingDeadlines,
    fetchOverdueDeadlines,
    fetchStats,
    updateOverdueDeadlines,
    clearError,
    
    // Helper functions
    getCalendarEvents,
    getDeadlinesForCalendarDate
  };
};

export default useComplianceDeadlines;