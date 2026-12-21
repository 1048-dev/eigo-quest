/**
 * 改善ループ 125: 6年の はじめの 2か月（L45）・4年の 3か月め（L90）・1年の 半年（L180）の 子の 画面。
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { speedLabel } from "@/lib/curriculum/speedLabel";
import { keepParens } from "@/components/yearly/YearlyView";
import { yearlySpec } from "@/lib/yearly/spec";

const read = (f: string) => readFileSync(f, "utf8").replace(/\r\n/g, "\n");

describe("改善ループ 125: スピードリスニングの はやさ", () => {
  it("かなの 子には「ばいそく」を 出さない（ゆっくり／ふつう／はやい）。漢字の 子は 数の まま", () => {
    expect([0.8, 1, 1.2].map((r) => speedLabel(r, true))).toEqual(["ゆっくり", "ふつうの はやさ", "はやい"]);
    expect(speedLabel(1.2, false)).toBe("1.2ばいそく");
    for (const f of ["src/components/lesson/LessonSteps.tsx", "src/components/test/QuestionView.tsx"]) {
      const s = read(f);
      expect(s).toContain("speedLabel(");
      expect(s).not.toMatch(/\}ばいそく/);
    }
  });
});

describe("改善ループ 125: アリーナ・ランキング", () => {
  it("のこりの アリーナの 数を「つぎの ボスで ひらく 数」の ように いわない", () => {
    const s = read("src/components/arena/ArenaList.tsx");
    expect(s).not.toContain("🔒 ボスを たおすと、あと");
    expect(s).toContain("ボスを たおす たびに アリーナが ふえるよ（ぜんぶで あと");
  });
  it("ほかの 子だけ のって いて じぶんが いない ときも、どう したら のるかを いう", () => {
    const s = read("src/app/ranking/page.tsx");
    expect(s).toContain('!rows.some((r) => r.isMe)');
    expect(s).toContain("きみの なまえも のるよ！");
  });
});

describe("改善ループ 125: ちからだめし", () => {
  it("はじめての 子には「1ねんで どれだけ のびたか」では なく「いまの ちから」", () => {
    const s = read("src/components/yearly/YearlyView.tsx");
    expect(s).toMatch(/\{last\n\s+\? k\("1年で どれだけ のびたか/);
    expect(s).toContain("いまの ちからを たしかめよう！ 1ねんごに もういちど うけると");
    expect(s.match(/"いまの ちからを[^"]*"/)?.[0]).not.toMatch(/[一-龠]/);
  });
  it("かっこ（…）は ひとかたまり（「（🔊で／きける）」と 切れない）", () => {
    const html = renderToStaticMarkup(<p>{keepParens(`10もん・${yearlySpec(1).formatJa.reading}`)}</p>);
    expect(html).toContain('<span class="inline-block">（🔊で きける）</span>');
    expect(keepParens("かっこ なし")).toBe("かっこ なし");
  });
});

describe("改善ループ 125: こまかい 表示", () => {
  it("ステータスの 6つの 力の なまえは 1 行（「がっこうの／テスト」に しない）", () => {
    expect(read("src/app/dashboard/page.tsx")).toContain('<th className="whitespace-nowrap py-2 pr-2 text-left font-black">');
  });
  it("まとめの ふきだしの「…」は ひとかたまり・ことばの カードは ながい ことばで はみ出さない", () => {
    const s = read("src/components/recap/RecapPlayer.tsx");
    expect(s).toContain('.split(/(「[^「」]*」)/)');
    expect(s).toContain("flex min-w-16 flex-col");
    expect(s).not.toContain("flex w-16 flex-col");
  });
  it("ふくしゅうクエストの 見出しは「Lesson 90」（90 こめの クエストに 読めない）", () => {
    expect(read("src/components/test/TestRunner.tsx")).toContain("<span className=\"whitespace-nowrap\">Lesson {session.assessment.rangeEnd}</span>");
  });
  it("図鑑: まだの モンスターは はじめ 9 ひき・ボタンで ぜんぶ（もって いる モンスターは いつも ぜんぶ）", () => {
    const s = read("src/app/gacha/page.tsx");
    expect(s).toContain("const UNKNOWN_PREVIEW = 9;");
    expect(s).toContain("ownedMap.has(m.id) || unknown++ < UNKNOWN_PREVIEW");
    expect(s).toContain('data-testid="dex-more"');
  });
});
