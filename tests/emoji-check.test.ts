/**
 * run19: npm run check:emoji（check:all の「emoji」ステップ）の きまりが ほんとうに 見つける こと・いまの データと ファイルが 0 で ある こと。
 * 出題 ぜんぶ（25 万問）は check:emoji で みる。ここでは みじかく おわる ぶんだけ。
 */
import path from "node:path";
import { describe, expect, it } from "vitest";
import { LESSONS, getLesson, itemsOfLesson } from "@/lib/curriculum";
import { buildLessonFlow, makeQuestion, seededRng, type Question } from "@/lib/curriculum/questions";
import { deepEmojiProblems, questionEmojiProblems, runEmojiChecks, sourceEmojiProblems } from "../scripts/lib/emojiCheck";

const ROOT = path.resolve(__dirname, "..");
const q = (over: Partial<Question>): Question => ({ id: "q0", itemId: "L001-W-hello", type: "listen_choose", skill: "LISTENING", promptJa: "えらんでね", answer: "a", explanationJa: "x", ...over } as Question);

describe("run19: 絵文字の 確認（check:emoji）", () => {
  it("Unicode 14+・国旗・emoji の ところの ただの 文字を 見つける", () => {
    expect(deepEmojiProblems({ emoji: "🫧" }, "x").join()).toMatch(/Unicode 14/);
    expect(deepEmojiProblems({ title: "I 🫶 you" }, "x").join()).toMatch(/Unicode 14/);
    expect(deepEmojiProblems({ say: "🇺🇸 USA" }, "x").join()).toMatch(/国旗/);
    expect(deepEmojiProblems({ slide: { emoji: "❝" } }, "x").join()).toMatch(/絵文字で ない/);
    expect(deepEmojiProblems({ emoji: "11" }, "x").join()).toMatch(/絵文字で ない/);
    expect(deepEmojiProblems({ emoji: "🍎", title: "apple 🪶 1️⃣" }, "x")).toEqual([]);
  });

  it("絵を えらぶ 問題: おなじ 絵・ただの 文字・絵に できない ことば を 見つける", () => {
    const concrete = new Set(["🍎", "🐶", "🐱", "🚗"]);
    const pics = (labels: string[]) => labels.map((label, i) => ({ id: "abcd"[i], label }));
    expect(questionEmojiProblems(q({ choices: pics(["🍎", "🐶", "🐱", "🚗"]) }), "t", concrete)).toEqual([]);
    expect(questionEmojiProblems(q({ choices: pics(["🍎", "🐶", "🐶", "🚗"]) }), "t", concrete).join()).toMatch(/おなじ 絵/);
    expect(questionEmojiProblems(q({ choices: pics(["🍎", "11", "🐱", "🚗"]) }), "t", concrete).join()).toMatch(/絵文字で ない/);
    // 絵に できない ことばの 絵（📅 の 曜日など）が まちがいの 選択肢に まざる
    expect(questionEmojiProblems(q({ choices: pics(["🍎", "📅", "🐱", "🚗"]) }), "t", concrete).join()).toMatch(/絵に できる ことばの 絵で ない/);
    const abstract = LESSONS.flatMap(itemsOfLesson).find((i) => i.kind === "WORD" && i.abstract)!;
    expect(questionEmojiProblems(q({ itemId: abstract.id, choices: pics(["🍎", "🐶", "🐱", "🚗"]) }), "t", concrete).join()).toMatch(/絵に できない ことば/);
    expect(questionEmojiProblems(q({ type: "tpr_reflex", choices: pics(["👋 てを ふる", "👋 さようなら", "👏 てを たたく", "🙇 おじぎ"]) }), "t", concrete).join()).toMatch(/おなじ 絵/);
  });

  it("うごきの 問題（tpr_reflex）の 選択肢は ぜんぶ ちがう 絵（まえは L18 で 😋 が 2つ・L29 で 🤝 が 2つ）", () => {
    for (const n of [10, 12, 18, 29, 100]) {
      const l = getLesson(n)!;
      const pool = itemsOfLesson(l);
      for (const it of pool.filter((i) => i.kind === "COMMAND")) {
        for (const seed of [1, 2, 3, 42, 20261127]) {
          const pics = makeQuestion(it, "tpr_reflex", pool, seededRng(seed), 0).choices!.map((c) => c.label.split(" ")[0]);
          expect(new Set(pics).size, `${it.id} seed=${seed}: ${pics.join(" ")}`).toBe(pics.length);
        }
      }
    }
  });

  it("ファイル（src・content・prisma・public・worksheets）に Unicode 14+・国旗が ない（L1134 の ❝・おはなし s5-05 🫧・s5-10 🫶 も なおった）", () => {
    const r = sourceEmojiProblems(ROOT);
    expect(r.files).toBeGreaterThan(100);
    expect(r.problems).toEqual([]);
  }, 60_000);

  it("L1〜1200 の データ・先生の 授業・まとめ動画・としょかん・力だめしに 問題が ない", async () => {
    const r = await runEmojiChecks({ questions: false, sources: false });
    expect(r.counts["レッスン"]).toBe(1200);
    expect(r.problems).toEqual([]);
  }, 300_000); // run20: PC が 重いと 120 秒を こえる ことが あった（ひとりで うごかすと ずっと はやい。おなじ 中身は check:emoji でも しらべる）

  it("出題（いくつかの レッスンと その テスト）にも 問題が ない", async () => {
    const lessons = LESSONS.filter((l) => [1, 5, 10, 18, 29, 71, 100, 131, 400, 664, 933, 1134, 1200].includes(l.lessonNo));
    const r = await runEmojiChecks({ lessons, seeds: [1, 2], sources: false });
    expect(r.problems).toEqual([]);
    expect(lessons.flatMap((l) => buildLessonFlow(l, 1)).length).toBeGreaterThan(0);
  }, 120_000);
});
