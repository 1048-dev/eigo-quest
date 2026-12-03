"""run18 ステップ 5: まえ（docs/run18/screens/before）と あと（docs/run18/screens/after）を ならべた 一覧を つくる。

  python scripts/run18-before-after.py

→ docs/run18/sheets/before-after-map-430.jpg・before-after-map-1024.jpg・before-after-pages.jpg
1 くみ = 左が まえ・右が あと。ページの 画像は 小物の ある ところだけ 切りぬく。
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
BEFORE = ROOT / "docs/run18/screens/before"
AFTER = ROOT / "docs/run18/screens/after"
OUT = ROOT / "docs/run18/sheets"
BG = (16, 24, 20)
INK = (242, 207, 106)


def font(size: int):
    for name in ("meiryo.ttc", "YuGothM.ttc", "msgothic.ttc", "arial.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def load(folder: Path, name: str, crop: str | None) -> Image.Image | None:
    p = folder / name
    if not p.exists():
        return None
    im = Image.open(p).convert("RGB")
    w, h = im.size
    if crop == "top":
        im = im.crop((0, 0, w, min(h, int(w * 2.2))))
    elif crop == "bottom":
        im = im.crop((0, max(0, h - int(w * 0.75)), w, h))
    return im


def sheet(pairs: list[tuple[str, str, str | None]], out: str, cell_w: int, cols: int) -> None:
    f = font(22)
    label_h = 34
    cells = []
    for name, title, crop in pairs:
        b, a = load(BEFORE, name, crop), load(AFTER, name, crop)
        if not (b and a):
            print("skip", name)
            continue
        scale = cell_w / b.width
        b = b.resize((cell_w, int(b.height * scale)))
        a = a.resize((cell_w, int(a.height * cell_w / a.width)))
        h = max(b.height, a.height)
        c = Image.new("RGB", (cell_w * 2 + 12, h + label_h), BG)
        c.paste(b, (0, label_h))
        c.paste(a, (cell_w + 12, label_h))
        d = ImageDraw.Draw(c)
        d.text((6, 4), f"まえ  {title}", fill=(200, 200, 200), font=f)
        d.text((cell_w + 18, 4), "あと（run18）", fill=INK, font=f)
        cells.append(c)
    if not cells:
        return
    rows = [cells[i:i + cols] for i in range(0, len(cells), cols)]
    gap = 20
    width = max(sum(c.width for c in r) + gap * (len(r) + 1) for r in rows)
    height = sum(max(c.height for c in r) for r in rows) + gap * (len(rows) + 1)
    out_im = Image.new("RGB", (width, height), (8, 12, 10))
    y = gap
    for r in rows:
        x = gap
        for c in r:
            out_im.paste(c, (x, y))
            x += c.width + gap
        y += max(c.height for c in r) + gap
    OUT.mkdir(parents=True, exist_ok=True)
    out_im.save(OUT / out, quality=78)
    print(out, out_im.size)


MAP = [
    ("map-w01-02.jpg", "W1 かべ・クリスタル"),
    ("map-w01-03.jpg", "W1 宝箱・木"),
    ("map-w01-10.jpg", "W1→W2 ボスの 門"),
    ("map-w10-03.jpg", "W9 そらの大陸"),
    ("map-w10-05.jpg", "W9 そら（つづき）"),
    ("map-w25-03.jpg", "W24〜25"),
    ("map-w38-03.jpg", "W37〜38"),
    ("map-w38-05.jpg", "W38〜39"),
]

if __name__ == "__main__":
    sheet([(f"430-{n}", t, None) for n, t in MAP], "before-after-map-430.jpg", 330, 2)
    sheet([(f"1024-{n}", t, None) for n, t in MAP[:4]], "before-after-map-1024.jpg", 560, 1)
    sheet([
        ("430-gacha.jpg", "ガチャ（召喚の 魔法陣）", "top"),
        ("430-library.jpg", "パレード（足もとの 舞台）430", "bottom"),
        ("1024-who.jpg", "パレード 1024", "bottom"),
        ("1024-gacha.jpg", "ガチャ 1024", "top"),
        ("430-dashboard.jpg", "ダッシュボード 下の パレード", "bottom"),
        ("430-lesson-01-teacher.jpg", "レッスン 下の パレード", "bottom"),
    ], "before-after-pages.jpg", 360, 2)
