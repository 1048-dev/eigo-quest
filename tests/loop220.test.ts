/**
 * 改善ループ 220: QA（ループ 219 の 差分・クイズの こたえ・ロールプレイの 英語）で 見つけた なおし
 *  1. クイズの ちがう ほうの こたえも ただしい 英語（L331・L466・L550・L903）→ ちがう ほうを かえた（こたえの 文字は おなじ）
 *  2. L1155 s6 ピピッ は ビリモ・L771 黒板／ロールプレイ・L551 again・L150 Me too
 *  3. ちからだめし ステージ4 y4-r04 の えらぶ ことば（hesitate／refuse は どの レッスンにも ない）
 *  4. パスワードを わすれた とき: LINE ログインが ない サーバーで「LINEでログイン」を すすめない
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
import { MAIL_UNAVAILABLE_RESET_JA, MAIL_UNAVAILABLE_RESET_NO_LINE_JA } from "@/lib/auth/recoveryMessages";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop220-content.mjs";

type Op = [number, string, unknown, unknown];
const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;

describe("ループ 220", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない", () => {
    expect(execFileSync(process.execPath, ["scripts/loop220-content.mjs", "--dry"], { encoding: "utf8" })).toMatch(/dry: 0 かえた/);
  });

  it("かえた レッスンの 黒板と 先生の じかん・1・2年に 漢字 なし", () => {
    const ns = [...new Set((OPS as Op[]).map(([n]) => n))];
    for (const n of ns) {
      expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
      const ms = scriptMs(lesson(n).teacher!);
      expect(ms, `L${n}`).toBeLessThanOrEqual(TEACHER_MAX_MS);
      expect(ms, `L${n}`).toBeGreaterThanOrEqual(TEACHER_MIN_MS);
    }
    for (const [n, path] of OPS as Op[]) {
      if (n > 400 || !/(Ja|say)$/.test(path)) continue;
      const v = path.split(".").reduce<any>((o, k) => o?.[k], lesson(n));
      expect(KANJI.test(String(v)), `L${n} ${path}`).toBe(false);
    }
  });

  it("クイズの ちがう ほうが もう ただしく ない", () => {
    expect(seg(331, 18).say).toContain("You tell Riko about her class.");
    expect(seg(466, 18).slide!.items).toEqual(["The end", "Once upon a time"]);
    expect(seg(466, 19).say).toContain("The end comes last.");
    expect(seg(550, 17).say).toContain("A, Finally, Then, Next, First.");
    expect(seg(903, 18).say).toContain("A, They sent emails.");
  });

  it("L1155・L771・ロールプレイ", () => {
    expect(seg(1155, 6).say).toContain("Birimo says, Beep! I say, Thank you.");
    expect(seg(771, 7).slide!.items[0]).toBe("What about my dragon wings?");
    const w26 = readFileSync("scripts/roleplay/world-26.ts", "utf8");
    expect(w26).not.toContain("I'm busy with my bird costume.");
    expect(w26).toContain("Sure! I can sew the cape.");
    expect(readFileSync("scripts/roleplay/world-19.ts", "utf8")).not.toContain("Now I'm the master again.");
    expect(readFileSync("scripts/roleplay/world-05.ts", "utf8")).toContain("Sundays are fun, too! No school!");
  });

  it("ステージ4 y4-r04 は ならった ことば だけ", () => {
    const s = readFileSync("content/yearly/stage-4.json", "utf8");
    expect(s).not.toMatch(/hesitate|refuse/);
    expect(s).toContain(`["worry", "forget", "decide", "promise"]`);
  });

  it("LINE ログインが ない ときの パスワード再設定の 文", () => {
    expect(MAIL_UNAVAILABLE_RESET_JA).toContain("LINEでログイン");
    expect(MAIL_UNAVAILABLE_RESET_NO_LINE_JA).not.toContain("LINE");
    const route = readFileSync("src/app/api/auth/password-reset/request/route.ts", "utf8");
    expect(route).toContain("lineLoginConfig() ? MAIL_UNAVAILABLE_RESET_JA : MAIL_UNAVAILABLE_RESET_NO_LINE_JA");
  });
});
