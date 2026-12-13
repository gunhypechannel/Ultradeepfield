-- cos_v1: THE INFINITE ARMORY, part one (Void Exchange 3.0). Server-authoritative cosmetics.
-- Every cosmetic is one real row here with a serial number and provenance. Loot finds are rolled here (chance, cooldown per source, daily cap).
-- Listing a cosmetic puts it in escrow; whoever the Exchange hands it to next (buyer, or the seller on cancel or expiry) becomes the owner,
-- through one trigger on the Exchange inbox, so every existing sale path moves ownership the same way.
-- Only cosmetics whose preview ships in the game (cos_def.pv_ok) can be listed: no listing without a preview.
create table if not exists public.cos_def (def text primary key, slot text not null, rar int not null check (rar between 1 and 8), name text not null, pv_ok boolean not null default true, minted int not null default 0, tradable boolean not null default true);
create table if not exists public.cos_item (id bigint generated always as identity primary key, uid uuid not null, def text not null references public.cos_def (def), serial int not null, var int not null default 0,
  lv int not null default 0, xp bigint not null default 0, pv jsonb not null default '[]', status text not null default 'owned', list_id bigint, bound boolean not null default false, src text, at timestamptz not null default now());
create index if not exists cos_item_uid on public.cos_item (uid, status);
create table if not exists public.cos_equip (uid uuid not null, slot text not null, cid bigint, at timestamptz not null default now(), primary key (uid, slot));
create table if not exists public.cos_state (uid uuid primary key, day date, finds int not null default 0, rolls int not null default 0, last jsonb not null default '{}');
alter table public.cos_def enable row level security; alter table public.cos_item enable row level security; alter table public.cos_equip enable row level security; alter table public.cos_state enable row level security;

insert into public.cos_def (def, slot, rar, name) values
  ('th_celestial', 'thruster', 6, 'Celestial Chain'), ('th_omega', 'thruster', 7, 'Omega Singularity'), ('th_crimson', 'thruster', 5, 'Crimson Resurrection'),
  ('th_abyssal', 'thruster', 4, 'Abyssal Current'), ('th_voidfire', 'thruster', 5, 'Voidfire'), ('th_phoenix', 'thruster', 6, 'Stellar Phoenix'),
  ('th_quantum', 'thruster', 5, 'Quantum Fracture'), ('th_ghost', 'thruster', 4, 'Ghostwake'), ('th_firstborn', 'thruster', 7, 'Firstborn Astral'), ('th_mimic', 'thruster', 6, 'Mimic Adaptive')
on conflict (def) do update set slot = excluded.slot, rar = excluded.rar, name = excluded.name;

-- loot sources: chance of a find, cooldown in hours, and the weighted pool
create or replace function public.cos_pool(p_src text) returns jsonb language sql immutable as $$
  select case p_src
    when 'omega' then '{"p":1.0,"cd":20,"pool":[["th_omega",80],["th_firstborn",20]]}'
    when 'titan' then '{"p":0.35,"cd":6,"pool":[["th_celestial",45],["th_phoenix",35],["th_firstborn",5],["th_voidfire",15]]}'
    when 'sb' then '{"p":0.3,"cd":4,"pool":[["th_crimson",45],["th_phoenix",25],["th_voidfire",30]]}'
    when 'wb' then '{"p":0.2,"cd":3,"pool":[["th_voidfire",40],["th_crimson",30],["th_abyssal",30]]}'
    when 'cube' then '{"p":0.15,"cd":2,"pool":[["th_quantum",55],["th_mimic",25],["th_omega",3],["th_ghost",17]]}'
    when 'monster' then '{"p":0.1,"cd":2,"pool":[["th_abyssal",55],["th_ghost",45]]}'
    else null end::jsonb $$;

create or replace function public.cos_json(c public.cos_item) returns jsonb language sql stable set search_path to 'public' as $$
  select jsonb_build_object('id', c.id, 'def', c.def, 'serial', c.serial, 'var', c.var, 'lv', c.lv, 'xp', c.xp, 'pv', c.pv, 'status', c.status, 'bound', c.bound, 'src', c.src, 'at', c.at,
    'slot', d.slot, 'rar', d.rar, 'name', d.name, 'minted', d.minted) from public.cos_def d where d.def = c.def $$;

create or replace function public.cos_view(u uuid) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('items', coalesce((select jsonb_agg(public.cos_json(c) order by c.id) from public.cos_item c where c.uid = u), '[]'::jsonb),
    'eq', coalesce((select jsonb_object_agg(slot, cid) from public.cos_equip where uid = u and cid is not null), '{}'::jsonb),
    'day', (select jsonb_build_object('finds', finds, 'rolls', rolls) from public.cos_state where uid = u and day = (now() at time zone 'utc')::date)) $$;

