-- Applied to the Supabase DataLesson project as migrations
-- link_auth_profiles_and_add_signup_trigger, expose_public_schema_to_postgrest,
-- and drop_unused_auth_password_column.
-- Assumes the supplied table is public.auth with id, username, and email columns.

alter table public.auth
  drop column if exists password;

alter table public.auth
  add column if not exists auth_user_id uuid;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'auth_auth_user_id_fkey'
      and conrelid = 'public.auth'::regclass
  ) then
    alter table public.auth
      add constraint auth_auth_user_id_fkey
      foreign key (auth_user_id)
      references auth.users (id)
      on delete cascade;
  end if;
end;
$$;

create unique index if not exists auth_auth_user_id_uidx
  on public.auth (auth_user_id);

alter table public.auth enable row level security;

revoke all on table public.auth from anon, authenticated, public;
grant select (id, auth_user_id, username, email)
  on table public.auth to authenticated;

drop policy if exists "Users can read their own auth profile" on public.auth;
create policy "Users can read their own auth profile"
  on public.auth
  for select
  to authenticated
  using (auth_user_id = (select auth.uid()));

create or replace function public.create_auth_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.auth (auth_user_id, username, email)
  values (
    new.id,
    coalesce(
      nullif(new.raw_user_meta_data ->> 'username', ''),
      nullif(split_part(coalesce(new.email, ''), '@', 1), ''),
      'user'
    ),
    new.email
  )
  on conflict (auth_user_id) do update
    set username = excluded.username,
        email = excluded.email;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
  after insert on auth.users
  for each row execute function public.create_auth_profile();

insert into public.auth (auth_user_id, username, email)
select
  u.id,
  coalesce(
    nullif(u.raw_user_meta_data ->> 'username', ''),
    nullif(split_part(coalesce(u.email, ''), '@', 1), ''),
    'user'
  ),
  u.email
from auth.users u
on conflict (auth_user_id) do nothing;

alter role authenticator set pgrst.db_schemas = 'public, graphql_public';
notify pgrst, 'reload config';
notify pgrst, 'reload schema';
