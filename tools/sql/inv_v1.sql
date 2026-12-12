-- v1120 THE SERVER INVENTORY (owner: "build it all now", Void Exchange 2.0 rule 6: server-authoritative item ownership).
-- Every flagship piece and material stack has one real copy here. The game asks this server to grant drops, forge, enhance, combine,
-- salvage, ascend, attune, roll, lock and store; it checks ownership and costs (the recipes are mirrored here) and keeps a version.
-- Rare boss-set finds and the daily roll are rolled here, with the daily cap, the hot set and resonance kept here. Items are never removed:
-- a piece that leaves (salvaged, listed, traded) is marked 'gone', so its history stays. Resources (metal, crystal, gas) and timers stay in the
-- game, as before.
create table if not exists public.inv_state (uid uuid primary key, ver bigint not null default 0, init_at timestamptz not null default now(), gday date, gain jsonb not null default '{}', bday date, bn int not null default 0,
  res jsonb not null default '{}', roll_d date, sbday date, sbn int not null default 0, opday date, opn int not null default 0);
create table if not exists public.inv_item (id bigint generated always as identity primary key, uid uuid not null, s text not null, t int not null check (t between 1 and 8), iset text, f text, lv int not null default 0 check (lv between 0 and 10),
  pv jsonb not null default '[]', lk boolean not null default false, place text not null default 'hold', at timestamptz not null default now(), src text, gone_at timestamptz, gone_why text);
create index if not exists inv_item_uid on public.inv_item (uid, place);
create table if not exists public.inv_mat (uid uuid not null, k text not null, n bigint not null default 0 check (n >= 0), primary key (uid, k));
create table if not exists public.inv_job (uid uuid not null, job text not null, s text not null, t int not null, iset text, f text, m jsonb not null default '{}', ready_at timestamptz not null, status text not null default 'open', at timestamptz not null default now(), primary key (uid, job));
create table if not exists public.inv_log (id bigint generated always as identity primary key, at timestamptz not null default now(), uid uuid, kind text, detail jsonb);
alter table public.inv_state enable row level security; alter table public.inv_item enable row level security; alter table public.inv_mat enable row level security; alter table public.inv_job enable row level security; alter table public.inv_log enable row level security;

-- the recipes, mirrored from the game: a slot's primary and secondary material, the forge recipe, the enhancement cost
create or replace function public.inv_sm(p_s text) returns text[] language sql immutable as $$
  select case p_s when 'weapon' then array['circuit','cube'] when 'shield' then array['crystal','cube'] when 'armor' then array['alloy','bio'] when 'reactor' then array['crystal','void']
    when 'bridge' then array['circuit','bio'] when 'engine' then array['alloy','crystal'] when 'computer' then array['circuit','crystal'] when 'artifact' then array['void','cube'] end $$;
create or replace function public.inv_recipe(p_s text, p_t int) returns jsonb language plpgsql immutable as $$
declare a text[] := public.inv_sm(p_s); m jsonb := '{}'; t int := least(greatest(p_t, 1), 6); k text; begin
  k := a[1] || t; m := m || jsonb_build_object(k, coalesce((m ->> k)::int, 0) + 3); k := a[2] || t; m := m || jsonb_build_object(k, coalesce((m ->> k)::int, 0) + 2);
  k := 'alloy' || greatest(1, t - 1); m := m || jsonb_build_object(k, coalesce((m ->> k)::int, 0) + 5); return m; end $$;
create or replace function public.inv_boss(p_set text) returns boolean language sql immutable as $$ select coalesce(p_set, '') in ('bovl','bdev','bwar','bbrd','btyr','bwym','bcol','blev','bkrk','bpen','bomg') $$;
create or replace function public.inv_bset(p_wb text) returns text language sql immutable as $$
  select case when p_wb in ('ovl','c0','c1','c2','c3') then 'bovl' when p_wb = 'dev' then 'bdev' when p_wb = 'war' then 'bwar' when p_wb = 'brd' then 'bbrd' when p_wb = 'tyr' then 'btyr' when p_wb = 'wym' then 'bwym'
    when p_wb = 'col' then 'bcol' when p_wb = 'lev' then 'blev' when p_wb = 'krk' then 'bkrk' when p_wb in ('epx','eic','efi','eli','est','ena') then 'bpen' when p_wb = 'omega' then 'bomg' end $$;
