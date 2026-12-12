-- U.D.F. launch-day server restart (v1104). Run ONCE on launch day, after the owner says go. Nothing is lost: every table is first copied
-- into a schema named archive_YYYYMMDD (replace __D__ with the date, e.g. 20270115), then the live galaxy is cleared.
-- The Void Exchange (credits, listings, deliveries) is cleared with the galaxy; the item history inside archived items stays in the archive.
-- Kept as they are: accounts (auth), profiles (commander names), feedback, testers, owners, the shop catalogue and purchase history
-- (shop_packs, pack_grants), moderation words and users, the Aether ledger (aet_*), referrals, pending Play purchases (play_pending), push subscriptions, game config (aet_cfg, gift_cfg, wheel_pool, story_acts, ref_codes).
begin;
create schema if not exists archive___D__;
do $$ declare t text; begin
  for t in select tablename from pg_tables where schemaname = 'public' loop
    execute format('create table archive___D__.%I as table public.%I', t, t);
  end loop; end $$;
-- the shared galaxy: planets, chat, DMs, inbox, assaults, events, alliances, published player state, saves and locks
create temp table keep_docs as select * from public.docs where split_part(path, '/', 1) in ('feedback', 'profiles');
truncate public.docs;
insert into public.docs select * from keep_docs;
-- season standings, logs and per-season state
truncate public.ally_gifts, public.ally_gift_rcpt, public.ally_glv, public.fight_log, public.wheel_spins, public.wheel_wins, public.sec_watch,
  public.push_q, public.xs_pub, public.xs_week, public.xs_like, public.throne_hold, public.throne_score, public.throne_hits,
  public.xc_list, public.xc_inbox, public.xc_log, public.xc_idem, public.xc_wallet, public.xc_order, public.xc_feed, public.xc_hall, public.xc_trade, public.inv_state, public.inv_item, public.inv_mat, public.inv_job, public.inv_log, /* v1113 the Exchange starts fresh: credits, listings and deliveries */
  public.league_pts, public.league_user, public.arena_def, public.arena_log, public.cnt_bc, public.cnt_share, public.cnt_con;
commit;
-- check: select split_part(path,'/',1), count(*) from public.docs group by 1;   -- only feedback and profiles left
