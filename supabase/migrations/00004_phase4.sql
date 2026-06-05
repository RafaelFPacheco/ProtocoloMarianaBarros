-- Migration 00004: Phase 4 Features (Bio-Score)

ALTER TABLE public.user_progress 
ADD COLUMN bio_score INTEGER;
