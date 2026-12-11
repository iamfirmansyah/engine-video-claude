"""Cover Ep 50 (D-062). python3 cover.py <frame.png> <out.png> <utama|ab>"""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

import os
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../video/assets/fonts/")
src, out, varian = sys.argv[1], sys.argv[2], sys.argv[3]
W, H = 1080, 1920
AB = F + "ArchivoBlack.ttf"
EMAS, PUTIH, MERAH, TINTA = (255, 200, 61, 255), (255, 255, 255, 255), (226, 72, 45, 255), (8, 8, 12, 255)

bg = Image.open(src).convert("RGB").resize((W, H))
bg = ImageEnhance.Contrast(ImageEnhance.Brightness(bg).enhance(1.06)).enhance(1.05)


def gelapkan(img, y0, y1, kuat):
    g = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(g)
    mid, half = (y0 + y1) / 2, (y1 - y0) / 2
    for y in range(y0, y1):
        d.line([(0, y), (W, y)], fill=int(kuat * (1 - abs(y - mid) / half) ** 0.6))
    return Image.composite(Image.new("RGB", (W, H), (0, 0, 0)), img, g)


def teks_layer(s, font, fill, stroke, miring=0.12):
    bb = font.getbbox(s, stroke_width=stroke)
    w, h = bb[2] - bb[0] + 60, bb[3] - bb[1] + 40
    L = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(L).text((30 - bb[0], 20 - bb[1]), s, font=font, fill=fill, stroke_width=stroke, stroke_fill=TINTA)
    if miring:
        L = L.transform((w + int(h * miring), h), Image.AFFINE, (1, miring, 0, 0, 1, 0), Image.BICUBIC)
    sh = Image.new("RGBA", L.size, (0, 0, 0, 0))
    sh.putalpha(L.getchannel("A").filter(ImageFilter.GaussianBlur(10)).point(lambda v: int(v * 0.8)))
    o = Image.new("RGBA", (L.width + 16, L.height + 16), (0, 0, 0, 0))
    o.alpha_composite(sh, (8, 14))
    o.alpha_composite(L, (0, 0))
    return o


def pas(s, ukuran, maxw, stroke_r=0.11):
    while True:
        f = ImageFont.truetype(AB, ukuran)
        st = max(6, int(ukuran * stroke_r))
        bb = f.getbbox(s, stroke_width=st)
        if bb[2] - bb[0] <= maxw or ukuran < 40:
            return f, st
        ukuran -= 4


def stiker(s, ukuran, warna, rot=-3):
    fs = ImageFont.truetype(AB, ukuran)
    bb = fs.getbbox(s)
    sw, sh_ = bb[2] - bb[0] + 70, bb[3] - bb[1] + 44
    st = Image.new("RGBA", (sw, sh_), (0, 0, 0, 0))
    sd = ImageDraw.Draw(st)
    sd.rounded_rectangle([0, 0, sw - 1, sh_ - 1], radius=14, fill=warna, outline=TINTA, width=6)
    sd.text((35 - bb[0], 22 - bb[1]), s, font=fs, fill=PUTIH)
    return st.rotate(rot, resample=Image.BICUBIC, expand=True)


def chip(im, s, y):
    mono = ImageFont.truetype(F + "JetBrainsMono.ttf", 30)
    bb = mono.getbbox(s)
    cw, ch = bb[2] - bb[0] + 64, 58
    cx = (W - cw) // 2
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dd = ImageDraw.Draw(ov)
    dd.rounded_rectangle([cx, y, cx + cw, y + ch], radius=29, fill=(8, 9, 16, 190), outline=(255, 255, 255, 60), width=2)
    dd.text((cx + 32 - bb[0], y + (ch - (bb[3] - bb[1])) // 2 - bb[1]), s, font=mono, fill=(233, 228, 214, 255))
    im.alpha_composite(ov)


def tengah(im, layer, y, x=None):
    im.alpha_composite(layer, (((W - layer.width) // 2) if x is None else x, y))
    return y + layer.height


if varian == "utama":
    # POV di pintu: tangan di gagang (y ±630), celah cahaya (±1060), gelang merah di kaki (±1400)
    im = gelapkan(bg, 640, 1080, 120).convert("RGBA")
    chip(im, "PANITIA HARI KIAMAT", 250)
    st = stiker("HARI 3 DARI 7", 54, MERAH, -4)
    im.alpha_composite(st, (70, 352))
    f1, s1 = pas("1 MILIAR", 210, 940)
    y = tengah(im, teks_layer("1 MILIAR", f1, EMAS, s1), 700)
    f2, s2 = pas("ATAU BUKA PINTU?", 110, 980)
    tengah(im, teks_layer("ATAU BUKA PINTU?", f2, PUTIH, s2), y - 30)
else:
    # layar belah A/B dari akhir video: label A/B sudah ada di frame; pertanyaan di garis belah
    im = bg.convert("RGBA")
    f1, s1 = pas("PILIH MANA?", 150, 940)
    lay = teks_layer("PILIH MANA?", f1, EMAS, s1)
    tengah(im, lay, 1300)

im.convert("RGB").save(out, optimize=True)
print(out, im.size)
