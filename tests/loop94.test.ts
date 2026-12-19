import { describe, expect, it } from "vitest";
import { rewardForStreak } from "@/lib/domain/coins";

// 改善ループ 94: れんぞく 7日めの クリア画面に「7にち れんぞく」が 2行 ならんで いた
describe("loop94 streak bonus labels", () => {
  it("7日ごとの ボーナスは「○しゅうかん たっせい」で、まいにちボーナスと おなじ 文に ならない", () => {
    const r = rewardForStreak(7);
    expect(r.coins.map((c) => c.labelKana)).toEqual(["7にち れんぞく！まいにちボーナス", "1しゅうかん たっせい ボーナス！"]);
    expect(r.coins.map((c) => c.labelJa)).toEqual(["7日れんぞく！まいにちボーナス", "1週間 たっせいボーナス！"]);
    expect(rewardForStreak(14).coins[1].labelKana).toBe("2しゅうかん たっせい ボーナス！");
  });

  it("かなの 文に 漢字が 入らない・ラベルが かさならない（210日 = 30しゅうかん ＋ だいボーナス）", () => {
    for (let d = 1; d <= 400; d++) {
      const labels = rewardForStreak(d).coins.map((c) => c.labelKana);
      expect(new Set(labels).size).toBe(labels.length);
      for (const l of labels) expect(l).not.toMatch(/[\u4e00-\u9fff]/);
    }
    expect(rewardForStreak(210).coins).toHaveLength(3);
  });
});
