import { supabase } from '../config/supabase.js';

/**
 * Compliance Calendar Backend Service
 * Handles all CRUD operations for compliance deadlines and calendar events
 */

/**
 * Database Schema:
 * 
 * compliance_deadlines table:
 * - id: UUID (Primary Key)
 * - user_id: UUID (Foreign Key to auth.users)
 * - client_id: UUID (Foreign Key to clients table)
 * - client_name: TEXT (Denormalized for quick access)
 * - type: TEXT (e.g., 'Compliance', 'Contract', 'Tax', 'Policy')
 * - due_date: DATE
 * - priority: TEXT ('high', 'medium', 'low')
 * - description: TEXT
 * - status: TEXT ('pending', 'completed', 'overdue')
 * - created_at: TIMESTAMP
 * - updated_at: TIMESTAMP
 * - reminder_days: INTEGER (days before due date to send reminder)
 * - completed_at: TIMESTAMP (when marked as completed)
 */

class ComplianceService {
  /**
   * Get all compliance deadlines for the authenticated user
   * @param {Object} filters - Optional filters
   * @param {string} filters.startDate - Filter deadlines from this date
   * @param {string} filters.endDate - Filter deadlines until this date
   * @param {string} filters.status - Filter by status
   * @param {string} filters.priority - Filter by priority
   * @param {string} filters.clientId - Filter by client ID
   * @returns {Promise<Object>} Result with data or error
   */
  async getDeadlines(filters = {}) {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !user) {
        throw new Error('User not authenticated');
      }

      let query = supabase
        .from('compliance_deadlines')
        .select(`
          id,
          client_id,
          client_name,
          type,
          due_date,
          priority,
          description,
          status,
          reminder_days,
          completed_at,
          created_at,
          updated_at
        `)
        .eq('user_id', user.id)
        .order('due_date', { ascending: true });

      // Apply filters
      if (filters.startDate) {
        query = query.gte('due_date', filters.startDate);
      }
      if (filters.endDate) {
        query = query.lte('due_date', filters.endDate);
      }
      if (filters.status) {
        query = query.eq('status', filters.status);
      }
      if (filters.priority) {
        query = query.eq('priority', filters.priority);
      }
      if (filters.clientId) {
        query = query.eq('client_id', filters.clientId);
      }

      const { data, error } = await query;

      if (error) {
        throw error;
      }

