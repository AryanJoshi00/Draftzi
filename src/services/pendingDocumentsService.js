import { supabase } from '../config/supabase.js';

// Service for managing pending documents
export const pendingDocumentsService = {
  // Load all pending documents for the user
  async loadDocuments() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        return { success: false, error: 'Please log in to view documents' };
      }

      console.log('Loading pending documents for user:', user.id);

      const { data, error } = await supabase
        .from('pending_documents')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error loading documents:', error);
        return { success: false, error: error.message };
      }

      console.log('Loaded documents from database:', data);

      // Transform data to match component format and calculate days pending
      const transformedData = data.map(item => {
        const submittedDate = new Date(item.submitted_date);
        const today = new Date();
        const daysPending = Math.floor((today - submittedDate) / (1000 * 60 * 60 * 24));

        return {
          id: item.id,
          title: item.title,
          client: item.client_name,
          priority: item.priority,
          submittedDate: item.submitted_date,
          dueDate: item.due_date,
          daysPending: Math.max(0, daysPending),
          reviewer: item.reviewer || 'Unassigned',
          status: item.status,
          description: item.description || ''
        };
      });

      console.log('Transformed documents:', transformedData);
      return { success: true, data: transformedData };
    } catch (error) {
      console.error('Error:', error);
      return { success: false, error: error.message };
    }
  },

  // Create a new pending document
  async createDocument(documentData) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        throw new Error('Please log in to create documents');
      }

      const { data, error } = await supabase
        .from('pending_documents')
        .insert([{
          user_id: user.id,
          title: documentData.title,
          client_name: documentData.client,
          priority: documentData.priority,
          submitted_date: documentData.submittedDate,
          due_date: documentData.dueDate,
          reviewer: documentData.reviewer,
          status: documentData.status || 'Pending Review',
          description: documentData.description || ''
        }])
        .select()
        .single();

      if (error) {
        console.error('Error creating document:', error);
        return { success: false, error: error.message };
      }

      console.log('Document created successfully:', data);
      return { success: true, data };
    } catch (error) {
      console.error('Error:', error);
      return { success: false, error: error.message };
    }
  },

  // Update an existing pending document
  async updateDocument(documentId, updates) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        throw new Error('Please log in to update documents');
      }

      // Transform updates to match database format
      const dbUpdates = {};
      if (updates.title) dbUpdates.title = updates.title;
      if (updates.client) dbUpdates.client_name = updates.client;
      if (updates.priority) dbUpdates.priority = updates.priority;
      if (updates.submittedDate) dbUpdates.submitted_date = updates.submittedDate;
      if (updates.dueDate) dbUpdates.due_date = updates.dueDate;
      if (updates.reviewer) dbUpdates.reviewer = updates.reviewer;
      if (updates.status) dbUpdates.status = updates.status;
      if (updates.description !== undefined) dbUpdates.description = updates.description;

      const { data, error } = await supabase
        .from('pending_documents')
        .update(dbUpdates)
        .eq('id', documentId)
        .eq('user_id', user.id)
        .select()
        .single();

      if (error) {
        console.error('Error updating document:', error);
        return { success: false, error: error.message };
      }

      if (!data) {
        throw new Error('Document not found or you do not have permission to update it');
      }

      console.log('Document updated successfully:', data);
      return { success: true, data };
    } catch (error) {
      console.error('Error:', error);
      return { success: false, error: error.message };
    }
  },

  // Delete a pending document
  async deleteDocument(documentId) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        throw new Error('Please log in to delete documents');
      }

      const { data, error } = await supabase
        .from('pending_documents')
        .delete()
        .eq('id', documentId)
        .eq('user_id', user.id)
        .select()
        .single();

      if (error) {
        console.error('Error deleting document:', error);
        return { success: false, error: error.message };
      }

      if (!data) {
        throw new Error('Document not found or you do not have permission to delete it');
      }

      console.log('Document deleted successfully:', data);
      return { success: true, data };
    } catch (error) {
      console.error('Error:', error);
      return { success: false, error: error.message };
    }
  },

  // Get document statistics
  async getStats() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        return { success: false, error: 'Please log in to view statistics' };
      }

      const { data, error } = await supabase
        .from('pending_documents')
        .select('status, priority, due_date')
        .eq('user_id', user.id);

      if (error) {
        console.error('Error loading stats:', error);
        return { success: false, error: error.message };
      }

      const today = new Date();
      const stats = {
        urgent: data.filter(doc => doc.priority === 'High' || doc.status === 'Urgent').length,
        inProgress: data.filter(doc => doc.status === 'In Progress').length,
        pendingReview: data.filter(doc => doc.status === 'Pending Review').length,
        overdue: data.filter(doc => new Date(doc.due_date) < today && doc.status !== 'Completed').length,
        total: data.length
      };

      return { success: true, data: stats };
    } catch (error) {
      console.error('Error:', error);
      return { success: false, error: error.message };
    }
  }
};

export default pendingDocumentsService;