/**
 * 改善ループ 308（声 0）: 36 かいめの ランダム QA（22 レッスン）→ 字幕 33 op
 *  - きょうの 文を レッスンの ほかと おなじに（L408／L438／L530／L574／L670／L738／L747／L799／L808／L844／L939 ほか）
 *  - こえで よむ 英語にも 日本語（L549／L558／L738 s8／L799／L808／L979 s17／L1150 s8）
 *  - L979 s20: unless は「～なければ」（「～まで」は まちがい）・L1150: 見かた／点
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop308-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 308", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
  });

  it("いみの まちがいを なおした", () => {
    expect(sub(979, 20)).not.toContain("いうまで");
    expect(sub(979, 20)).toContain("いわなければ");
    expect(sub(1150, 1)).not.toContain("人の 立場は");
    expect(sub(1074, 6)).toContain("ハルくん「いい 発表だったよ");
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(438, 8)).toContain("しゃしん");
    expect(sub(530, 20)).toContain("ひとなつっこい");
    expect(sub(574, 1)).not.toContain("入ろうか");
    expect(sub(738, 20)).toContain("とても おおきな いわ");
    expect(sub(799, 1)).toContain("ねむれません");
  });

  it("こえで よむ 英語にも 日本語", () => {
    expect(sub(549, 20)).toContain("「うまく いかなかった。つくりなおそう。」");
    expect(sub(558, 20)).toContain("きょうの 文「だれの ばん？」");
    expect(sub(808, 20)).toContain("あなたの ともだち、キコより。");
    expect(sub(979, 17)).toContain("あとで だいじょうぶ。");
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(0);
    expect((OPS as unknown[]).length).toBe(33);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
