/**
 * 改善ループ 17: スマホの 字を 大きく した 家（ブラウザの 基本の 字 130%）
 *  - 上の バー: 名前は 4文字まで 見せる・「かわる」は 1行・「おうちの かた」は 2行に なれる
 *  - レッスンの はじめの ひとこと: 文に 11字ぶんの はば・ボタンは 入らなければ 下の 行
 *  - まとめの そうさ: 字は 1行の まま・ボタンの 列が 下の 行へ
 *  - テストの ながい 選択肢: 大きい 字の とき 1列（lt-col-grid）。ロボットの つかう grid-cols-2 は のこす
 *  - コインの 数は ja-JP で 書く（サーバーと ブラウザで おなじ 字。hydration）
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const read = (f: string) => readFileSync(path.join(process.cwd(), f), "utf8");

describe("改善ループ 17: 大きい 字", () => {
  it("上の バーの 名前は min-w-[4em]・かわるは whitespace-nowrap・おうちの方は overflow-wrap:normal", () => {
    const s = read("src/components/account/AccountBar.tsx");
    expect(s).toMatch(/className="min-w-\[4em\] flex-1 truncate/);
    expect(s).toMatch(/btn btn-coin [^"]*shrink-0[^"]*whitespace-nowrap/);
    expect(s).toMatch(/onClick=\{openParent\} className="[^"]*\[overflow-wrap:normal\]/);
  });
  it("ステップの ひとことは flex-wrap と min-w-[11em]", () => {
    const s = read("src/components/lesson/LessonGames.tsx");
    expect(s).toContain('className="card flex flex-wrap items-center gap-3 p-3" role="note" data-testid="step-hint"');
    expect(s).toContain('className="min-w-[11em] flex-1 text-sm font-bold"');
  });
  it("まとめの そうさの 行は flex-wrap・whitespace-nowrap", () => {
    expect(read("src/components/recap/RecapPlayer.tsx")).toContain('className="flex flex-wrap items-center justify-between gap-2 whitespace-nowrap"');
  });
  it("テストの ながい 選択肢は lt-col-grid（grid-cols-2 は のこす）", () => {
    const s = read("src/components/test/QuestionView.tsx");
    expect(s).toMatch(/grid grid-cols-2 gap-3 \$\{q\.choices\.some\(\(c\) => shown\(c\.label\)\.length > 10\) \? "lt-col-grid max-\[380px\]:grid-cols-1" : ""\}/);
    expect(read("src/app/globals.css")).toMatch(/@media \(max-width: 18em\)[\s\S]*\.lt-col-grid \{ grid-template-columns: minmax\(0, 1fr\); \}/);
  });
  it("うごく/フリーズ・おてほん/いってみる は lt-col・かいわの 立ち絵は lt-hide", () => {
    expect(read("src/components/lesson/LessonGames.tsx")).toContain('<div className="lt-col mt-4 flex gap-3">');
    expect(read("src/components/speech/SpeakCheck.tsx")).toContain('<div className="lt-col flex gap-2">');
    expect(read("src/components/lesson/ConversationStep.tsx")).toContain("`lt-hide shrink-0 max-[380px]:hidden ${talking");
    expect(read("src/app/globals.css")).toMatch(/@media \(max-width: 18em\)[\s\S]*\.lt-hide \{ display: none; \}/);
  });
  it("コインの 数は ja-JP", () => {
    expect(read("src/components/common/CoinBadge.tsx")).toContain('toLocaleString("ja-JP")');
  });
});
