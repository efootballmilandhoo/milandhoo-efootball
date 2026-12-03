-- Lets a phone say which player it belongs to, so a match result is pushed only to the two players in it.
alter table public.push_subscriptions add column if not exists player_id text;
create index if not exists push_subscriptions_player_idx on public.push_subscriptions(player_id);
create or replace function public.push_set_player(p_endpoint text, p_player text)
returns void language plpgsql security definer set search_path to '' as $$
begin
  if p_player is not null and not exists (select 1 from public.docs where coll = 'players' and id = p_player) then
    raise exception 'unknown player';
  end if;
  update public.push_subscriptions set player_id = p_player where endpoint = p_endpoint;
end $$;
revoke all on function public.push_set_player(text, text) from public;
grant execute on function public.push_set_player(text, text) to anon, authenticated;
