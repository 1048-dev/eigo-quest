/**
 * 改善ループ 351（声 0）: 2 しゅうめ の のこり ＋ 3 しゅうめ ランダム QA（22 レッスン）→ 字幕 20 op ＋ ロールプレイ 日本語 6 op
 *  - 声が よむ 英語の 日本語（L543 s1・L431 s1／s17・L43 s15）・はなす ひとの なまえ（L141 s7・L43 s5・L720 s18）
 *  - ことばを レッスンと おなじに（L543 ハンドル・L254・L125 またあとでね・L431 s20・L720・L767・L745 s8）
 *  - ロールプレイ: L125 またあとでね・L720 さいこうの たび・L767 はなすのが はやすぎる・L809
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop351-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 351", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
    for (const [, n, , to] of RP_OPS as [number, number, string, string][]) {
      for (const piece of to.split(/",\s*"/).map((x) => x.replace(/^[\s",[\]()T]+|[\s",[\]]+$/g, "")).filter((x) => x && !/^[A-Za-z]/.test(x))) {
        expect(all(n), `L${n} RP`).toContain(JSON.stringify(piece).slice(1, -1));
      }
    }
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(all(543)).not.toContain("とってを まわして");
    expect(all(720)).not.toContain("いちばん いい たび");
    expect(all(809)).not.toContain("げんきに なったよ");
    expect(String(at(125, "conversation.lines.5.ja"))).toContain("またあとでね");
    expect(String(at(43, "teacher.segments.5.subtitleJa"))).toContain("キコちゃん「どこ？」");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(6);
    expect((OPS as unknown[]).length).toBe(20);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$|^recap\.highlightsJa\.\d+$/);
  });
});
