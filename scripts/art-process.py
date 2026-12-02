"""
run17: Gemini で つくった 生の 絵（.run17-art/raw/）を サイト用に する。

  1. 切りぬき（rembg・isnet-general-use・ローカルで 処理＝外に 送らない）→ .run17-art/cut/*.png（つづきから）
  2. 余白を 切って そろえて 置く・縮小・WebP → public/art/
       人物（haru/riko/kiko/emma）: 470×800（10:17・足もとを 下に そろえる）
       ビリモ・モンスター: 512×512（下に そろえる）
       顔（ポートレート）: idle から 顔を 切りだして 256×256
       背景・ワールド: 横 1600（スマホ用に 横 800 も）
  3. src/lib/art/artManifest.ts（ある 絵の 一覧）を 書きだす（ない 絵は SVG の まま）

つかいかた（Python 3.12 の venv。3.15 には onnxruntime が ない）:
  python -m uv venv --python 3.12 .run17-art/venv
  python -m uv pip install --python .run17-art/venv/Scripts/python.exe "rembg[cpu]" pillow numpy
  python -m uv run --no-project --python .run17-art/venv/Scripts/python.exe scripts/art-process.py [--cut-only] [--force]
"""
import json
import os
import sys
import time
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / ".run17-art" / "raw"
CUT = ROOT / ".run17-art" / "cut"
OUT = ROOT / "public" / "art"
MANIFEST_TS = ROOT / "src" / "lib" / "art" / "artManifest.ts"
FORCE = "--force" in sys.argv

HUMANS = {"haru", "riko", "kiko", "emma"}
# 顔の 切りだし（余白を 切った idle の 絵の 中での 割合）: 中心 x・中心 y・一辺（高さに 対する 割合）
FACE_CROP = {
    "haru": (0.5, 0.115, 0.25),
    "riko": (0.5, 0.115, 0.25),
    "kiko": (0.5, 0.125, 0.26),
    "emma": (0.5, 0.095, 0.2),
}


def is_final_char(p: Path) -> bool:
    return p.suffix == ".jpg" and ".c" not in p.stem  # 候補（.c1/.c2/.c3）は つかわない


def keep_card(rgb: Image.Image, cut: Image.Image) -> Image.Image:
    """キコの 白い「A」の カードは rembg が 背景と まちがえて 半とうめいに する。
    もとの 絵で 真っ白（背景）でない ところのうち、体の すぐ 近く（足もとの 影を さけて 上 75%）を 不透明に もどす。"""
    from scipy import ndimage

    a = np.asarray(rgb).astype(np.int16)
    diff = (255 - a).max(axis=2)  # 背景は 254〜255
    alpha = np.asarray(cut.getchannel("A")).astype(np.float32)
    near = ndimage.binary_dilation(alpha > 128, iterations=60)
    near[int(a.shape[0] * 0.75):, :] = False
    # 候補: 背景より 少しでも 色が ある・rembg が うすく した・体の 近く。
    # 髪や マントの ふちの 細い 帯は「オープニング」で けし、カードの ような 太い かたまり だけ のこす
    cand = (diff >= 12) & (alpha < 245) & near
    card = ndimage.binary_opening(cand, iterations=5)
    card = ndimage.binary_dilation(card, iterations=2) & (diff >= 10)
    # 大きな かたまり（カード）だけ。髪と かたの あいだの 小さな すきまの 灰色は のこさない
    lab, n = ndimage.label(card)
    if n:
        sizes = ndimage.sum(card, lab, range(1, n + 1))
        card = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s >= 0.006 * card.size])
    merged = np.where(card, 255, alpha)
    base = np.asarray(cut).copy()
    base[..., :3][card] = np.asarray(rgb)[card]
    base[..., 3] = merged.astype(np.uint8)
    return Image.fromarray(base, "RGBA")


def cut_all() -> None:
    from rembg import new_session, remove

    jobs = []
    for sub in ("characters", "monsters"):
        for p in sorted((RAW / sub).glob("*.jpg")):
            if sub == "characters" and not is_final_char(p):
                continue
            dst = CUT / sub / f"{p.stem}.png"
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
        out = remove(rgb, session=session)
        if src.stem.startswith("kiko-"):
            out = keep_card(rgb, out)
        out.save(dst)
        print(f"切りぬき {i}/{len(jobs)} {src.parent.name}/{src.stem} ({time.time() - t0:.0f}s)", flush=True)


