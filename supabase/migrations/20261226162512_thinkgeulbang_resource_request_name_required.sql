alter table public.board_resource_requests alter column name set not null;
alter table public.board_resource_requests add constraint board_request_name_nonblank check (name ~ '[^[:space:]]' and char_length(name) between 1 and 100);
