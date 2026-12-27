-- Isolated content-management tables; existing Sheets, board tables and files are untouched.
create table public.review_entries (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('review','case','report')),
  category text not null default 'reading',
  program text not null default 'elementary',
  title text not null check (char_length(btrim(title)) between 1 and 160),
  body text not null default '' check (char_length(body)<=12000),
  author_label text not null default '' check (char_length(author_label)<=100),
  cohort text not null default '' check (char_length(cohort)<=100),
  grade text not null default '' check (grade = '' or grade ~ '^(초등 [1-6]학년|중등 [1-3]학년)$'),
  growth_point text not null default '' check (char_length(growth_point)<=3000),
  teacher_note text not null default '' check (char_length(teacher_note)<=3000),
  blog_url text check (char_length(blog_url)<=500 and blog_url ~ '^https://[^[:space:]]+$'),
  status text not null default 'draft' check (status in ('draft','published','private')),
  consent_confirmed boolean not null default false,
  anonymized_confirmed boolean not null default false,
  featured boolean not null default false,
  display_order integer not null default 100 check (display_order between 0 and 999999),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  check (
    (kind in ('case','report') and category='reading' and program='' and not featured and blog_url is null)
    or (kind='review' and (
      (category='book-writing' and program in ('regular','free-class','coauthor')) or
      (category='writing' and program in ('one-sentence','21-day','challenge','ebook','brunch')) or
      (category='bookclub' and program in ('online','family','adult')) or
      (category='growth' and program in ('self-development','ai')) or
      (category='reading' and program in ('elementary','middle','special')) or
      (category='published' and program in ('launch','interview'))
    ))
  ),
  check (status <> 'published' or (consent_confirmed and anonymized_confirmed and published_at is not null))
);
create index review_entries_public_order on public.review_entries(kind,featured desc,display_order,published_at desc) where status='published' and consent_confirmed and anonymized_confirmed;
create index review_entries_admin_updated on public.review_entries(updated_at desc);

create table public.review_media (
  id uuid primary key default gen_random_uuid(),
  entry_id uuid not null references public.review_entries(id) on delete cascade,
  slot smallint not null check (slot between 1 and 4),
  storage_path text not null unique,
  width integer not null check (width between 1 and 2400),
  height integer not null check (height between 1 and 2400),
  file_size integer not null check (file_size between 1 and 4194304),
  created_at timestamptz not null default now(),
  unique(entry_id,slot),
  check (storage_path like entry_id::text || '/%' and storage_path ~ '^[a-f0-9-]{36}/[a-f0-9-]{36}\.webp$')
);

alter table public.review_entries enable row level security;
alter table public.review_media enable row level security;
revoke all on public.review_entries, public.review_media from public, anon, authenticated;
grant select on public.review_entries, public.review_media to anon, authenticated;
grant insert,update,delete on public.review_entries to authenticated;
grant insert,delete on public.review_media to authenticated;

create policy review_entries_anon_select on public.review_entries for select to anon
  using (status='published' and consent_confirmed and anonymized_confirmed);
create policy review_entries_authenticated_select on public.review_entries for select to authenticated
  using ((status='published' and consent_confirmed and anonymized_confirmed) or exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create policy review_entries_admin_insert on public.review_entries for insert to authenticated
  with check (exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create policy review_entries_admin_update on public.review_entries for update to authenticated
  using (exists(select 1 from public.board_admins where user_id=(select auth.uid())))
  with check (exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create policy review_entries_admin_delete on public.review_entries for delete to authenticated
  using (status<>'published' and exists(select 1 from public.board_admins where user_id=(select auth.uid())));

create policy review_media_anon_select on public.review_media for select to anon
  using (exists(select 1 from public.review_entries e where e.id=entry_id and e.status='published' and e.consent_confirmed and e.anonymized_confirmed));
create policy review_media_authenticated_select on public.review_media for select to authenticated
  using (exists(select 1 from public.review_entries e where e.id=entry_id and e.status='published' and e.consent_confirmed and e.anonymized_confirmed)
    or exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create policy review_media_admin_insert on public.review_media for insert to authenticated
  with check (exists(select 1 from public.board_admins where user_id=(select auth.uid())) and
    exists(select 1 from public.review_entries e where e.id=entry_id and e.status<>'published'
      and ((e.kind='review' and slot between 1 and 4) or (e.kind='case' and slot between 1 and 2) or (e.kind='report' and slot=1))));
create policy review_media_admin_delete on public.review_media for delete to authenticated
  using (exists(select 1 from public.board_admins where user_id=(select auth.uid())) and exists(select 1 from public.review_entries e where e.id=entry_id and e.status<>'published'));

-- No definer functions. Verify complete images and consent on publish.
create function board_internal.review_entry_guard() returns trigger language plpgsql set search_path='' as $$
declare slots integer[];
begin
  if tg_op='INSERT' then
    new.created_at=now(); new.updated_at=now();
    if new.status='published' then new.published_at=now(); else new.published_at=null; end if;
  else
    new.created_at=old.created_at;
    new.kind=old.kind;
    new.updated_at=now();
    if new.status='published' then new.published_at=coalesce(old.published_at,now()); else new.published_at=old.published_at; end if;
  end if;
  if new.status='published' then
    if not (new.consent_confirmed and new.anonymized_confirmed) then
      raise exception 'review_consent_required' using errcode='23514';
    end if;
    select coalesce(array_agg(m.slot::integer order by m.slot),array[]::integer[]) into slots from public.review_media m where m.entry_id=new.id;
    if new.kind='case' and (slots<>array[1,2] or new.grade='' or btrim(new.growth_point)='') then
      raise exception 'review_case_incomplete' using errcode='23514';
    elsif new.kind='report' and (slots<>array[1] or new.grade='' or btrim(new.body)='') then
      raise exception 'review_report_incomplete' using errcode='23514';
    elsif new.kind='review' and cardinality(slots)=0 and btrim(new.body)='' and new.blog_url is null then
      raise exception 'review_empty' using errcode='23514';
    end if;
  end if;
  return new;
end; $$;
revoke all on function board_internal.review_entry_guard() from public, anon, authenticated;
create trigger review_entry_guard before insert or update on public.review_entries for each row execute function board_internal.review_entry_guard();

-- Files are private; visitors may DOWNLOAD only explicitly published media,
-- not list files or generate share tokens. Administrators can edit only unpublished files.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('review-media','review-media',false,4194304,array['image/webp']);
create policy review_storage_public_download on storage.objects for select to anon, authenticated
  using (bucket_id='review-media'
    and storage.allow_any_operation(array['object.get_authenticated_info','object.get_authenticated'])
    and exists(select 1 from public.review_media m join public.review_entries e on e.id=m.entry_id
      where m.storage_path=storage.objects.name and e.status='published' and e.consent_confirmed and e.anonymized_confirmed));
create policy review_storage_admin_select on storage.objects for select to authenticated
  using (bucket_id='review-media' and exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create policy review_storage_admin_insert on storage.objects for insert to authenticated
  with check (bucket_id='review-media' and exists(select 1 from public.board_admins where user_id=(select auth.uid())) and
    exists(select 1 from public.review_entries e where e.id::text=(storage.foldername(name))[1] and e.status<>'published'));
create policy review_storage_admin_delete on storage.objects for delete to authenticated
  using (bucket_id='review-media' and exists(select 1 from public.board_admins where user_id=(select auth.uid())) and
    exists(select 1 from public.review_entries e where e.id::text=(storage.foldername(name))[1] and e.status<>'published'));
