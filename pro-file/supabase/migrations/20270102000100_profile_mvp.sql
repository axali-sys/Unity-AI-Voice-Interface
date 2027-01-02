-- PRO-FILE MVP schema
-- Apply only to a dedicated PRO-FILE Supabase project after owner approval.
-- Public-facing tables are protected by RLS; no service-role key belongs in the browser.

create schema if not exists private;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 80),
  headline text not null default '' check (char_length(headline) <= 160),
  bio text not null default '' check (char_length(bio) <= 2000),
  location text not null default '' check (char_length(location) <= 120),
  website text not null default '' check (char_length(website) <= 300),
  avatar_url text not null default '' check (char_length(avatar_url) <= 1000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 3000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.follows (
  follower_id uuid not null references public.profiles(id) on delete cascade,
  following_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, following_id),
  constraint follows_no_self_follow check (follower_id <> following_id)
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  summary text not null default '' check (char_length(summary) <= 2000),
  stage text not null default 'concept'
    check (stage in ('concept','research','prototype','development','operational','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 1200),
  created_at timestamptz not null default now()
);

create index if not exists posts_author_created_idx on public.posts (author_id, created_at desc);
create index if not exists posts_created_idx on public.posts (created_at desc);
create index if not exists follows_following_idx on public.follows (following_id);
create index if not exists projects_owner_created_idx on public.projects (owner_id, created_at desc);
create index if not exists comments_post_created_idx on public.comments (post_id, created_at);

-- Keep profile rows synchronized with Auth account creation.
create or replace function private.handle_new_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      nullif(left(new.raw_user_meta_data ->> 'full_name', 80), ''),
      nullif(left(new.raw_user_meta_data ->> 'name', 80), ''),
      ''
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

revoke all on function private.handle_new_profile() from public;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
  after insert on auth.users
  for each row execute function private.handle_new_profile();

-- updated_at trigger helper
create or replace function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles
for each row execute function private.set_updated_at();

drop trigger if exists posts_set_updated_at on public.posts;
create trigger posts_set_updated_at before update on public.posts
for each row execute function private.set_updated_at();

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at before update on public.projects
for each row execute function private.set_updated_at();

alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.follows enable row level security;
alter table public.projects enable row level security;
alter table public.comments enable row level security;

-- Profiles are public professional identity cards; only their owner can edit them.
drop policy if exists "profiles are publicly readable" on public.profiles;
create policy "profiles are publicly readable" on public.profiles
for select to anon, authenticated using (true);

drop policy if exists "owners insert their profile" on public.profiles;
create policy "owners insert their profile" on public.profiles
for insert to authenticated with check ((select auth.uid()) = id);

drop policy if exists "owners update their profile" on public.profiles;
create policy "owners update their profile" on public.profiles
for update to authenticated using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

-- MVP posts are public; only the author can create, edit or delete their own posts.
drop policy if exists "posts are publicly readable" on public.posts;
create policy "posts are publicly readable" on public.posts
for select to anon, authenticated using (true);

drop policy if exists "signed-in users create own posts" on public.posts;
create policy "signed-in users create own posts" on public.posts
for insert to authenticated with check ((select auth.uid()) = author_id);

drop policy if exists "authors update own posts" on public.posts;
create policy "authors update own posts" on public.posts
for update to authenticated using ((select auth.uid()) = author_id)
with check ((select auth.uid()) = author_id);

drop policy if exists "authors delete own posts" on public.posts;
create policy "authors delete own posts" on public.posts
for delete to authenticated using ((select auth.uid()) = author_id);

-- Users can see the public connection graph; only the follower controls their edge.
drop policy if exists "follows are publicly readable" on public.follows;
create policy "follows are publicly readable" on public.follows
for select to anon, authenticated using (true);

drop policy if exists "users follow as themselves" on public.follows;
create policy "users follow as themselves" on public.follows
for insert to authenticated with check ((select auth.uid()) = follower_id);

drop policy if exists "users unfollow as themselves" on public.follows;
create policy "users unfollow as themselves" on public.follows
for delete to authenticated using ((select auth.uid()) = follower_id);

-- Projects are public portfolio entries; owners control all writes.
drop policy if exists "projects are publicly readable" on public.projects;
create policy "projects are publicly readable" on public.projects
for select to anon, authenticated using (true);

drop policy if exists "owners create projects" on public.projects;
create policy "owners create projects" on public.projects
for insert to authenticated with check ((select auth.uid()) = owner_id);

drop policy if exists "owners update projects" on public.projects;
create policy "owners update projects" on public.projects
for update to authenticated using ((select auth.uid()) = owner_id)
with check ((select auth.uid()) = owner_id);

drop policy if exists "owners delete projects" on public.projects;
create policy "owners delete projects" on public.projects
for delete to authenticated using ((select auth.uid()) = owner_id);

-- Comments are public; signed-in authors can manage only their own comments.
drop policy if exists "comments are publicly readable" on public.comments;
create policy "comments are publicly readable" on public.comments
for select to anon, authenticated using (true);

drop policy if exists "signed-in users create own comments" on public.comments;
create policy "signed-in users create own comments" on public.comments
for insert to authenticated with check ((select auth.uid()) = author_id);

drop policy if exists "authors delete own comments" on public.comments;
create policy "authors delete own comments" on public.comments
for delete to authenticated using ((select auth.uid()) = author_id);

-- Explicit Data API grants: table exposure is separate from row-level security.
grant select on public.profiles, public.posts, public.follows, public.projects, public.comments to anon, authenticated;
grant insert, update on public.profiles to authenticated;
grant insert, update, delete on public.posts, public.projects to authenticated;
grant insert, delete on public.follows to authenticated;
grant insert, delete on public.comments to authenticated;
