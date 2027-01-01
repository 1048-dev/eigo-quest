/**
 * 改善ループ 270（声 0）
 *  - ループ 264 の「Your turn」スキャンは 黒板に「Q ― A」が ある 区切りを とばして いた
 *    → 声の さいごに よむ 黒板の「Q ― A」の いみを 字幕に（39 区切り・訳は おなじ レッスンの ことば）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop270-content.mjs";

type Op = [number, string, string, string];
type Seg = { say: string; subtitleJa?: string };
const seg = (n: number, i: number) => getLesson(n)!.teacher!.segments[i] as Seg;

describe("ループ 270", () => {
  it("Your turn の あとに よむ 黒板の「Q ― A」が 字幕に ある", () => {
    expect(seg(353, 8).subtitleJa).toContain("きょうの ぶん「どうやって がっこうへ いきますか。 ― あるいて いきます。」");
    expect(seg(712, 17).subtitleJa).toContain("「どの ベッドが わたしの？ ― あなたは 2だんベッドの うえよ。」");
    expect(seg(901, 18).subtitleJa).toContain("オールド・トック");
    expect(seg(1124, 17).subtitleJa).toContain("たとえば「地図を いっしょに 見るのは どう？ ― いいね！」");
  });
  it("L778 s1 の「きみの ばんだよ！」は こたえまで", () => {
    expect(seg(778, 1).subtitleJa).toContain("「きみの ばんだよ！ ― よし。ドラゴン！」"); // ループ 286: 声の「OK. Dragon!」まで
  });
  it("おなじ レッスンの 訳と おなじ ことば（L1079・L1109）", () => {
    expect(seg(1079, 17).subtitleJa).toContain("サンゴ図書館。オズウィンさんが");
    expect(seg(1109, 17).subtitleJa).toContain("りゅうの 部屋。サフランが");
  });
  it("声は かわらない（subtitleJa だけ）・OPS は 39・1〜2年は かなだけ", () => {
    expect((OPS as Op[]).every(([, p]) => p.endsWith(".subtitleJa"))).toBe(true);
    expect((OPS as unknown[]).length).toBe(39);
    for (const [n, p] of OPS as Op[]) {
      if (n > 400) continue;
      const i = Number(p.split(".")[2]);
      expect(seg(n, i).subtitleJa, `L${n} s${i}`).not.toMatch(/[\u4e00-\u9fff]/);
    }
  });
});
