"""Foto laptop layar hijau -> 1080x1920, cari 4 sudut layar, ganti pantulan hijau di luar layar jadi putih-kebiruan.
Jalankan: python -I prep_bg.py <src.png> <out.png> <corners.json>"""
import sys, json
import numpy as np
from PIL import Image

src, out, cj = sys.argv[1:4]
im = Image.open(src).convert("RGB").resize((1080, 1920), Image.LANCZOS)
a = np.asarray(im).astype(float)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
mask = (g > 150) & (g > r + 60) & (g > b + 60)
ys, xs = np.where(mask)
s, d = xs + ys, xs - ys
pts = [(xs[s.argmin()], ys[s.argmin()]), (xs[d.argmax()], ys[d.argmax()]),
       (xs[s.argmax()], ys[s.argmax()]), (xs[d.argmin()], ys[d.argmin()])]
corners = [list(map(int, p)) for p in pts]  # TL, TR, BR, BL
assert mask.sum() > 100000, "layar hijau tidak ketemu"

# pantulan hijau di keyboard/meja -> cahaya layar putih-biru (isi layar terang)
lum = a.max(-1)
green_cast = (g > r * 1.15) & (g > b * 1.15) & ~mask
tint = np.array([0.80, 0.86, 1.0])
a[green_cast] = (lum[green_cast, None] * 0.85) * tint
Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(out)
json.dump({"screen": corners}, open(cj, "w"))
print(corners)
