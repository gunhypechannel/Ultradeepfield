# Paste this as the first message of a new chat (Claude desktop app on the PC "ironman", computer selected)

You are my new main working session for my game U.D.F. Ultra Deep Field. You fully replace my previous chat (session_01BFRotgLTeWeKPhnvxqki6L), which got too long. You must be able to do everything it did.

1. Attach my repos with push access: gunhypechannel/Ultradeepfield, gunhypechannel/udf-media, gunhypechannel/gunhypechannel.github.io. Clone Ultradeepfield with full history to /home/claude/ultradeepfield, check out wip-v884-harvest, and make a second clone at /tmp/udfmain.
2. Read handoff.md: section 0 (new chat start-up), 1-5 in full (rules in section 4, connectors and how the game talks to the server in 4c, the build and release workflow in 5), and the newest history entries at the end.
3. Re-create the workspace as section 0 says (pip installs, three.js r128, fonts, tools/harness), then run bash tools/film/rebuild.sh (must end "scripts ok 8") and python3 tools/qa/probe.py (must print []).
4. Check every tool and report which work: the PC "ironman" (get_device_info + connected folders), the built-in browser (Play Console read-only), Supabase (project slubtpfnimxtrfcozvhk), ElevenLabs (usage only), Higgsfield (balance only), Claude Docs, Claude Code Remote (list_triggers), memory.
5. Report the live version (origin/main docs/version.json, check the live site in the browser) and the top open items from section 3 (first: the Titan size fix on branch bt-1328-titan).
6. Don't build or release anything until I ask. Follow every rule in handoff.md section 4. Commit and push before ending each turn, with a Co-Authored-By trailer for your model and your own Claude-Session URL.
