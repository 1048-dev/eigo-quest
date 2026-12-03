/**
 * run19 P3・P4: ことば・うごきの 絵文字（ワールド 1〜10 は 1つずつ みなおした）と「絵を えらぶ 問題」の きまり。
 */
import { describe, expect, it } from "vitest";
import { LESSONS, getLesson, itemsInRange, itemsOfLesson } from "@/lib/curriculum";
import { EMOJI_REVIEWED_THROUGH, canPicture, isNewEmoji, isPictureEmoji, lessonEmojiProblems } from "@/lib/curriculum/emoji";
import { buildLessonFlow, buildTestQuestions, makeQuestion, seededRng, typesFor, type Question } from "@/lib/curriculum/questions";
import { ASSESSMENTS } from "@/lib/curriculum";
import type { LessonDef } from "@/lib/domain/types";

const reviewed = LESSONS.filter((l) => l.lessonNo <= EMOJI_REVIEWED_THROUGH);
const vocab = (n: number, en: string) => getLesson(n)!.vocab.find((v) => v.en === en)!;
const tpr = (n: number, en: string) => getLesson(n)!.tpr.find((t) => t.en === en)!;

function flowQuestions(l: LessonDef, seed: number): Question[] {
  return buildLessonFlow(l, seed).flatMap((s) => (s.kind === "quiz" ? s.questions : s.kind === "speed_listening" ? s.rounds.flatMap((r) => r.questions) : []));
}

describe("run19 P4: 絵文字の きまり", () => {
  it("Unicode 14 いこうの 絵文字を 見つける（QA の 例）・ふるい 絵文字は とおす", () => {
    for (const e of ["🩷", "🪽", "🫧", "🛝", "🪪", "🫴", "🫶", "🫳", "🫣", "🫡", "🫰", "🫙", "🪼", "🪺", "🫥", "🫨", "🫃", "🫢", "🟰", "🛞", "🛟", "🪭", "🫗", "🩶", "🫸", "🫷", "🫲", "🫱", "🪮", "🪈", "🐦‍🔥", "🍋‍🟩"]) {
      expect(isNewEmoji(e), e).toBe(true);
    }
    for (const e of ["👋", "🧑‍🤝‍🧑", "😮‍💨", "🪢", "🪥", "🦭", "🧮", "🪙", "🪑", "🩰", "🪶", "📇", "🔘", "1️⃣1️⃣"]) expect(isNewEmoji(e), e).toBe(false);
  });

  it("ただの 文字（11）・国旗は 絵に ならない。キーキャップは 絵", () => {
    expect(isPictureEmoji("11")).toBe(false);
    expect(isPictureEmoji("❝")).toBe(false);
    expect(isPictureEmoji("1️⃣1️⃣")).toBe(true);
    expect(isPictureEmoji("🔟")).toBe(true);
    expect(canPicture({ emoji: "🇬🇧" })).toBe(false);
    expect(canPicture({ emoji: "🍎", abstract: true })).toBe(false);
    expect(canPicture({ emoji: "🍎" })).toBe(true);
  });

  it(`L1〜${EMOJI_REVIEWED_THROUGH}: Unicode 14+・文字・国旗・レッスンの 中で おなじ 絵 が ない`, () => {
    expect(reviewed).toHaveLength(EMOJI_REVIEWED_THROUGH);
    expect(reviewed.flatMap(lessonEmojiProblems)).toEqual([]);
  });

  it("わざと 入れた まちがいを 見つける", () => {
    const l = structuredClone(getLesson(131)!);
    l.vocab = l.vocab.map((v) => ({ ...v, emoji: "📅", abstract: false }));
    l.tpr[0].emoji = "🫴";
    l.vocab.push({ en: "eleven", ja: "11", emoji: "11" });
    const p = lessonEmojiProblems(l).join("\n");
    expect(p).toMatch(/おなじ 絵「📅」/);
    expect(p).toMatch(/Unicode 14/);
    expect(p).toMatch(/絵文字で ない「11」/);
  });

  it("QA の 例が なおって いる", () => {
    expect(vocab(1, "hi").emoji).not.toBe("🙌");
    expect(vocab(1, "name").emoji).not.toBe("📛");
    expect(vocab(98, "glue").emoji).not.toBe("🧴");
    expect(vocab(142, "glue stick").emoji).not.toBe("🧴");
    expect(vocab(143, "stapler").emoji).not.toBe("📎");
    expect(vocab(141, "eraser").emoji).not.toBe("⬜");
    expect(vocab(139, "London").emoji).not.toMatch(/[\u{1F1E6}-\u{1F1FF}]/u);
    expect(tpr(4, "Stretch.").emoji).not.toBe("🙆");
    expect(tpr(68, "Shake your head.").emoji).not.toBe("🙅");
    expect(tpr(50, "Look on the table.").emoji).not.toBe("🔝");
    expect(tpr(71, "Count with me.").emoji).not.toBe("🔢");
    for (const en of ["eleven", "twelve", "thirteen", "fourteen", "fifteen"]) expect(isPictureEmoji(vocab(71, en).emoji), en).toBe(true);
    for (const en of ["sixteen", "seventeen", "eighteen", "nineteen", "twenty"]) expect(isPictureEmoji(vocab(72, en).emoji), en).toBe(true);
    for (const en of ["tomorrow", "goodbye", "see you"]) expect(vocab(2, en).abstract, en).toBe(true);
  });

  it("ワールド 6〜10（L151〜300）の QA の 例が なおって いる", () => {
    // L165 tour / map が おなじ 🗺️ → tour は 絵で えらばない
    expect(vocab(165, "tour").abstract).toBe(true);
    expect(canPicture(vocab(165, "map"))).toBe(true);
    // 国旗は つかわない（L251・253・254・269）
    for (const [n, en] of [[251, "Italy"], [251, "Egypt"], [253, "Australia"], [253, "Germany"], [254, "Canada"], [269, "France"]] as const) {
      expect(vocab(n, en).emoji, en).not.toMatch(/[\u{1F1E6}-\u{1F1FF}]/u);
      expect(vocab(n, en).abstract, en).toBe(true);
    }
    // ちがう 絵（QA の 例: 🗼 とうだい・🧴 ボトル／プラスチック・🏁 スタート・✝️ t・🛝 ブランコ・🙆 ストレッチ・🙅 くびを ふる・🎐 うちわ）
    expect(vocab(210, "lighthouse").emoji).not.toBe("🗼");
    expect(vocab(295, "bottle").emoji === "🧴" ? vocab(295, "bottle").abstract : true).toBe(true);
    expect(canPicture(vocab(274, "plastic"))).toBe(false);
    expect(tpr(243, "Start the race.").emoji).not.toBe("🏁");
    expect(tpr(152, "Make a small t with your arms.").emoji).not.toBe("✝️");
    expect(tpr(162, "Swing on the swing.").emoji).not.toBe("🛝");
    expect(tpr(166, "Wake up and stretch.").emoji).not.toBe("🙆");
    expect(tpr(208, "Shake your head.").emoji).not.toBe("🙅");
    expect(tpr(223, "Wave a fan.").emoji).not.toBe("🎐");
    // 曜日は かずの キーキャップで なく、絵で えらばない（L192〜194・207・264）
    for (const [n, en] of [[192, "Monday"], [192, "Tuesday"], [193, "Wednesday"], [193, "Thursday"], [194, "Friday"], [207, "Thursday"], [264, "Sunday"]] as const) {
      expect(vocab(n, en).abstract, `L${n} ${en}`).toBe(true);
    }
    // 30 は とけいで なく キーキャップ
    expect(vocab(246, "thirty").emoji).toBe("3️⃣0️⃣");
  });
});

