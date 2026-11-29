-- v879 the Aetherion saga closes Chapter 2: the gateway opens an hour after the First Aperture's finale, now Sat 30 Dec 2028 6 pm Phoenix
update aet_cfg set v = to_jsonb(1861840800000::bigint) where k = 'open'; -- 2028-12-31 02:00 UTC
