-- ec_v1 (v1305) THE LOOT ECONOMY (owner approved: "so rare loot means something and display loot stays cheap"). Safe to run again.
--  1. Each source finds its own tier (inv_tier, inv_mch, inv_ops 'find', cos_sig, dep_clear2):
--     pirates and patrols (kind f): Common to Rare set pieces; their signature roll gives a Locker banner or frame (Uncommon) instead of a colour
--     monsters (kinds h, s, g, i): Rare and Epic set pieces
--     the Pyramid Depths: Legendary and Mythic pieces (unchanged tiers); half of the Legendary+ pieces that are not Signatures come from a monster set,
--       marked Depth-forged (inv_item.df), which only the Depths make
--     Cubes (xcube), world bosses (b* sets) and Titans (kind t): Legendary to Celestial; their find chance is halved so their Mythic, Exotic and
--       Celestial finds per fight stay what they were
--  2. Price bands at listing (ec_band): display-only cosmetics have a low ceiling, hull effects (thrusters, colours, firing effects, arrivals,
--     auras, trails, skins, escorts) and set pieces a high floor (xc_post, xc_post_cos, xc_auc_post, xc_post_bundle)
--  3. Fusion (ec_fuse): five spare display cosmetics of one rarity become one random display cosmetic of the next rarity (earn-only, no cost)
--  4. Trade once: a Mythic, Exotic or Celestial piece is bound to its owner after one Exchange sale or trade (inv_item.tb, cos_item.tb).
--     Pieces that exist today start unbound.
--  5. The Exchange fee grows with rarity (ec_fee_add: Epic +1, Legendary +2, Mythic +3, Exotic +4, Celestial +5 points; materials unchanged)
-- The weekly hunt is in ec_v2.sql.

alter table public.inv_item add column if not exists df boolean not null default false;
alter table public.inv_item add column if not exists tb boolean not null default false;
alter table public.cos_item add column if not exists tb boolean not null default false;

-- a helper for this file only: replace text that must occur exactly once in a live function, unless the mark is already there
create or replace function pg_temp.ec_rep(p_fn text, p_a text, p_b text, p_mark text) returns void language plpgsql as $f$
declare d text; n int; begin
  select count(*) into n from pg_proc p join pg_namespace s on s.oid = p.pronamespace where s.nspname = 'public' and p.proname = p_fn;
  if n <> 1 then raise exception '% has % definitions', p_fn, n; end if;
  select pg_get_functiondef(p.oid) into d from pg_proc p join pg_namespace s on s.oid = p.pronamespace where s.nspname = 'public' and p.proname = p_fn;
  if position(p_mark in d) > 0 then raise notice '% already patched (%)', p_fn, left(p_mark, 40); return; end if;
  n := (length(d) - length(replace(d, p_a, ''))) / length(p_a); if n <> 1 then raise exception '%: text found % times: %', p_fn, n, left(p_a, 80); end if;
  execute replace(d, p_a, p_b); end $f$;

-- ---------- price bands and fees ----------
create or replace function public.ec_disp(p_slot text) returns boolean language sql immutable as $f$
  select coalesce(p_slot, '') in ('lk_banner', 'lk_frame', 'lk_wheel', 'lk_clip', 'lk_adv', 'tl_banner', 'tl_frame') $f$;
-- band for a listing: k show (display-only cosmetic: ceiling by rarity), hull (hull effect or set piece: floor by rarity), '' (the usual limits)
create or replace function public.ec_band(p_cat text, p_slot text, p_rar int, p_set text) returns jsonb language sql stable security definer set search_path to 'public' as $f$
  select case c when 'show' then jsonb_build_object('k', 'show', 'lo', public.xc_c('price_min'), 'hi', (array[200, 400, 800, 1500, 3000, 6000, 12000, 25000])[r])
    when 'hull' then jsonb_build_object('k', 'hull', 'lo', (array[20, 50, 150, 500, 1500, 5000, 15000, 40000])[r], 'hi', public.xc_c('price_max'))
    else jsonb_build_object('k', '', 'lo', public.xc_c('price_min'), 'hi', public.xc_c('price_max')) end
  from (select least(greatest(coalesce(p_rar, 1), 1), 8) r, case when p_cat = 'cos' and public.ec_disp(p_slot) then 'show' when p_cat = 'cos' then 'hull'
    when coalesce(p_cat, '') like 'gear%' and coalesce(p_set, '') <> '' then 'hull' else '' end c) z $f$;
