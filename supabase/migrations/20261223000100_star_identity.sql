begin;
-- M1 only. No goals, case records, feed posts or AI data.
create table if not exists public.private_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  preferred_name text check (char_length(preferred_name) <= 100),
  experience_focus text not null check (experience_focus in ('advocacy','community','both')),
  reduced_motion_preference text not null default 'system' check (reduced_motion_preference in ('system','reduce')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.consent_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  policy_version text not null check (char_length(policy_version) between 1 and 100),
  acknowledged_non_emergency boolean not null check (acknowledged_non_emergency),
  acknowledged_privacy_separation boolean not null check (acknowledged_privacy_separation),
  accepted_at timestamptz not null default now(),
  unique (user_id, policy_version)
);
create table if not exists public.community_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  handle text unique check (handle is null or handle ~ '^[a-z0-9_]{3,32}$'),
  display_name text check (char_length(display_name) <= 100),
  bio text check (char_length(bio) <= 500),
  is_public boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.star_touch_updated_at() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.star_touch_updated_at() from public, anon, authenticated;
drop trigger if exists star_private_updated_at on public.private_profiles;
create trigger star_private_updated_at before update on public.private_profiles
for each row execute function public.star_touch_updated_at();
drop trigger if exists star_community_updated_at on public.community_profiles;
create trigger star_community_updated_at before update on public.community_profiles
for each row execute function public.star_touch_updated_at();

alter table public.private_profiles enable row level security;
alter table public.consent_records enable row level security;
alter table public.community_profiles enable row level security;
-- Explicit grants: no reliance on project Data API defaults. No client DELETE;
-- timestamps, immutable identifiers and generated consent records cannot be overwritten.
revoke all on public.private_profiles, public.consent_records, public.community_profiles from public, anon, authenticated;
grant select on public.private_profiles, public.consent_records, public.community_profiles to authenticated;
grant select on public.community_profiles to anon;
grant insert (user_id,preferred_name,experience_focus,reduced_motion_preference),
      update (preferred_name,experience_focus,reduced_motion_preference) on public.private_profiles to authenticated;
grant insert (user_id,policy_version,acknowledged_non_emergency,acknowledged_privacy_separation) on public.consent_records to authenticated;
grant insert (user_id,handle,display_name,bio,is_public),
      update (handle,display_name,bio,is_public) on public.community_profiles to authenticated;

drop policy if exists private_owner_select on public.private_profiles;
create policy private_owner_select on public.private_profiles for select to authenticated
using (auth.uid() = user_id and (auth.jwt()->>'is_anonymous') is distinct from 'true');
drop policy if exists private_owner_insert on public.private_profiles;
create policy private_owner_insert on public.private_profiles for insert to authenticated
with check (auth.uid() = user_id and (auth.jwt()->>'is_anonymous') is distinct from 'true');
drop policy if exists private_owner_update on public.private_profiles;
create policy private_owner_update on public.private_profiles for update to authenticated
using (auth.uid() = user_id and (auth.jwt()->>'is_anonymous') is distinct from 'true')
with check (auth.uid() = user_id and (auth.jwt()->>'is_anonymous') is distinct from 'true');

drop policy if exists consent_owner_select on public.consent_records;
create policy consent_owner_select on public.consent_records for select to authenticated
using (auth.uid() = user_id and (auth.jwt()->>'is_anonymous') is distinct from 'true');
drop policy if exists consent_owner_insert on public.consent_records;
create policy consent_owner_insert on public.consent_records for insert to authenticated
with check (auth.uid() = user_id and (auth.jwt()->>'is_anonymous') is distinct from 'true');

drop policy if exists community_owner_select on public.community_profiles;
create policy community_owner_select on public.community_profiles for select to authenticated
using (auth.uid() = user_id and (auth.jwt()->>'is_anonymous') is distinct from 'true');
drop policy if exists community_owner_insert on public.community_profiles;
create policy community_owner_insert on public.community_profiles for insert to authenticated
with check (auth.uid() = user_id and (auth.jwt()->>'is_anonymous') is distinct from 'true');
drop policy if exists community_owner_update on public.community_profiles;
create policy community_owner_update on public.community_profiles for update to authenticated
using (auth.uid() = user_id and (auth.jwt()->>'is_anonymous') is distinct from 'true')
with check (auth.uid() = user_id and (auth.jwt()->>'is_anonymous') is distinct from 'true');
drop policy if exists community_public_select on public.community_profiles;
create policy community_public_select on public.community_profiles for select to anon, authenticated
using (is_public = true);

-- Transactional, retry-safe bootstrapping with caller's own RLS and grants.
create or replace function public.initialize_star_identity(
  p_focus text, p_policy_version text, p_non_emergency boolean, p_privacy_separation boolean
) returns void language plpgsql security invoker set search_path = '' as $$
declare own_id uuid := auth.uid();
begin
  if own_id is null or (auth.jwt()->>'is_anonymous') = 'true' then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  if p_focus is null or p_focus not in ('advocacy','community','both')
     or p_policy_version is distinct from 'star-privacy-v1'
     or p_non_emergency is distinct from true or p_privacy_separation is distinct from true then
    raise exception 'Explicit consent and experience focus required' using errcode = '22023';
  end if;
  insert into public.private_profiles(user_id,experience_focus) values (own_id,p_focus)
    on conflict (user_id) do nothing;
  insert into public.community_profiles(user_id) values (own_id)
    on conflict (user_id) do nothing;
  insert into public.consent_records(user_id,policy_version,acknowledged_non_emergency,acknowledged_privacy_separation)
    values (own_id,p_policy_version,p_non_emergency,p_privacy_separation)
    on conflict (user_id,policy_version) do nothing;
end;
$$;
revoke all on function public.initialize_star_identity(text,text,boolean,boolean) from public, anon, authenticated;
grant execute on function public.initialize_star_identity(text,text,boolean,boolean) to authenticated;
commit;
