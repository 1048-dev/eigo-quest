/**
 * 改善ループ 295（声 0）: 23 かいめの ランダム QA（24 レッスン）→ 字幕だけ
 *  - L89 s18／L267 s20／L644 s8・s17・s20／L766 s8: 声で よむ 文の やくを たす
 *  - L183／L214／L248／L268／L343／L377／L534／L686／L753／L766／L833／L911／L936／L949／L1030／L1065／L1136: ことばを レッスンの ほかと おなじに
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop295-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";

describe("ループ 295", () => {
  it("声で よむ 文に 字幕が ある", () => {
    expect(sub(89, 18)).toContain("「ありがとう。またね！」");
    expect(sub(267, 20)).toContain("「リコです！」");
    for (const si of [8, 17, 20]) expect(sub(644, si), `s${si}`).toContain("「それで？」");
    expect(sub(766, 8)).toContain("「きもちを こめて いって。」");
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(183, 8)).toContain("「クモは すきじゃない。」");
    expect(sub(214, 20)).toContain("「ぎんこうと ほんやの あいだ。」");
    expect(sub(248, 20)).toContain("きゅうしょくを たべる");
    expect(sub(268, 20)).toContain("「ともだちを みて はなそう。」");
    expect(sub(343, 20)).toContain("6じかん じゅぎょう");
    expect(sub(377, 20)).toContain("ゆうびんきょくで はたらいて います。");
    expect(sub(534, 19)).toContain("「ぼくの かばんは リコの かばんより おもい。」");
    expect(sub(686, 20)).toContain("じょうぎが ひつようです");
    expect(sub(753, 8)).toContain("ドラゴンの やくを やりたい");
    expect(sub(766, 1)).toContain("とても うれしいんだよ");
    expect(sub(833, 20)).toContain("おたがいから まなべるんだ");
    expect(sub(911, 19)).not.toContain("生まれました");
    expect(sub(936, 20)).not.toContain("何日も");
    expect(sub(949, 21)).toContain("りくちの やく 30パーセント");
    for (const si of [1, 19, 20]) expect(sub(1030, si), `s${si}`).toContain("1つめ、みんなに あいさつ しよう。");
    expect(sub(1030, 17)).toContain("さいごに、あそびに さそおう。");
    expect(sub(1065, 20)).toContain("「じかん ぎれ！");
    expect(sub(1136, 8)).toContain("かなしい 気持ちに なる って いみだよ。");
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