-- the week's hot set, the same order and week as the game
create or replace function public.inv_hot() returns text language sql stable as $$
  select (array['bovl','bdev','bwar','bbrd','btyr','bwym','bcol','blev','bkrk','bpen','bomg'])[1 + (floor(extract(epoch from now()) * 1000 / (7 * 86400000.0))::bigint % 11)::int] $$;

create or replace function public.inv_view(u uuid) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('ver', (select ver from public.inv_state where uid = u), 'bn', (select case when bday = current_date then bn else 0 end from public.inv_state where uid = u), 'res', (select res from public.inv_state where uid = u),
    'roll', (select roll_d = current_date from public.inv_state where uid = u), 'hot', public.inv_hot(),
    'items', coalesce((select jsonb_agg(jsonb_build_object('id', id, 's', s, 't', t, 'set', iset, 'f', f, 'lv', lv, 'pv', pv, 'lk', lk, 'place', place) order by id) from public.inv_item where uid = u and place in ('hold', 'vault')), '[]'::jsonb),
    'mats', coalesce((select jsonb_object_agg(k, n) from public.inv_mat where uid = u and n > 0), '{}'::jsonb),
    'jobs', coalesce((select jsonb_agg(jsonb_build_object('job', job, 'ready', ready_at)) from public.inv_job where uid = u and status = 'open'), '[]'::jsonb)) $$;
create or replace function public.inv_give(u uuid, p_m jsonb) returns void language plpgsql security definer set search_path to 'public' as $$
declare r record; begin for r in select key, value from jsonb_each_text(coalesce(p_m, '{}')) loop
  if r.key !~ '^([a-z]{2,10}[1-8]|echo:[a-z]{2,10})$' or r.value::bigint < 0 then raise exception 'opfail:bad material'; end if; if r.value::bigint = 0 then continue; end if;
  insert into public.inv_mat (uid, k, n) values (u, r.key, r.value::bigint) on conflict (uid, k) do update set n = public.inv_mat.n + excluded.n; end loop; end $$;
create or replace function public.inv_take(u uuid, p_m jsonb) returns void language plpgsql security definer set search_path to 'public' as $$
declare r record; have bigint; begin for r in select key, value from jsonb_each_text(coalesce(p_m, '{}')) loop
  if r.value::bigint < 0 then raise exception 'opfail:bad amount'; end if; if r.value::bigint = 0 then continue; end if;
  select n into have from public.inv_mat where uid = u and k = r.key for update; if coalesce(have, 0) < r.value::bigint then raise exception 'opfail:not enough %', r.key; end if;
  update public.inv_mat set n = n - r.value::bigint where uid = u and k = r.key; end loop; end $$;
create or replace function public.inv_new(u uuid, p_s text, p_t int, p_set text, p_f text, p_lv int, p_pv jsonb, p_src text) returns bigint language plpgsql security definer set search_path to 'public' as $$
declare id_ bigint; begin
  if p_s !~ '^(weapon|shield|armor|reactor|bridge|engine|computer|artifact)$' or p_t not between 1 and 8 then raise exception 'opfail:bad item'; end if;
  insert into public.inv_item (uid, s, t, iset, f, lv, pv, src) values (u, p_s, p_t, case when coalesce(p_set, '') ~ '^[a-z]{2,10}$' then p_set end, case when coalesce(p_f, '') in ('terran','solar','nyx','verdant') then p_f else 'terran' end,
    least(greatest(coalesce(p_lv, 0), 0), 10), case when jsonb_typeof(p_pv) = 'array' then (select coalesce(jsonb_agg(e), '[]'::jsonb) from (select e from jsonb_array_elements(p_pv) e limit 12) z) else '[]'::jsonb end, left(p_src, 20)) returning id into id_; return id_; end $$;
create or replace function public.inv_own(u uuid, p_id bigint) returns public.inv_item language plpgsql security definer set search_path to 'public' as $$
declare it public.inv_item; begin select * into it from public.inv_item where id = p_id and uid = u and place in ('hold', 'vault') for update; if not found then raise exception 'opfail:not yours'; end if; return it; end $$;
create or replace function public.inv_gone(p_id bigint, p_why text) returns void language sql security definer set search_path to 'public' as $$ update public.inv_item set place = 'gone', gone_at = now(), gone_why = left(p_why, 40) where id = p_id $$;

