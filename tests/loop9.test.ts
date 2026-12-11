/** 改善ループ 9 */
import { describe, expect, it } from "vitest";
import { currentSchoolGrade, schoolYearOf, storedSchoolGrade } from "@/lib/domain/schoolGrade";
import { pickHeard } from "@/lib/conversation/heard";
import { toPublic } from "@/lib/curriculum/publicQuestion";
import type { Question } from "@/lib/curriculum/questions";
import { pronounceable } from "@/lib/speech/voice";

describe("学年は 4月に すすむ", () => {
  const reg = new Date("2026-12-11T03:00:00Z"); // 2026年度に 登録
  it("年度は 4月1日（日本時間）から", () => {
    expect(schoolYearOf(new Date("2027-03-31T14:59:00Z"))).toBe(2026); // 3/31 23:59 JST
    expect(schoolYearOf(new Date("2027-03-31T15:00:00Z"))).toBe(2027); // 4/1 0:00 JST
  });
  it("登録した 年度の うちは そのまま・4月に 1つ・6年生で とまる", () => {
    expect(currentSchoolGrade(1, reg, new Date("2027-03-20T00:00:00Z"))).toBe(1);
    expect(currentSchoolGrade(1, reg, new Date("2027-04-02T00:00:00Z"))).toBe(2);
    expect(currentSchoolGrade(5, reg, new Date("2029-05-01T00:00:00Z"))).toBe(6);
    expect(currentSchoolGrade(0, reg, new Date("2027-04-02T00:00:00Z"))).toBe(1);
    expect(currentSchoolGrade(null, reg)).toBeNull();
    expect(currentSchoolGrade(3, undefined)).toBe(3);
  });
  it("おうちの方が なおした 学年は その まま 見える（つぎの 4月に また すすむ）", () => {
    const now = new Date("2027-06-01T00:00:00Z");
    const stored = storedSchoolGrade(4, reg, now);
    expect(stored).toBe(3);
    expect(currentSchoolGrade(stored, reg, now)).toBe(4);
    expect(currentSchoolGrade(stored, reg, new Date("2028-04-05T00:00:00Z"))).toBe(5);
    expect(currentSchoolGrade(storedSchoolGrade(0, reg, now), reg, now)).toBe(0);
  });
});

describe("文を 書く 問題は 画面にも 声が とどく", () => {
  const base = { id: "q", itemId: "i1", type: "spell", skill: "WRITING", promptJa: "「…」を えいごで かいてみよう", answer: "", explanationJa: "" } as unknown as Question;
  it("文 → 声あり・ことば 1つ → 声なし（こたえを わたさない）", () => {
    expect(toPublic({ ...base, audioText: "I'm from Japan." } as Question).audioText).toBe("I'm from Japan.");
    expect(toPublic({ ...base, audioText: "apple" } as Question).audioText).toBeUndefined();
    expect(toPublic(base).audioText).toBeUndefined();
  });
});

describe("ブラウザの 声", () => {
  it("Speed TPR → Speed action（OK・TV は そのまま）", () => {
    expect(pronounceable("Speed TPR! OK? Watch TV.", new Set())).toBe("Speed action! OK? Watch TV.");
  });
});

describe("かいわ: 〇〇 を いわない・いう", () => {
  const opts = ["I'm 〇〇. Nice to meet you."];
  it("〇〇 の まま（なまえ なし）→ まだ", () => {
    expect(pickHeard(opts, ["I'm. Nice to meet you."]).incomplete).toBe(true);
    expect(pickHeard(opts, ["I'm 〇〇. Nice to meet you."]).incomplete).toBe(true);
  });
  it("候補に ない ことばを 足した 自分の こたえは 候補に かえない", () => {
    const o = ["It's windy!", "It's sunny!"];
    expect(pickHeard(o, ["It's windy and pineapple"]).ok).toBe(false);
    expect(pickHeard(o, ["it's windy"]).heard).toBe("It's windy!");
  });
  it("なまえ入り → いった とおり", () => {
    const p = pickHeard(opts, ["I'm Ken. Nice to meet you."]);
    expect(p.ok).toBe(true);
    expect(p.incomplete).toBe(false);
    expect(p.heard).toBe("I'm Ken. Nice to meet you.");
  });
});
