alter policy board_posts_published on public.board_posts to anon;
alter policy board_posts_admin_select on public.board_posts using (status='published' or exists(select 1 from public.board_admins where user_id=(select auth.uid())));
alter policy board_attachments_published on public.board_attachments to anon;
alter policy board_attachments_admin_select on public.board_attachments using (exists(select 1 from public.board_posts p where p.id=post_id and p.status='published') or exists(select 1 from public.board_admins where user_id=(select auth.uid())));
