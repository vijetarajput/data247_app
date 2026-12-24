-- DATA247: extra limits on what a visitor or a learner can do through the public API.
-- Safe to run more than once.

-- ---------------------------------------------------------------- profiles
-- Row Level Security does not cover TRUNCATE, so nobody keeps that right.
revoke all on public.users from anon, authenticated;
grant select, insert, update on public.users to authenticated;

-- A learner can save only their own verified email, not someone else's.
drop policy if exists "users create own profile" on public.users;
create policy "users create own profile" on public.users
  for insert to authenticated
  with check (
    (select auth.uid()) = id
    and (email is null or lower(email) = lower((select auth.jwt()) ->> 'email'))
  );

drop policy if exists "users update own profile" on public.users;
create policy "users update own profile" on public.users
  for update to authenticated
  using ((select auth.uid()) = id)
  with check (
    (select auth.uid()) = id
    and (email is null or lower(email) = lower((select auth.jwt()) ->> 'email'))
  );

-- Stops anyone from filling the database with very long text.
alter table public.users drop constraint if exists users_text_length;
alter table public.users add constraint users_text_length check (
  char_length(full_name) <= 100
  and char_length(email) <= 320
  and char_length(course) <= 50
  and char_length(experience_level) <= 50
  and char_length(goal) <= 50
);

-- ----------------------------------------------------------------- content
-- Only YouTube players, even if an admin account is misused.
alter table public.video_lectures drop constraint if exists video_lectures_embed_url_youtube;
alter table public.video_lectures add constraint video_lectures_embed_url_youtube check (
  embed_url ~ '^https://www\.youtube-nocookie\.com/embed/[A-Za-z0-9_-]{11}$'
);

update storage.buckets set file_size_limit = 50 * 1024 * 1024 where id = 'notes';

-- ---------------------------------------------------------------- defaults
-- A new table or function is closed to the public API until a migration opens it.
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges revoke execute on functions from public;

-- Supabase's own helper that turns on Row Level Security for new tables. It runs by
-- itself, so nobody needs to call it.
do $$
begin
  if to_regprocedure('public.rls_auto_enable()') is not null then
    revoke all on function public.rls_auto_enable() from public, anon, authenticated;
  end if;
end $$;
