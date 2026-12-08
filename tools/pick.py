#!/usr/bin/env python3
"""Record which sourced photo a card uses:  pick.py <cardId> <searchfile> "<credit>" """
import json, os, shutil, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = os.path.join(ROOT, 'tools', 'art-manifest.json')
RAW = os.path.join(ROOT, 'tools', 'raw')
cid, src, *credit = sys.argv[1:]
srcp = os.path.join(ROOT, src)
assert os.path.exists(srcp), f'missing {srcp}'
os.makedirs(RAW, exist_ok=True)
dst = os.path.join(RAW, f'{cid}.jpg')
shutil.copyfile(srcp, dst)
man = json.load(open(M))
man[cid] = {'src': os.path.relpath(dst, ROOT), 'credit': ' '.join(credit)}
json.dump(man, open(M, 'w'), indent=1, sort_keys=True, ensure_ascii=False)
print(f'{cid} <- {os.path.basename(src)}')