def trim(im: Image.Image) -> Image.Image:
    a = np.asarray(im.getchannel("A"))
    # うすい もや（影の のこり）は 無視して 外わくを きめる
    ys, xs = np.where(a > 24)
    if len(xs) == 0:
        return im
    return im.crop((int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1))


def clean_alpha(im: Image.Image) -> Image.Image:
    """ほぼ 透明な ピクセルは 0 に（WebP を 小さく・ふちの もやを けす）"""
    r, g, b, a = im.split()
    a = a.point(lambda v: 0 if v < 10 else v)
    return Image.merge("RGBA", (r, g, b, a))


def head_top(im: Image.Image) -> int:
    """頭の てっぺんの 行（上に あげた 手や うでは 細いので とばす）。
    1 行の 中で つながった 不透明の いちばん 長い はばが、絵の 高さの 11% を こえた 最初の 行を 頭と みなす。"""
    a = np.asarray(im.getchannel("A")) > 128
    need = 0.11 * im.height
    for y in range(a.shape[0]):
        row = a[y]
        if row.sum() < need:
            continue
        # つながった 区間の 最長
        d = np.diff(np.concatenate(([0], row.astype(np.int8), [0])))
        starts, ends = np.where(d == 1)[0], np.where(d == -1)[0]
        if len(starts) and (ends - starts).max() >= need:
            return y
    return 0


