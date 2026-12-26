import { supabase } from '../config/supabase.js';

// Simple service to save and load deadlines
export const saveDeadline = async (deadlineData) => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('Please log in to save deadlines');
    }

    const { data, error } = await supabase
      .from('compliance_deadlines')
      .insert([{
        user_id: user.id,
        client_name: deadlineData.clientName,
        type: deadlineData.type,
        due_date: deadlineData.dueDate,
        priority: deadlineData.priority,
        description: deadlineData.description || ''
      }])
      .select()
      .single();

    if (error) {
      console.error('Error saving deadline:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (error) {
    console.error('Error:', error);
    return { success: false, error: error.message };
  }
};

export const loadDeadlines = async () => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return { success: false, error: 'Please log in to view deadlines' };
    }

    console.log('Loading deadlines for user:', user.id); // Debug log

    const { data, error } = await supabase
      .from('compliance_deadlines')
      .select('*')
      .eq('user_id', user.id)
      .order('due_date', { ascending: true });

    if (error) {
      console.error('Error loading deadlines:', error);
      return { success: false, error: error.message };
    }

    console.log('Raw data from database:', data); // Debug log

    // Transform data to match the existing format
    const transformedData = data.map(item => ({
      id: item.id,
      client: item.client_name,
      type: item.type,
      date: item.due_date,
      priority: item.priority,
      description: item.description || '',
      status: item.status || 'pending'
    }));

    console.log('Transformed data:', transformedData); // Debug log

    return { success: true, data: transformedData };
  } catch (error) {
    console.error('Error:', error);
    return { success: false, error: error.message };
  }
};