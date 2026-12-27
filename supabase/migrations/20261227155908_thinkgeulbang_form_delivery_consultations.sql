-- Resource delivery status: service role can update only the required column.
grant select(id), update(delivery_status) on public.board_resource_requests to service_role;

-- General adult-program inquiries, separate from existing child consultation forms.
create table public.board_consultations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100 and name ~ '[^[:space:]]'),
  phone text not null check (phone ~ '^[0-9+ -]{9,20}$'),
  email text check (char_length(email) between 3 and 254),
  topic text not null check (topic in ('책쓰기 클래스','글쓰기 프로그램','성장 클래스','AI 활용 클래스','독서 클래스','기타')),
  message text not null check (char_length(message) between 1 and 2000 and message ~ '[^[:space:]]'),
  consent_version text not null,
  consented_at timestamptz not null default now(),
  expires_at timestamptz not null,
  status text not null default 'new' check(status in ('new','contacted','closed'))
);
alter table public.board_consultations enable row level security;
revoke all on public.board_consultations from public, anon, authenticated, service_role;
grant select,delete on public.board_consultations to authenticated;
grant update(status) on public.board_consultations to authenticated;
grant insert on public.board_consultations to service_role;
create policy board_consultation_admin_select on public.board_consultations for select to authenticated using (exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create policy board_consultation_admin_delete on public.board_consultations for delete to authenticated using (exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create policy board_consultation_admin_update on public.board_consultations for update to authenticated using (exists(select 1 from public.board_admins where user_id=(select auth.uid()))) with check (exists(select 1 from public.board_admins where user_id=(select auth.uid())));
create index board_consultations_created on public.board_consultations(consented_at desc);
create index board_consultations_expiry on public.board_consultations(expires_at);

-- Server-only, atomic form throttling. No raw client IP stored.
create table board_internal.form_rate_limits (
  scope text not null check(scope in ('resource','consultation')),
  key_hash text not null,
  bucket timestamptz not null,
  requests integer not null check(requests between 1 and 100),
  primary key(scope,key_hash,bucket)
);
alter table board_internal.form_rate_limits enable row level security;
revoke all on board_internal.form_rate_limits from public,anon,authenticated;
grant usage on schema board_internal to service_role;
grant select,insert,update,delete on board_internal.form_rate_limits to service_role;
create function public.board_check_form_rate(form_scope text, ip_digest text)
returns boolean language plpgsql security invoker set search_path='' as $$
declare n integer;
begin
  if form_scope not in ('resource','consultation') or ip_digest !~ '^[a-f0-9]{64}$' then
    return false;
  end if;
  delete from board_internal.form_rate_limits where bucket < date_trunc('day',now()) - interval '1 day';
  insert into board_internal.form_rate_limits(scope,key_hash,bucket,requests)
  values(form_scope,ip_digest,date_trunc('hour',now()),1)
  on conflict(scope,key_hash,bucket) do update set requests=board_internal.form_rate_limits.requests+1
  where board_internal.form_rate_limits.requests<5 returning requests into n;
  if n is null then return false; end if;
  n:=null;
  insert into board_internal.form_rate_limits(scope,key_hash,bucket,requests)
  values(form_scope,'global',date_trunc('day',now()),1)
  on conflict(scope,key_hash,bucket) do update set requests=board_internal.form_rate_limits.requests+1
  where board_internal.form_rate_limits.requests<100 returning requests into n;
  return n is not null;
end $$;
revoke all on function public.board_check_form_rate(text,text) from public,anon,authenticated;
grant execute on function public.board_check_form_rate(text,text) to service_role;
