#!/usr/bin/env python3
"""
FINAL 4: 1か月ワークブック（public/workbooks/month-NN.pdf）の 子どもの ページに、その 学年より うえの 漢字が ないか しらべる。
  - 子どもの ページ = さいしょの「Session」の ページ 〜「こたえ・よみあげ文」の まえ（表紙と こたえは おうちの方用）
  - 学年 = No.N の レッスン（20 × N）を する 子の 学年。1・2年は 漢字 0、3年は 1〜2年の 漢字 … 6年は 1〜5年の 漢字
  python scripts/workbook-kanji-check.py [N,N,...]   … 問題が あれば 終了コード 1。pymupdf が なければ 終了コード 3（とばす）
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
try:
    import pymupdf  # type: ignore
except Exception:  # noqa: BLE001
    print("pymupdf が ないので とばした")
    sys.exit(3)

up_to = {int(k): set(v) for k, v in json.loads((ROOT / "scripts" / "data" / "grade-kanji.json").read_text(encoding="utf-8"))["upTo"].items()}
packs = [int(x) for x in sys.argv[1].split(",")] if len(sys.argv) > 1 else list(range(1, 61))
problems = 0
for pk in packs:
    f = ROOT / "public" / "workbooks" / f"month-{pk:02d}.pdf"
    if not f.exists():
        continue
    d = pymupdf.open(str(f))
    grade = min(6, ((pk - 1) * 20) // 200 + 1)
    allowed = up_to.get(grade - 1, set()) if grade >= 3 else set()
    start = next((i for i in range(d.page_count) if d[i].get_text().startswith("Session")), 0)
    found: dict[str, int] = {}
    for i in range(start, d.page_count):
        t = d[i].get_text()
        if t.startswith("こたえ・よみあげ文"):
            break
        for ch in re.findall(r"[一-鿿]", t):
            if ch not in allowed:
                found.setdefault(ch, i + 1)
    if found:
        problems += len(found)
        print(f"No.{pk}（{grade}年）: " + " ".join(f"{k}(p.{v})" for k, v in found.items()))
print(f"ワークブック {len(packs)} 冊: 学年より うえの 漢字 {problems}")
sys.exit(1 if problems else 0)
