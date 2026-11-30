-- =====================================================================
--  SPELLING BEE — from the launch (1 December 2026), a word counts
--  towards the 85% semi-final rule only after it is spelt correctly
--  3 TIMES IN A ROW from 1 December (a mistake resets the count).
--  Warm-up words still stay blue 🔵 — they just need 3 in a row from
--  1 December to count, instead of 1.
--  Paste ALL of this into Supabase -> SQL Editor -> New query -> Run.
--  Safe to run more than once.
-- =====================================================================

alter table public.progress add column if not exists lruns jsonb not null default '{}'::jsonb;  -- word -> correct in a row since 1 December

create or replace function public.sb_progress_secure() returns trigger
language plpgsql as $$
declare nw jsonb := coalesce(to_jsonb(NEW.words), '{}'::jsonb); nt jsonb := coalesce(to_jsonb(NEW.tricky), '{}'::jsonb);
        ow jsonb := '{}'::jsonb; ot jsonb := '{}'::jsonb; e record; o int; r int; lr int;
        d text := to_char((now() at time zone 'Asia/Dubai')::date, 'YYYY-MM-DD');
        launch constant text := '2026-12-01'; pre constant text := '2026-11-30';
begin
  if TG_OP = 'UPDATE' then ow := coalesce(to_jsonb(OLD.words), '{}'::jsonb); ot := coalesce(to_jsonb(OLD.tricky), '{}'::jsonb); end if;
  NEW.runs := coalesce(NEW.runs, '{}'::jsonb); NEW.secure := coalesce(NEW.secure, '{}'::jsonb); NEW.lruns := coalesce(NEW.lruns, '{}'::jsonb);
  -- a new mistake on a word: back to 0 in a row
  for e in select key, value from jsonb_each_text(nt) loop
    o := case when coalesce(ot->>e.key, '') ~ '^\d+$' then (ot->>e.key)::int else 0 end;
    if e.value ~ '^\d+$' and e.value::int > o then
      NEW.runs := jsonb_set(NEW.runs, array[e.key], '0'::jsonb);
      NEW.lruns := jsonb_set(NEW.lruns, array[e.key], '0'::jsonb);
    end if;
  end loop;
  -- a new correct spelling: one more in a row (only single answers count, not bulk changes)
  for e in select key, value from jsonb_each_text(nw) loop
    o := case when coalesce(ow->>e.key, '') ~ '^\d+$' then (ow->>e.key)::int else 0 end;
    if e.value ~ '^\d+$' and e.value::int = o + 1 then
      r := case when coalesce(NEW.runs->>e.key, '') ~ '^\d+$' then (NEW.runs->>e.key)::int else 0 end + 1;
      NEW.runs := jsonb_set(NEW.runs, array[e.key], to_jsonb(r));
      lr := 0;
      if d >= launch then
        lr := case when coalesce(NEW.lruns->>e.key, '') ~ '^\d+$' then (NEW.lruns->>e.key)::int else 0 end + 1;
        NEW.lruns := jsonb_set(NEW.lruns, array[e.key], to_jsonb(lr));
      end if;
      if not (NEW.secure ? e.key) then
        -- becomes blue after 3 in a row; from the launch it counts only if those 3 were from 1 December
        if r >= 3 then
          NEW.secure := jsonb_set(NEW.secure, array[e.key], to_jsonb(case when d < launch or lr >= 3 then d else pre end));
        end if;
      elsif d >= launch and coalesce(NEW.secure->>e.key, '') < launch and lr >= 3 then
        -- warm-up word: counts for the semi-final after 3 in a row from 1 December
        NEW.secure := jsonb_set(NEW.secure, array[e.key], to_jsonb(d));
      end if;
    end if;
  end loop;
  return NEW;
end $$;
drop trigger if exists sb_progress_secure on public.progress;
create trigger sb_progress_secure before insert or update of words, tricky on public.progress
  for each row execute function public.sb_progress_secure();

-- the child's page also gets the "in a row since 1 December" counts
create or replace function public.sb_secure_mine(p_code text) returns json
language plpgsql stable security definer set search_path = public as $$
declare s public.students; p public.progress;
begin
  s := public.sb_student(p_code);
  if s.id is null then return null; end if;
  select * into p from public.progress where student_id = s.id;
  return json_build_object('secure', coalesce(p.secure, '{}'::jsonb), 'runs', coalesce(p.runs, '{}'::jsonb), 'lruns', coalesce(p.lruns, '{}'::jsonb));
end $$;
revoke all on function public.sb_secure_mine(text) from public;
grant execute on function public.sb_secure_mine(text) to anon, authenticated;

select 'Launch rule ready: 3 in a row from 1 December' as result;
