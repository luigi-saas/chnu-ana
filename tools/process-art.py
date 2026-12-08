#!/usr/bin/env python3
"""Crop/resize catalogue photos to a uniform 3:4 card ratio and build CREDITS.md."""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANIFEST = os.path.join(ROOT, 'tools', 'art-manifest.json')
OUT = os.path.join(ROOT, 'public', 'cards', 'photos')
W, H = 900, 1200

def build():
    with open(MANIFEST) as f:
        man = json.load(f)
    os.makedirs(OUT, exist_ok=True)
    ok, missing = [], []
    for cid, rec in sorted(man.items()):
        src = os.path.join(ROOT, rec['src'])
        dst = os.path.join(OUT, f'{cid}.jpg')
        if not os.path.exists(src):
            missing.append((cid, rec['src'])); continue
        if os.path.exists(dst) and os.path.getmtime(dst) > os.path.getmtime(src):
            ok.append(cid); continue
        # gentle upscale then cover-crop; mild sharpen for web crispness
        subprocess.run(['convert', src,
            '-auto-orient', '-strip',
            '-resize', f'{W}x{H}^', '-gravity', 'center',
            '-extent', f'{W}x{H}',
            '-colorspace', 'sRGB', '-sampling-factor', '4:2:0',
            '-unsharp', '0x0.75+0.6+0.02',
            '-quality', '82', '-interlace', 'JPEG', dst], check=True)
        ok.append(cid)
    # credits
    lines = ['# Image Credits', '',
             'All card photography is sourced from **Wikimedia Commons** and used under its',
             'free licences (CC0, public domain, CC BY, or CC BY-SA). Each entry links to the',
             'source file page, which carries the author and the exact licence terms.', '']
    def link(credit):
        # credit format: "[File Name.jpg](url) — Wikimedia Commons"
        m = re.match(r'\[([^\]]+)\]\(([^)]*)\)', credit)
        if not m:
            return credit
        label, url = m.group(1), m.group(2)
        if url.endswith('File:'):
            url += label
        return f'[{label}]({url})'

    for cid, rec in sorted(man.items()):
        if rec.get('credit'):
            lines.append(f"- **{cid}** — {link(rec['credit'])}")
    with open(os.path.join(ROOT, 'CREDITS.md'), 'w') as f:
        f.write('\n'.join(lines) + '\n')
    print(f'built {len(ok)} images, {len(missing)} missing')
    for cid, s in missing:
        print('  MISSING', cid, '->', s)

if __name__ == '__main__':
    build()
