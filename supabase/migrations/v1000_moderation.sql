-- v1000 the chat moderator and the server's guards (owner: "can we add chat bot moderators to warn and ban players from chatting for
-- offensive language? can we up all the backend for that?", "yes build it all free only").
--
-- 1. THE MODERATOR, in the database, so a modified game can't get round it. Every new chat or DM message is checked against a word
--    list (mod_words; leetspeak, repeated letters and s p a c e d letters are seen through). A hit replaces the message with
--    "removed by the moderator" and counts a strike (at most one a minute, so one bad mass-mail is one strike). Strikes in the last
--    30 days climb a ladder: 1 a warning, 2 a 1-hour mute, 3 a 24-hour mute, 4 a chat ban. Muted or banned players can't post at all
--    (the server refuses with UDF_MUTED). The owner sees everything (mod_admin_list) and can warn, mute, ban, unmute, clear (mod_admin_set)
--    and edit the list (mod_word). Every action is logged (mod_log).
-- 2. MESSAGES BELONG TO THEIR AUTHORS: a new message must carry your own id; nobody can change or delete anyone else's message (reactions
--    excepted: you can set only your own); a DM room must include you and its pair can't be changed; a shared report room keeps its sharer.
-- 3. FLOOD LIMIT: at most 80 messages a minute per player (a mass-mail to 60 friends still fits).
-- 4. DELETES: only what the game itself deletes (expired occupations, an alliance its last member leaves, your own records); everything
--    else only the owner can delete, so nobody can wipe planets, chat rooms, assaults or the galaxy.
-- 5. SAVE WATCH: every save is compared with the last; sudden jumps in Void Shards, VIP points or level are written to sec_watch for the
--    owner (logged, not refused, so a legitimate reward never locks a player out).

create table if not exists public.mod_users (uid uuid primary key, strikes int not null default 0, muted_until timestamptz, banned boolean not null default false,
  last_action text, last_at timestamptz, last_strike timestamptz, win_start timestamptz, win_n int not null default 0, note text);
create table if not exists public.mod_log (id bigserial primary key, uid uuid, at timestamptz not null default now(), action text not null, hit text, excerpt text, path text, by uuid);
create index if not exists mod_log_at on public.mod_log (at desc);
create table if not exists public.mod_words (w text primary key, whole boolean not null default true, sev smallint not null default 1, on_ boolean not null default true);
alter table public.mod_words add column if not exists on_ boolean not null default true;
create table if not exists public.sec_watch (id bigserial primary key, uid uuid, at timestamptz not null default now(), kind text, d jsonb);
create index if not exists sec_watch_at on public.sec_watch (at desc);
alter table public.mod_users enable row level security; alter table public.mod_log enable row level security;
alter table public.mod_words enable row level security; alter table public.sec_watch enable row level security;   -- no policies: only the functions below

-- the word list: whole = a word (with common endings) on its own; whole false = anywhere, even inside other words or with the letters spaced out
insert into public.mod_words (w, whole, sev) values
 ('fuck',false,1),('fck',true,1),('fuk',true,1),('fuq',true,1),('motherfucker',false,1),('shit',true,1),('bullshit',true,1),('shithead',true,1),
 ('bitch',true,1),('cunt',true,2),('dick',true,1),('dickhead',true,1),('cock',true,1),('cocksucker',false,1),('pussy',true,1),('asshole',true,1),
 ('arsehole',true,1),('bastard',true,1),('whore',true,1),('slut',true,1),('twat',true,1),('wanker',true,1),('douchebag',true,1),
 ('jackass',true,1),('dumbass',true,1),('bollocks',true,1),('retard',true,2),('retarded',true,2),('faggot',false,2),('fag',true,2),('nigger',false,2),
 ('nigga',false,2),('chink',true,2),('spic',true,2),('kike',true,2),('wetback',false,2),('tranny',true,2),('dyke',true,2),
 ('paki',true,2),('gook',true,2),('coon',true,2),('beaner',true,2),('raghead',false,2),('towelhead',false,2),('sandnigger',false,2),('kys',true,2),
 ('kill yourself',true,2),('go die',true,1),('rape',true,2),('rapist',true,2),('heil hitler',true,2),('sieg heil',true,2),('porn',true,1),
 ('dildo',true,1),('cum',true,1),('blowjob',true,1),('handjob',true,1),('puta',true,1),('puto',true,1),('mierda',true,1),('pendejo',true,1),
 ('cabron',true,1),('maricon',true,2),('scheisse',true,1),('hurensohn',true,2),('salope',true,1),('connard',true,1),('putain',true,1),('merde',true,1)
