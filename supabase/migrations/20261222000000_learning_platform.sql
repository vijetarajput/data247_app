-- DATA247 learning platform: profiles, notes, MCQs, video lectures, progress.
-- Safe to run more than once.

-- ---------------------------------------------------------------- profiles
create table if not exists public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  email text,
  course text,
  experience_level text,
  goal text,
  is_enrolled boolean not null default false,
  enrolled_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.users enable row level security;

drop policy if exists "users read own profile" on public.users;
create policy "users read own profile" on public.users
  for select to authenticated using ((select auth.uid()) = id);

drop policy if exists "users create own profile" on public.users;
create policy "users create own profile" on public.users
  for insert to authenticated with check ((select auth.uid()) = id);

drop policy if exists "users update own profile" on public.users;
create policy "users update own profile" on public.users
  for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

grant select, insert, update on public.users to authenticated;

-- ----------------------------------------------------------------- content
-- `module` matches the slugs in src/lib/modules.ts.
create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  module text not null,
  language text not null check (language in ('hi', 'en')),
  position integer not null,
  title text not null,
  storage_path text not null unique,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  unique (module, language, position)
);

create table if not exists public.mcqs (
  id uuid primary key default gen_random_uuid(),
  module text not null,
  topic text not null default '',
  difficulty text not null default 'Beginner'
    check (difficulty in ('Beginner', 'Intermediate', 'Advanced')),
  question text not null,
  option_a text not null,
  option_b text not null,
  option_c text not null,
  option_d text not null,
  correct_answer text not null check (correct_answer in ('A', 'B', 'C', 'D')),
  explanation text not null default '',
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists mcqs_module_idx on public.mcqs (module, created_at);

create table if not exists public.video_lectures (
  id uuid primary key default gen_random_uuid(),
  module text not null,
  position integer not null,
  title text not null,
  description text not null default '',
  embed_url text not null check (embed_url like 'https://%'),
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists video_lectures_module_idx on public.video_lectures (module, position);

-- Signed-in learners can read published content. Nobody can change it through
-- the public API: content is managed from the Supabase dashboard.
alter table public.notes enable row level security;
alter table public.mcqs enable row level security;
alter table public.video_lectures enable row level security;

revoke all on public.notes, public.mcqs, public.video_lectures from anon, authenticated;
grant select on public.notes, public.mcqs, public.video_lectures to authenticated;

drop policy if exists "learners read published notes" on public.notes;
create policy "learners read published notes" on public.notes
  for select to authenticated using (is_published);

drop policy if exists "learners read published mcqs" on public.mcqs;
create policy "learners read published mcqs" on public.mcqs
  for select to authenticated using (is_published);

drop policy if exists "learners read published videos" on public.video_lectures;
create policy "learners read published videos" on public.video_lectures
  for select to authenticated using (is_published);

-- ---------------------------------------------------------------- progress
create table if not exists public.note_progress (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  note_id uuid not null references public.notes (id) on delete cascade,
  completed_at timestamptz not null default now(),
  primary key (user_id, note_id)
);

-- One row per learner and question: the latest answer.
create table if not exists public.mcq_answers (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  mcq_id uuid not null references public.mcqs (id) on delete cascade,
  selected text not null check (selected in ('A', 'B', 'C', 'D')),
  is_correct boolean not null,
  answered_at timestamptz not null default now(),
  primary key (user_id, mcq_id)
);

alter table public.note_progress enable row level security;
alter table public.mcq_answers enable row level security;

revoke all on public.note_progress, public.mcq_answers from anon, authenticated;
grant select, insert, update, delete on public.note_progress, public.mcq_answers to authenticated;

drop policy if exists "learners manage own note progress" on public.note_progress;
create policy "learners manage own note progress" on public.note_progress
  for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "learners manage own mcq answers" on public.mcq_answers;
create policy "learners manage own mcq answers" on public.mcq_answers
  for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- ----------------------------------------------------------------- storage
-- Private bucket: a note opens only through a short-lived signed link.
insert into storage.buckets (id, name, public, allowed_mime_types)
values ('notes', 'notes', false, array['application/pdf'])
on conflict (id) do update set public = false, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "learners read published note files" on storage.objects;
create policy "learners read published note files" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'notes'
    and exists (
      select 1 from public.notes n where n.storage_path = storage.objects.name and n.is_published
    )
  );
