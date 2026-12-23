alter table public.auth
  add column if not exists role char(2) default 'hs',
  add column if not exists class char(1),
  add column if not exists diembt integer default 0,
  add column if not exists chuoi integer default 0,
  add column if not exists diembg char(1);

alter table public.auth
  alter column role type char(2) using rtrim(role)::char(2),
  alter column role set default 'hs';

update public.auth
  set role = 'hs'
  where role is null;

alter table public.auth
  alter column role set not null;

grant select (role, class, diembt, chuoi, diembg)
  on table public.auth to authenticated;

notify pgrst, 'reload schema';