-- the one-time import of what a commander already holds (the move to the server inventory); later calls just return the inventory
create or replace function public.inv_init(p_items jsonb, p_mats jsonb) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); it jsonb; map jsonb := '{}'; t int; st text; id_ bigint; r record; n int := 0; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  if exists (select 1 from public.inv_state where uid = u) then return jsonb_build_object('ok', true, 'already', true, 'v', public.inv_view(u), 'map', '{}'::jsonb); end if;
  insert into public.inv_state (uid) values (u);
  for it in select * from jsonb_array_elements(case when jsonb_typeof(p_items) = 'array' then p_items else '[]'::jsonb end) loop n := n + 1; exit when n > 300;
    if coalesce(it ->> 's', '') !~ '^(weapon|shield|armor|reactor|bridge|engine|computer|artifact)$' then continue; end if;
    t := least(greatest(coalesce((it ->> 't')::int, 1), 1), 8); st := it ->> 'set'; if t >= 7 and not public.inv_boss(st) then t := 6; end if;
    id_ := public.inv_new(u, it ->> 's', t, st, it ->> 'f', coalesce((it ->> 'lv')::int, 0), coalesce(it -> 'pv', '[]'::jsonb), 'import');
    update public.inv_item set lk = coalesce((it ->> 'lk')::boolean, false), place = case when it ->> 'place' = 'vault' then 'vault' else 'hold' end where id = id_;
    map := map || jsonb_build_object(coalesce(it ->> 'id', 'x' || n), id_); end loop;
  for r in select key, value from jsonb_each_text(case when jsonb_typeof(p_mats) = 'object' then p_mats else '{}'::jsonb end) loop
    if r.key ~ '^([a-z]{2,10}[1-8]|echo:[a-z]{2,10})$' and r.value ~ '^\d+$' and r.value::bigint > 0 then insert into public.inv_mat (uid, k, n) values (u, r.key, least(r.value::bigint, 100000)); end if; end loop;
  insert into public.inv_log (uid, kind, detail) values (u, 'init', jsonb_build_object('items', n, 'mats', (select count(*) from public.inv_mat where uid = u)));
  return jsonb_build_object('ok', true, 'v', public.inv_view(u), 'map', map); end $$;

create or replace function public.inv_get() returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); begin if u is null then return null; end if; if not exists (select 1 from public.inv_state where uid = u) then return jsonb_build_object('init', false); end if;
  return jsonb_build_object('init', true, 'v', public.inv_view(u)); end $$;

