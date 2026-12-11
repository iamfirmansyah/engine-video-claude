# Cover (D-062), disalin dari scratchpad sesi 2026-12-11. python3 cover_eps2.py <frame.png> <out.png> <varian>
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../video-eps2/assets/fonts/")
src, out, varian = sys.argv[1], sys.argv[2], sys.argv[3]
W, H = 1080, 1920
bg = Image.open(src).convert("RGB").resize((W, H))
from PIL import ImageEnhance
bg = ImageEnhance.Contrast(ImageEnhance.Brightness(bg).enhance(1.1)).enhance(1.05)
# gelapkan langit sedikit di zona judul supaya teks menonjol
grad = Image.new("L", (W, H), 0)
d = ImageDraw.Draw(grad)
for y in range(H):
    a = 0
    if 380 < y < 1100: a = int(70 * (1 - abs(y - 740) / 360))
    d.line([(0, y), (W, y)], fill=max(0, a))
bg = Image.composite(Image.new("RGB", (W, H), (0, 0, 0)), bg, grad)
im = bg.convert("RGBA")

def teks_layer(s, font, fill, stroke, miring=0.12):
    bb = font.getbbox(s, stroke_width=stroke)
    w, h = bb[2] - bb[0] + 60, bb[3] - bb[1] + 40
    L = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(L).text((30 - bb[0], 20 - bb[1]), s, font=font, fill=fill, stroke_width=stroke, stroke_fill=(8, 8, 12, 255))
    if miring:
        L = L.transform((w + int(h * miring), h), Image.AFFINE, (1, miring, -h * miring * 0.0, 0, 1, 0), Image.BICUBIC)
    # bayangan
    sh = Image.new("RGBA", L.size, (0, 0, 0, 0))
    sh.putalpha(L.getchannel("A").filter(ImageFilter.GaussianBlur(10)).point(lambda v: int(v * 0.8)))
    out = Image.new("RGBA", (L.width + 16, L.height + 16), (0, 0, 0, 0))
    out.alpha_composite(sh, (8, 14)); out.alpha_composite(L, (0, 0))
    return out

def tengah(layer, y):
    im.alpha_composite(layer, ((W - layer.width) // 2, y))
    return y + layer.height

def pas(s, path, ukuran, maxw, stroke_r=0.11):
    while True:
        f = ImageFont.truetype(path, ukuran)
        st = max(6, int(ukuran * stroke_r))
        bb = f.getbbox(s, stroke_width=st)
        if bb[2] - bb[0] <= maxw or ukuran < 40: return f, st
        ukuran -= 4

AB = F + "ArchivoBlack.ttf"
# chip seri (y ±250, di bawah zona UI atas)
mono = ImageFont.truetype(F + "JetBrainsMono.ttf", 30)
chip = "PENUMPANG TERAKHIR · EPS 2"
bb = mono.getbbox(chip); cw = bb[2] - bb[0] + 64; ch = 58
cx = (W - cw) // 2
ov = Image.new("RGBA", (W, H), (0, 0, 0, 0)); dd = ImageDraw.Draw(ov)
dd.rounded_rectangle([cx, 250, cx + cw, 250 + ch], radius=29, fill=(8, 9, 16, 190), outline=(255, 255, 255, 60), width=2)
dd.text((cx + 32 - bb[0], 250 + (ch - (bb[3] - bb[1])) // 2 - bb[1]), chip, font=mono, fill=(233, 228, 214, 255))
im.alpha_composite(ov)

if varian == "brand":   # D-062: putih + kata kunci emas + stiker merah
    f1, s1 = pas("JANGAN LEWAT", AB, 120, 900)
    y = tengah(teks_layer("JANGAN LEWAT", f1, (255, 255, 255, 255), s1), 470)
    f2, s2 = pas("JEMBATAN", AB, 170, 960)
    y = tengah(teks_layer("JEMBATAN", f2, (255, 200, 61, 255), s2), y - 18)
    # stiker merah di bawah judul, di atas kepala tokoh (kepala mulai ±y1150)
    fs = ImageFont.truetype(AB, 50); s = "SUDAH 3 KALI BELOK"
    bb = fs.getbbox(s); sw, sh_ = bb[2] - bb[0] + 70, bb[3] - bb[1] + 44
    st = Image.new("RGBA", (sw, sh_), (0, 0, 0, 0)); sd = ImageDraw.Draw(st)
    sd.rounded_rectangle([0, 0, sw - 1, sh_ - 1], radius=14, fill=(226, 72, 45, 255), outline=(8, 8, 12, 255), width=6)
    sd.text((35 - bb[0], 22 - bb[1]), s, font=fs, fill=(255, 255, 255, 255))
    st = st.rotate(-3, resample=Image.BICUBIC, expand=True)
    im.alpha_composite(st, ((W - st.width) // 2, y + 18))
else:                   # KEMAS horor: judul merah besar kontur hitam + sub putih
    MER = (255, 75, 75, 255)
    f1, s1 = pas("YANG SAMA", AB, 190, 990)
    y = tengah(teks_layer("JEMBATAN", f1, MER, s1), 440)
    y = tengah(teks_layer("YANG SAMA", f1, MER, s1), y - 40)
    f3 = ImageFont.truetype(F + "Inter.ttf", 47)
    try:
        ax = f3.get_variation_axes(); f3.set_variation_by_axes([800 if 'eight' in str(x.get('name')) else x.get('default', 0) for x in ax])
    except Exception as e: print('axes', e)
    tengah(teks_layer("Tiga kali belok, tetap balik ke sini.", f3, (255, 255, 255, 255), 7, miring=0), y + 6)

im.convert("RGB").save(out, optimize=True)
print(out, im.size)
