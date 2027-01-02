-- U.D.F. fresh start for everyone (v1104, updated for every table added up to v1351). Run ONCE, after the owner says go. Nothing is lost: every
-- table is first copied into a schema named archive_YYYYMMDD (replace 20270104 with the date, e.g. 20270104), then the live galaxy is cleared.
-- Kept as they are: accounts (auth), commander names (profiles), friends (fr_req), feedback, testers, owners, the shop catalogue and purchase history
-- (shop_packs, pack_grants, play_pending), the Aether ledger (aet_*), referrals and referral codes, notification settings (push_subs, gift_prefs),
-- moderation (mod_*, xc_ban), and all game settings (aet_cfg, gift_cfg, wheel_pool, xc_cfg, cos_def, inv_mset, inv_stage).
begin;
create schema if not exists archive_20270104;
revoke all on schema archive_20270104 from anon, authenticated;
do $$ declare t text; begin
  for t in select tablename from pg_tables where schemaname = 'public' loop
    execute format('create table archive_20270104.%I as table public.%I', t, t);
  end loop; end $$;
-- the shared galaxy: planets, chat, DMs, inbox, assaults, events, alliances, published player state, saves and locks
create temp table keep_docs as select * from public.docs where split_part(path, '/', 1) in ('feedback', 'profiles');
truncate public.docs;
insert into public.docs select * from keep_docs;
-- season standings, logs and per-season state
truncate public.ally_gifts, public.ally_gift_rcpt, public.ally_glv, public.fight_log, public.wheel_spins, public.wheel_wins, public.sec_watch, public.push_q,
  public.xs_pub, public.xs_week, public.xs_like, public.xs_tr, public.throne_hold, public.throne_score, public.throne_hits, public.th_state,
  public.league_pts, public.league_user, public.arena_def, public.arena_log, public.cnt_bc, public.cnt_share, public.cnt_con, public.story_acts,
  -- gear, weapons and the Void Exchange: credits, listings, deliveries, auctions, black market, commissions, shops
  public.inv_state, public.inv_item, public.inv_mat, public.inv_job, public.inv_log, public.lv_line, public.lv_log, public.lv_dust, public.cl_item, public.cl_prov,
  public.xc_list, public.xc_inbox, public.xc_log, public.xc_idem, public.xc_wallet, public.xc_order, public.xc_feed, public.xc_hall, public.xc_trade,
  public.xc_auc, public.xc_black, public.xc_bm_buy, public.xc_bm_day, public.xc_bm_vault, public.xc_com, public.xc_perk, public.xc_shop,
  -- cosmetics and the Void Shard wallet
  public.cos_item, public.cos_equip, public.cos_state, public.cos_cache_day, public.cos_gift_log, public.cos_lk_claim, public.lk_style, public.sh_wallet, public.sh_log,
  -- the Depths and the bank
  public.dep_state, public.dep_raid, public.dep_raid_hit, public.dep_raid_claim, public.dep_ally_claim, public.dep_sig, public.bk_state, public.bk_claim, public.bk_coll;
update public.cos_def set minted = 0 where minted <> 0;
-- the black market's season follows the new season start
do $$ declare f text; begin select pg_get_functiondef('public.xc_bm_si(date)'::regprocedure) into f; f := regexp_replace(f, 'date ''[0-9-]{10}''', 'date ''2027-01-04'''); execute f; end $$;
commit;
-- check: select split_part(path,'/',1), count(*) from public.docs group by 1;   -- only feedback and profiles left