def place(im: Image.Image, cw: int, ch: int, box_w: float, box_h: float, bottom: float, body: float | None = None) -> Image.Image:
    """余白を 切った 絵を cw×ch の 透明な キャンバスに、box に おさまる 大きさで、下の 位置を そろえて 横まんなかに 置く。
    body を わたすと「頭の てっぺん〜足」が キャンバスの 高さ × body に なる 大きさに する（ポーズが ちがっても 背の 高さが そろう）"""
    im = trim(im)
    s = min(cw * box_w / im.width, ch * box_h / im.height)
    if body is not None:
        body_h = im.height - head_top(im)
        s = min(s, ch * body / max(1, body_h))
    w, h = max(1, round(im.width * s)), max(1, round(im.height * s))
    im = im.resize((w, h), Image.LANCZOS)
    canvas = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
    canvas.alpha_composite(im, ((cw - w) // 2, round(ch * (1 - bottom)) - h))
    return canvas


def save_webp(im: Image.Image, dst: Path, quality: int) -> None:
    dst.parent.mkdir(parents=True, exist_ok=True)
    if im.mode == "RGBA":
        im = clean_alpha(im)
        im.save(dst, "WEBP", quality=quality, method=6, alpha_quality=90, exact=False)
    else:
        im.save(dst, "WEBP", quality=quality, method=6)


def export() -> dict:
    files: dict[str, list[str]] = {"characters": [], "portraits": [], "monsters": [], "backgrounds": [], "worlds": []}
    # 人物・ビリモ
    for p in sorted((CUT / "characters").glob("*.png")):
        who, pose = p.stem.split("-", 1)
        im = Image.open(p).convert("RGBA")
        if who in HUMANS:
            # 足の 裏が SVG の 床（170 の うち 166）に くる・頭〜足は 高さの 88%（上に あげた 手の ぶんの 余白を のこす）
            out = place(im, 470, 800, 0.98, 0.97, 0.024, body=0.88)
        else:
            out = place(im, 512, 512, 0.94, 0.94, 0.02)
        save_webp(out, OUT / "characters" / f"{p.stem}.webp", 82)
        files["characters"].append(p.stem)
        # 顔（ポートレート）: 人は idle から（ビリモは 丸いので 全身の 絵を そのまま つかう）
        if who in HUMANS and pose == "idle":
            t = trim(im)
            cx, cy, side = FACE_CROP[who]
            sz = side * t.height
            x0, y0 = cx * t.width - sz / 2, cy * t.height - sz / 2
            face = t.crop((round(x0), round(y0), round(x0 + sz), round(y0 + sz))).resize((256, 256), Image.LANCZOS)
            save_webp(face, OUT / "portraits" / f"{who}.webp", 84)
            files["portraits"].append(who)
    # モンスター
    for p in sorted((CUT / "monsters").glob("*.png")):
        out = place(Image.open(p).convert("RGBA"), 512, 512, 0.92, 0.92, 0.04)
        save_webp(out, OUT / "monsters" / f"{p.stem}.webp", 80)
        files["monsters"].append(p.stem)
    # 背景・ワールド（横 1600 と スマホ用 800）
    for sub in ("backgrounds", "worlds"):
        for p in sorted((RAW / sub).glob("*.jpg")):
            im = Image.open(p).convert("RGB")
            for w, q, suffix in ((1600, 76, ""), (800, 74, "-sm")):
                h = round(im.height * w / im.width)
                save_webp(im.resize((w, h), Image.LANCZOS), OUT / sub / f"{p.stem}{suffix}.webp", q)
            files[sub].append(p.stem)
    return files


def write_manifest(files: dict) -> None:
    total = sum(f.stat().st_size for f in OUT.rglob("*.webp"))
    lines = [
        "// scripts/art-process.py が 書きだす（手で 直さない）。public/art/ に ある 絵の 一覧。",
        "// ここに ない 絵は 今までの SVG を つかう。",
        f"// 合計 {len(list(OUT.rglob('*.webp')))} ファイル・{total / 1024 / 1024:.1f} MB",
        "",
    ]
    for k, v in files.items():
        lines.append(f"export const ART_{k.upper()}: ReadonlySet<string> = new Set({json.dumps(sorted(v))});")
    MANIFEST_TS.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"public/art: {len(list(OUT.rglob('*.webp')))} ファイル・{total / 1024 / 1024:.2f} MB")
    for sub in sorted(d for d in OUT.iterdir() if d.is_dir()):
        s = sum(f.stat().st_size for f in sub.glob("*.webp"))
        print(f"  {sub.name}: {len(list(sub.glob('*.webp')))} ファイル・{s / 1024 / 1024:.2f} MB")


def sheet(paths: list[Path], dst: Path, cols: int, cell: tuple[int, int], label=True) -> None:
    """一覧（コンタクトシート）。透明な 絵は サイトの 色に ちかい こい 緑の 上に 置いて 切りぬきの ふちも 見える ように する"""
    from PIL import ImageDraw

    cw, ch = cell
    lh = 18 if label else 0
    rows = (len(paths) + cols - 1) // cols
    img = Image.new("RGB", (cols * cw, rows * (ch + lh)), (16, 34, 32))
    d = ImageDraw.Draw(img)
    for i, p in enumerate(paths):
        x, y = (i % cols) * cw, (i // cols) * (ch + lh)
        im = Image.open(p).convert("RGBA")
        im.thumbnail((cw - 8, ch - 8), Image.LANCZOS)
        tile = Image.new("RGBA", (cw, ch), (30, 74, 66, 255))
        tile.alpha_composite(im, ((cw - im.width) // 2, (ch - im.height) // 2))
        img.paste(tile.convert("RGB"), (x, y))
        if label:
            d.text((x + 4, y + ch + 2), p.stem, fill=(242, 207, 106))
    dst.parent.mkdir(parents=True, exist_ok=True)
    img.save(dst, quality=84)
    print(f"一覧: {dst.relative_to(ROOT)} ({dst.stat().st_size // 1024} KB)")


def sheets() -> None:
    S = ROOT / "docs" / "run17" / "sheets"
    c = sorted((OUT / "characters").glob("*.webp"))
    sheet([p for p in c if not p.stem.startswith("birimo")], S / "final-characters.jpg", 8, (160, 272))
    sheet([p for p in c if p.stem.startswith("birimo")] + sorted((OUT / "portraits").glob("*.webp")), S / "final-birimo-portraits.jpg", 9, (160, 160))
    m = sorted((OUT / "monsters").glob("*.webp"))
    sheet(m[:50], S / "final-monsters-001-050.jpg", 10, (150, 150))
    sheet(m[50:], S / "final-monsters-051-100.jpg", 10, (150, 150))
    sheet(sorted(p for p in (OUT / "backgrounds").glob("*.webp") if not p.stem.endswith("-sm")), S / "final-backgrounds.jpg", 4, (360, 270))
    sheet(sorted(p for p in (OUT / "worlds").glob("*.webp") if p.stem.endswith("-sm")), S / "final-worlds.jpg", 5, (320, 180))


if __name__ == "__main__":
    os.chdir(ROOT)
    if "--sheets-only" not in sys.argv:
        cut_all()
        if "--cut-only" not in sys.argv:
            write_manifest(export())
    if "--cut-only" not in sys.argv:
        sheets()
