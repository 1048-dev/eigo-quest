"""
run18: 小物（props）の 生の 絵（.run18-art/raw/props/）を サイト用に する。

  1. 切りぬき（rembg・isnet-general-use・ローカル）→ .run18-art/cut/props/*.png（つづきから）
  2. 余白を 切る → 長い 辺を そろえて 縮小 → WebP → public/art/props/
  3. src/lib/art/propsManifest.ts（ある 小物の 一覧と 大きさ）を 書きだす（ない 小物は SVG の まま）
  4. 一覧（コンタクトシート）docs/run18/sheets/props-raw.jpg・props-final.jpg

つかいかた（run17 の venv を つかう）:
  .run17-art/venv/Scripts/python.exe scripts/art-props.py [--force] [--sheet-raw] [--only KEY,KEY]
    --sheet-raw   生の 絵の 一覧だけ つくる（目で 見る 用・切りぬき しない）
"""
import json
import os
import sys
import time
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / ".run18-art" / "raw" / "props"
CUT = ROOT / ".run18-art" / "cut" / "props"
OUT = ROOT / "public" / "art" / "props"
MANIFEST_TS = ROOT / "src" / "lib" / "art" / "propsManifest.ts"
SHEETS = ROOT / "docs" / "run18" / "sheets"
FORCE = "--force" in sys.argv
ONLY = None
if "--only" in sys.argv:
    ONLY = set(sys.argv[sys.argv.index("--only") + 1].split(","))

# 長い 辺の ピクセル（マップは 横 360 の viewBox。タブレットで 2〜3 倍に なっても あらく ならない 大きさ）
LONG_SIDE = {"relief-wall-a": 720, "relief-wall-b": 640, "boss-gate": 640, "summon-circle": 960, "stage-floor": 960}
DEFAULT_LONG = 512


def raw_files() -> list[Path]:
    return sorted(p for p in RAW.glob("*.*") if p.suffix in (".png", ".jpg", ".webp") and (ONLY is None or p.stem in ONLY))


def cut_all() -> None:
    from rembg import new_session, remove

    jobs = []
    for p in raw_files():
        dst = CUT / f"{p.stem}.png"
        if dst.exists() and not FORCE and dst.stat().st_mtime >= p.stat().st_mtime:
            continue
        jobs.append((p, dst))
    if not jobs:
        print("切りぬき: ぜんぶ すんで いる")
        return
    session = new_session("isnet-general-use")
    t0 = time.time()
    for i, (src, dst) in enumerate(jobs, 1):
        dst.parent.mkdir(parents=True, exist_ok=True)
        rgb = Image.open(src).convert("RGB")
        remove(rgb, session=session).save(dst)
        print(f"切りぬき {i}/{len(jobs)} {src.stem} ({time.time() - t0:.0f}s)", flush=True)


def trim(im: Image.Image) -> Image.Image:
    a = np.asarray(im.getchannel("A"))
    ys, xs = np.where(a > 24)
    if len(xs) == 0:
        return im
    return im.crop((int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1))


def clean_alpha(im: Image.Image) -> Image.Image:
    r, g, b, a = im.split()
    a = a.point(lambda v: 0 if v < 10 else v)
    return Image.merge("RGBA", (r, g, b, a))


def export() -> dict[str, tuple[int, int]]:
    sizes: dict[str, tuple[int, int]] = {}
    OUT.mkdir(parents=True, exist_ok=True)
    for p in sorted(CUT.glob("*.png")):
        im = trim(Image.open(p).convert("RGBA"))
        long = LONG_SIDE.get(p.stem, DEFAULT_LONG)
        s = min(1.0, long / max(im.width, im.height))
        im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)
        clean_alpha(im).save(OUT / f"{p.stem}.webp", "WEBP", quality=80, method=6, alpha_quality=90, exact=False)
        sizes[p.stem] = (im.width, im.height)
    return sizes


def write_manifest(sizes: dict[str, tuple[int, int]]) -> None:
    total = sum(f.stat().st_size for f in OUT.glob("*.webp"))
    lines = [
        "// scripts/art-props.py が 書きだす（手で 直さない）。public/art/props/ に ある 小物の 絵と 大きさ（px）。",
        "// ここに ない 小物は 今までの SVG を つかう。",
        f"// 合計 {len(sizes)} ファイル・{total / 1024:.0f} KB",
        "",
        "export const ART_PROPS: Readonly<Record<string, { w: number; h: number }>> = {",
    ]
    for k, (w, h) in sorted(sizes.items()):
        lines.append(f"  {json.dumps(k)}: {{ w: {w}, h: {h} }},")
    lines.append("};")
    MANIFEST_TS.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"public/art/props: {len(sizes)} ファイル・{total / 1024:.0f} KB")


def sheet(paths: list[Path], dst: Path, cols: int, cell: tuple[int, int], bg=(30, 74, 66)) -> None:
    cw, ch = cell
    lh = 18
    rows = (len(paths) + cols - 1) // cols
    img = Image.new("RGB", (cols * cw, rows * (ch + lh)), (16, 34, 32))
    d = ImageDraw.Draw(img)
    for i, p in enumerate(paths):
        x, y = (i % cols) * cw, (i // cols) * (ch + lh)
        im = Image.open(p).convert("RGBA")
        im.thumbnail((cw - 8, ch - 8), Image.LANCZOS)
        tile = Image.new("RGBA", (cw, ch), (*bg, 255))
        tile.alpha_composite(im, ((cw - im.width) // 2, (ch - im.height) // 2))
        img.paste(tile.convert("RGB"), (x, y))
        d.text((x + 4, y + ch + 2), p.stem, fill=(242, 207, 106))
    dst.parent.mkdir(parents=True, exist_ok=True)
    img.save(dst, quality=84)
    print(f"一覧: {dst.relative_to(ROOT)} ({dst.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    os.chdir(ROOT)
    if "--sheet-raw" in sys.argv:
        sheet(raw_files(), ROOT / ".run18-art" / "raw-sheet.jpg", 6, (300, 300), bg=(255, 255, 255))
        sys.exit(0)
    cut_all()
    write_manifest(export())
    sheet(sorted(RAW.glob("*.*")), SHEETS / "props-raw.jpg", 6, (240, 240), bg=(255, 255, 255))
    sheet(sorted(OUT.glob("*.webp")), SHEETS / "props-final.jpg", 6, (240, 240))
