-- DATA247: interview questions, in English and Hinglish.
-- The questions themselves are private content and are not kept in this repo.
-- Safe to run more than once.

create table if not exists public.interview_questions (
  id uuid primary key default gen_random_uuid(),
  section text not null check (section in ('beginner', 'moderate', 'advanced', 'technical')),
  position integer not null,
  module text not null check (module in ('sql', 'python', 'excel', 'power-bi')),
  question_en text not null,
  question_hi text not null,
  answer_en text not null,
  answer_hi text not null,
  code text not null default '',
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  unique (section, position)
);

alter table public.interview_questions enable row level security;

revoke all on public.interview_questions from anon, authenticated;
grant select, insert, update, delete on public.interview_questions to authenticated;

drop policy if exists "learners read published interview questions" on public.interview_questions;
create policy "learners read published interview questions" on public.interview_questions
  for select to authenticated using (is_published);

drop policy if exists "admins manage interview questions" on public.interview_questions;
create policy "admins manage interview questions" on public.interview_questions
  for all to authenticated
  using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));
