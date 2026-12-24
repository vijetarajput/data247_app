-- DATA247: a short hint for each interview question, in English and Hinglish.
-- Safe to run more than once.
alter table public.interview_questions add column if not exists hint_en text not null default '';
alter table public.interview_questions add column if not exists hint_hi text not null default '';