on conflict (w) do nothing;

-- what the moderator reads: lower case, leetspeak undone, everything but letters a space
create or replace function public.mod_norm(t text) returns text language sql immutable set search_path = public as $$
  select ' ' || trim(regexp_replace(translate(lower(coalesce(t, '')), '013457@$!|+*#', 'oieastasiit'), '[^a-z]+', ' ', 'g')) || ' '
$$;
-- the first listed word in a message, or null
create or replace function public.mod_hit(t text) returns text language plpgsql stable set search_path = public as $$
declare n text := public.mod_norm(t); j text; sq text; r record; pat text;
begin
  if length(n) <= 2 then return null; end if;
  j := regexp_replace(n, '\m(\w) (?=\w\M)', '\1', 'g');           -- "f u c k" -> "fuck"
  sq := replace(n, ' ', '');
  for r in select w, whole from public.mod_words where on_ loop
    pat := regexp_replace(r.w, '([a-z])', '\1+', 'g');              -- every letter may repeat: "fuuuck"
    if r.whole then
      if n ~ (' ' || pat || '(s|es|d|ed|er|ers|ing|y|z)? ') or j ~ (' ' || pat || '(s|es|d|ed|er|ers|ing|y|z)? ') then return r.w; end if;
    elsif sq ~ pat then return r.w; end if;
  end loop;
  return null;
end $$;

create or replace function public.mod_chat() returns trigger language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); om jsonb; nm jsonb; k text; o jsonb; v jsonb; n jsonb; hit text; u public.mod_users; st int; act text; txt text; k2 text; changed boolean := false;
begin
  if me is null or public.is_owner() then return new; end if;
  om := case when tg_op = 'UPDATE' then coalesce(old.data->'m', '{}'::jsonb) else '{}'::jsonb end;
  nm := coalesce(new.data->'m', '{}'::jsonb);
  if jsonb_typeof(nm) <> 'object' then raise exception 'UDF_DENY|bad messages' using errcode = '42501'; end if;
  -- other people's messages stay as they were (you may only set your own reaction)
  for k, o in select key, value from jsonb_each(om) loop
    n := nm->k;
    if n is distinct from o and (o->>'u') is distinct from me::text then
      if n is null or (n - 'rx') is distinct from (o - 'rx') then raise exception 'UDF_DENY|not your message' using errcode = '42501'; end if;
      for k2 in select key from jsonb_each(coalesce(o->'rx', '{}'::jsonb)) union select key from jsonb_each(coalesce(n->'rx', '{}'::jsonb)) loop
        if (o->'rx'->k2) is distinct from (n->'rx'->k2) and k2 <> me::text then raise exception 'UDF_DENY|not your reaction' using errcode = '42501'; end if;
      end loop;
    end if;
  end loop;
  -- the room
  if new.path like 'dms/%' then
    if tg_op = 'INSERT' and not (coalesce(new.data->'p', '[]'::jsonb) ? me::text) then raise exception 'UDF_DENY|not your conversation' using errcode = '42501'; end if;
    if tg_op = 'UPDATE' and (new.data->'p') is distinct from (old.data->'p') then raise exception 'UDF_DENY|conversation' using errcode = '42501'; end if;
  else
    if tg_op = 'INSERT' and new.data ? 'by' and new.data->>'by' <> me::text then raise exception 'UDF_DENY|room' using errcode = '42501'; end if;
    if tg_op = 'UPDATE' and ((new.data->'by') is distinct from (old.data->'by') or (new.data->'rep') is distinct from (old.data->'rep')) and (old.data->>'by') is distinct from me::text then
      raise exception 'UDF_DENY|room' using errcode = '42501'; end if;
  end if;
  -- the new messages
  for k, v in select key, value from jsonb_each(nm) where not (om ? key) loop
    if (v->>'u') is distinct from me::text then raise exception 'UDF_DENY|wrong author' using errcode = '42501'; end if;
    insert into public.mod_users (uid) values (me) on conflict (uid) do nothing;
    select * into u from public.mod_users where uid = me for update;
    if u.banned then raise exception 'UDF_MUTED|ban' using errcode = '42501'; end if;
    if u.muted_until > now() then raise exception 'UDF_MUTED|%', (extract(epoch from u.muted_until) * 1000)::bigint using errcode = '42501'; end if;
    if u.win_start is null or u.win_start < now() - interval '60 seconds' then update public.mod_users set win_start = now(), win_n = 1 where uid = me;
    else
      if u.win_n >= 80 then raise exception 'UDF_SLOW' using errcode = '42501'; end if;
      update public.mod_users set win_n = win_n + 1 where uid = me;
    end if;
    txt := coalesce(v->>'x', ''); hit := public.mod_hit(txt);
    if hit is not null then
      if u.last_strike is null or u.last_strike < now() - interval '60 seconds' then
        st := case when u.last_at is null or u.last_at < now() - interval '30 days' then 1 else u.strikes + 1 end;
        act := case when st <= 1 then 'warn' when st = 2 then 'mute1h' when st = 3 then 'mute24h' else 'ban' end;
        update public.mod_users set strikes = st, last_at = now(), last_strike = now(), last_action = act,
          muted_until = case act when 'mute1h' then now() + interval '1 hour' when 'mute24h' then now() + interval '24 hours' else muted_until end,
          banned = banned or act = 'ban' where uid = me;
        insert into public.mod_log (uid, action, hit, excerpt, path) values (me, act, hit, left(txt, 240), new.path);
      end if;
      v := jsonb_set(v, '{x}', to_jsonb('✱ removed by the moderator ✱'::text)) || jsonb_build_object('mod', 1);
      nm := jsonb_set(nm, array[k], v); changed := true;
    end if;
    if v ? 're' and public.mod_hit(v->'re'->>'x') is not null then
      v := jsonb_set(v, '{re,x}', to_jsonb('✱'::text)); nm := jsonb_set(nm, array[k], v); changed := true; end if;
  end loop;
  if changed then new.data := jsonb_set(new.data, '{m}', nm); end if;
  return new;
