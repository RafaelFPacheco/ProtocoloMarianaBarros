-- Migration 00003: Phase 3 Features (Fire Test Logs)

CREATE TABLE public.fire_test_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    duration_seconds INTEGER NOT NULL,
    day_number INTEGER NOT NULL
);

ALTER TABLE public.fire_test_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own fire test logs" 
    ON public.fire_test_logs FOR SELECT 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own fire test logs" 
    ON public.fire_test_logs FOR INSERT 
    WITH CHECK (auth.uid() = user_id);
