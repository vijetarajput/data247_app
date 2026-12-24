-- DATA247: interview practice asks a direct question first, then the interviewer's next question.
-- The first_* columns hold the direct question. The older question, answer and code columns hold the next one.
-- Safe to run more than once.
alter table public.interview_questions
  add column if not exists first_question_en text not null default '',
  add column if not exists first_question_hi text not null default '',
  add column if not exists first_answer_en text not null default '',
  add column if not exists first_answer_hi text not null default '',
  add column if not exists first_code text not null default '',
  add column if not exists first_hint_en text not null default '',
  add column if not exists first_hint_hi text not null default '',
  add column if not exists hint_en text not null default '',
  add column if not exists hint_hi text not null default '';

-- A fifth section, for questions about the learner's project and for estimates.
alter table public.interview_questions drop constraint if exists interview_questions_section_check;
alter table public.interview_questions add constraint interview_questions_section_check
  check (section in ('beginner', 'moderate', 'advanced', 'technical', 'project'));

alter table public.interview_questions drop constraint if exists interview_questions_module_check;
alter table public.interview_questions add constraint interview_questions_module_check
  check (module in ('sql', 'python', 'excel', 'power-bi', 'general'));
