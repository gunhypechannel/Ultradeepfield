#!/usr/bin/env python3
"""v916 Commander Chamber: writes the art manifest (tools/art/commander/manifest.json) and the generation prompts
(tools/art/commander/PROMPTS.md) from tools/patches/p916_cfg.json. Run it again after adding outfits or painting new ones."""
import json, os
R = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(R)
cfg = json.load(open(os.path.join(R, "patches", "p916_cfg.json"), encoding="utf-8"))
OUT = os.path.join(R, "art", "commander"); os.makedirs(OUT, exist_ok=True)
NAMES = {"admiral": "The Admiral", "pilot": "Ace Pilot", "marine": "Void Marine", "spy": "Shadow Agent", "warlord": "Xeno Warlord", "mystic": "Star Seer", "cyborg": "The Augment", "android": "Synthetic"}
KEEP = {"admiral": "his face, age, expression, haircut, officer cap shape and body proportions",
        "pilot": "her face, dark wavy hair, silver skull cap with the red stripe and body proportions",
        "marine": "his helmet shape and the glowing horizontal red visor, his silhouette and body proportions",
        "spy": "the hooded silhouette, the dark face in shadow with the glowing red slatted mask and body proportions",
        "warlord": "her green skin, alien face, the crown of spikes on her head and body proportions",
        "mystic": "her purple skin, face, the illuminated head ornaments, long hair strands and body proportions",
        "cyborg": "her human face, skin tone, short dark hair, the cybernetic implant over her left eye and body proportions",
        "android": "her silver synthetic face and head shape, the illuminated blue eyes and body proportions"}
MASTER = ("Ultra-hyper-photorealistic full-body science-fiction commander character, based precisely on the approved U.D.F. commander reference image. "
          "Preserve the original character's recognizable face, species, anatomy, proportions, personality and defining features. AAA cinematic character artwork, "
          "physically realistic materials, intricate armor geometry, exceptionally sharp popping details, stunning HDR lighting, realistic metallic reflections, intricate fabric "
          "and mechanical textures, subtle volumetric lighting, controlled emissive energy effects, realistic shadows, premium science-fiction atmosphere. Entire character "
          "visible from head to boots, centered composition, generous empty space surrounding the silhouette, no cropped limbs, natural anatomical proportions. One character only. "
          "No text, no lettering, no watermark, no user interface, no decorative borders.")
def prompt(c, n, d):
    return (f'Edit the provided image of {NAMES[c]}.\nChange: dress them in "{n}": {d[0].lower() + d[1:]}\nKeep exactly the same: {KEEP[c]}, the standing pose and camera angle.\n'
            "Composition: the whole figure from the top of the head to the soles of the feet, centred, with empty space above and below, nothing cropped.\n"
            "Style: ultra-photorealistic AAA cinematic character art, sharp popping detail, HDR studio lighting with a subtle cool rim light, realistic reflections, controlled glow that does not hide detail.\n"
            "Background: a plain flat dark charcoal studio backdrop, no floor reflection, no other objects. One character only, no text, no watermark.")
how = lambda g: ("Void Tokens ⟡%d in the Chamber" % g["vt"]) if g and g.get("vt") else ("Commander level %d" % g["lv"]) if g and g.get("lv") else ("Season cosmetic owned (seasons %s)" % g["sea"]) if g and g.get("sea") else "Free" if g and g.get("free") else "Not set (art first)"
items = []
for id_, c, n, d, r, col, art, *g in cfg["out"]:
    g = g[0] if g else None
    items.append({"commander": c, "id": id_, "name": n, "kind": "outfit", "collection": cfg["col"][col][0], "rarity": r,
                  "assets": {"full_body": f"docs/avatars/full/o_{id_}.webp", "card": f"docs/avatars/full/t/o_{id_}.webp", "portrait": f"docs/avatars/o_{id_}.webp"},
                  "dimensions": {"source": "1536x2752 (9:16, 2K), cut out to 1400 px tall", "card": "260 px tall", "portrait": "512x512"},
                  "compatible_commanders": [c], "slots": ["outfit"], "animation_assets": "none: idle, entrance and aura are drawn by the Chamber",
                  "unlock": how(g), "status": "done" if (art or os.path.exists(os.path.join(ROOT, "docs", "avatars", "full", f"o_{id_}.webp"))) else "needs painting", "prompt": prompt(c, n, d)})
for c, tag, acc, p2 in cfg["cmd"]:
    for p, pn, src in [(0, "Commanding Presence", "owner lineup picture 1"), (1, p2, "owner lineup picture 2")]:
        items.append({"commander": c, "id": f"{c}{'_p2' if p else ''}", "name": pn, "kind": "pose", "rarity": "common", "assets": {"full_body": f"docs/avatars/full/{c}{'_p2' if p else ''}.webp", "card": f"docs/avatars/full/t/{c}{'_p2' if p else ''}.webp"},
                      "dimensions": {"full_body": "1400 px tall, transparent"}, "compatible_commanders": [c], "slots": ["pose"], "unlock": "Free", "status": "done", "source": src})
