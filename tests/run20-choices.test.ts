/**
 * run20 C: 選択肢の 意味の かさなり（2つ とも 正解に みえる 選択肢を 出さない）。
 *  - QA の 例: goodbye を きいて「さようなら」と「バイバイ」、mini-1-5 の「げんき？」と「げんき？ ― げんきだよ。」
 *  - 問題を 作る ところ（distractors）が かさなる ことばを えらばない
 */
import { describe, expect, it } from "vitest";
import { MeaningSet, choiceMeaningProblems, emojiKey, meaningClash } from "@/lib/curriculum/choiceMeaning";
import { LESSONS, itemsInRange, itemsOfLesson } from "@/lib/curriculum";
import { makeQuestion, seededRng } from "@/lib/curriculum/questions";

describe("run20 C: 意味の かさなりの 見かた", () => {
  it("QA の 例を みつける", () => {
    expect(meaningClash("さようなら", "バイバイ")).toBe("なかまの ことば");
    expect(meaningClash("げんき？", "げんき？ ― げんきだよ。")).not.toBeNull();
    expect(meaningClash("こんにちは", "やあ")).not.toBeNull();
    expect(meaningClash("Thank you", "Thank you very much!")).not.toBeNull();
    expect(meaningClash("Goodbye!", "bye")).not.toBeNull();
    expect(meaningClash("ネコ", "ねこ")).toBe("おなじ 意味");
    expect(meaningClash("👋 てを ふる", "👋 さようなら")).not.toBeNull();
    expect(meaningClash("🦸‍♂️ ヒーローの ように とんで。", "🦸 ヒーローの ポーズを して。")).not.toBeNull();
    expect(choiceMeaningProblems(["さようなら", "ありがとう", "バイバイ"])).toHaveLength(1);
  });

  it("ちがう 意味は かさならない（ことばの 一部・ちがう 絵）", () => {
    expect(meaningClash("あか", "あかちゃん")).toBeNull();
    expect(meaningClash("cat", "catch")).toBeNull();
    expect(meaningClash("🧑‍🏫", "🧑‍⚕️")).toBeNull();
    expect(meaningClash("🐱🛏️", "🐱📦")).toBeNull();
    expect(meaningClash("🍎", "🍎🍎")).toBeNull();
    expect(meaningClash("🏃‍♀️", "🏃")).not.toBeNull();
    expect(meaningClash("げつようび", "かようび")).toBeNull();
    expect(emojiKey("🏃‍♀️")).toBe(emojiKey("🏃"));
  });

  it("MeaningSet は meaningClash と おなじ ものを みつける", () => {
    const s = new MeaningSet();
    s.add("さようなら");
    s.add("げんき？ ― げんきだよ。");
    s.add("Thank you very much");
    expect(s.clashes("バイバイ")).toBe(true);
    expect(s.clashes("げんき")).toBe(true);
    expect(s.clashes("Thank you!")).toBe(true);
    expect(s.clashes("おはよう")).toBe(false);
  });

  it("ひろい さがしで みつけた かさなり（end／ending・メモ・語尾 だけ）", () => {
    expect(meaningClash("おわり", "おわりかた・けつまつ")).not.toBeNull();
    expect(meaningClash("📝 メモを かいて。", "🗒️ メモを とって。")).not.toBeNull();
    expect(meaningClash("かにだよ。", "かに？")).not.toBeNull();
    // 「Yes.」で はじまる ちがう こたえ・語尾が ない ことばの 一部は かさならない
    expect(meaningClash("Yes. He wants a cake.", "Yes. He wants to fly.")).toBeNull();
    expect(meaningClash("はい、すきです。", "うん、いきたい。")).toBeNull();
    expect(meaningClash("ふね", "ふく")).toBeNull();
    const s = new MeaningSet();
    s.add("おわりかた・けつまつ");
    s.add("かに？");
    expect(s.clashes("おわり")).toBe(true);
    expect(s.clashes("かにだよ。")).toBe(true);
    expect(s.clashes("はじまり")).toBe(false);
  });
});

describe("run20 C: 問題を 作る ところ", () => {
  it("L1〜120 の ことば・表現の 選択肢に 意味の かさなりが ない（レッスン と まえの 5回 の プール）", () => {
    const bad: string[] = [];
    let made = 0;
    for (const l of LESSONS.slice(0, 120)) {
      const own = itemsOfLesson(l);
      const near = itemsInRange(Math.max(1, l.lessonNo - 4), l.lessonNo);
      for (const it of own) {
        for (const type of ["meaning_choose", "expression_choose", "tpr_reflex", "listen_choose"] as const) {
          for (const pool of [own, near]) {
            for (const seed of [1, 2, 3]) {
              let q;
              try { q = makeQuestion(it, type, pool, seededRng(seed), 0); } catch { continue; }
              if (!q.choices) continue;
              made++;
              for (const m of choiceMeaningProblems(q.choices.map((c) => c.label))) bad.push(`L${l.lessonNo} ${it.id} ${type}: ${m}`);
            }
          }
        }
      }
    }
    expect(made).toBeGreaterThan(1000);
    expect(bad.slice(0, 10)).toEqual([]);
  }, 120_000);
});