end $$;
create or replace trigger e_mod_chat before insert or update on public.docs for each row when (new.path like 'chat/%' or new.path like 'dms/%') execute function public.mod_chat();

-- your own standing, for the game to show (and to warn you after a strike)
create or replace function public.mod_me() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce((select jsonb_build_object('strikes', case when last_at < now() - interval '30 days' then 0 else strikes end, 'muted', muted_until > now(),
    'until', (extract(epoch from muted_until) * 1000)::bigint, 'banned', banned, 'act', last_action, 'at', (extract(epoch from last_at) * 1000)::bigint)
    from public.mod_users where uid = auth.uid()), '{}'::jsonb)
$$;
-- the owner's desk
create or replace function public.mod_admin_list() returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_owner() then raise exception 'owner only' using errcode = '42501'; end if;
  return jsonb_build_object(
    'users', coalesce((select jsonb_agg(jsonb_build_object('uid', m.uid, 'name', coalesce(p.data->>'name', p.data->>'n', ''), 'strikes', m.strikes, 'banned', m.banned,
        'until', (extract(epoch from m.muted_until) * 1000)::bigint, 'act', m.last_action, 'at', (extract(epoch from m.last_at) * 1000)::bigint) order by m.last_at desc nulls last)
      from public.mod_users m left join public.docs p on p.path = 'players/' || m.uid::text where m.strikes > 0 or m.banned or m.muted_until > now()), '[]'::jsonb),
    'log', coalesce((select jsonb_agg(x) from (select jsonb_build_object('uid', l.uid, 'at', (extract(epoch from l.at) * 1000)::bigint, 'act', l.action, 'hit', l.hit, 'x', l.excerpt, 'by', l.by) x
      from public.mod_log l order by l.at desc limit 100) q), '[]'::jsonb),
    'watch', coalesce((select jsonb_agg(x) from (select jsonb_build_object('uid', w.uid, 'at', (extract(epoch from w.at) * 1000)::bigint, 'kind', w.kind, 'd', w.d) x
      from public.sec_watch w order by w.at desc limit 100) q), '[]'::jsonb),
    'words', coalesce((select jsonb_agg(jsonb_build_array(w, whole, sev) order by w) from public.mod_words where on_), '[]'::jsonb));