create or replace function public.ec_ok(p_cat text, p_slot text, p_rar int, p_set text, p_price bigint) returns boolean language sql stable security definer set search_path to 'public' as $f$
  select p_price between (b ->> 'lo')::bigint and (b ->> 'hi')::bigint from (select public.ec_band(p_cat, p_slot, p_rar, p_set) b) z $f$;
create or replace function public.ec_fee_add(p_rar int, p_cat text) returns numeric language sql immutable as $f$
  select case when coalesce(p_cat, '') = 'mat' then 0 else (array[0, 0, 0, 1, 2, 3, 4, 5])[least(greatest(coalesce(p_rar, 1), 1), 8)] end::numeric $f$;
revoke all on function public.ec_band(text, text, int, text), public.ec_ok(text, text, int, text, bigint), public.ec_fee_add(int, text), public.ec_disp(text) from public, anon, authenticated;

select pg_temp.ec_rep('xc_post', $$nm := left(coalesce(p_item ->> 'name', 'Item'), 60);$$,
  $$if kind_ = 'gear' and not public.ec_ok('gear', p_item ->> 's', rar, p_item ->> 'set', p_price) then return jsonb_build_object('err', 'band', 'band', public.ec_band('gear', p_item ->> 's', rar, p_item ->> 'set')); end if;
  nm := left(coalesce(p_item ->> 'name', 'Item'), 60);$$, 'public.ec_ok(');
select pg_temp.ec_rep('xc_post_cos', $$if not d.pv_ok then return jsonb_build_object('err', 'preview'); end if;$$,
  $$if not d.pv_ok then return jsonb_build_object('err', 'preview'); end if;
  if not public.ec_ok('cos', d.slot, d.rar, null, p_price) then return jsonb_build_object('err', 'band', 'band', public.ec_band('cos', d.slot, d.rar, null)); end if;$$, 'public.ec_ok(');
select pg_temp.ec_rep('xc_post_cos', $$if c.bound then return$$, $$if c.bound or c.tb then return$$, 'c.bound or c.tb');
select pg_temp.ec_rep('xc_auc_post', $$if coalesce(p_item ->> 'bind', '') <> '' then return jsonb_build_object('err', 'bound'); end if;$$,
  $$if coalesce(p_item ->> 'bind', '') <> '' then return jsonb_build_object('err', 'bound'); end if;
  if not public.ec_ok('gear', p_item ->> 's', rar, p_item ->> 'set', p_start) then return jsonb_build_object('err', 'band', 'band', public.ec_band('gear', p_item ->> 's', rar, p_item ->> 'set')); end if;$$, 'public.ec_ok(');
select pg_temp.ec_rep('xc_post_bundle', $$if st = '' then return jsonb_build_object('err', 'set'); end if;$$,
  $$if st = '' then return jsonb_build_object('err', 'set'); end if;
  if p_price < (select coalesce(sum((public.ec_band('gear', x ->> 's', (x ->> 't')::int, st) ->> 'lo')::bigint), 0) from jsonb_array_elements(p_items) x) then
    return jsonb_build_object('err', 'band', 'band', jsonb_build_object('k', 'hull', 'lo', (select coalesce(sum((public.ec_band('gear', x ->> 's', (x ->> 't')::int, st) ->> 'lo')::bigint), 0) from jsonb_array_elements(p_items) x), 'hi', public.xc_c('price_max'))); end if;$$, 'public.ec_band(');