POSES = ["Imperial Authority (hands behind back)", "Battle Ready (tactical combat stance)", "Defiance (arms crossed)", "Fleet Command (directing an armada)", "Tactical Analysis (examining a holographic galaxy)", "Victory (celebratory stance)", "Royal Presence (seated on a futuristic throne)", "Ascension (levitating, controlled energy)", "Celestial Judgment (summoning cosmic energy)", "Shadow Stance (concealed tactical posture)", "Guardian (defensive stance)", "Quantum Manipulation (controlling floating holographic objects)", "Military Salute", "Ancient Knowledge (examining an alien artifact)", "Singularity (surrounded by gravitational distortion)", "Commanding Presence (confident hero stance)"]
done_p2 = {c: p2 for c, tag, acc, p2 in cfg["cmd"]}
for c in NAMES:
    for ps in POSES:
        nm = ps.split(" (")[0]
        if nm in ("Commanding Presence", done_p2[c]): continue
        items.append({"commander": c, "id": f"{c}_pose_{nm.lower().replace(' ', '_')}", "name": nm, "kind": "pose", "rarity": "rare", "assets": {"full_body": f"docs/avatars/full/{c}_pose_{nm.lower().replace(' ', '_')}.webp", "card": f"docs/avatars/full/t/{c}_pose_{nm.lower().replace(' ', '_')}.webp"},
                      "dimensions": {"source": "768x1376 (9:16, 1K), Real-ESRGAN x4 then halved, cut out to 1400 px tall", "card": "260 px tall"}, "compatible_commanders": [c], "slots": ["pose"], "unlock": "Free (v999)",
                      "status": "done" if os.path.exists(os.path.join(ROOT, "docs", "avatars", "full", f"{c}_pose_{nm.lower().replace(' ', '_')}.webp")) else "needs painting",
                      "prompt": f"Edit the provided image of {NAMES[c]}. Change only the pose to: {ps}. Keep exactly the same: {KEEP[c]}, the outfit, lighting and camera height. Whole figure head to feet, centred, nothing cropped. Plain flat dark charcoal studio backdrop. One character only, no text."})
for id_, n, cc, st, r, g in cfg["au"]: items.append({"id": "au_" + id_, "name": n, "kind": "aura", "rarity": r, "assets": "drawn in CSS by the Chamber (colours " + ", ".join(cc) + ", style " + st + ")", "compatible_commanders": list(NAMES), "slots": ["aura"], "unlock": how(g), "status": "done"})
for id_, n, c, st, r, g in cfg["cp"]: items.append({"id": "cp_" + id_, "name": n, "kind": "companion", "rarity": r, "assets": "drawn in CSS by the Chamber (" + st + ")", "compatible_commanders": list(NAMES), "slots": ["companion"], "unlock": how(g), "status": "done"})
for id_, n, r, u in [("cdrone", "Continuum Surveillance Drone", "epic", "stage III of Resurrection Protocol"), ("holo", "Holographic AI Companion", "legendary", "commander level 25"), ("crab", "Carcinid Scout", "epic", "stage III of Abyssal Tide"),
                      ("levm", "Miniature Leviathan", "legendary", "stage III of Primordial Flame"), ("aexm", "Miniature Aexion Construct", "legendary", "stage III of Aexion Warform"), ("relic", "Ancient Alien Artifact", "epic", "45 Void Tokens")]:
    items.append({"id": "cp_" + id_, "name": n, "kind": "companion", "rarity": r, "assets": "drawn in SVG by the Chamber (v922, tools/patches/p922_cmd.js)", "compatible_commanders": list(NAMES), "slots": ["companion"], "unlock": u, "status": "done"})
for id_, n in [("drone", "Reconnaissance Drone"), ("station", "Miniature Orbital Station"), ("wisp", "Energy Familiar")]: items.append({"id": "cp_" + id_, "name": n, "kind": "companion", "rarity": "rare", "assets": "drawn in CSS by the Chamber (v919)", "compatible_commanders": list(NAMES), "slots": ["companion"], "unlock": "see p919_wire.py", "status": "done"})
for id_, n, pl, cc, r, g in cfg["bg"]: items.append({"id": "bg_" + id_, "name": n, "kind": "chamber", "rarity": r, "assets": {"planet": f"docs/skins/{pl}.webp", "chamber": "drawn in CSS (colours " + ", ".join(cc) + ")"}, "compatible_commanders": list(NAMES), "slots": ["chamber"], "unlock": how(g), "status": "done"})
json.dump({"generated_from": "tools/patches/p916_cfg.json", "master_prompt": MASTER, "items": items}, open(os.path.join(OUT, "manifest.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
need = [i for i in items if i["status"] != "done"]
md = ["# Commander Chamber: art still to paint", "", f"{len(items)} items in the manifest; {len(items) - len(need)} done, {len(need)} to paint. Generated by `tools/cmd_manifest.py`.", "",
      "How the eight test outfits were made (keep doing it this way): Nano Banana Pro (`gemini-3-pro-image`) on ElevenLabs, edit mode, the commander's cutout from `docs/avatars/full/<id>.webp` as the only reference, aspect 9:16, 2K, one take. Then `python3 tools/cmd_outfit.py <folder of PNGs>` (files named o-less, e.g. admiral_grand.png): cut out (ISNet), 1400 px tall webp, 260 px card, 512 px portrait.", "",
      "## Master prompt", "", "> " + MASTER, ""]
for kind in ["outfit", "pose", "companion"]:
    md += [f"## {kind.title()}s to paint", ""]
    for i in need:
        if i["kind"] != kind: continue
        md += [f"### {i['name']} · `{i['id']}`" + (f" · {NAMES.get(i.get('commander'), '')}" if i.get("commander") else ""), "", "```", i["prompt"], "```", ""]
open(os.path.join(OUT, "PROMPTS.md"), "w", encoding="utf-8").write("\n".join(md))
print(len(items), "items,", len(need), "to paint")
