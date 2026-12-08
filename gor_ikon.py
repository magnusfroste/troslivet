#!/usr/bin/env python3
"""gor_ikon.py – ikoner för Troslivet: grön ruta med en munk (cirkeldiagram) som är
till hälften guld. Motiv ur spelet (52 %-diagrammet), ingen bokstav."""
from PIL import Image, ImageDraw

GREEN = (63, 122, 74, 255)
CREAM = (253, 248, 236, 255)
GOLD = (232, 181, 58, 255)


def icon(size, full_bleed=False, safe=1.0):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if full_bleed:
        d.rectangle([0, 0, S, S], fill=GREEN)
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=GREEN)
    k = S * safe
    m = (S - k) / 2
    box = [m + k * 0.16, m + k * 0.16, m + k * 0.84, m + k * 0.84]
    w = int(k * 0.22)
    d.arc(box, 0, 360, fill=CREAM, width=w)
    d.arc(box, -90, 98, fill=GOLD, width=w)
    return im.resize((size, size), Image.LANCZOS)


def og():
    W, H = 1200, 630
    im = Image.new("RGB", (W, H), (247, 242, 230))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, W, 12], fill=GREEN)
    # munk
    cx, cy, r, w = 300, 315, 150, 54
    d.arc([cx - r, cy - r, cx + r, cy + r], 0, 360, fill=GREEN, width=w)
    d.arc([cx - r, cy - r, cx + r, cy + r], -90, 98, fill=GOLD, width=w)
    font = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
    small = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    try:
        f1 = ImageFont.truetype(font, 96)
        f2 = ImageFont.truetype(small, 40)
        f3 = ImageFont.truetype(small, 30)
    except Exception:
        f1 = f2 = f3 = None
    d.text((520, 200), "Troslivet", fill=(38, 48, 42), font=f1)
    d.text((524, 330), "Hur Sverige tror, då och nu", fill=(63, 122, 74), font=f2)
    d.text((524, 400), "Religionskunskap åk 4–6", fill=(80, 88, 80), font=f3)
    im.save("public/og.png")


if __name__ == "__main__":
    from PIL import ImageFont
    p = "public/"
    icon(512).save(p + "icon-512.png")
    icon(192).save(p + "icon-192.png")
    icon(48).save(p + "favicon-48.png")
    icon(180, full_bleed=True).save(p + "apple-touch-icon.png")
    icon(512, full_bleed=True, safe=0.8).save(p + "icon-maskable-512.png")
    icon(192, full_bleed=True, safe=0.8).save(p + "icon-maskable-192.png")
    og()
    print("ikoner och og skrivna")