select pg_temp.ec_rep('xc_buy', $$ceil(l.price * public.xc_fee(l.seller) / 100.0)$$, $$ceil(l.price * (public.xc_fee(l.seller) + public.ec_fee_add(l.rar, l.cat)) / 100.0)$$, 'ec_fee_add(');
select pg_temp.ec_rep('xc_fill', $$ceil(l.price * public.xc_c('fee_pct') / 100.0)$$, $$ceil(l.price * (public.xc_c('fee_pct') + public.ec_fee_add(l.rar, l.cat)) / 100.0)$$, 'ec_fee_add(');
select pg_temp.ec_rep('xc_auc_sweep', $$ceil(r.bid * public.xc_c('fee_pct') / 100.0)$$, $$ceil(r.bid * (public.xc_c('fee_pct') + public.ec_fee_add(r.rar, r.cat)) / 100.0)$$, 'ec_fee_add(');

-- ---------- trade once: Mythic and above bind after one sale or trade ----------
create or replace function public.ec_inbox_bind() returns trigger language plpgsql security definer set search_path to 'public' as $f$
begin
  if new.item is null or coalesce(new.reason, '') not in ('bought', 'order', 'trade', 'won', 'commission') then return new; end if;
  if new.item ->> 'kind' = 'gear' and coalesce(new.item ->> 't', '') ~ '^\d$' and (new.item ->> 't')::int >= 6 then new.item := new.item || jsonb_build_object('bind', 'sold');
  elsif new.item ->> 'kind' = 'bundle' and jsonb_typeof(new.item -> 'items') = 'array' then
    new.item := jsonb_set(new.item, '{items}', (select coalesce(jsonb_agg(case when coalesce(x ->> 't', '') ~ '^\d$' and (x ->> 't')::int >= 6 then x || jsonb_build_object('bind', 'sold') else x end), '[]'::jsonb) from jsonb_array_elements(new.item -> 'items') x)); end if;
  return new; end $f$;
create or replace trigger ec_inbox_bind before insert on public.xc_inbox for each row execute function public.ec_inbox_bind();
revoke all on function public.ec_inbox_bind() from public, anon, authenticated;
-- the claimed piece keeps the bind and, when it came from a Depth-forged piece, the mark
select pg_temp.ec_rep('inv_claim', $$update public.inv_item set lt = public.inv_lt(r.item) where id = id_;$$,
  $$update public.inv_item set lt = public.inv_lt(r.item), tb = coalesce(r.item ->> 'bind', '') = 'sold',
        df = coalesce(r.item ->> 'df', '') in ('1', 'true') and coalesce(r.item ->> 'uid', '') ~ '^inv:\d{1,15}$' and exists (select 1 from public.inv_item o where o.id = substr(r.item ->> 'uid', 5)::bigint and o.df) where id = id_;$$, 'tb = coalesce(');
-- an ascended piece keeps a bind any of its three had, and the Depth-forged mark if all three had it
select pg_temp.ec_rep('inv_ops', $$'src', 'the Workshop (ascended)')), 'asc'); res := res || jsonb_build_object('id', id_);$$,
  $$'src', 'the Workshop (ascended)')), 'asc'); update public.inv_item set tb = (it.tb or a.tb or b.tb), df = (it.df and a.df and b.df) where id = id_; res := res || jsonb_build_object('id', id_);$$, 'it.tb or a.tb');
select pg_temp.ec_rep('inv_view', $$|| coalesce(lt, '{}'::jsonb) order by id)$$,
  $$|| coalesce(lt, '{}'::jsonb) || case when tb then '{"bind":"sold"}'::jsonb else '{}'::jsonb end || case when df then '{"df":1}'::jsonb else '{}'::jsonb end order by id)$$, '"bind":"sold"');
