"""Cari 2 layar hijau (chroma) di foto ruangan dan simpan 4 sudutnya (skala 1080x1920).
Jalankan: python -I find_screens_2layar.py <foto> <out.json>
Sudut diambil dari titik ekstrem area hijau terbesar (atas) dan kedua (bawah): TL, TR, BR, BL."""
import sys, json
import numpy as np
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB").resize((1080, 1920), Image.LANCZOS)
a = np.asarray(im).astype(int)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
mask = (g > 150) & (g > r + 60) & (g > b + 60)

# label komponen sederhana per baris: pisahkan area atas (monitor) dan bawah (laptop) lewat celah baris kosong
rows = np.where(mask.sum(1) > 40)[0]
groups, cur = [], [rows[0]]
for y in rows[1:]:
    if y - cur[-1] > 6: groups.append(cur); cur = [y]
    else: cur.append(y)
groups.append(cur)
groups = sorted(groups, key=len, reverse=True)[:2]
groups.sort(key=lambda g_: g_[0])

def corners(y0, y1):
    ys, xs = np.where(mask[y0:y1 + 1]); ys = ys + y0
    s, d = xs + ys, xs - ys
    tl = (xs[s.argmin()], ys[s.argmin()]); br = (xs[s.argmax()], ys[s.argmax()])
    tr = (xs[d.argmax()], ys[d.argmax()]); bl = (xs[d.argmin()], ys[d.argmin()])
    return [list(map(int, p)) for p in (tl, tr, br, bl)]

res = {"monitor": corners(groups[0][0], groups[0][-1]), "laptop": corners(groups[1][0], groups[1][-1])}
assert len(groups) == 2, "harus ada 2 layar hijau"
json.dump(res, open(out, "w"), indent=1)
print(json.dumps(res))
