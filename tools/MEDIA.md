# Where the big media lives (since v1067)

The game site (this repo's docs/) must stay well under GitHub Pages' 1 GB limit. Films and voice clips are served from a second
Pages site in the same origin:

- repo: gunhypechannel/udf-media (clone at /home/claude/udf-media)
- served at https://gunhypechannel.github.io/udf-media/ ; the game reads it through `MEDIA` ("/udf-media/" on github.io, "" locally)
- `films/<name>.mp4` (the index stays at docs/films/index.json)
- `voice/<key>.mp3` (docs/voice/index.json and docs/voice/env.json stay here)

New film: copy the mp4 to udf-media/films/, commit and push there. New voice clips: tools/voice_conv.py writes the mp3s straight
into udf-media/voice/ and updates the index and envelopes here; commit and push both repos. Push media in chunks under ~150 MB.
Check the site size before a release: `git ls-tree -r -l HEAD docs | awk '{s+=$4} END {print s/1e6 " MB"}'` (keep it under ~900).
