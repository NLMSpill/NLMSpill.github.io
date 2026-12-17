-- Popularitet (2026-12-17): forsiden sorterer spillene etter hvor mange som har spilt dem.
-- Kjøres ÉN gang i Supabase: SQL Editor → New query → lim inn hele fila → Run. Trygg å kjøre på nytt.
-- Krever at besok.sql og besok-per-side.sql er kjørt fra før.
--
-- nlm_popular(p_days): antall besøkende per spill-side på NLM spill de siste p_days dagene (standard 30).
-- Besøkende-id-en byttes hver dag, så én person teller én gang per dag uansett hvor mange ganger siden
-- lastes på nytt. Bare summer per side, ingenting om enkeltpersoner.

create or replace function public.nlm_popular(p_days integer default 30) returns table (path text, visitors bigint)
language sql stable security definer set search_path = public, nlm_private as $$
  select v.path, count(distinct v.visitor) as visitors
  from nlm_private.visits v
  where v.site = 'nlmspill'
    and v.path like 'spill/%'
    and v.created_at >= now() - make_interval(days => least(greatest(coalesce(p_days, 30), 1), 366))
  group by v.path
  order by 2 desc
  limit 100 $$;

revoke all on function public.nlm_popular(integer) from public;
grant execute on function public.nlm_popular(integer) to anon, authenticated;

notify pgrst, 'reload schema';
