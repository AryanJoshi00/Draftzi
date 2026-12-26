-- Compliance Calendar Database Migration
-- Add this to your existing Supabase database

-- Create function to automatically update updated_at timestamp (if it doesn't exist)
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create compliance_deadlines table
CREATE TABLE IF NOT EXISTS public.compliance_deadlines (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    client_id UUID REFERENCES public.clients(id) ON DELETE SET NULL,
    client_name TEXT NOT NULL,
    type TEXT NOT NULL,
    due_date DATE NOT NULL,
    priority TEXT CHECK (priority IN ('high', 'medium', 'low')) NOT NULL DEFAULT 'medium',
    description TEXT DEFAULT '',
    status TEXT CHECK (status IN ('pending', 'completed', 'overdue')) NOT NULL DEFAULT 'pending',
    reminder_days INTEGER DEFAULT 7,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_compliance_deadlines_user_id ON public.compliance_deadlines(user_id);
CREATE INDEX IF NOT EXISTS idx_compliance_deadlines_due_date ON public.compliance_deadlines(due_date);
CREATE INDEX IF NOT EXISTS idx_compliance_deadlines_status ON public.compliance_deadlines(status);
CREATE INDEX IF NOT EXISTS idx_compliance_deadlines_priority ON public.compliance_deadlines(priority);
CREATE INDEX IF NOT EXISTS idx_compliance_deadlines_client_id ON public.compliance_deadlines(client_id);

-- Enable Row Level Security on compliance_deadlines table
ALTER TABLE public.compliance_deadlines ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for compliance_deadlines table

-- Policy: Users can view their own deadlines
CREATE POLICY "Users can view own deadlines" ON public.compliance_deadlines
    FOR SELECT USING (auth.uid() = user_id);

-- Policy: Users can insert their own deadlines
CREATE POLICY "Users can insert own deadlines" ON public.compliance_deadlines
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update their own deadlines
CREATE POLICY "Users can update own deadlines" ON public.compliance_deadlines
    FOR UPDATE USING (auth.uid() = user_id);

-- Policy: Users can delete their own deadlines
CREATE POLICY "Users can delete own deadlines" ON public.compliance_deadlines
    FOR DELETE USING (auth.uid() = user_id);

-- Create trigger for compliance_deadlines updated_at
DROP TRIGGER IF EXISTS update_compliance_deadlines_updated_at ON public.compliance_deadlines;
CREATE TRIGGER update_compliance_deadlines_updated_at
    BEFORE UPDATE ON public.compliance_deadlines
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Create a function to automatically mark overdue deadlines
CREATE OR REPLACE FUNCTION mark_overdue_deadlines()
RETURNS void AS $$
BEGIN
    UPDATE public.compliance_deadlines
    SET status = 'overdue'
    WHERE status = 'pending'
    AND due_date < CURRENT_DATE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create a function to get deadline counts for dashboard
CREATE OR REPLACE FUNCTION get_deadline_stats(user_uuid UUID)
RETURNS JSON AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'total', COUNT(*),
        'pending', COUNT(*) FILTER (WHERE status = 'pending'),
        'completed', COUNT(*) FILTER (WHERE status = 'completed'),
        'overdue', COUNT(*) FILTER (WHERE status = 'overdue'),
        'due_this_week', COUNT(*) FILTER (WHERE status = 'pending' AND due_date BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '7 days'),
        'high_priority', COUNT(*) FILTER (WHERE status = 'pending' AND priority = 'high')
    ) INTO result
    FROM public.compliance_deadlines
    WHERE user_id = user_uuid;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Optional: Create a function to get upcoming deadlines
CREATE OR REPLACE FUNCTION get_upcoming_deadlines(user_uuid UUID, days_ahead INTEGER DEFAULT 30)
RETURNS TABLE (
    id UUID,
    client_name TEXT,
    type TEXT,
    due_date DATE,
    priority TEXT,
    description TEXT,
    days_until_due INTEGER
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        cd.id,
        cd.client_name,
        cd.type,
        cd.due_date,
        cd.priority,
        cd.description,
        (cd.due_date - CURRENT_DATE)::INTEGER as days_until_due
    FROM public.compliance_deadlines cd
    WHERE cd.user_id = user_uuid
    AND cd.status = 'pending'
    AND cd.due_date BETWEEN CURRENT_DATE AND CURRENT_DATE + days_ahead
    ORDER BY cd.due_date ASC, cd.priority DESC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Insert some sample data for testing (optional - remove in production)
-- You can run this after creating a user account
/*
INSERT INTO public.compliance_deadlines (user_id, client_name, type, due_date, priority, description) VALUES
(auth.uid(), 'Aryan & Co.', 'Compliance', '2025-10-15', 'high', 'ROC filing deadline'),
(auth.uid(), 'Kevin Law Associates', 'Contract', '2025-10-20', 'medium', 'NDA renewals'),
(auth.uid(), 'Smith & Partners', 'Tax', '2025-10-25', 'high', 'Advance tax payment'),
(auth.uid(), 'Johnson Legal Group', 'Policy', '2025-11-01', 'low', 'Privacy policy update');
*/

-- Create a view for calendar events (optional)
CREATE OR REPLACE VIEW compliance_calendar_events AS
SELECT 
    id,
    user_id,
    client_name,
    type,
    due_date,
    priority,
    description,
    status,
    CASE 
        WHEN priority = 'high' THEN '#dc2626'
        WHEN priority = 'medium' THEN '#f59e0b'
        WHEN priority = 'low' THEN '#10b981'
    END as color_code
FROM public.compliance_deadlines
WHERE status IN ('pending', 'overdue');

-- Grant access to the view
GRANT SELECT ON compliance_calendar_events TO authenticated;