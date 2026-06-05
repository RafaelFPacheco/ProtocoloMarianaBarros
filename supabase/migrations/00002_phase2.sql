-- Migration 00002: Phase 2 Features (Symptom Tracker & Achievements)

-- 1. Symptom Logs Table
CREATE TABLE public.symptom_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    -- 1 (Péssimo) a 5 (Firmeza Máxima)
    erection_quality INTEGER NOT NULL CHECK (erection_quality BETWEEN 1 AND 5),
    -- 1 (Sem ansiedade) a 5 (Pânico)
    anxiety_level INTEGER NOT NULL CHECK (anxiety_level BETWEEN 1 AND 5)
);

-- RLS for symptom_logs
ALTER TABLE public.symptom_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own symptom logs" 
    ON public.symptom_logs FOR SELECT 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own symptom logs" 
    ON public.symptom_logs FOR INSERT 
    WITH CHECK (auth.uid() = user_id);


-- 2. User Achievements Table
CREATE TABLE public.user_achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    achievement_id VARCHAR(50) NOT NULL, -- ex: 'first_step', 'warrior_7', 'ice_veins'
    unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, achievement_id)
);

-- RLS for user_achievements
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own achievements" 
    ON public.user_achievements FOR SELECT 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own achievements" 
    ON public.user_achievements FOR INSERT 
    WITH CHECK (auth.uid() = user_id);
