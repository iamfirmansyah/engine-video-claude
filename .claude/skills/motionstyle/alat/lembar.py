"""Gabung semua frame-*.png di satu folder jadi lembar.jpg (5 kolom, 270x480 per frame, label waktu).
Pemakaian: python lembar.py <folder> [kolom]
Pakai Pillow kalau terpasang; tanpa Pillow jatuh ke ffmpeg (tanpa label waktu)."""
import sys, glob, os, re, subprocess

d = sys.argv[1]
kol = int(sys.argv[2]) if len(sys.argv) > 2 else 5
fs = sorted(glob.glob(os.path.join(d, "frame-*.png")))
assert fs, f"tidak ada frame di {d}"
W, H = 270, 480
baris = (len(fs) + kol - 1) // kol
hasil = os.path.join(d, "lembar.jpg")
try:
    from PIL import Image, ImageDraw
except ImportError:
    daftar = os.path.join(d, "_daftar.txt")
    with open(daftar, "w", encoding="utf8") as f:
        f.writelines(f"file '{os.path.abspath(p).replace(os.sep, '/')}'\n" for p in fs)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", daftar,
                    "-vf", f"scale={W}:{H},tile={kol}x{baris}", "-frames:v", "1", "-q:v", "3", hasil], check=True)
    os.remove(daftar)
    print(hasil)
    sys.exit(0)

out = Image.new("RGB", (kol * W, baris * H), "black")
dr = ImageDraw.Draw(out)
for i, f in enumerate(fs):
    im = Image.open(f).convert("RGB").resize((W, H))
    x, y = (i % kol) * W, (i // kol) * H
    out.paste(im, (x, y))
    t = re.search(r"at-([\d.]+)s", f)
    dr.rectangle([x, y, x + 64, y + 18], fill="black")
    dr.text((x + 4, y + 3), (t.group(1) if t else "") + "s", fill="white")
out.save(hasil, quality=85)
print(hasil)