-- the operations: all or nothing per call; the same key gives the same answer
create or replace function public.inv_ops(p_ops jsonb, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); s0 public.inv_state; op jsonb; i int := 0; out jsonb := '[]'; res jsonb; kd text; mm jsonb; it public.inv_item; a public.inv_item; b public.inv_item; id_ bigint; tot int; cap int; capd int; got int; units jsonb; r record;
  set_ text; ch numeric; seg int; kill boolean; t int; sl text; miss text[]; hv text; rr numeric; c int; nm text; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into res from public.xc_idem where uid = u and k = 'inv:' || p_key; if res is not null then return res; end if;
  if jsonb_typeof(p_ops) <> 'array' or jsonb_array_length(p_ops) = 0 or jsonb_array_length(p_ops) > 20 then return jsonb_build_object('err', 'ops'); end if;
  select * into s0 from public.inv_state where uid = u for update; if not found then return jsonb_build_object('err', 'init'); end if;
  if s0.opday is distinct from current_date then update public.inv_state set opday = current_date, opn = 0 where uid = u; s0.opn := 0; end if;
  if s0.opn + jsonb_array_length(p_ops) > 4000 then return jsonb_build_object('err', 'rate'); end if;
  if s0.gday is distinct from current_date then update public.inv_state set gday = current_date, gain = '{}' where uid = u; s0.gain := '{}'; end if;
  if s0.bday is distinct from current_date then update public.inv_state set bday = current_date, bn = 0 where uid = u; s0.bn := 0; end if;
  if s0.sbday is distinct from current_date then update public.inv_state set sbday = current_date, sbn = 0 where uid = u; s0.sbn := 0; end if;
  begin
  for op in select * from jsonb_array_elements(p_ops) loop i := i + 1; kd := op ->> 'op'; res := jsonb_build_object('op', kd);
    if kd = 'gain' then -- materials earned in play: each source has a per-call and a daily limit; anything over it is simply not given
      cap := case op ->> 'src' when 'loot' then 15 when 'boss' then 30 when 'reward' then 40 when 'pack' then 60 else 0 end; capd := case op ->> 'src' when 'loot' then 160 when 'boss' then 260 when 'reward' then 220 when 'pack' then 400 else 0 end;
      if cap = 0 then raise exception 'opfail:bad source'; end if; units := '{}'; tot := 0; got := coalesce((s0.gain ->> (op ->> 'src'))::int, 0);
      for r in select key, value from jsonb_each_text(coalesce(op -> 'm', '{}')) loop if r.key !~ '^[a-z]{2,10}[1-6]$' or r.value !~ '^\d+$' then raise exception 'opfail:bad material'; end if;
        c := least(r.value::int, cap - tot, capd - got - tot); if c > 0 then units := units || jsonb_build_object(r.key, c); tot := tot + c; end if; end loop;
      perform public.inv_give(u, units); s0.gain := s0.gain || jsonb_build_object(op ->> 'src', got + tot); update public.inv_state set gain = s0.gain where uid = u; res := res || jsonb_build_object('got', units);
    elsif kd = 'spend' then perform public.inv_take(u, op -> 'm');
    elsif kd = 'forge' then -- a forge job: its recipe's materials now; the piece when the job is done
      t := (op ->> 't')::int; sl := op ->> 's'; set_ := op ->> 'set'; if t not between 1 and 6 or public.inv_boss(set_) then raise exception 'opfail:not forgeable'; end if;
      if set_ in ('celes','sov','abyss','gorgon') then if s0.sbn >= 4 then raise exception 'opfail:forge limit'; end if; s0.sbn := s0.sbn + 1; update public.inv_state set sbn = s0.sbn where uid = u; mm := coalesce(op -> 'm', '{}');
      else mm := public.inv_recipe(sl, t); end if; perform public.inv_take(u, mm);
      insert into public.inv_job (uid, job, s, t, iset, f, m, ready_at) values (u, left(op ->> 'job', 60), sl, t, set_, op ->> 'f', mm, now() + make_interval(secs => (900 * power(2.2, t - 1) * .25)::int));
    elsif kd = 'forged' then
      update public.inv_job set status = 'done' where uid = u and job = op ->> 'job' and status = 'open' and ready_at <= now() returning inv_job.s, inv_job.t, inv_job.iset, inv_job.f into sl, t, set_, nm; if not found then raise exception 'opfail:job not ready'; end if;
      id_ := public.inv_new(u, sl, t, set_, nm, 0, '[]', 'forge'); res := res || jsonb_build_object('id', id_, 'job', op ->> 'job');
    elsif kd = 'unforge' then
      update public.inv_job set status = 'cancelled' where uid = u and job = op ->> 'job' and status = 'open' returning inv_job.m into mm; if not found then raise exception 'opfail:no such job'; end if; perform public.inv_give(u, mm);
    elsif kd = 'find' then -- a boss-set find, rolled here: the boss, segments and killing blow come from the game; the chance, cap, hot set, resonance and rarity are the server's
      set_ := public.inv_bset(op ->> 'wb'); if set_ is null then raise exception 'opfail:no set'; end if; seg := least(greatest(coalesce((op ->> 'seg')::int, 0), 0), 40); kill := coalesce((op ->> 'kill')::boolean, false) and seg > 0;
      if seg = 0 or s0.bn >= 6 then res := res || jsonb_build_object('got', false, 'capped', s0.bn >= 6);
      else ch := least(.85, .1 + seg * .03 + case when kill then .5 else 0 end); if coalesce((op ->> 'fin')::boolean, false) then ch := least(.95, ch * 1.5); end if;
        ch := least(.95, ch * case when set_ = public.inv_hot() then 2 else 1 end + least(10, coalesce((s0.res ->> set_)::int, 0)) * .03);
        if random() > ch then s0.res := s0.res || jsonb_build_object(set_, least(10, coalesce((s0.res ->> set_)::int, 0) + 1)); update public.inv_state set res = s0.res where uid = u; res := res || jsonb_build_object('got', false);
        else s0.res := s0.res || jsonb_build_object(set_, 0); s0.bn := s0.bn + 1; update public.inv_state set res = s0.res, bn = s0.bn where uid = u;
          select array_agg(x) into miss from unnest(array['weapon','shield','armor','reactor','bridge','engine','computer','artifact']) x where not exists (select 1 from public.inv_item where uid = u and iset = set_ and s = x and place in ('hold', 'vault'));
          sl := case when miss is not null and random() < .5 then miss[1 + floor(random() * array_length(miss, 1))::int] else (array['weapon','shield','armor','reactor','bridge','engine','computer','artifact'])[1 + floor(random() * 8)::int] end;
          rr := random(); t := case when rr < case when kill then .012 else .003 end then 8 when rr < case when kill then .06 else .023 end then 7 when rr < case when kill then .2 else .1 end then 6 when rr < case when kill then .5 else .33 end then 5 when rr < .75 then 4 else 3 end;
          id_ := public.inv_new(u, sl, t, set_, op ->> 'f', 0, jsonb_build_array(jsonb_build_object('k', 'find', 'at', extract(epoch from now())::bigint * 1000, 'by', public.xc_name(u), 'src', left(coalesce(op ->> 'src', ''), 40))), 'find');
          res := res || jsonb_build_object('got', true, 'id', id_, 's', sl, 't', t, 'set', set_); end if; end if;
    elsif kd = 'break' then -- salvage or dismantle: what comes back is worked out here
      it := public.inv_own(u, (op ->> 'id')::bigint); if it.lk or it.place <> 'hold' then raise exception 'opfail:locked or stored'; end if;
      if op ->> 'why' = 'salv' then mm := jsonb_build_object((public.inv_sm(it.s))[1] || least(6, it.t), 2 + it.t); if public.inv_boss(it.iset) then mm := mm || jsonb_build_object('echo:' || it.iset, it.t * 2); end if;
      else mm := (select coalesce(jsonb_object_agg(key, (value::int / 2)) filter (where value::int / 2 > 0), '{}'::jsonb) from jsonb_each_text(public.inv_recipe(it.s, it.t))); end if;
      perform public.inv_gone(it.id, coalesce(op ->> 'why', 'dis')); perform public.inv_give(u, mm); res := res || jsonb_build_object('got', mm);
    elsif kd = 'asc' then -- three of one boss set and rarity become one of the next (up to Exotic)
      it := public.inv_own(u, (op ->> 'keep')::bigint); a := public.inv_own(u, (op ->> 'a')::bigint); b := public.inv_own(u, (op ->> 'b')::bigint);
      if it.id = a.id or it.id = b.id or a.id = b.id or not public.inv_boss(it.iset) or a.iset is distinct from it.iset or b.iset is distinct from it.iset or a.t <> it.t or b.t <> it.t or it.t > 6 or it.lk or a.lk or b.lk or it.place <> 'hold' or a.place <> 'hold' or b.place <> 'hold' then raise exception 'opfail:cannot ascend'; end if;
      perform public.inv_gone(it.id, 'asc'); perform public.inv_gone(a.id, 'asc'); perform public.inv_gone(b.id, 'asc');
      id_ := public.inv_new(u, it.s, it.t + 1, it.iset, it.f, 0, jsonb_build_array(jsonb_build_object('k', 'find', 'at', extract(epoch from now())::bigint * 1000, 'by', public.xc_name(u), 'src', 'the Workshop (ascended)')), 'asc'); res := res || jsonb_build_object('id', id_);
    elsif kd = 'att' then -- Echoes into a missing piece
      set_ := op ->> 'set'; sl := op ->> 's'; t := (op ->> 't')::int; if not public.inv_boss(set_) or t not in (3, 4) then raise exception 'opfail:cannot attune'; end if;
      if exists (select 1 from public.inv_item where uid = u and iset = set_ and s = sl and place in ('hold', 'vault')) then raise exception 'opfail:already have it'; end if;
      perform public.inv_take(u, jsonb_build_object('echo:' || set_, case when t = 3 then 30 else 80 end));
      id_ := public.inv_new(u, sl, t, set_, op ->> 'f', 0, jsonb_build_array(jsonb_build_object('k', 'find', 'at', extract(epoch from now())::bigint * 1000, 'by', public.xc_name(u), 'src', 'the Workshop (attuned)')), 'att'); res := res || jsonb_build_object('id', id_);
    elsif kd = 'roll' then -- the daily roll, rolled here
      if s0.roll_d = current_date then raise exception 'opfail:rolled today'; end if; s0.roll_d := current_date; update public.inv_state set roll_d = current_date where uid = u;
      set_ := case when random() < .5 then public.inv_hot() else (array['bovl','bdev','bwar','bbrd','btyr','bwym','bcol','blev','bkrk','bpen','bomg'])[1 + floor(random() * 11)::int] end; rr := random();
      if rr < .1 then sl := (array['weapon','shield','armor','reactor','bridge','engine','computer','artifact'])[1 + floor(random() * 8)::int]; t := case when random() < .7 then 3 else 4 end;
        id_ := public.inv_new(u, sl, t, set_, op ->> 'f', 0, jsonb_build_array(jsonb_build_object('k', 'find', 'at', extract(epoch from now())::bigint * 1000, 'by', public.xc_name(u), 'src', 'the daily roll')), 'roll'); res := res || jsonb_build_object('kind', 'piece', 'id', id_, 's', sl, 't', t, 'set', set_);
      elsif rr < .4 then hv := (array['alloy','circuit','crystal','bio','cube','void'])[1 + floor(random() * 6)::int] || (3 + floor(random() * 3)::int); c := 4 + floor(random() * 5)::int; perform public.inv_give(u, jsonb_build_object(hv, c)); res := res || jsonb_build_object('kind', 'mats', 'k', hv, 'n', c);
      else c := 6 + floor(random() * 10)::int; perform public.inv_give(u, jsonb_build_object('echo:' || set_, c)); res := res || jsonb_build_object('kind', 'echo', 'set', set_, 'n', c); end if;
    elsif kd = 'lv' then it := public.inv_own(u, (op ->> 'id')::bigint); if it.lv >= 10 then raise exception 'opfail:maxed'; end if;
      perform public.inv_take(u, jsonb_build_object((public.inv_sm(it.s))[1] || least(it.t, 6), 1 + (it.lv + 1) / 3)); update public.inv_item set lv = lv + 1 where id = it.id;
    elsif kd = 'lock' then it := public.inv_own(u, (op ->> 'id')::bigint); update public.inv_item set lk = coalesce((op ->> 'on')::boolean, not it.lk) where id = it.id;
    elsif kd = 'place' then it := public.inv_own(u, (op ->> 'id')::bigint); if op ->> 'to' not in ('hold', 'vault') then raise exception 'opfail:bad place'; end if;
      if op ->> 'to' = 'vault' and (select count(*) from public.inv_item where uid = u and place = 'vault') >= 30 then raise exception 'opfail:vault full'; end if; update public.inv_item set place = op ->> 'to' where id = it.id;
    elsif kd = 'comb' then -- five of a tier make one of the next
      hv := op ->> 'k'; c := coalesce((op ->> 'n')::int, 0); if hv !~ '^[a-z]{2,10}[1-5]$' or c < 1 or c > 999 then raise exception 'opfail:bad combine'; end if;
      perform public.inv_take(u, jsonb_build_object(hv, 5 * c)); perform public.inv_give(u, jsonb_build_object(left(hv, -1) || (right(hv, 1)::int + 1), c));
    elsif kd = 'conv' then -- three of one material make one of another, same tier
      hv := op ->> 'k'; nm := op ->> 'to'; if hv !~ '^(alloy|circuit|crystal|bio|cube|void)[1-6]$' or nm !~ '^(alloy|circuit|crystal|bio|cube|void)$' or left(hv, -1) = nm then raise exception 'opfail:bad convert'; end if;
      perform public.inv_take(u, jsonb_build_object(hv, 3)); perform public.inv_give(u, jsonb_build_object(nm || right(hv, 1), 1));
    else raise exception 'opfail:unknown op %', kd; end if;
    out := out || jsonb_build_array(res); end loop;
  exception when raise_exception then
    if sqlerrm like 'opfail:%' then return jsonb_build_object('err', 'op', 'at', i, 'why', substr(sqlerrm, 8), 'v', public.inv_view(u)); end if; raise; end;
  update public.inv_state set ver = ver + 1, opn = opn + jsonb_array_length(p_ops) where uid = u;
  insert into public.inv_log (uid, kind, detail) values (u, 'ops', jsonb_build_object('ops', p_ops, 'res', out));
  res := jsonb_build_object('ok', true, 'res', out, 'v', public.inv_view(u)); insert into public.xc_idem (uid, k, result) values (u, 'inv:' || p_key, jsonb_build_object('ok', true, 'res', out)); return res; end $$;

