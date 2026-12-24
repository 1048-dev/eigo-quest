/**
 * 改善ループ 215（ElevenLabs の クレジットが 0 → 声が かわらない 日本語 だけ）:
 *  1. あたらしい みかた: おなじ ことばの 日本語の ゆれ（ロールプレイの どうぶつ名を カードと おなじ ひらがなに・L279・L291）
 *  2. ランダム 25 レッスン（L92 Thank you・L433 じまん・L733 すの なかで・L647・L688・L67・L15）
 *  3. 画面の 日本語（レアしょうかんけん・アリーナ「かく」・おうちの方へ・おしらせの 召喚画面）
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, FILE_OPS } from "../scripts/loop215-content.mjs";

type Op = [number, string, unknown, unknown];
const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i].subtitleJa ?? "";
const src = (f: string) => readFileSync(f, "utf8");

describe("ループ 215: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない", () => {
    expect(execFileSync(process.execPath, ["scripts/loop215-content.mjs", "--dry"], { encoding: "utf8" })).toMatch(/dry: 0 かえた/);
  });

  it("声に はいる ところ（say・subtitleEn・黒板・英語）は かえて いない", () => {
    expect((OPS as Op[]).length).toBe(13);
    for (const [n, path] of OPS as Op[]) {
      expect(path, `L${n}`).not.toMatch(/\.(say|subtitleEn|items|en)(\.|$)/);
      expect(path, `L${n}`).toMatch(/(subtitleJa|\.ja)$/);
    }
    for (const [f] of FILE_OPS as [string][]) expect(f).toBe("content/announcements.json");
  });

  it("ロールプレイの どうぶつ名は カードと おなじ ひらがな", () => {
    for (const n of [101, 107, 109, 110, 113, 114, 119, 120]) {
      expect(JSON.stringify(lesson(n)), `L${n}`).not.toMatch(/カニ|アザラシ|フクロウ|カエル|カメ|ヘビ/);
    }
    expect(seg(279, 11)).not.toContain("そっと なでて。うさぎを");
    expect(lesson(291).vocab[2].ja).toContain("ビーチ");
  });

  it("ランダム 25 レッスンの なおし", () => {
    expect(seg(92, 19)).toContain("Thank you.（ありがとう）");
    expect(seg(433, 7)).toContain("じまん");
    expect(JSON.stringify(lesson(733))).not.toContain("じぶんの すで");
    expect(seg(647, 6)).not.toContain("かれを");
  });

  it("画面の 日本語", () => {
    expect(src("src/components/lesson/LessonPlayer.tsx")).not.toContain("レアガチャけん");
    expect(src("src/components/test/TestRunner.tsx")).not.toContain("レアガチャけん");
    expect(src("src/components/arena/ArenaList.tsx")).toContain('label: "かく"');
    expect(src("src/components/yearly/YearlyView.tsx")).not.toContain("会員登録");
    expect(src("content/announcements.json")).not.toContain("召喚画面");
  });

  it("ご意見は コールドスタートでも まつ（20 秒・とどかなければ 1かい もう いちど）", () => {
    expect(src("src/components/common/FeedbackButton.tsx")).toMatch(/timeoutMs: SAVE_TIMEOUT_MS, retries: 1/);
  });
});