      return { success: true, data };
    } catch (error) {
      console.error('Error fetching deadlines:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Get deadlines for a specific date
   * @param {string} date - Date in YYYY-MM-DD format
   * @returns {Promise<Object>} Result with data or error
   */
  async getDeadlinesForDate(date) {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !user) {
        throw new Error('User not authenticated');
      }

      const { data, error } = await supabase
        .from('compliance_deadlines')
        .select(`
          id,
          client_id,
          client_name,
          type,
          due_date,
          priority,
          description,
          status,
          reminder_days,
          completed_at
        `)
        .eq('user_id', user.id)
        .eq('due_date', date)
        .order('priority', { ascending: false }); // High priority first

      if (error) {
        throw error;
      }

      return { success: true, data };
    } catch (error) {
      console.error('Error fetching deadlines for date:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Create a new compliance deadline
   * @param {Object} deadlineData - Deadline information
   * @param {string} deadlineData.clientId - Client ID (optional if clientName provided)
   * @param {string} deadlineData.clientName - Client name
   * @param {string} deadlineData.type - Deadline type
   * @param {string} deadlineData.dueDate - Due date in YYYY-MM-DD format
   * @param {string} deadlineData.priority - Priority level ('high', 'medium', 'low')
   * @param {string} deadlineData.description - Description
   * @param {number} deadlineData.reminderDays - Days before due date to remind (optional)
   * @returns {Promise<Object>} Result with created deadline or error
   */
  async createDeadline(deadlineData) {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !user) {
        throw new Error('User not authenticated');
      }

      // Validate required fields
      const { clientName, type, dueDate, priority, description = '', reminderDays = 7 } = deadlineData;
      
      if (!clientName || !type || !dueDate || !priority) {
        throw new Error('Missing required fields: clientName, type, dueDate, priority');
      }

      if (!['high', 'medium', 'low'].includes(priority)) {
        throw new Error('Priority must be high, medium, or low');
      }

      // If client_id is provided, fetch client name, otherwise use provided name
      let finalClientName = clientName;
      let clientId = deadlineData.clientId || null;

      if (clientId) {
        const { data: clientData, error: clientError } = await supabase
          .from('clients')
          .select('name')
          .eq('id', clientId)
          .eq('user_id', user.id)
          .single();

        if (!clientError && clientData) {
          finalClientName = clientData.name;
        }
      }

      const newDeadline = {
        user_id: user.id,
        client_id: clientId,
        client_name: finalClientName,
        type,
        due_date: dueDate,
        priority,
        description,
        status: 'pending',
        reminder_days: reminderDays
      };

      const { data, error } = await supabase
        .from('compliance_deadlines')
        .insert([newDeadline])
        .select()
        .single();

      if (error) {
        throw error;
      }

      return { success: true, data };
    } catch (error) {
      console.error('Error creating deadline:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Update an existing compliance deadline
   * @param {string} deadlineId - Deadline ID
   * @param {Object} updates - Fields to update
   * @returns {Promise<Object>} Result with updated deadline or error
   */
  async updateDeadline(deadlineId, updates) {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !user) {
        throw new Error('User not authenticated');
      }

      // Validate priority if being updated
      if (updates.priority && !['high', 'medium', 'low'].includes(updates.priority)) {
        throw new Error('Priority must be high, medium, or low');
      }

      // Validate status if being updated
      if (updates.status && !['pending', 'completed', 'overdue'].includes(updates.status)) {
        throw new Error('Status must be pending, completed, or overdue');
      }

      // If marking as completed, add completion timestamp
      if (updates.status === 'completed' && !updates.completed_at) {
        updates.completed_at = new Date().toISOString();
      }

      const { data, error } = await supabase
        .from('compliance_deadlines')
        .update(updates)
        .eq('id', deadlineId)
        .eq('user_id', user.id) // Ensure user can only update their own deadlines
        .select()
        .single();

      if (error) {
        throw error;
      }

      if (!data) {
        throw new Error('Deadline not found or you do not have permission to update it');
      }

      return { success: true, data };
    } catch (error) {
      console.error('Error updating deadline:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Delete a compliance deadline
   * @param {string} deadlineId - Deadline ID
   * @returns {Promise<Object>} Result with success status or error
   */
  async deleteDeadline(deadlineId) {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !user) {
        throw new Error('User not authenticated');
      }

      const { data, error } = await supabase
        .from('compliance_deadlines')
        .delete()
        .eq('id', deadlineId)
        .eq('user_id', user.id) // Ensure user can only delete their own deadlines
        .select()
        .single();

      if (error) {
        throw error;
      }

      if (!data) {
        throw new Error('Deadline not found or you do not have permission to delete it');
      }

      return { success: true, data };
    } catch (error) {
      console.error('Error deleting deadline:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Mark a deadline as completed
   * @param {string} deadlineId - Deadline ID
   * @returns {Promise<Object>} Result with updated deadline or error
   */
  async completeDeadline(deadlineId) {
    return this.updateDeadline(deadlineId, {
      status: 'completed',
      completed_at: new Date().toISOString()
    });
  }

  /**
   * Get upcoming deadlines (within specified days)
   * @param {number} days - Number of days to look ahead (default: 30)
   * @returns {Promise<Object>} Result with upcoming deadlines or error
   */
  async getUpcomingDeadlines(days = 30) {
    try {
      const startDate = new Date().toISOString().split('T')[0];
      const endDate = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

      return this.getDeadlines({
        startDate,
        endDate,
        status: 'pending'
      });
    } catch (error) {
      console.error('Error fetching upcoming deadlines:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Get overdue deadlines
   * @returns {Promise<Object>} Result with overdue deadlines or error
   */
  async getOverdueDeadlines() {
    try {
      const today = new Date().toISOString().split('T')[0];

      return this.getDeadlines({
        endDate: today,
        status: 'pending'
      });
    } catch (error) {
      console.error('Error fetching overdue deadlines:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Get deadline statistics
   * @returns {Promise<Object>} Result with statistics or error
   */
  async getDeadlineStats() {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !user) {
        throw new Error('User not authenticated');
      }

      const today = new Date().toISOString().split('T')[0];
      const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

      // Get total, completed, pending, and overdue counts
      const { data: allDeadlines, error } = await supabase
        .from('compliance_deadlines')
        .select('status, due_date, priority')
        .eq('user_id', user.id);

      if (error) {
        throw error;
      }

      const stats = {
        total: allDeadlines.length,
        completed: allDeadlines.filter(d => d.status === 'completed').length,
        pending: allDeadlines.filter(d => d.status === 'pending').length,
        overdue: allDeadlines.filter(d => d.status === 'pending' && d.due_date < today).length,
        dueThisWeek: allDeadlines.filter(d => d.status === 'pending' && d.due_date >= today && d.due_date <= nextWeek).length,
        highPriority: allDeadlines.filter(d => d.status === 'pending' && d.priority === 'high').length
      };

      return { success: true, data: stats };
    } catch (error) {
      console.error('Error fetching deadline statistics:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Bulk update deadline statuses (useful for marking overdue items)
   * @returns {Promise<Object>} Result with updated count or error
   */
  async updateOverdueDeadlines() {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !user) {
        throw new Error('User not authenticated');
      }

      const today = new Date().toISOString().split('T')[0];

      const { data, error } = await supabase
        .from('compliance_deadlines')
        .update({ status: 'overdue' })
        .eq('user_id', user.id)
        .eq('status', 'pending')
        .lt('due_date', today)
        .select();

      if (error) {
        throw error;
      }

      return { success: true, data: { updatedCount: data.length } };
    } catch (error) {
      console.error('Error updating overdue deadlines:', error);
      return { success: false, error: error.message };
    }
  }
}

// Export singleton instance
export const complianceService = new ComplianceService();
export default complianceService;