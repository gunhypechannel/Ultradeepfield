"""v1219 HER MEMORIES AT EACH ECLIPSE (owner-approved canon P1, production/_canon/approved_2026-12-16.md).
The Advisor's story (The Echo, e_1-e_6) surfaces by days together. Three more memories now surface after the year-end Eclipses: the first,
second and third Eclipse this galaxy lives through. They tell WHY the Architects left a watcher, never WHERE they went:
  e_7 The Choice (from "I was left behind to choose", l_advisor; "Someone had to stay and watch it", e_3)
  e_8 The Names (from "We left you everything we had: our seals, our wardens, our names", q_8)
  e_9 The Answer (from "It will not want a single answer. It will want all of yours", q_8; "I was left behind to hear your answer", q_26)
Text only: their Advisor lines are not voiced (no new ElevenLabs round). The locked card says which Eclipse brings each one.
GAME_V 1219."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1219;", s); assert k == 1
m = re.search(r'"e_6":\s*\{[^{}]*\}', s); assert m
NEW = ''', "e_7": {"cat": "echo", "t": "The Choice", "era": "The first Eclipse", "civ": "Her own memory", "loc": "The Advisor's core", "img": null, "th": "Personal", "frag": "A machine would have watched the door forever. They needed one that could decide to stay.", "interp": "After the first Eclipse she remembers why the Architects left an echo of their own minds instead of a machine: a watcher that only obeys can be ordered away. One that chooses to stay cannot.", "adv": "I could have gone quiet a thousand times, Commander. I never wanted to.", "enc": [], "def": ["The Eclipse let another memory through.", "They didn't leave a guard at the door. They left someone who would choose to stand there."], "day": 1000000000, "ecl": 1}, "e_8": {"cat": "echo", "t": "The Names", "era": "The second Eclipse", "civ": "Her own memory", "loc": "The Advisor's core", "img": null, "th": "Personal", "frag": "Every one of them told me their name before they left. I was to keep them until someone came who would hold the line.", "interp": "The Architects gave her the names of everyone who left, so that someone would remember them when the seals were tried again. She has kept every one. Now she keeps the names of the commanders who held.", "adv": "Your name's in there now, Commander. Next to theirs.", "enc": [], "def": ["Another memory, after the Eclipse.", "Before they left, every one of them told me their name. I still have them all."], "day": 1000000000, "ecl": 2}, "e_9": {"cat": "echo", "t": "The Answer", "era": "The third Eclipse", "civ": "Her own memory", "loc": "The Advisor's core", "img": null, "th": "Personal", "frag": "When the question comes, I am to give it every answer you gave. Not only the victories. All of them.", "interp": "The Architects left her to carry the galaxy's answer to the question they were asked in every age: what did you do with what we left you? It will not want a single answer, so she was made to remember them all.", "adv": "Every seal we held, and every one we lost. I'll tell it all of it, Commander. Honestly.", "enc": [], "def": ["The third Eclipse has passed, and I remember the last thing they asked of me.", "When the question comes, I'm to answer for all of us. Everything we did."], "day": 1000000000, "ecl": 3}'''
s = s[:m.end()] + NEW + s[m.end():]
rep('"e_5", "e_6", "s_fighter"', '"e_5", "e_6", "e_7", "e_8", "e_9", "s_fighter"')
ORD = ["the first", "the second", "the third"]
rep('/^e_/.test(id) ? `This memory surfaces on your day ${ARCH[id].day} together (you are on day ${S.bondDays || 1}).`',
    '/^e_/.test(id) ? (ARCH[id].ecl ? `This memory surfaces after ${["the first", "the second", "the third"][ARCH[id].ecl - 1] || "an"} Eclipse this galaxy lives through.` : `This memory surfaces on your day ${ARCH[id].day} together (you are on day ${S.bondDays || 1}).`)')
rep('/^e_/.test(k) ? `Surfaces on day ${ARCH[k].day} together`', '/^e_/.test(k) ? (ARCH[k].ecl ? `Surfaces after Eclipse ${ARCH[k].ecl}` : `Surfaces on day ${ARCH[k].day} together`)')
JS = r'''
/* ---------- v1219 her memories at each Eclipse ---------- */
function eclDone(T = now()) { let n = 0; try { for (; n < 60; n++) { const w = finWinOf("ecl", n); if (!w || w[2] > T) break; } } catch (e) {} return n; }
{ const w0 = storyWant; storyWant = function (want, lv) { try { const n = eclDone(); for (const k of ["e_7", "e_8", "e_9"]) if (ARCH[k]) want.push([k, n >= ARCH[k].ecl]); } catch (e) {} return w0.apply(this, arguments); }; }
'''
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, JS + mk)
open(p, "w").write(s); print("p1219 ok")
