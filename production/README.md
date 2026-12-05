# The Lost Chronicles: production library

Every film in the initiative lives here, version-controlled with the game (wip branch).

```
production/
  00_timeline_and_status.md     what has actually happened on this server, and when each story arrives
  _canon/                        raw canon extracts from the live build (data tables, Archive records, design notes), verbatim
  registers/                     Phase 2: one canon & mystery register per story (A–I)
  filmNN_<slug>/
    screenplay_vN.md             approved screenplay (approval recorded at the top)
    shot_manifest_vN.md          storyboard in words: every shot with all its fields
    visual_bible_and_audio_vN.md visual bible + audio design document
    refs/                        approved reference images (copies; originals in docs/art are never overwritten)
    artcraft/                    ArtCraft generation records: prompt, model, seed, refs, output file, verdict
    voice/                       voice scripts (existing clip keys; new lines only with owner permission)
    clips/                       approved video clips, one per shot, named NN_<shot>_vN.mp4
    edit/                        final edit, per edition (victory / partial / defeat), plus subtitles (.srt)
    qa_report.md                 continuity and canon QA, checked against the game
```

## Rules

* **Naming:** `filmNN_<slug>/<kind>_v<N>`. Shots are numbered by the manifest.
* **Approvals:** never overwrite an approved file; make a new version.
* **Assets:** keep every original generation, including rejects (in `artcraft/`, with a verdict).
* **Order:** a film's visual production starts only after its screenplay is approved, and the next film starts only after the previous one is approved.
* **Shared references:** approved character and environment references are reused across films from `refs/`, so faces and designs stay identical.
* **Canon:** every canon claim in a screenplay must trace to `_canon/` or a register. Anything else is labelled as a proposal needing owner approval.
