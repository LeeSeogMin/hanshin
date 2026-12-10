-- 화면 메뉴 이름이 「계열제 보완」에서 「전공운영 재설계」로 바뀌었으나 DB 허용값은 옛 이름만 받아
-- 「전공운영 재설계」를 고른 글이 거부되었다. 새 이름을 허용하고 옛 이름도 기존 글 보존을 위해 남긴다.
alter table public.hanshin_board_posts drop constraint if exists hanshin_board_category_allowed;
alter table public.hanshin_board_posts add constraint hanshin_board_category_allowed check (
  category in ('계열제 평가', '전공운영 재설계', '계열제 보완', '전공신설', '기타')
);

drop policy if exists "hanshin board public insert" on public.hanshin_board_posts;
create policy "hanshin board public insert"
  on public.hanshin_board_posts
  for insert
  to anon, authenticated
  with check (
    status = 'published'
    and char_length(trim(author_name)) between 1 and 40
    and (affiliation is null or char_length(trim(affiliation)) <= 80)
    and char_length(trim(body)) between 5 and 1200
    and category in ('계열제 평가', '전공운영 재설계', '전공신설', '기타')
  );
