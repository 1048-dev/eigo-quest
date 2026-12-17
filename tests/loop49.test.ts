import { describe, expect, it } from "vitest";
import { getLesson, TOTAL_LESSONS, itemsOfLesson } from "@/lib/curriculum";
import { typesFor } from "@/lib/curriculum/questions";
import { gradeLocally, levenshtein } from "@/lib/grading/localGrader";
import { clipAnswer, clipText, clipUnits } from "@/lib/domain/clipAnswer";
import { cleanText } from "@/lib/services/englishReportService";
import { cleanMessage } from "@/lib/services/feedbackService";
import { FEEDBACK_MESSAGE_MAX, ChildUpdateRequestSchema, YearlySubmitRequestSchema } from "@/lib/api/contracts";

/** 5・6年の「声を きいて 書く」もんだいに 出る こたえ ぜんぶ */
const answers: string[] = [];
for (let n = 1; n <= TOTAL_LESSONS; n++) {
  for (const i of itemsOfLesson(getLesson(n)!)) if (typesFor(i, false, { practice: true }).includes("spell")) answers.push(i.text);
}
const school = (e: string, a: string) => gradeLocally(e, a, "school").verdict;
const failing = (texts: string[], change: (t: string) => string) => texts.filter((t) => change(t) !== t && school(t, change(t)) !== "PASS");

describe("改善ループ 49: 書く もんだいの 採点（声では わからない ちがいで × に しない）", () => {
  it("もんだいは 1,000 いじょう ある（からの リストで とおさない）", () => {
    expect(answers.length).toBeGreaterThan(1000);
  });

  it.each(["´", "′", "ʼ", "‛", "’", "‘", "`", "＇"])("アポストロフィの べつの もじ %s でも ○", (mark) => {
    expect(failing(answers, (t) => t.replace(/'/g, mark))).toEqual([]);
  });

  it.each(["−", "‐", "‑", "–", "—", "－", " "])("ハイフンの べつの もじ「%s」でも ○", (mark) => {
    expect(failing(answers, (t) => t.replace(/-/g, mark))).toEqual([]);
  });

  it("目に 見えない もじが まじって いても ○", () => {
    expect(failing(answers, (t) => `${t}\u200b`)).toEqual([]);
    expect(failing(answers, (t) => `\ufeff${t}`)).toEqual([]);
  });

  it("文では ない こたえに「.」を つけても ○", () => {
    expect(failing(answers.filter((t) => !/[.!?]["'”’]?$/.test(t)), (t) => `${t}.`)).toEqual([]);
    expect(gradeLocally("lunch box", "lunch box.", "school").feedbackJa).toContain("いらないよ");
  });

  it("声で おなじ 書きかた（OK・e-mail・goodbye・数・引用の しるし）は ○", () => {
    expect(school("Are you OK?", "Are you okay?")).toBe("PASS");
    expect(school("Check your email.", "Check your e-mail.")).toBe("PASS");
    expect(school("She said goodbye.", "She said good-bye.")).toBe("PASS");
    expect(school("It costs 200 yen.", "It costs two hundred yen.")).toBe("PASS");
    expect(school("Thirty percent of us walk.", "Thirty percent of us walk.")).toBe("PASS");
    expect(school("I ate 1,200 nuts.", "I ate 1200 nuts.")).toBe("PASS");
  });

  it("ちがう ことば・ちがう 数・ぬけた ことばは ○ に しない", () => {
    expect(school("It costs 200 yen.", "It costs 300 yen.")).not.toBe("PASS");
    expect(school("It costs 200 yen.", "It costs three hundred yen.")).not.toBe("PASS");
    expect(school("I have two dogs.", "I have to dogs.")).not.toBe("PASS");
    const dropped = answers.filter((t) => t.split(" ").length > 2).filter((t) => school(t, t.split(" ").slice(1).join(" ")) === "PASS");
    expect(dropped).toEqual([]);
    // 1もじ ぬけた つづりは ○ に しない
    const oneLess = answers.filter((t) => /^[a-z]{4,}$/.test(t)).filter((t) => school(t, t.slice(0, -1)) === "PASS");
    expect(oneLess).toEqual([]);
  });

  it("学校の テストで × に なる ちがいは いまも「おしい」", () => {
    expect(school("I'm happy.", "i'm happy.")).toBe("RETRY");
    expect(school("I'm happy.", "I'm happy")).toBe("RETRY");
    expect(school("I'm happy.", "Im happy.")).toBe("RETRY");
    expect(school("Are you OK?", "Are you OK.")).toBe("RETRY");
  });

  it("ちぢめない 形で「.」を わすれた → 「.」の ことを つたえる（まえは つづりの まちがいと いって いた）", () => {
    const r = gradeLocally("I'm happy.", "I am happy", "school");
    expect(r.verdict).toBe("RETRY");
    expect(r.feedbackJa).toContain("文の終わり");
  });

  it("文字が ぜんぶ 合って いる ときは「つづり」と いわない", () => {
    expect(gradeLocally("lunch box", "lunchbox", "school").feedbackJa).not.toContain("つづり");
    expect(gradeLocally("It is 200 yen.", "It is 300 yen.", "school").feedbackJa).toContain("数字");
    expect(levenshtein("lunch", "lanch")).toBe(1);
  });
});

describe("改善ループ 49: 絵文字を はんぶんに しない（DB が ことわって おくれない）", () => {
  const broken = (s: string | undefined) => /\p{Cs}|\u0000/u.test(s ?? "");
  it("ちょうど さかいめの 絵文字は まるごと のぞく", () => {
    expect(clipUnits("aaa😀", 4)).toBe("aaa");
    expect(clipUnits("aa😀", 4)).toBe("aa😀");
    expect(clipText("aaa😀b", 4)).toBe("aaa😀");
    expect(broken(clipAnswer("😀".repeat(300)))).toBe(false);
  });
  it("フィードバック・英語の まちがい レポート・年いちテスト", () => {
    const edge = "a".repeat(FEEDBACK_MESSAGE_MAX - 1) + "😀";
    expect(broken(cleanMessage(edge))).toBe(false);
    expect(cleanMessage(edge)!.length).toBe(FEEDBACK_MESSAGE_MAX - 1);
    expect(cleanMessage("ありがとう😀\nまた あした")).toBe("ありがとう😀\nまた あした");
    expect(broken(cleanText("a".repeat(9) + "😀", 10))).toBe(false);
    const y = YearlySubmitRequestSchema.parse({ stage: 1, answers: { choices: {}, speaking: { q: "a".repeat(399) + "😀" }, writingText: "a".repeat(1199) + "😀", writingWords: ["a".repeat(29) + "😀"] } });
    expect([y.answers.speaking.q, y.answers.writingText, ...(y.answers.writingWords ?? [])].some(broken)).toBe(false);
  });
});

describe("改善ループ 49: 子どもの 登録の 編集", () => {
  it("キャラクターを かえて いない ときは 送らなくて よい", () => {
    expect(ChildUpdateRequestSchema.safeParse({ nickname: "あお", schoolGrade: 2, birthYear: null }).success).toBe(true);
  });
});
