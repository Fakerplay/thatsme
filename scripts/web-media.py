#!/usr/bin/env python3
"""Generate lighter desktop copies of heavy portfolio videos (originals are never touched).

  python3 scripts/web-media.py            # create anything missing
  python3 scripts/web-media.py --force    # rebuild everything

Needs ffmpeg. For each video in src/data/portfolio.json above MIN_BYTES it writes
assets/web/<path>.mp4 (H.264, no audio, 1280 wide or, failing that, 960 wide, faststart) and records it in
src/data/web-media.json. Pages play the copy in place; the lightbox still opens the original.
It also writes a smaller webp poster (assets/web/<path>-poster.webp) for each video that has a .jpg poster.
A copy is only kept when it is at least 30% smaller than the original.
"""
import json, os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
FORCE = '--force' in sys.argv
A = json.load(open('src/data/portfolio.json'))['A']
MIN_BYTES = 1_500_000
# Tried in order; the first setting that saves at least 30% wins. Rails show clips about 750px wide,
# so the second step (960 wide) still covers them; the lightbox opens the original.
STEPS = [(1280, '27'), (960, '28')]
out = {}
def encode(src, dst, width, crf):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-an', '-vf',
        f"scale='min({width},iw)':-2:flags=lanczos", '-c:v', 'libx264', '-preset', 'medium', '-crf', crf,
        '-pix_fmt', 'yuv420p', '-movflags', '+faststart', dst], capture_output=True, text=True)
    if r.returncode:
        print('FAILED', src, r.stderr[-300:])
    return not r.returncode
for key, src in sorted(A.items()):
    if not src.endswith('.mp4') or not os.path.exists(src) or os.path.getsize(src) < MIN_BYTES:
        continue
    dst = 'assets/web/' + (src[len('assets/'):] if src.startswith('assets/') else src)
    a = os.path.getsize(src)
    if FORCE or not os.path.exists(dst):
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        tmp = dst + '.tmp.mp4'
        for width, crf in STEPS:
            if encode(src, tmp, width, crf) and os.path.getsize(tmp) <= a * .7:
                os.replace(tmp, dst)
                break
        if os.path.exists(tmp):
            os.remove(tmp)
    if os.path.exists(dst):
        out[key] = dst
    print(f'{key}: {a//1024}KB -> ' + (f'{os.path.getsize(dst)//1024}KB' if key in out else 'no copy (too little saved)'), flush=True)
# Posters: the .jpg beside each video, as a webp at most 1280 wide.
posters = {}
try:
    from PIL import Image
except ImportError:
    Image = None
    print('Pillow not installed: posters skipped')
for key, src in sorted(A.items()) if Image else []:
    jpg = src[:-4] + '.jpg'
    if not src.endswith('.mp4') or not os.path.exists(jpg):
        continue
    dst = 'assets/web/' + jpg[len('assets/'):-4] + '-poster.webp'
    if FORCE or not os.path.exists(dst):
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        im = Image.open(jpg).convert('RGB')
        if im.width > 1280:
            im = im.resize((1280, round(im.height * 1280 / im.width)), Image.LANCZOS)
        im.save(dst, 'WEBP', quality=80, method=6)
    if os.path.getsize(dst) < os.path.getsize(jpg) * .8:
        posters[key] = dst
json.dump({'videos': out, 'posters': posters}, open('src/data/web-media.json', 'w'), indent=1, sort_keys=True)
print(len(out), 'video copies and', len(posters), 'posters in use')
