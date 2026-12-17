/** 改善ループ 38: かいわの あいてが じぶんの いった ことと ちがう ことを いわない・「ばめん」に べつの 人が はなす あいてとして 出ない。 */
import { describe, expect, it } from "vitest";
import { sceneFits } from "@/components/lesson/ConversationStep";
import { checkMark, herePosition, layoutStages } from "@/components/map/WorldMap";
import { LESSONS } from "@/lib/curriculum";

const rows = LESSONS.flatMap((l) => (l.conversation?.rolePlay ? [{ no: l.lessonNo, c: l.conversation, rp: l.conversation.rolePlay }] : []));
const row = (no: number) => rows.find((r) => r.no === no)!;

describe("「ばめん」と はなす あいて", () => {
  // あいては ハルたち なのに「エマ先生と」「パンやさんは エマせんせい」「ピポを あんない」と 書いて ある
  it.each([39, 53, 163, 165, 187, 211, 221, 282, 289, 365, 377, 378, 380, 392, 393, 396, 398, 425, 436, 459, 463, 606, 1181])("L%i は 出さない（めあては ある）", (no) => {
    expect(sceneFits(row(no).c.sceneJa, row(no).rp.partner)).toBe(false);
    expect(row(no).c.aiTask.goalJa.trim()).not.toBe("");
  });

  // エマ先生の 話を する だけ → 出す
  it.each([15, 50, 88, 100, 109, 115, 174, 324, 325, 621, 622, 1009, 1180, 1192])("L%i は 出す", (no) => {
    expect(sceneFits(row(no).c.sceneJa, row(no).rp.partner)).toBe(true);
  });
});

describe("あいての 返事が じぶんの いった ことと あう", () => {
  const reply = (no: number, en: string) => row(no).rp.turns.flatMap((t) => t.answers).find((a) => a.en === en)?.reply.en;
  it.each([
    [177, "I like P.E. best!", "Cool! Running is fun!"], // ハルは「lunchtime が いちばん」と いった ばかり
    [341, "I get up at seven.", "That's a nice time!"], // ハルは 6じに おきる
    [358, "My best memory is camp.", "Yes! Camp was so fun!"], // リコは ほしまつりが いちばん
    [496, "My dream is to make many friends.", "Wonderful! Let's be friends forever!"], // ハルの ゆめは うちゅう
  ])("L%i %s → %s", (no, say, want) => {
    expect(reply(no, say)).toBe(want);
  });
});

describe("マップの しるし", () => {
  it("✓ は クリアした ふくしゅうクエスト だけ", () => {
    expect((["CLEARED", "AVAILABLE", "WAIT_TOMORROW", "LOCKED"] as const).map(checkMark)).toEqual(["✓", "?", "?", "?"]);
  });

  it("「ここ！」は いまの ステージに いちばん ちかい・画面の 中", () => {
    const nodes = Array.from({ length: 120 }, (_, i) => ({ key: `n${i}`, type: i % 2 ? "CHECK" : "LESSON", lessonNo: i, world: 1 + Math.floor(i / 60), status: "CLEARED" }));
    const pts = layoutStages(nodes as Parameters<typeof layoutStages>[0]);
    pts.forEach((p, i) => {
      const { tag, birimo } = herePosition(p);
      const d = pts.map((o) => Math.hypot(o.x - tag.x, o.y - tag.y));
      expect(d.indexOf(Math.min(...d))).toBe(i);
      expect(Math.min(tag.x - 26, birimo.x)).toBeGreaterThanOrEqual(0);
      expect(Math.max(tag.x + 26, birimo.x + 46)).toBeLessThanOrEqual(360);
    });
  });
});
