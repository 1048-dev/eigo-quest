/**
 * 改善ループ 271（声 0）
 *  - 生成クイズ（buildLessonFlow の quiz・speed・passage 16,400 問）を ぜんぶ 機械で みた ＋ ランダム 40 レッスンを 目で みた
 *  - L914 などの struct の 解説「reconstruction（もの・こと・たてなおし・ふっこう）」は「もの・こと」も いみに 見えた
 *    → 「reconstruction（もの・こと：たてなおし・ふっこう）」（しゅるい：いみ）
 */
import { describe, expect, it } from "vitest";
import { structOf, structWhy } from "@/lib/curriculum/w31Phonics";

describe("ループ 271", () => {
  it("struct の 解説は「しゅるい：いみ」で わける", () => {
    const why = (w: string) => structWhy(structOf(w)!);
    expect(why("reconstruction")).toMatch(/^reconstruction（もの・こと：たてなおし・ふっこう）。/);
    expect(why("instructions")).toMatch(/^instructions（もの（2つ いじょう）：せつめいしょ・しじ）。/);
    expect(why("construct")).toMatch(/^construct（うごき：たてる・くみたてる）。/);
  });
});
