-- SPELLING BEE — record parent consent for each child
-- Paste into Supabase -> SQL Editor -> New query -> Run. Safe to run more than once.
alter table public.students add column if not exists consent text;
alter table public.students add column if not exists consent_at timestamptz;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'students_consent_chk') then
    alter table public.students add constraint students_consent_chk check (consent in ('yes','no'));
  end if;
end $$;

-- the student page asks only "did this child's parent say no?"
create or replace function public.sb_consent(p_code text)
returns text language sql stable security definer set search_path = public as $$
  select consent from students
  where upper(regexp_replace(code, '[^A-Za-z0-9]', '', 'g')) = upper(regexp_replace(p_code, '[^A-Za-z0-9]', '', 'g'))
  limit 1;
$$;
grant execute on function public.sb_consent(text) to anon, authenticated;

select 'Consent ready' as result;