-- deliveries from the Exchange (purchases, orders, trades, returns) go straight into the server inventory
create or replace function public.inv_claim() returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); r record; L jsonb := '[]'; id_ bigint; begin if u is null then return null; end if; if not exists (select 1 from public.inv_state where uid = u) then return jsonb_build_object('err', 'init'); end if;
  for r in select * from public.xc_inbox where uid = u and claimed_at is null order by id for update skip locked loop
    if r.item ->> 'kind' = 'gear' then id_ := public.inv_new(u, r.item ->> 's', least(greatest(coalesce((r.item ->> 't')::int, 1), 1), 8), r.item ->> 'set', r.item ->> 'f', coalesce((r.item ->> 'lv')::int, 0), coalesce(r.item -> 'pv', '[]'::jsonb), 'x:' || r.reason);
      L := L || jsonb_build_array(jsonb_build_object('reason', r.reason, 'kind', 'gear', 'id', id_, 'name', r.item ->> 'name'));
    elsif r.item ->> 'kind' = 'mat' and coalesce(r.item ->> 'k', '') ~ '^[a-z]{2,10}[1-8]$' then perform public.inv_give(u, jsonb_build_object(r.item ->> 'k', least(greatest(coalesce((r.item ->> 'n')::int, 0), 0), 9999)));
      L := L || jsonb_build_array(jsonb_build_object('reason', r.reason, 'kind', 'mat', 'k', r.item ->> 'k', 'n', (r.item ->> 'n')::int));
    else L := L || jsonb_build_array(jsonb_build_object('reason', r.reason, 'kind', 'note', 'name', r.item ->> 'name', 'price', r.item ->> 'price', 'cr', r.cr)); end if;
    update public.xc_inbox set claimed_at = now() where id = r.id; end loop;
  if jsonb_array_length(L) > 0 then update public.inv_state set ver = ver + 1 where uid = u; end if;
  return jsonb_build_object('ok', true, 'got', L, 'v', public.inv_view(u)); end $$;

