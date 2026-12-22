/**
 * 改善ループ 127（C: の あきが 1 GB たらずで ビルド なし。コードと テストだけ）:
 *  1. ステータスの 6つの 力: まだ 1回も きかれて いない 力は「0%」で なく「まだ」（computeMastery の untried・/api/dashboard の 形）
 *  2. 母音チーム・r の つく母音の 問題の 見出しに「ぼいん」（1・2年には わからない）→「きこえた おとの もじは どれ？」
 *  3. TPR の 見出しと 問題の「めいれい」→「えいご」
 *  4. カタカナ だけの こたえ（class → クラス）は、ほかの 選択肢にも カタカナの ことばを まぜる（音の まま えらべない）
 *  5. マップの「ここ！」: さいきんの ふくしゅうクエスト 5つの うち いちばん あたらしい もの
 *  7. スピードリスニングの「1.2ばいそく」: 3・4年の 子は ことば（はやい／ゆっくり）
 *  6. 3〜6年の 子は 図鑑の カード・ワールド名・ビリモの ことばも 学校で ならった 漢字だけ（まえは かなか 漢字かの 2つ だけ）
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { computeMastery } from "@/lib/domain/mastery";
import { DashboardResponseSchema } from "@/lib/api/contracts";
import { itemsInRange, LESSONS } from "@/lib/curriculum";
import { buildLessonFlow, KATAKANA_ONLY, makeQuestion, seededRng, VOWEL_SOUND_PROMPT } from "@/lib/curriculum/questions";
import { pickCurrent, type StageNode } from "@/lib/domain/progression";
import { KanaModeProvider, useK } from "@/lib/kana/KanaMode";
import { MonsterCard } from "@/components/monsters/MonsterCard";
import { elementOf, MONSTERS } from "@/lib/game/monsters";
import { worldName, worldNameFor } from "@/lib/game/worlds";
import { companionLine, summonedLine } from "@/lib/game/companion";
import { SKILLS, type MemoryState } from "@/lib/domain/types";
import { speedLabel } from "@/lib/curriculum/speedLabel";

const now = new Date("2026-12-22T03:00:00Z");

describe("1. まだ きかれて いない 力は「まだ」", () => {
  const items = itemsInRange(1, 3);
  it("きおくが 1つも ない ときは 6つ ぜんぶ untried", () => {
    const r = computeMastery({ introducedItems: items, totalItemCount: 100, memories: new Map(), recentResponses: [], now });
    expect(r.untried).toEqual([...SKILLS]);
  });
  it("こたえた 項目の 力は untried から ぬける（はやさ・発音の 点だけでも）", () => {
    const it0 = items.find((i) => i.skills.includes("VOCABULARY"))!;
    const mem: MemoryState = { itemId: it0.id, stability: 3, difficulty: 5, reviewCount: 2, lapses: 0, accuracyEwma: 1, lastReviewedAt: now };
    const r = computeMastery({ introducedItems: items, totalItemCount: 100, memories: new Map([[it0.id, mem]]), recentResponses: [], now });
    for (const s of it0.skills) expect(r.untried).not.toContain(s);
    const r2 = computeMastery({ introducedItems: items, totalItemCount: 100, memories: new Map(), now,
      recentResponses: [{ itemId: it0.id, skill: "SPEAKING", correct: true, score: 0.8, responseMs: 2000, playbackRate: 1, createdAt: now } as never] });
    expect(r2.untried).not.toContain("SPEAKING");
    expect(r2.untried).toContain("WRITING");
  });
  it("/api/dashboard の 形: untried が ない（古い サーバー）ときは 空", () => {
    const base = { scores: {}, overall: 0, coverage: 0, lessonsCompleted: 1, totalLessons: 1200, weakSkill: null, weakest: [], history: [] };
    expect(DashboardResponseSchema.parse(base).untried).toEqual([]);
    expect(DashboardResponseSchema.parse({ ...base, untried: ["WRITING", "nope"] }).untried).toEqual(["WRITING"]);
  });
  it("ステータスの 画面は untried の 力を「まだ」と 出す", () => {
    const src = readFileSync("src/app/dashboard/page.tsx", "utf8");
    expect(src).toContain("untried.has(s) ?");
    expect(src).toContain("skill-untried-note");
  });
});

describe("2・3. 1・2年に むずかしい「ぼいん」「めいれい」を 見出しに 出さない", () => {
  it("L1〜L400 の レッスンの 問題の 見出しに ない", () => {
    const bad: string[] = [];
    for (const lesson of LESSONS.filter((l) => l.lessonNo <= 400)) {
      for (const step of buildLessonFlow(lesson)) {
        const qs = step.kind === "quiz" ? step.questions : step.kind === "speed_listening" ? step.rounds.flatMap((r) => r.questions) : [];
        for (const q of qs) if (/ぼいん|めいれい/.test(q.promptJa)) bad.push(`L${lesson.lessonNo}: ${q.promptJa}`);
      }
    }
    expect(bad).toEqual([]);
    expect(VOWEL_SOUND_PROMPT).toBe("きこえた おとの もじは どれ？");
  });
  it("TPR の 見出し", () => {
    expect(readFileSync("src/components/lesson/LessonSteps.tsx", "utf8")).toContain("せんせいの えいごを きいて うごこう！");
  });
});

describe("4. カタカナ だけの こたえ には カタカナの ことばも まぜる", () => {
  it("きいて いみを えらぶ 問題で、カタカナの こたえが 1つだけ カタカナに ならない（えらべる ことばが ある とき）", () => {
    let total = 0;
    let alone = 0;
    for (const lesson of LESSONS) {
      const pool = itemsInRange(Math.max(1, lesson.lessonNo - 4), lesson.lessonNo).filter((i) => i.kind === "WORD");
      for (const item of pool.filter((i) => i.lessonNo === lesson.lessonNo && KATAKANA_ONLY.test(i.ja))) {
        const wider = itemsInRange(Math.max(1, lesson.lessonNo - 29), lesson.lessonNo).filter((i) => i.id !== item.id && i.kind === item.kind && KATAKANA_ONLY.test(i.ja) && i.ja !== item.ja);
        if (wider.length === 0) continue;
        const q = makeQuestion(item, "meaning_choose", pool, seededRng(lesson.lessonNo), 0);
        if (q.type !== "meaning_choose") continue;
        total++;
        const others = q.choices!.filter((c) => c.id !== q.answer);
        if (!others.some((c) => KATAKANA_ONLY.test(c.label))) alone++;
      }
    }
    expect(total).toBeGreaterThan(50);
    expect(alone / total).toBeLessThan(0.05);
  });
});

describe("7. スピードリスニングの はやさ: 3・4年は ことばで（ループ 126 で 漢字の 子に なり「1.2ばいそく」に もどって いた）", () => {
  it("学年で きめる", () => {
    expect(speedLabel(1.2, false, 3)).toBe("はやい");
    expect(speedLabel(0.8, false, 4)).toBe("ゆっくり");
    expect(speedLabel(1.2, false, 5)).toBe("1.2ばいそく");
    expect(speedLabel(1.2, false, null)).toBe("1.2ばいそく"); // おためしの L401〜
    expect(speedLabel(1, true, null)).toBe("ふつうの はやさ");
  });
  it("レッスンと テストの 画面が 学年を わたす", () => {
    expect(readFileSync("src/components/test/QuestionView.tsx", "utf8")).toContain("speedLabel(q.playbackRate, kana, schoolGrade)");
    expect(readFileSync("src/components/lesson/LessonSteps.tsx", "utf8")).toContain("speedLabel(round.rate, kana, schoolGrade)");
  });
});

describe("5. マップの「ここ！」", () => {
  const node = (key: string, type: StageNode["type"], lessonNo: number, status: StageNode["status"]): StageNode => ({ key, type, lessonNo, world: 3, status });
  it("さいきんの 5つの うち いちばん あたらしい ふくしゅうクエスト", () => {
    const nodes = [
      node("L-86", "LESSON", 86, "CLEARED"), node("T-check-86", "CHECK", 86, "AVAILABLE"),
      node("L-88", "LESSON", 88, "CLEARED"), node("T-check-88", "CHECK", 88, "AVAILABLE"),
      node("L-90", "LESSON", 90, "CLEARED"), node("T-check-90", "CHECK", 90, "WAIT_TOMORROW"),
      node("L-91", "LESSON", 91, "AVAILABLE"),
    ];
    expect(pickCurrent(nodes)?.key).toBe("T-check-88");
  });
});

describe("6. 3〜6年は 図鑑・ワールド名・ビリモも 学校で ならった 漢字だけ", () => {
  const grade6 = { kana: false, currentLesson: 30, schoolGrade: 6 };
  const wrap = (child: ReturnType<typeof createElement>, fixed?: typeof grade6) =>
    renderToStaticMarkup(fixed ? createElement(KanaModeProvider, { fixed, children: child }) : child);
  const flame = MONSTERS.find((m) => elementOf(m).id === "flame")!;
  const umbra = MONSTERS.find((m) => elementOf(m).id === "umbra")!;

  it("図鑑の カード: 6年でも 小学校で ならわない「炎」「闇」は 絵文字の バッジ", () => {
    expect(wrap(createElement(MonsterCard, { id: flame.id }), grade6)).toContain("🔥");
    expect(wrap(createElement(MonsterCard, { id: flame.id }), grade6)).not.toContain(">炎<");
    expect(wrap(createElement(MonsterCard, { id: umbra.id }), grade6)).toContain("🌑");
    // おうちの方・provider の そとは いままでどおり 漢字
    expect(wrap(createElement(MonsterCard, { id: flame.id }))).toContain(">炎<");
  });
  it("神話級は 6年でも ならう 漢字（神・話・級）なので 漢字のまま、1年は かな", () => {
    const legend = MONSTERS.find((m) => m.rarity === "LEGENDARY")!;
    expect(wrap(createElement(MonsterCard, { id: legend.id, size: "lg" }), grade6)).toContain("神話級");
    expect(wrap(createElement(MonsterCard, { id: legend.id, size: "lg" }), { kana: true, currentLesson: 30, schoolGrade: 1 })).toContain("しんわきゅう");
  });
  it("ワールド名: まだの 漢字が ある 名前は かな", () => {
    function Probe({ w }: { w: number }) {
      return createElement("p", null, worldNameFor(w, useK()));
    }
    const grade3 = { kana: false, currentLesson: 30, schoolGrade: 3 };
    const all = Array.from({ length: 40 }, (_, i) => i + 1);
    // 学年なし（provider の そと）は いつもの 名前
    for (const w of all) expect(wrap(createElement(Probe, { w }))).toContain(worldName(w));
    // 3年: 漢字か かなの どちらか。かなに なる 名前が すくなくとも 1つ（遺跡 など）
    const kanaNames = all.filter((w) => worldName(w) !== worldName(w, true) && wrap(createElement(Probe, { w }), grade3).includes(worldName(w, true)));
    expect(kanaNames.length).toBeGreaterThan(0);
  });
  it("ビリモの ことば: pick を わたすと それで えらぶ", () => {
    const pick = (_kanji: string, kana: string) => `[${kana}]`;
    expect(companionLine({ playerName: "ハル", streakDays: 0, coins: 0, lessonsCleared: 0, pick }).text.startsWith("[")).toBe(true);
    expect(summonedLine({ stars: 1, isNew: true, kana: false, pick }).startsWith("[")).toBe(true);
    expect(summonedLine({ stars: 1, isNew: true, kana: false })).toContain("英単語");
  });
  it("子どもの 画面に「kana ? かな : 漢字」の 2つ えらびが のこって いない（図鑑・おしらせ・力だめし・マップ）", () => {
    for (const f of ["src/components/monsters/MonsterCard.tsx", "src/components/common/AnnouncementsPanel.tsx", "src/components/yearly/YearlyResultCard.tsx", "src/components/map/WorldMap.tsx"]) {
      expect(readFileSync(f, "utf8"), f).not.toMatch(/\bkana \? /);
    }
  });
});
