/**
 * 改善ループ 123: 1年の なかば・3年・4年の 子の 画面（数の シール・先週との くらべ・文の 問題・まとめの 絵・むずかしい ことば）。
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { ReportLinks, WeeklyPanel } from "@/components/parent/WeeklyPanel";
import { ALL_ITEMS, getLesson, itemsInRange } from "@/lib/curriculum";
import { makeQuestion } from "@/lib/curriculum/questions";
import { emojiFit } from "@/lib/game/stickers";
import { buildRecapScript } from "@/lib/recap/script";
import { buildWeeklyDigest, shiftDay } from "@/lib/report/weeklyDigest";

const read = (f: string) => readFileSync(f, "utf8").replace(/\r\n/g, "\n");
const stickers = JSON.parse(readFileSync("content/stickers.json", "utf8")) as [number, string, string, string][];

describe("改善ループ 123: シール", () => {
  it("絵文字が 2つ いじょうの シールだけ 小さく（1つの 絵は いつもの 大きさ。つなぎの 絵文字・国旗も 1つ）", () => {
    const small = stickers.filter((s) => emojiFit(s[1]) !== "").map((s) => s[2]);
    expect(small).toEqual(["thirteen", "twenty", "thirty", "thousand"]);
    expect(emojiFit("1️⃣3️⃣")).toContain("whitespace-nowrap");
    expect(emojiFit("1️⃣0️⃣0️⃣0️⃣")).toContain("w-[2.8em]");
    for (const one of ["🧑‍🤝‍🧑", "👩🏽‍🏫", "🏃‍♀️", "🔟", "2️⃣", "🇯🇵", "❤️", ""]) expect(emojiFit(one), one).toBe("");
  });
});

describe("改善ループ 123: 保護者ページ", () => {
  const today = "2026-12-21";
  /** きのうまで 毎日 2回。きょうは todayLessons 回 */
  const daily = (todayLessons: number, days = 20) => {
    const m = new Map<number, string>();
    let n = 1;
    for (let d = days; d >= 1; d--) for (let i = 0; i < 2; i++) m.set(n++, shiftDay(today, -d));
    for (let i = 0; i < todayLessons; i++) m.set(n++, today);
    return buildWeeklyDigest({ today, completedLessons: m, attempts: [] });
  };
  it("毎日 おなじ だけ する 子: 朝（きょうは まだ）でも「先週と同じ」", () => {
    expect(daily(0)).toMatchObject({ lessonsThisWeek: 12, lessonsLastWeek: 12 });
    expect(daily(2)).toMatchObject({ lessonsThisWeek: 14, lessonsLastWeek: 14 });
    expect(renderToStaticMarkup(<WeeklyPanel week={daily(0)} newWords={0} />)).toContain("（先週と同じ）");
  });
  it("ほんとうに へった 週は へったと 出す", () => {
    const w = buildWeeklyDigest({ today, completedLessons: new Map([[1, "2026-12-09"], [2, "2026-12-10"], [3, "2026-12-18"]]), attempts: [] });
    expect(renderToStaticMarkup(<WeeklyPanel week={w} newWords={0} />)).toContain("（先週は 2回）"); // loop141: へった 週は マイナスで なく 先週の 回数
  });
  it("「・」で はじまる 行を つくらない・ワークブックの（Lesson ○〜○）は ひとかたまり", () => {
    expect(renderToStaticMarkup(<WeeklyPanel week={daily(0)} newWords={0} />)).not.toMatch(/>・(学習した日|合格したテスト)/);
    const html = renderToStaticMarkup(<ReportLinks childId="k" reports={{ months: [], workbook: { pack: 6, start: 101, end: 120, url: "/workbooks/month-06.pdf" }, prevWorkbook: null } as never} />);
    expect(html.replace(/<!-- -->/g, "")).toContain('<span class="whitespace-nowrap">（Lesson 101〜120）</span>');
  });
});

describe("改善ループ 123: 子どもの 画面", () => {
  it("L764: 選択肢が 文の とき「きこえた ぶんは どれ？」・ことばの ときは いままで どおり", () => {
    const phonics = ALL_ITEMS.filter((i) => i.kind === "PHONICS" && i.lessonNo >= 750 && i.lessonNo <= 770);
    const asked = phonics.map((i) => ({ i, q: makeQuestion(i, "phonics_sound", itemsInRange(740, 770), () => 0.4, 0, { lessonNo: 764 }) }));
    const sentences = asked.filter(({ q, i }) => /^きこえた (ことば|ぶん)は どれ/.test(q.promptJa) && /\s/.test(i.text) && /[.?!]/.test(i.text));
    expect(sentences.length).toBeGreaterThan(0);
    for (const { q } of sentences) expect(q.promptJa).toContain("きこえた ぶんは どれ？");
  });
  it("まとめの はじめの 絵は ぜんぶ ちがう（1,200 レッスン）。L5 は hello だけ 👋・L71 の 数は のこる", () => {
    const preview = (n: number) => buildRecapScript(getLesson(n)!).segments[0]!.preview ?? [];
    for (let n = 1; n <= 1200; n++) {
      const e = preview(n).map((p) => p.emoji);
      expect(new Set(e).size, `L${n} ${e.join(" ")}`).toBe(e.length);
      expect(e.length, `L${n}`).toBeGreaterThan(0);
    }
    expect(preview(5).filter((p) => p.emoji === "👋").map((p) => p.en)).toEqual(["hello"]);
    expect(preview(71)).toHaveLength(4);
  });
  it("3・4年の 子も 見る 画面に「語彙・筆記・総合習得率・推移グラフ・優先的」を 出さない", () => {
    for (const f of ["src/app/dashboard/page.tsx", "src/components/dashboard/MasteryRadar.tsx"]) {
      const shown = read(f).replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
      expect(shown, f).not.toMatch(/語彙|筆記|総合習得率|推移グラフ|優先的/);
    }
  });
  it("ランキングが からの とき、どう したら のるかを いう・レッスンの 画面に レベルの きごうを 出さない", () => {
    expect(read("src/app/ranking/page.tsx")).toContain("ここに なまえが のるよ");
    expect(read("src/components/lesson/LessonPlayer.tsx")).not.toContain("（${lesson.level}）");
  });
});
