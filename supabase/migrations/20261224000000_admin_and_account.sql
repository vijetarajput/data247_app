-- DATA247: owner-only content upload, and account deletion by the learner.
-- Safe to run more than once.

-- ------------------------------------------------------------------ admins
-- People who can add and change content. Rows come only from the trigger below:
-- nobody can write to this table through the public API.
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;
grant select on public.admins to authenticated;

drop policy if exists "admins see their own row" on public.admins;
create policy "admins see their own row" on public.admins
  for select to authenticated using ((select auth.uid()) = user_id);

-- Emails reserved for admins, in small letters. Changed only from the Supabase
-- dashboard, and not readable through the public API.
create table if not exists public.admin_emails (
  email text primary key check (email = lower(email))
);

alter table public.admin_emails enable row level security;
revoke all on public.admin_emails from anon, authenticated;

-- Makes a reserved email an admin as soon as it is verified, so its first sign-in
-- already opens the admin home. Keep "Confirm email" on in Supabase Auth: without
-- it, anyone could sign up with a reserved email.
create or replace function public.sync_admin()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.email_confirmed_at is not null
    and exists (select 1 from public.admin_emails e where e.email = lower(new.email))
  then
    insert into public.admins (user_id) values (new.id) on conflict do nothing;
  else
    delete from public.admins where user_id = new.id;
  end if;
  return new;
end;
$$;

revoke all on function public.sync_admin() from public, anon, authenticated;

drop trigger if exists sync_admin on auth.users;
create trigger sync_admin
  after insert or update of email, email_confirmed_at on auth.users
  for each row execute function public.sync_admin();

-- ----------------------------------------------------------------- content
-- The grant is needed for admins. The policies below refuse everyone else.
grant insert, update, delete on public.notes, public.mcqs, public.video_lectures to authenticated;

drop policy if exists "admins manage notes" on public.notes;
create policy "admins manage notes" on public.notes
  for all to authenticated
  using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));

drop policy if exists "admins manage mcqs" on public.mcqs;
create policy "admins manage mcqs" on public.mcqs
  for all to authenticated
  using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));

drop policy if exists "admins manage videos" on public.video_lectures;
create policy "admins manage videos" on public.video_lectures
  for all to authenticated
  using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));

drop policy if exists "admins manage note files" on storage.objects;
create policy "admins manage note files" on storage.objects
  for all to authenticated
  using (
    bucket_id = 'notes'
    and exists (select 1 from public.admins a where a.user_id = (select auth.uid()))
  )
  with check (
    bucket_id = 'notes'
    and exists (select 1 from public.admins a where a.user_id = (select auth.uid()))
  );

-- ---------------------------------------------------------- delete account
-- Deletes only the caller. The profile, progress and answers go with it.
create or replace function public.delete_my_account()
returns void
language sql
security definer
set search_path = ''
as $$
  delete from auth.users where id = (select auth.uid());
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