select pg_temp.ec_rep('inv_item_json', $$|| coalesce(it.lt, '{}'::jsonb)$$,
  $$|| coalesce(it.lt, '{}'::jsonb) || case when it.tb then '{"bind":"sold"}'::jsonb else '{}'::jsonb end || case when it.df then '{"df":1}'::jsonb else '{}'::jsonb end$$, '"bind":"sold"');
select pg_temp.ec_rep('cos_inbox_move', $$update public.cos_item set uid = new.uid, status = 'owned', list_id = null,$$,
  $$update public.cos_item set uid = new.uid, status = 'owned', list_id = null, tb = tb or (new.reason in ('bought', 'order', 'won', 'trade') and coalesce((select d.rar from public.cos_def d where d.def = c.def), 0) >= 6),$$, 'tb = tb or');
select pg_temp.ec_rep('cos_gift', $$if c.bound then return$$, $$if c.bound or c.tb then return$$, 'c.bound or c.tb');
select pg_temp.ec_rep('cos_gift', $$update public.cos_item set uid = p_to, pv = pv ||$$,
  $$update public.cos_item set uid = p_to, tb = tb or coalesce((select d.rar from public.cos_def d where d.def = c.def), 0) >= 6, pv = pv ||$$, 'tb = tb or');
select pg_temp.ec_rep('cos_json', $$'bound', c.bound,$$, $$'bound', c.bound or c.tb, 'tb', c.tb,$$, $$'tb', c.tb$$);

-- ---------- each source finds its own tier ----------
-- Titans halved (22% a win -> 11%, Pantheon trial 6% -> 3%); the rest as ss_v1
create or replace function public.inv_mch(p_src text, p_kill boolean, p_el boolean, p_pt boolean) returns numeric language sql stable set search_path to 'public' as $f$
  select case k when 'h' then case when p_el then .12 else .05 end when 't' then case when p_pt then .03 else .11 end when 's' then case when p_kill then .25 else .05 end when 'f' then .03
    when 'g' then case when p_kill then .22 else .06 end when 'i' then case when p_kill then .06 else .02 end end
  from (select (select m.kind from public.inv_mset m where m.src = p_src) k) x $f$;
revoke all on function public.inv_mch(text, boolean, boolean, boolean) from public, anon, authenticated;
-- the rarity by source:
--   world bosses (b*), Titans (t), Cubes (xcube): kill Celestial .4%, Exotic 2%, Mythic 7.6%, Legendary 90%; damage only .1%, .7%, 3.2%, 96%
--   pirates and patrols (f): Rare 30%, Uncommon 40%, Common 30%
--   monsters (h, s, g, i and anything else): kill Epic 50%, Rare 50%; damage only Epic 40%, Rare 60%
create or replace function public.inv_tier(p_kill boolean, p_set text) returns int language plpgsql volatile set search_path to 'public' as $f$
declare r numeric := random(); t int; k text; begin
  select m.kind into k from public.inv_mset m where m.iset = p_set and m.iset not like 'b%' limit 1;
  if coalesce(p_set, '') like 'b%' or k = 't' or p_set = 'xcube' then
    t := case when r < case when p_kill then .004 else .001 end then 8 when r < case when p_kill then .024 else .008 end then 7 when r < case when p_kill then .1 else .04 end then 6 else 5 end;
  elsif k = 'f' then t := case when r < .3 then 3 when r < .7 then 2 else 1 end;
  else t := case when r < case when p_kill then .5 else .4 end then 4 else 3 end; end if;
  return t; end $f$;
revoke all on function public.inv_tier(boolean, text) from public, anon, authenticated;
-- world bosses: the find chance is halved too (every piece is Legendary or better now)
select pg_temp.ec_rep('inv_ops', $$least(.85, .1 + seg * .03 + case when kill then .5 else 0 end)); if coalesce((op ->> 'fin')::boolean, false)$$,
  $$least(.85, .1 + seg * .03 + case when kill then .5 else 0 end) * .5); if coalesce((op ->> 'fin')::boolean, false)$$, 'case when kill then .5 else 0 end) * .5');
