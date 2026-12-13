-- v1159 Glyph Wheel bets: x2 / x3 on the next spin, paid in Galactic Credits (earned in battle, never bought), 30 bets a UTC day.
create or replace function public.xc_wheel_bet(p_mult int, p_key text)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); d date := (now() at time zone 'utc')::date; w public.xc_wallet; pr bigint; n int; prev jsonb; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'whl:' || p_key; if prev is not null then return prev; end if;
  if public.xc_banned(u) then return jsonb_build_object('err', 'frozen'); end if;
  pr := case p_mult when 2 then 1500 when 3 then 4000 else null end; if pr is null then return jsonb_build_object('err', 'mult'); end if;
  select count(*) into n from public.xc_log where uid = u and kind = 'spend' and detail ? 'wheel' and at >= d::timestamp at time zone 'utc';
  if n >= 30 then return jsonb_build_object('err', 'cap'); end if;
  w := public.xc_w(u); select * into w from public.xc_wallet where uid = u for update;
  if w.cr < pr then return jsonb_build_object('err', 'funds', 'cr', w.cr, 'price', pr); end if;
  update public.xc_wallet set cr = cr - pr, updated_at = now() where uid = u;
  insert into public.xc_log (kind, uid, cr, detail) values ('spend', u, pr, jsonb_build_object('wheel', p_mult));
  prev := jsonb_build_object('ok', true, 'mult', p_mult, 'cr', w.cr - pr, 'left', 29 - n); insert into public.xc_idem (uid, k, result) values (u, 'whl:' || p_key, prev);
  return prev; end $$;
revoke all on function public.xc_wheel_bet(int, text) from public, anon;
grant execute on function public.xc_wheel_bet(int, text) to authenticated;
