-- xc_v8 (v1153): the Exchange remaster's server side.
-- Trader rank from completed trades (sales + purchases): Peddler 0, Broker 10, Magnate 50, Exchange Lord 150. Each rank takes 1 point off
-- the 5% sale fee (Exchange Lord pays 2%); xc_buy charges the seller's own fee, xc_bal reports the caller's fee and rank.
-- Every purchase writes a line to the galaxy trade feed (trigger on xc_log 'buy').
-- The Black Market: once a day (02:00 to 06:00 UTC) a dealer offers three rare cosmetics chosen by the date, five of each for the whole
-- galaxy and one of each per commander, paid in Galactic Credits; each sale mints a numbered cosmetic (src 'black').
create or replace function public.xc_trades(u uuid) returns int language sql stable security definer set search_path to 'public' as $$
  select (public.xc_sales(u) + (select count(*) from public.xc_log where uid = u and kind = 'buy'))::int $$;
create or replace function public.xc_rank(u uuid) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('n', n, 'rank', case when n >= 150 then 3 when n >= 50 then 2 when n >= 10 then 1 else 0 end,
    'next', case when n >= 150 then null when n >= 50 then 150 when n >= 10 then 50 else 10 end) from (select public.xc_trades(u) n) z $$;
create or replace function public.xc_fee(u uuid) returns numeric language sql stable security definer set search_path to 'public' as $$
  select greatest(1, public.xc_c('fee_pct') - (array[0, 1, 2, 3])[1 + ((public.xc_rank(u) ->> 'rank')::int)]) $$;
create or replace function public.xc_feed_buy() returns trigger language plpgsql security definer set search_path to 'public' as $$
declare l public.xc_list; begin
  if new.kind <> 'buy' or new.list_id is null then return new; end if;
  select * into l from public.xc_list where id = new.list_id; if not found then return new; end if;
  insert into public.xc_feed (uid, kind, rar, txt) values (new.uid, 'trade', l.rar, left(public.xc_name(new.uid) || ' bought ' || l.name || ' for ₵' || to_char(coalesce(new.cr, l.price), 'FM999,999,999'), 140));
  return new; end $$;
create or replace trigger xc_feed_buy after insert on public.xc_log for each row execute function public.xc_feed_buy();
create table if not exists public.xc_black (day date not null, slot int not null, uid uuid not null, cid bigint, at timestamptz not null default now(), primary key (day, slot, uid));
alter table public.xc_black enable row level security;
create or replace function public.xc_black_offers(d date) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select coalesce(jsonb_agg(jsonb_build_object('slot', rn - 1, 'def', def, 'name', name, 'rar', rar, 'fam', slot, 'price', case rar when 7 then 20000 when 6 then 9000 else 4000 end) order by rn), '[]'::jsonb)
  from (select def, name, rar, slot, row_number() over (order by md5(def || d::text)) rn from public.cos_def where pv_ok and tradable and rar between 5 and 7) z where rn <= 3 $$;
create or replace function public.xc_black_get() returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); d date := (now() at time zone 'utc')::date; h numeric := extract(hour from now() at time zone 'utc'); op boolean; nxt timestamptz; cls timestamptz; o jsonb; begin
  op := h >= 2 and h < 6; cls := (d::timestamp + interval '6 hours') at time zone 'utc';
  nxt := case when h < 2 then (d::timestamp + interval '2 hours') at time zone 'utc' else ((d + 1)::timestamp + interval '2 hours') at time zone 'utc' end;
  select coalesce(jsonb_agg(x || jsonb_build_object('left', 5 - (select count(*) from public.xc_black b where b.day = d and b.slot = (x ->> 'slot')::int), 'mine', exists (select 1 from public.xc_black b where b.day = d and b.slot = (x ->> 'slot')::int and b.uid = u))), '[]'::jsonb) into o from jsonb_array_elements(public.xc_black_offers(d)) x;
  return jsonb_build_object('open', op, 'closes', cls, 'next', nxt, 'offers', case when op then o else '[]'::jsonb end); end $$;
create or replace function public.xc_black_buy(p_slot int, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); d date := (now() at time zone 'utc')::date; h numeric := extract(hour from now() at time zone 'utc'); o jsonb; w public.xc_wallet; n int; sn int; c public.cos_item; prev jsonb; pr bigint; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'black:' || p_key; if prev is not null then return prev; end if;
  if public.xc_banned(u) then return jsonb_build_object('err', 'frozen'); end if;
  if not (h >= 2 and h < 6) then return jsonb_build_object('err', 'closed'); end if;
  select x into o from jsonb_array_elements(public.xc_black_offers(d)) x where (x ->> 'slot')::int = p_slot; if o is null then return jsonb_build_object('err', 'slot'); end if;
  perform pg_advisory_xact_lock(hashtext('xcblack' || d::text || p_slot::text));
  if exists (select 1 from public.xc_black where day = d and slot = p_slot and uid = u) then return jsonb_build_object('err', 'mine'); end if;
  select count(*) into n from public.xc_black where day = d and slot = p_slot; if n >= 5 then return jsonb_build_object('err', 'gone'); end if;
  pr := (o ->> 'price')::bigint; w := public.xc_w(u);
  select * into w from public.xc_wallet where uid = u for update; if w.cr < pr then return jsonb_build_object('err', 'funds', 'cr', w.cr); end if;
  update public.xc_wallet set cr = cr - pr, updated_at = now() where uid = u;
  update public.cos_def set minted = minted + 1 where def = o ->> 'def' returning minted into sn;
  insert into public.cos_item (uid, def, serial, pv, src) values (u, o ->> 'def', sn, jsonb_build_array(jsonb_build_object('k', 'black', 'at', (extract(epoch from now()) * 1000)::bigint, 'to', public.xc_name(u), 'cr', pr)), 'black') returning * into c;
  insert into public.xc_black (day, slot, uid, cid) values (d, p_slot, u, c.id);
  insert into public.xc_log (kind, uid, cr, detail) values ('spend', u, pr, jsonb_build_object('black', o ->> 'def', 'cos', c.id));
  insert into public.xc_feed (uid, kind, rar, txt) values (u, 'black', (o ->> 'rar')::int, left(public.xc_name(u) || ' bought ' || (o ->> 'name') || ' from the Black Market', 140));
  prev := jsonb_build_object('ok', true, 'got', public.cos_json(c), 'cr', w.cr - pr); insert into public.xc_idem (uid, k, result) values (u, 'black:' || p_key, prev);
  return prev; end $$;
revoke all on function public.xc_trades(uuid), public.xc_rank(uuid), public.xc_fee(uuid), public.xc_feed_buy(), public.xc_black_offers(date) from public, anon, authenticated;
grant execute on function public.xc_black_get(), public.xc_black_buy(int, text) to authenticated;
revoke execute on function public.xc_black_get(), public.xc_black_buy(int, text) from public, anon;
