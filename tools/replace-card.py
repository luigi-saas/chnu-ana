#!/usr/bin/env python3
"""replace-card.py <cardId> <newfile.js> — swap one card object in cards.js by id."""
import re, sys, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(ROOT, 'src/shared/cards.js')
cid, newf = sys.argv[1], sys.argv[2]
src = open(P).read()
new = open(newf).read().strip()
pat = re.compile(r"(  \{\n    id: '" + re.escape(cid) + r"',.*?\n  \},\n)", re.S)
m = pat.search(src)
assert m, f'card {cid} not found'
src = src[:m.start(1)] + new + '\n' + src[m.end(1):]
open(P, 'w').write(src)
print(f'{cid} replaced')
