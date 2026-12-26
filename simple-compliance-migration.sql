-- Simple Compliance Deadlines Table
-- Run this in your Supabase SQL Editor

-- Create a simple deadlines table
CREATE TABLE IF NOT EXISTS public.deadlines (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    client_name TEXT NOT NULL,
    deadline_type TEXT NOT NULL,
    due_date DATE NOT NULL,
    priority TEXT NOT NULL DEFAULT 'medium',
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.deadlines ENABLE ROW LEVEL SECURITY;

-- Create policies so users can only see their own deadlines
CREATE POLICY "Users can view own deadlines" ON public.deadlines
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own deadlines" ON public.deadlines
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own deadlines" ON public.deadlines
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own deadlines" ON public.deadlines
    FOR DELETE USING (auth.uid() = user_id);