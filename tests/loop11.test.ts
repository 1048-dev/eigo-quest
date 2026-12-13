/**
 * 改善ループ 11: 子どもの 指で おせる 大きさ・読める 字（scripts/loop11-taps.ts で 見つけた もの）が もどらない ように。
 * ブラウザの 計算は scripts/loop11-taps.ts（check:all には 入れて いない）。ここは ソースの 形だけ 見る。
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const src = (f: string) => readFileSync(f, "utf8");

describe("改善ループ 11: おせる 大きさ", () => {
  it("レッスン・テスト・ちからだめし・としょかんの「もどる」は 40px（min-h-10）", () => {
    for (const f of ["src/components/lesson/LessonPlayer.tsx", "src/components/test/TestRunner.tsx", "src/components/yearly/YearlyView.tsx"]) {
      const line = src(f).split("\n").find((l) => l.includes(">◀ マップ</Link>"));
      expect(line, f).toMatch(/min-h-10/);
    }
    for (const f of ["src/components/library/ChantView.tsx", "src/components/library/StoryView.tsx", "src/components/library/TalkView.tsx"]) {
      const line = src(f).split("\n").find((l) => l.includes(">◀ としょかん</Link>"));
      expect(line, f).toMatch(/min-h-10/);
    }
  });

  it("上の バーの「かわる」「おうちの方」は 40px・字は 12px", () => {
    const s = src("src/components/account/AccountBar.tsx");
    expect(s).toMatch(/btn btn-coin !inline-flex min-h-10 [^"]*items-center/);
    expect(s).toMatch(/onClick=\{openParent\} className="min-h-10 [^"]*text-xs/);
  });

  it("いまの ステップの 名前は スマホで 12px（text-[10px] は ほかの ステップだけ）", () => {
    for (const f of ["src/components/lesson/LessonPlayer.tsx", "src/components/recap/RecapPlayer.tsx"]) {
      const line = src(f).split("\n").find((l) => l.includes('aria-current={') && l.includes("min-h-[24px]"))!;
      const base = line.match(/className=\{`([^$]*)\$\{/)![1];
      expect(base, f).not.toMatch(/text-\[10px\]/);
    }
  });

  it("ずかんの 小さい カードの 番号・ほしは 10px 以上", () => {
    const css = src("src/app/globals.css");
    const px = (sel: string) => Number(css.match(new RegExp(`${sel.replace(/\./g, "\\.")} \\{[^}]*font-size: (\\d+)px`))![1]);
    expect(px(".mcard-sm .mcard-head")).toBeGreaterThanOrEqual(11);
    expect(px(".mcard-sm .mcard-stars")).toBeGreaterThanOrEqual(10);
  });
});