-- pirates and patrols: their signature roll is a Locker banner or frame of Rare or lower (2%), no longer a weapon colour; Cubes keep theirs
select pg_temp.ec_rep('cos_sig', $$when 'f' then .005$$, $$when 'f' then case when set_ = 'xcube' then .005 else .02 end$$, $$set_ = 'xcube' then .005$$);
select pg_temp.ec_rep('cos_sig', $$pick := 'wc_' || set_;$$,
  $$pick := case when kd = 'f' and set_ <> 'xcube' then (select d.def from public.cos_def d where d.slot in ('lk_banner', 'lk_frame') and d.rar <= 3 and d.pv_ok order by random() limit 1) else 'wc_' || set_ end;$$, $$d.slot in ('lk_banner', 'lk_frame')$$);
-- the Depths: a monster set for half of the Legendary+ pieces that are not Signatures, marked Depth-forged
create or replace function public.ec_deep_set() returns text language sql volatile set search_path to 'public' as $f$
  select iset from (select distinct iset from public.inv_mset where kind in ('h', 's', 'g', 'i') and iset not like 'b%') z order by random() limit 1 $f$;
revoke all on function public.ec_deep_set() from public, anon, authenticated;
select pg_temp.ec_rep('dep_clear2', $$dry_step int := 1; begin$$, $$dry_step int := 1; ms_ text := 'vkp'; begin$$, $$ms_ text := 'vkp'$$);
select pg_temp.ec_rep('dep_clear2', $$id_ := public.inv_new(u, sl, t, 'vkp', f_, 0,$$,
  $$if sg is null and t >= 5 and random() < .5 then ms_ := coalesce(public.ec_deep_set(), 'vkp'); end if;
    id_ := public.inv_new(u, sl, t, ms_, f_, 0,$$, 'ec_deep_set()');
select pg_temp.ec_rep('dep_clear2', $$' of the Depths' end)), 'depths');$$,
  $$' of the Depths' end)), 'depths'); if ms_ <> 'vkp' then update public.inv_item set df = true where id = id_; end if;$$, 'set df = true');
select pg_temp.ec_rep('dep_clear2', $$got := got || jsonb_build_object('id', id_, 't', t, 's', sl, 'sg', sg);$$,
  $$got := got || jsonb_build_object('id', id_, 't', t, 's', sl, 'sg', sg, 'set', ms_, 'df', ms_ <> 'vkp');$$, $$'df', ms_ <> 'vkp'$$);

