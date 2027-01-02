"""v1360 Korvax is a prisoner, not dead (film 021 and The Molt): the Advisor's two lines after his defeat. Recorded 1 Jan 2027, approved by the owner."""
import sys
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read()
a = 'def: ["Korvax is dead, Commander.", "With his last breath he wasn\'t calling his fleet. He was calling the Crown."]'; assert s.count(a) == 1
s = s.replace(a, 'def: ["Korvax is beaten, Commander.", "He laid down his spear. He wasn\'t calling his fleet. He was calling the Crown."]')
open(p, "w", encoding="utf-8", newline="").write(s); print("p1360 ok")
