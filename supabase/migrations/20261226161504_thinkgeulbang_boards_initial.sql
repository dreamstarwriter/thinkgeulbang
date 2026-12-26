-- New isolated board tables only. No existing application tables are modified.
create table public.board_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.board_admins enable row level security;
revoke all on public.board_admins from anon, authenticated;
grant select(user_id) on public.board_admins to authenticated;
create policy board_admin_self on public.board_admins for select to authenticated using (user_id = (select auth.uid()));

create table public.board_posts (
  id uuid primary key default gen_random_uuid(),
  board_type text not null check (board_type in ('notices','resources')),
  category text not null,
  title text not null check (char_length(title) between 1 and 160),
  slug text not null check (slug ~ '^[a-z0-9][a-z0-9-]{0,99}$'),
  summary text not null default '' check (char_length(summary)<=500),
  content text not null default '' check (char_length(content)<=30000),
  status text not null default 'draft' check (status in ('draft','published','private')),
  is_pinned boolean not null default false,
  related_url text check (char_length(related_url)<=500),
  seo_title text check (char_length(seo_title)<=160),
  seo_description text check (char_length(seo_description)<=320),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  constraint board_post_slug_unique unique (board_type,slug),
  constraint board_post_category check (
    (board_type='notices' and category in ('생각글방 글쓰기연구소','생각글방 독서논술')) or
    (board_type='resources' and category in ('독서·문해력','글쓰기·책쓰기','자기계발','AI 활용','기타'))
  ),
  constraint board_post_pinned_notice check (not is_pinned or board_type='notices'),
  constraint board_post_publish_content check (status<>'published' or (published_at is not null and length(trim(content))>0))
);
create index board_posts_public_list on public.board_posts (board_type,is_pinned desc,published_at desc) where status='published';
create index board_posts_public_category on public.board_posts (board_type,category,published_at desc) where status='published';
alter table public.board_posts enable row level security;
revoke all on public.board_posts from anon, authenticated;
grant select on public.board_posts to anon, authenticated;
grant insert,update,delete on public.board_posts to authenticated;
create policy board_posts_published on public.board_posts for select to anon, authenticated using (status='published');
create policy board_posts_admin_select on public.board_posts for select to authenticated using (exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create policy board_posts_admin_insert on public.board_posts for insert to authenticated with check (exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create policy board_posts_admin_update on public.board_posts for update to authenticated using (exists(select 1 from public.board_admins where user_id=(select auth.uid()))) with check (exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create policy board_posts_admin_delete on public.board_posts for delete to authenticated using (exists(select 1 from public.board_admins where user_id=(select auth.uid())));

create schema if not exists board_internal;
revoke all on schema board_internal from public, anon, authenticated;
create function board_internal.post_timestamps() returns trigger language plpgsql set search_path='' as $$
begin
  if tg_op='INSERT' then
    new.created_at=now(); new.updated_at=now();
    if new.status='published' then new.published_at=now(); else new.published_at=null; end if;
  else
    new.created_at=old.created_at;
    new.updated_at=case when new is distinct from old then now() else old.updated_at end;
    new.published_at=case when new.status='published' then coalesce(old.published_at,now()) else old.published_at end;
  end if;
  return new;
end; $$;
revoke all on function board_internal.post_timestamps() from public, anon, authenticated;
create trigger board_post_timestamps before insert or update on public.board_posts for each row execute function board_internal.post_timestamps();

create table public.board_attachments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.board_posts(id) on delete cascade,
  file_name text not null check (char_length(file_name) between 1 and 180),
  storage_path text not null unique,
  mime_type text not null check (mime_type in ('application/pdf','image/jpeg','image/png','image/webp')),
  file_size integer not null check (file_size between 1 and 4194304),
  is_cover boolean not null default false,
  created_at timestamptz not null default now(),
  download_requests bigint not null default 0 check (download_requests>=0),
  check (not is_cover or mime_type like 'image/%'),
  check (storage_path like post_id::text || '/%')
);
create index board_attachments_post on public.board_attachments(post_id);
create unique index board_attachments_one_cover on public.board_attachments(post_id) where is_cover;
alter table public.board_attachments enable row level security;
revoke all on public.board_attachments from anon, authenticated;
grant select on public.board_attachments to anon, authenticated;
grant insert,update,delete on public.board_attachments to authenticated;
create policy board_attachments_published on public.board_attachments for select to anon, authenticated using (exists(select 1 from public.board_posts p where p.id=post_id and p.status='published'));
create policy board_attachments_admin_select on public.board_attachments for select to authenticated using (exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create policy board_attachments_admin_insert on public.board_attachments for insert to authenticated with check (exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create policy board_attachments_admin_update on public.board_attachments for update to authenticated using (exists(select 1 from public.board_admins where user_id=(select auth.uid()))) with check (exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create policy board_attachments_admin_delete on public.board_attachments for delete to authenticated using (exists(select 1 from public.board_admins where user_id=(select auth.uid())));

-- Private file bucket. Published resource payloads are NOT publicly readable;
-- only cover images and published notice attachments are readable.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('board-files','board-files',false,4194304,array['application/pdf','image/jpeg','image/png','image/webp']);
create policy board_storage_public_published on storage.objects for select to anon, authenticated using (
  bucket_id='board-files' and exists (
    select 1 from public.board_attachments a join public.board_posts p on p.id=a.post_id
    where a.storage_path=storage.objects.name and p.status='published' and (p.board_type='notices' or a.is_cover)
  )
);
create policy board_storage_admin_select on storage.objects for select to authenticated using (bucket_id='board-files' and exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create policy board_storage_admin_insert on storage.objects for insert to authenticated with check (bucket_id='board-files' and exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create policy board_storage_admin_update on storage.objects for update to authenticated using (bucket_id='board-files' and exists(select 1 from public.board_admins where user_id=(select auth.uid()))) with check (bucket_id='board-files' and exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create policy board_storage_admin_delete on storage.objects for delete to authenticated using (bucket_id='board-files' and exists(select 1 from public.board_admins where user_id=(select auth.uid())));

-- Customer requests: no public inserts/read/update/delete. Collection stays disabled.
-- Actual server delivery and collection are an additional approved step.
create table public.board_resource_requests (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references public.board_posts(id) on delete set null,
  name text check (char_length(name)<=100),
  email text not null check (char_length(email) between 3 and 254),
  interest text check (char_length(interest)<=100),
  marketing_consent boolean not null default false,
  consent_version text not null,
  consented_at timestamptz not null default now(),
  marketing_consented_at timestamptz,
  marketing_withdrawn_at timestamptz,
  expires_at timestamptz not null,
  marketing_expires_at timestamptz,
  delivery_status text not null default 'pending' check (delivery_status in ('pending','sent','failed')),
  check (marketing_consent = (marketing_consented_at is not null)),
  check (marketing_consent = (marketing_expires_at is not null))
);
alter table public.board_resource_requests enable row level security;
revoke all on public.board_resource_requests from anon, authenticated;
grant select,delete on public.board_resource_requests to authenticated;
grant update(delivery_status,marketing_withdrawn_at) on public.board_resource_requests to authenticated;
create policy board_requests_admin_select on public.board_resource_requests for select to authenticated using (exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create policy board_requests_admin_delete on public.board_resource_requests for delete to authenticated using (exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create policy board_requests_admin_update on public.board_resource_requests for update to authenticated using (exists(select 1 from public.board_admins where user_id=(select auth.uid()))) with check (exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create unique index board_requests_unique on public.board_resource_requests(post_id,lower(email));
create index board_requests_created on public.board_resource_requests(consented_at desc);
create index board_requests_expiry on public.board_resource_requests(expires_at);
create index board_requests_post on public.board_resource_requests(post_id);
-- Explicit server-role access required only for future approved request ingestion.
grant select on public.board_posts, public.board_attachments to service_role;
grant insert on public.board_resource_requests to service_role;