-- ---------- fusion: five spare display cosmetics of one rarity -> one random display cosmetic of the next rarity ----------
-- spare = you keep at least one copy of every look you fuse; not bound, not equipped, not listed; 10 fusions a UTC day; no cost (earn-only).
create or replace function public.ec_fuse(p_ids bigint[], p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare u uuid := auth.uid(); prev jsonb; n int; r0 int; r1 int; nx int; anytb boolean; pick text; sn int; c public.cos_item; fsrc jsonb; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'fuse:' || p_key; if prev is not null then return prev || jsonb_build_object('v', public.cos_view(u)); end if;
  if public.xc_banned(u) then return jsonb_build_object('err', 'frozen'); end if;
  if p_ids is null or coalesce(array_length(p_ids, 1), 0) <> 5 or (select count(distinct v) from unnest(p_ids) v) <> 5 then return jsonb_build_object('err', 'count'); end if;
  perform 1 from public.cos_item where uid = u and id = any (p_ids) for update;
  select count(*), min(d.rar), max(d.rar), bool_or(c0.tb) into n, r0, r1, anytb from public.cos_item c0 join public.cos_def d on d.def = c0.def
    where c0.uid = u and c0.id = any (p_ids) and c0.status = 'owned' and not c0.bound and public.ec_disp(d.slot);
  if n <> 5 then return jsonb_build_object('err', 'item'); end if;
  if r0 <> r1 then return jsonb_build_object('err', 'rarity'); end if;
  if exists (select 1 from public.cos_equip where uid = u and cid = any (p_ids)) then return jsonb_build_object('err', 'equipped'); end if;
  if exists (select 1 from (select c1.def, count(*) k from public.cos_item c1 where c1.id = any (p_ids) group by c1.def) f
      where (select count(*) from public.cos_item o where o.uid = u and o.def = f.def and o.status in ('owned', 'escrow')) <= f.k) then return jsonb_build_object('err', 'last'); end if;
  if (select count(*) from public.cos_item where uid = u and src = 'fuse' and at >= date_trunc('day', now() at time zone 'utc') at time zone 'utc') >= 10 then return jsonb_build_object('err', 'cap'); end if;
  select min(d.rar) into nx from public.cos_def d where d.slot in ('lk_banner', 'lk_frame', 'lk_wheel', 'lk_clip', 'lk_adv') and d.rar > r0 and d.pv_ok and d.tradable;
  if nx is null then return jsonb_build_object('err', 'top'); end if;
  select d.def into pick from public.cos_def d where d.slot in ('lk_banner', 'lk_frame', 'lk_wheel', 'lk_clip', 'lk_adv') and d.rar = nx and d.pv_ok and d.tradable order by random() limit 1;
  update public.cos_def set minted = minted + 1 where def = pick returning minted into sn;
  select jsonb_agg(c1.def || ' #' || c1.serial) into fsrc from public.cos_item c1 where c1.id = any (p_ids);
  update public.cos_item set status = 'fused' where id = any (p_ids) and uid = u;
  insert into public.cos_item (uid, def, serial, pv, src, tb) values (u, pick, sn, jsonb_build_array(jsonb_build_object('k', 'found', 'src', 'fuse', 'at', (extract(epoch from now()) * 1000)::bigint, 'to', public.xc_name(u), 'from', fsrc)), 'fuse', coalesce(anytb, false)) returning * into c;
  insert into public.xc_log (kind, uid, detail) values ('fuse', u, jsonb_build_object('ids', to_jsonb(p_ids), 'got', c.id, 'def', pick, 'rar', nx));
  prev := jsonb_build_object('ok', true, 'got', public.cos_json(c), 'rar', nx); insert into public.xc_idem (uid, k, result) values (u, 'fuse:' || p_key, prev);
  return prev || jsonb_build_object('v', public.cos_view(u)); end $f$;
revoke all on function public.ec_fuse(bigint[], text) from public, anon;
grant execute on function public.ec_fuse(bigint[], text) to authenticated;

-- ---------- what the client shows: bands, fees, fusion count today ----------
create or replace function public.ec_rules() returns jsonb language sql stable security definer set search_path to 'public' as $f$
  select jsonb_build_object('v', 1, 'min', public.xc_c('price_min'), 'max', public.xc_c('price_max'),
    'show', jsonb_build_array(200, 400, 800, 1500, 3000, 6000, 12000, 25000), 'hull', jsonb_build_array(20, 50, 150, 500, 1500, 5000, 15000, 40000),
    'fa', jsonb_build_array(0, 0, 0, 1, 2, 3, 4, 5), 'disp', jsonb_build_array('lk_banner', 'lk_frame', 'lk_wheel', 'lk_clip', 'lk_adv', 'tl_banner', 'tl_frame'),
    'fuse', jsonb_build_object('cap', 10, 'today', (select count(*) from public.cos_item where uid = auth.uid() and src = 'fuse' and at >= date_trunc('day', now() at time zone 'utc') at time zone 'utc'))) $f$;
revoke all on function public.ec_rules() from public, anon;
grant execute on function public.ec_rules() to authenticated;