describe("run19 P3: 絵を えらぶ 問題", () => {
  it("絵に できない ことばは 絵を えらぶ 形式に ならない（音を きいて いみを えらぶ）", () => {
    const monday = itemsOfLesson(getLesson(131)!).find((i) => i.text === "Monday")!;
    expect(monday.abstract).toBe(true);
    expect(typesFor(monday, false)).not.toContain("listen_choose");
    const q = makeQuestion(monday, "listen_choose", itemsOfLesson(getLesson(131)!), seededRng(1), 0);
    expect(q.type).toBe("meaning_choose");
    expect(q.audioText).toBe("Monday");
  });

  it("L131・L132 の 曜日・L71〜72 の 数は おなじ 絵が ならばない", () => {
    for (const n of [71, 72, 131, 132, 165, 192, 193, 251, 253]) {
      const l = getLesson(n);
      if (!l) continue;
      for (const seed of [1, 2, 3, 42]) {
        for (const q of flowQuestions(l, seed).filter((x) => x.type === "listen_choose")) {
          const labels = (q.choices ?? []).map((c) => c.label);
          expect(new Set(labels).size, `L${n} ${labels.join(" ")}`).toBe(labels.length);
        }
      }
    }
  });

  it("レッスン・テストの 絵を えらぶ 問題は 絵に できる ことばだけ・選択肢は ぜんぶ ちがう 絵文字", () => {
    const check = (q: Question, where: string) => {
      if (q.type !== "listen_choose") return;
      const item = itemsInRange(1, 1200).find((i) => i.id === q.itemId)!;
      expect(canPicture(item), `${where} ${q.itemId}`).toBe(true);
      const labels = (q.choices ?? []).map((c) => c.label);
      expect(labels.every(isPictureEmoji), `${where} ${labels.join(" ")}`).toBe(true);
      expect(new Set(labels).size, `${where} ${labels.join(" ")}`).toBe(labels.length);
    };
    for (const l of reviewed) for (const seed of [l.lessonNo, 7]) flowQuestions(l, seed).forEach((q) => check(q, `L${l.lessonNo}`));
    for (const a of ASSESSMENTS.filter((x) => x.rangeEnd <= EMOJI_REVIEWED_THROUGH)) {
      for (const seed of [1, 2]) buildTestQuestions(a, { seed }).forEach((q) => check(q, a.id));
      buildTestQuestions(a, { seed: 3, arenaMode: "LISTENING" }).forEach((q) => check(q, `${a.id} LISTENING`));
    }
  });
});