-- listing, trading and selling into orders straight from the server inventory (the piece or materials leave it in the same step)
create or replace function public.inv_item_json(it public.inv_item, p_name text) returns jsonb language sql stable as $$
  select jsonb_build_object('kind', 'gear', 's', it.s, 't', it.t, 'set', it.iset, 'f', it.f, 'lv', it.lv, 'pv', it.pv, 'name', left(regexp_replace(coalesce(p_name, 'Gear'), '[<>]', '', 'g'), 60), 'uid', 'inv:' || it.id) $$;
create or replace function public.xc_post_inv(p_id bigint, p_mk text, p_n int, p_name text, p_price bigint, p_hours int, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); it public.inv_item; item jsonb; res jsonb; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  select result into res from public.xc_idem where uid = u and k = 'post:' || p_key; if res is not null then return res; end if;
  begin
    if p_id is not null then it := public.inv_own(u, p_id); if it.lk or it.place <> 'hold' then raise exception 'opfail:locked or stored'; end if; item := public.inv_item_json(it, p_name); perform public.inv_gone(it.id, 'listed');
    else if coalesce(p_mk, '') !~ '^[a-z]{2,10}[1-8]$' or coalesce(p_n, 0) < 1 then raise exception 'opfail:bad material'; end if; perform public.inv_take(u, jsonb_build_object(p_mk, p_n)); item := jsonb_build_object('kind', 'mat', 'k', p_mk, 'n', p_n, 'name', left(regexp_replace(coalesce(p_name, p_mk), '[<>]', '', 'g'), 60)); end if;
    res := public.xc_post(item, p_price, p_hours, p_key); if res ? 'err' then raise exception 'xcfail:%', res::text; end if;
  exception when raise_exception then if sqlerrm like 'opfail:%' then return jsonb_build_object('err', 'item', 'why', substr(sqlerrm, 8)); elsif sqlerrm like 'xcfail:%' then return substr(sqlerrm, 8)::jsonb; end if; raise; end;
  update public.inv_state set ver = ver + 1 where uid = u; return res || jsonb_build_object('v', public.inv_view(u)); end $$;
