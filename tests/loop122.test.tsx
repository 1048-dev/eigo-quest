/**
 * 改善ループ 122: 保護者ページの「ならったこと」（物語の 文 → 題名・3つ だけ 見せる）・1年の 子への ビリモの ひとこと・はじめての ヒント。
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { WeeklyPanel } from "@/components/parent/WeeklyPanel";
import { getLesson } from "@/lib/curriculum";
import { companionLine } from "@/lib/game/companion";
import { buildWeeklyDigest, parentTopicJa, weeklyCommentJa } from "@/lib/report/weeklyDigest";

const read = (f: string) => readFileSync(f, "utf8").replace(/\r\n/g, "\n");
const week = (from: number, n: number) => buildWeeklyDigest({ today: "2026-12-21", completedLessons: new Map(Array.from({ length: n }, (_, i) => [from + i, "2026-12-20"] as [number, string])), attempts: [] });

describe("改善ループ 122: 保護者ページ", () => {
  it("長い 単元名（物語の 場面）は レッスンの 題名に・みじかい 単元名は そのまま", () => {
    expect(parentTopicJa(getLesson(849)!)).toBe("いちぶだけ さんせい"); // ループ 213
    expect(parentTopicJa(getLesson(852)!)).toBe("みんなの いけんを きこう");
    expect(parentTopicJa(getLesson(3)!)).toBe("あいさつ・ちょうし");
  });
  it("1,200 レッスン ぜんぶ: 見出しは 空で なく、スマホの 2行に 入る 長さ", () => {
    const long: string[] = [];
    for (let n = 1; n <= 1200; n++) { const t = parentTopicJa(getLesson(n)!); expect(t.length, `L${n}`).toBeGreaterThan(0); if ([...t].length > 36) long.push(`L${n} ${t}`); }
    expect(long).toEqual([]);
  });
  it("ならった ことは 3つ 見せて、のこりは「ほかの」に たたむ（中身は ぜんぶ ある）", () => {
    const html = renderToStaticMarkup(<WeeklyPanel week={week(1, 12)} newWords={0} />);
    const [shown, folded] = html.split('data-testid="learned-more"');
    expect(shown.match(/>L\d+<\/span>/g)).toHaveLength(3);
    expect(folded).toContain("この1週間のほかの4回も見る");
    expect(folded).toContain("ほか 5回のレッスン");
    expect(folded.split("これから学ぶ単元")[0].match(/>L\d+<\/span>/g)).toHaveLength(4);
    expect(renderToStaticMarkup(<WeeklyPanel week={week(1, 3)} newWords={0} />)).not.toContain("learned-more");
  });
  it("ひとことは 画面に ある 見出し（ならったこと）を いう", () => {
    const c = weeklyCommentJa({ lessonsThisWeek: 5, lessonsLastWeek: 0, studyDaysThisWeek: 3 }, 5);
    expect(c).toContain("「ならったこと」を開くと");
    expect(c).not.toContain("表現」を、おうちでも");
  });
});

describe("改善ループ 122: 子どもの 画面", () => {
  it("小1・小2 の ビリモは 書く ことの アドバイス（大文字）を しない", () => {
    const base = { playerName: "メイ", streakDays: 1, coins: 0, lessonsCleared: 5, weakestSkill: "SCHOOL_TEST" as const };
    expect(companionLine({ ...base, kana: true }).text).not.toMatch(/おおもじ|もじを かく/);
    expect(companionLine({ ...base, kana: false }).text).toContain("大文字");
  });
  it("ヒントは ほかの ボタンを おしたら しまう・ヒントの 中の ボタンは べつ", () => {
    const s = read("src/components/lesson/LessonGames.tsx");
    expect(s).toContain(`el?.closest?.("button") && !el.closest("[data-testid='step-hint']")`);
    expect(s).toContain(`document.removeEventListener("click", started)`);
  });
  it("としょかんの おすすめの 題は 切らない・小さい「ゅ」を 行の はじめに しない", () => {
    expect(read("src/app/library/page.tsx")).not.toMatch(/truncate[^>]*>\{pick\./);
    expect(read("src/app/globals.css")).toMatch(/\.ja-prose \{[^}]*line-break: strict/);
  });
});