create or replace function public.cos_mine() returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); begin if u is null then return jsonb_build_object('err', 'auth'); end if; perform public.xc_sweep(); return public.cos_view(u); end $$;

-- another commander's equipped cosmetics (for drawing their fleet)
create or replace function public.cos_look(p_uid uuid) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select coalesce(jsonb_object_agg(e.slot, jsonb_build_object('def', c.def, 'serial', c.serial, 'lv', c.lv)), '{}'::jsonb) from public.cos_equip e join public.cos_item c on c.id = e.cid and c.uid = e.uid and c.status = 'owned' where e.uid = p_uid $$;

create or replace function public.cos_equip(p_slot text, p_cid bigint) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); c public.cos_item; sl text; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  if coalesce(p_slot, '') !~ '^[a-z]{3,12}$' then return jsonb_build_object('err', 'slot'); end if;
  if p_cid is null then update public.cos_equip set cid = null, at = now() where uid = u and slot = p_slot; return jsonb_build_object('ok', true, 'v', public.cos_view(u)); end if;
  select * into c from public.cos_item where id = p_cid and uid = u; if not found or c.status <> 'owned' then return jsonb_build_object('err', 'own'); end if;
  select slot into sl from public.cos_def where def = c.def; if sl <> p_slot then return jsonb_build_object('err', 'slot'); end if;
  insert into public.cos_equip (uid, slot, cid) values (u, p_slot, p_cid) on conflict (uid, slot) do update set cid = excluded.cid, at = now();
  return jsonb_build_object('ok', true, 'v', public.cos_view(u)); end $$;

