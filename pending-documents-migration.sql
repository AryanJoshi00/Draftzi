-- Pending Documents Database Migration
-- Run this in your Supabase SQL Editor

-- Create pending_documents table
CREATE TABLE IF NOT EXISTS public.pending_documents (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    client_name TEXT NOT NULL,
    priority TEXT CHECK (priority IN ('High', 'Medium', 'Low')) NOT NULL DEFAULT 'Medium',
    submitted_date DATE NOT NULL,
    due_date DATE NOT NULL,
    reviewer TEXT,
    status TEXT CHECK (status IN ('Pending Review', 'In Progress', 'Urgent', 'Completed', 'Rejected')) NOT NULL DEFAULT 'Pending Review',
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_pending_documents_user_id ON public.pending_documents(user_id);
CREATE INDEX IF NOT EXISTS idx_pending_documents_status ON public.pending_documents(status);
CREATE INDEX IF NOT EXISTS idx_pending_documents_priority ON public.pending_documents(priority);
CREATE INDEX IF NOT EXISTS idx_pending_documents_due_date ON public.pending_documents(due_date);

-- Enable Row Level Security
ALTER TABLE public.pending_documents ENABLE ROW LEVEL SECURITY;

-- Create policies so users can only see their own pending documents
CREATE POLICY "Users can view own pending documents" ON public.pending_documents
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own pending documents" ON public.pending_documents
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own pending documents" ON public.pending_documents
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own pending documents" ON public.pending_documents
    FOR DELETE USING (auth.uid() = user_id);

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_pending_documents_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for updated_at
DROP TRIGGER IF EXISTS update_pending_documents_updated_at ON public.pending_documents;
CREATE TRIGGER update_pending_documents_updated_at
    BEFORE UPDATE ON public.pending_documents
    FOR EACH ROW
    EXECUTE FUNCTION update_pending_documents_updated_at();