end $$;
create or replace function public.mod_admin_set(p_uid uuid, p_act text, p_note text) returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not public.is_owner() then raise exception 'owner only' using errcode = '42501'; end if;
  if p_act not in ('warn', 'mute1h', 'mute24h', 'ban', 'unmute', 'unban', 'clear') then raise exception 'bad action' using errcode = '22023'; end if;
  insert into public.mod_users (uid) values (p_uid) on conflict (uid) do nothing;
  update public.mod_users set
    muted_until = case p_act when 'mute1h' then now() + interval '1 hour' when 'mute24h' then now() + interval '24 hours' when 'unmute' then null when 'clear' then null else muted_until end,
    banned = case p_act when 'ban' then true when 'unban' then false when 'clear' then false else banned end,
    strikes = case p_act when 'clear' then 0 when 'warn' then strikes + 1 else strikes end,
    last_action = p_act, last_at = case when p_act = 'clear' then last_at else now() end, note = coalesce(p_note, note)
  where uid = p_uid;
  insert into public.mod_log (uid, action, excerpt, by) values (p_uid, p_act, p_note, auth.uid());
  return public.mod_admin_list();
end $$;
create or replace function public.mod_word(p_w text, p_whole boolean, p_del boolean) returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not public.is_owner() then raise exception 'owner only' using errcode = '42501'; end if;
  if p_del then update public.mod_words set on_ = false where w = lower(trim(p_w));  -- switched off, kept for the record
  elsif length(trim(coalesce(p_w, ''))) >= 2 then insert into public.mod_words (w, whole) values (lower(trim(p_w)), coalesce(p_whole, true)) on conflict (w) do update set whole = excluded.whole, on_ = true; end if;
  return public.mod_admin_list();
end $$;
revoke all on function public.mod_admin_list(), public.mod_admin_set(uuid, text, text), public.mod_word(text, boolean, boolean), public.mod_me() from public, anon;
grant execute on function public.mod_admin_list(), public.mod_admin_set(uuid, text, text), public.mod_word(text, boolean, boolean), public.mod_me() to authenticated;

-- deletes: only what the game itself deletes
create or replace function public.can_remove(p text, t text, d jsonb) returns boolean language sql stable set search_path = public as $$
  select auth.uid() is not null and (
    public.is_owner()
    or t in ('occ', '_locks')
    or (t = 'alliances' and (d->>'leader' = auth.uid()::text or coalesce(d->'members', '{}'::jsonb) ? auth.uid()::text))
    or (t = 'data' and split_part(p, '/', 3) = auth.uid()::text)
    or (t in ('players', 'profiles') and split_part(p, '/', 2) = auth.uid()::text))
$$;
alter policy docs_remove on public.docs using (public.can_remove(path, top, data));

-- the save watch
create or replace function public.sec_save_watch() returns trigger language plpgsql security definer set search_path = public as $$
declare oj jsonb; nj jsonb; uid uuid; dt numeric; a numeric; b numeric;
begin
  begin oj := (old.data->>'json')::jsonb; nj := (new.data->>'json')::jsonb; exception when others then return new; end;
  if oj is null or nj is null then return new; end if;
  uid := split_part(new.path, '/', 3)::uuid; dt := greatest(1, extract(epoch from (now() - old.updated_at)) / 60);
  a := coalesce((oj->>'shards')::numeric, 0); b := coalesce((nj->>'shards')::numeric, 0);
  if b - a > greatest(3000, 600 * dt) then insert into public.sec_watch (uid, kind, d) values (uid, 'shards', jsonb_build_object('from', a, 'to', b, 'min', round(dt, 1))); end if;
  a := coalesce((oj->'vip'->>'pts')::numeric, 0); b := coalesce((nj->'vip'->>'pts')::numeric, 0);
  if b - a > greatest(30000, 3000 * dt) then insert into public.sec_watch (uid, kind, d) values (uid, 'vip', jsonb_build_object('from', a, 'to', b, 'min', round(dt, 1))); end if;
  a := coalesce((old.data->>'lv')::numeric, 0); b := coalesce((new.data->>'lv')::numeric, 0);
  if b - a > greatest(25, 2 * dt) then insert into public.sec_watch (uid, kind, d) values (uid, 'level', jsonb_build_object('from', a, 'to', b, 'min', round(dt, 1))); end if;
  return new;
exception when others then return new;
end $$;
create or replace trigger f_sec_save_watch after update on public.docs for each row when (new.path ~ '^data/users/[^/]+/save$') execute function public.sec_save_watch();