-- a loot find: the game reports the kill, the server decides (chance, per-source cooldown, 3 finds and 40 rolls a UTC day) and mints the serial
create or replace function public.cos_roll(p_src text, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); P jsonb := public.cos_pool(p_src); st public.cos_state; d date := (now() at time zone 'utc')::date; lastt timestamptz; tot int := 0; r numeric; x jsonb; pick text; sn int; id_ bigint; prev jsonb; c public.cos_item; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if P is null then return jsonb_build_object('err', 'src'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'cos:' || p_key; if prev is not null then return prev; end if;
  insert into public.cos_state (uid, day) values (u, d) on conflict (uid) do nothing;
  select * into st from public.cos_state where uid = u for update;
  if st.day is distinct from d then update public.cos_state set day = d, finds = 0, rolls = 0 where uid = u; st.finds := 0; st.rolls := 0; end if;
  if st.rolls >= 40 then return jsonb_build_object('none', true, 'why', 'rolls'); end if;
  update public.cos_state set rolls = rolls + 1 where uid = u;
  lastt := nullif(st.last ->> p_src, '')::timestamptz;
  if lastt is not null and lastt > now() - make_interval(hours => (P ->> 'cd')::int) then prev := jsonb_build_object('none', true, 'why', 'cool', 'next', lastt + make_interval(hours => (P ->> 'cd')::int));
  elsif st.finds >= 3 then prev := jsonb_build_object('none', true, 'why', 'cap');
  elsif random() >= (P ->> 'p')::numeric then prev := jsonb_build_object('none', true, 'why', 'luck');
  else
    for x in select value from jsonb_array_elements(P -> 'pool') loop tot := tot + (x ->> 1)::int; end loop;
    r := random() * tot;
    for x in select value from jsonb_array_elements(P -> 'pool') loop r := r - (x ->> 1)::int; if r < 0 then pick := x ->> 0; exit; end if; end loop;
    pick := coalesce(pick, P -> 'pool' -> 0 ->> 0);
    update public.cos_def set minted = minted + 1 where def = pick returning minted into sn;
    insert into public.cos_item (uid, def, serial, pv, src) values (u, pick, sn, jsonb_build_array(jsonb_build_object('k', 'found', 'src', p_src, 'at', (extract(epoch from now()) * 1000)::bigint, 'to', public.xc_name(u))), p_src) returning * into c;
    update public.cos_state set finds = finds + 1, last = last || jsonb_build_object(p_src, now()) where uid = u;
    perform public.xc_announce(left((select name from public.cos_def where def = pick), 40) || ' #' || sn, p_src, (select rar from public.cos_def where def = pick));
    prev := jsonb_build_object('ok', true, 'got', public.cos_json(c)); end if;
  insert into public.xc_idem (uid, k, result) values (u, 'cos:' || p_key, prev);
  return prev || jsonb_build_object('v', public.cos_view(u)); end $$;

-- listing on the Exchange: the cosmetic goes into escrow (unequipped), the listing carries its def, serial and provenance
create or replace function public.xc_post_cos(p_cid bigint, p_price bigint, p_hours int, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); c public.cos_item; d public.cos_def; n int; id_ bigint; prev jsonb; it jsonb; nm text; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'cpost:' || p_key; if prev is not null then return prev; end if;
  perform public.xc_sweep(); perform public.xc_w(u);
  if p_hours not in (24, 72, 168) then return jsonb_build_object('err', 'hours'); end if;
  if p_price < public.xc_c('price_min') or p_price > public.xc_c('price_max') then return jsonb_build_object('err', 'price'); end if;
  select * into c from public.cos_item where id = p_cid and uid = u for update; if not found or c.status <> 'owned' then return jsonb_build_object('err', 'own'); end if;
  if c.bound then return jsonb_build_object('err', 'bound'); end if;
  select * into d from public.cos_def where def = c.def; if not d.tradable then return jsonb_build_object('err', 'bound'); end if;
  if not d.pv_ok then return jsonb_build_object('err', 'preview'); end if;
  select count(*) into n from public.xc_list where seller = u and status = 'open'; if n >= public.xc_slots(u) then return jsonb_build_object('err', 'slots'); end if;
  select count(*) into n from public.xc_log where uid = u and kind = 'post' and at > now() - interval '1 hour'; if n >= public.xc_c('post_hour') then return jsonb_build_object('err', 'rate'); end if;
  nm := d.name || ' #' || c.serial;
  it := jsonb_build_object('kind', 'cos', 'cid', c.id, 'def', c.def, 'slot', d.slot, 'serial', c.serial, 'minted', d.minted, 'lv', c.lv, 'pv', c.pv, 'name', nm, 't', d.rar, 'uid', 'cos:' || c.id);
  update public.cos_equip set cid = null, at = now() where uid = u and cid = c.id;
  insert into public.xc_list (seller, item, cat, rar, slot, qty, name, price, expires_at, item_key) values (u, it, 'cos', d.rar, d.slot, 1, nm, p_price, now() + make_interval(hours => p_hours), 'cos:' || c.id) returning id into id_;
  update public.cos_item set status = 'escrow', list_id = id_ where id = c.id;
  insert into public.xc_log (kind, uid, list_id, cr, detail) values ('post', u, id_, p_price, jsonb_build_object('name', nm, 'cos', c.id));
  prev := jsonb_build_object('ok', true, 'id', id_); insert into public.xc_idem (uid, k, result) values (u, 'cpost:' || p_key, prev);
  return prev || jsonb_build_object('v', public.cos_view(u));
exception when unique_violation then return jsonb_build_object('err', 'dupe'); end $$;

-- whoever the Exchange delivers an escrowed cosmetic to becomes its owner (buyer on a sale; seller on cancel or expiry)
create or replace function public.cos_inbox_move() returns trigger language plpgsql security definer set search_path to 'public' as $$
declare c public.cos_item; begin
  if new.item is null or new.item ->> 'kind' <> 'cos' then return new; end if;
  select * into c from public.cos_item where id = nullif(new.item ->> 'cid', '')::bigint and status = 'escrow' for update;
  if not found then new.item := jsonb_build_object('name', new.item ->> 'name', 'note', 'cos-missing'); return new; end if;
  update public.cos_item set uid = new.uid, status = 'owned', list_id = null,
    pv = case when new.reason = 'bought' then pv || jsonb_build_array(jsonb_build_object('k', 'trade', 'at', (extract(epoch from now()) * 1000)::bigint, 'from', public.xc_name(c.uid), 'to', public.xc_name(new.uid),
      'cr', (select price from public.xc_list where id = c.list_id))) else pv end where id = c.id;
  return new; end $$;
create or replace trigger cos_inbox_move before insert on public.xc_inbox for each row execute function public.cos_inbox_move();

revoke all on function public.cos_pool(text), public.cos_json(public.cos_item), public.cos_view(uuid), public.cos_inbox_move() from public, anon, authenticated;
grant execute on function public.cos_mine(), public.cos_look(uuid), public.cos_equip(text, bigint), public.cos_roll(text, text), public.xc_post_cos(bigint, bigint, int, text) to authenticated;
revoke execute on function public.cos_mine(), public.cos_look(uuid), public.cos_equip(text, bigint), public.cos_roll(text, text), public.xc_post_cos(bigint, bigint, int, text) from public, anon;
