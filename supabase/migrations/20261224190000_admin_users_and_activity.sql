-- DATA247: the admin's list of users, deleting a user, and the admin dashboard.
-- Safe to run more than once.

-- ---------------------------------------------------------------- activity
-- One row for each learner, day and part of the app: which parts were opened that day,
-- not how often or at what time. The day is the calendar day in India.
create table if not exists public.activity (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null,
  section text not null check (section in ('home', 'notes', 'mcqs', 'videos', 'interview')),
  module text not null default '' check (module in ('', 'sql', 'python', 'excel', 'power-bi')),
  primary key (user_id, day, section, module)
);

create index if not exists activity_day on public.activity (day);

-- No policy and no grant: the functions below are the only way in.
alter table public.activity enable row level security;
revoke all on public.activity from anon, authenticated;

-- Learners can record only themselves, and only for today. Admins are not counted.
create or replace function public.record_activity(p_section text, p_module text default '')
returns void
language sql
security definer
set search_path = ''
as $$
  insert into public.activity (user_id, day, section, module)
  select (select auth.uid()), (now() at time zone 'Asia/Kolkata')::date, p_section, p_module
  where (select auth.uid()) is not null
    and not exists (select 1 from public.admins a where a.user_id = (select auth.uid()))
  on conflict do nothing;
$$;

revoke all on function public.record_activity(text, text) from public, anon;
grant execute on function public.record_activity(text, text) to authenticated;

-- ------------------------------------------------------------- admin check
-- Stops the calling function unless the signed-in user is an admin.
create or replace function public.assert_admin()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (select 1 from public.admins a where a.user_id = (select auth.uid())) then
    raise exception 'Only an admin can do this.' using errcode = '42501';
  end if;
end;
$$;

revoke all on function public.assert_admin() from public, anon, authenticated;

-- ------------------------------------------------------------------- users
create or replace function public.admin_list_users()
returns table (
  id uuid,
  name text,
  email text,
  email_confirmed boolean,
  is_admin boolean,
  joined_at timestamptz,
  last_sign_in_at timestamptz,
  notes_completed bigint,
  mcqs_answered bigint
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  perform public.assert_admin();
  return query
    select
      u.id,
      coalesce(
        nullif(trim(p.full_name), ''),
        nullif(trim(u.raw_user_meta_data ->> 'full_name'), ''),
        nullif(trim(u.raw_user_meta_data ->> 'name'), ''),
        ''
      ),
      coalesce(u.email, '')::text,
      u.email_confirmed_at is not null,
      exists (select 1 from public.admins a where a.user_id = u.id),
      u.created_at,
      u.last_sign_in_at,
      (select count(*) from public.note_progress n where n.user_id = u.id),
      (select count(*) from public.mcq_answers m where m.user_id = u.id)
    from auth.users u
    left join public.users p on p.id = u.id
    order by u.created_at desc, u.id;
end;
$$;

revoke all on function public.admin_list_users() from public, anon;
grant execute on function public.admin_list_users() to authenticated;

-- The profile, progress, answers and activity go with the account. Admin accounts and
-- emails reserved for admins are refused.
create or replace function public.admin_delete_user(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform public.assert_admin();
  if exists (select 1 from public.admins a where a.user_id = p_user_id)
    or exists (
      select 1 from auth.users u
      join public.admin_emails e on e.email = lower(u.email)
      where u.id = p_user_id
    )
  then
    raise exception 'An admin account cannot be deleted here.' using errcode = '42501';
  end if;

  delete from auth.users u where u.id = p_user_id;
  if not found then
    raise exception 'This user no longer exists.' using errcode = 'P0002';
  end if;
end;
$$;

revoke all on function public.admin_delete_user(uuid) from public, anon;
grant execute on function public.admin_delete_user(uuid) to authenticated;

-- --------------------------------------------------------------- dashboard
-- Totals only, without names or emails. Admins are left out of every number.
-- A visit is one learner on one day, however many pages they opened.
create or replace function public.admin_dashboard()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  today date := (now() at time zone 'Asia/Kolkata')::date;
begin
  perform public.assert_admin();
  return (
    with learners as (
      select (u.created_at at time zone 'Asia/Kolkata')::date as joined
      from auth.users u
      where not exists (select 1 from public.admins a where a.user_id = u.id)
    ),
    recent as (
      select a.* from public.activity a
      where a.day > today - 30
        and not exists (select 1 from public.admins x where x.user_id = a.user_id)
    )
    select jsonb_build_object(
      'started_on', (select min(a.day) from public.activity a),
      'users', (select count(*) from learners),
      'new_7', (select count(*) from learners where joined > today - 7),
      'new_30', (select count(*) from learners where joined > today - 30),
      'active_7', (select count(distinct user_id) from recent where day > today - 7),
      'active_30', (select count(distinct user_id) from recent),
      'days', (
        select jsonb_agg(jsonb_build_object('day', d.day, 'active', d.active) order by d.day)
        from (
          select g::date as day,
            (select count(distinct r.user_id) from recent r where r.day = g::date) as active
          from generate_series(today - 29, today, interval '1 day') g
        ) d
      ),
      'sections', (
        select coalesce(jsonb_object_agg(s.section, jsonb_build_array(s.d7, s.d30)), '{}')
        from (
          select section,
            count(distinct (user_id, day)) filter (where day > today - 7) as d7,
            count(distinct (user_id, day)) as d30
          from recent where section <> 'home' group by section
        ) s
      ),
      'modules', (
        select coalesce(jsonb_object_agg(m.module, jsonb_build_array(m.d7, m.d30)), '{}')
        from (
          select module,
            count(distinct (user_id, day)) filter (where day > today - 7) as d7,
            count(distinct (user_id, day)) as d30
          from recent where module <> '' group by module
        ) m
      )
    )
  );
end;
$$;

revoke all on function public.admin_dashboard() from public, anon;
grant execute on function public.admin_dashboard() to authenticated;