create or replace function public.xc_tr_put_inv(p_trade bigint, p_id bigint, p_mk text, p_n int, p_name text, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); it public.inv_item; item jsonb; res jsonb; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  select result into res from public.xc_idem where uid = u and k = 'tput:' || p_key; if res is not null then return res || jsonb_build_object('v', public.inv_view(u)); end if;
  begin
    if p_id is not null then it := public.inv_own(u, p_id); if it.lk or it.place <> 'hold' then raise exception 'opfail:locked or stored'; end if; item := public.inv_item_json(it, p_name); perform public.inv_gone(it.id, 'trade');
    else if coalesce(p_mk, '') !~ '^[a-z]{2,10}[1-8]$' or coalesce(p_n, 0) < 1 then raise exception 'opfail:bad material'; end if; perform public.inv_take(u, jsonb_build_object(p_mk, p_n)); item := jsonb_build_object('kind', 'mat', 'k', p_mk, 'n', p_n, 'name', left(regexp_replace(coalesce(p_name, p_mk), '[<>]', '', 'g'), 60)); end if;
    res := public.xc_tr_put(p_trade, item, p_key); if res ? 'err' then raise exception 'xcfail:%', res::text; end if;
  exception when raise_exception then if sqlerrm like 'opfail:%' then return jsonb_build_object('err', 'item', 'why', substr(sqlerrm, 8)); elsif sqlerrm like 'xcfail:%' then return substr(sqlerrm, 8)::jsonb; end if; raise; end;
  update public.inv_state set ver = ver + 1 where uid = u; return res || jsonb_build_object('v', public.inv_view(u)); end $$;
create or replace function public.xc_ord_sell_inv(p_order bigint, p_n int, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); mk text; res jsonb; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  select result into res from public.xc_idem where uid = u and k = 'osell:' || p_key; if res is not null then return res; end if;
  select mkey into mk from public.xc_order where id = p_order; if mk is null then return jsonb_build_object('err', 'gone'); end if;
  begin perform public.inv_take(u, jsonb_build_object(mk, p_n)); res := public.xc_ord_sell(p_order, p_n, p_key); if res ? 'err' then raise exception 'xcfail:%', res::text; end if;
  exception when raise_exception then if sqlerrm like 'opfail:%' then return jsonb_build_object('err', 'qty', 'why', substr(sqlerrm, 8)); elsif sqlerrm like 'xcfail:%' then return substr(sqlerrm, 8)::jsonb; end if; raise; end;
  update public.inv_state set ver = ver + 1 where uid = u; return res || jsonb_build_object('v', public.inv_view(u)); end $$;

revoke all on function public.inv_view(uuid), public.inv_give(uuid, jsonb), public.inv_take(uuid, jsonb), public.inv_new(uuid, text, int, text, text, int, jsonb, text), public.inv_own(uuid, bigint), public.inv_gone(bigint, text), public.inv_item_json(public.inv_item, text) from public, anon, authenticated;
grant execute on function public.inv_init(jsonb, jsonb), public.inv_get(), public.inv_ops(jsonb, text), public.inv_claim(), public.xc_post_inv(bigint, text, int, text, bigint, int, text), public.xc_tr_put_inv(bigint, bigint, text, int, text, text), public.xc_ord_sell_inv(bigint, int, text) to authenticated;
revoke execute on function public.inv_init(jsonb, jsonb), public.inv_get(), public.inv_ops(jsonb, text), public.inv_claim(), public.xc_post_inv(bigint, text, int, text, bigint, int, text), public.xc_tr_put_inv(bigint, bigint, text, int, text, text), public.xc_ord_sell_inv(bigint, int, text) from public, anon;
