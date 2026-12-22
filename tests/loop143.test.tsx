/**
 * 改善ループ 143（C: の あきが 1.23 GB で ビルド なし。コードと テストだけ）:
 *  1. ログインした 子の「きろくしないで さいてんだけ」→ コイン・🎟️・「ひらいた！」・「すすむ」を 出さない・「つながったら きろくする」
 *  2. 1・2年（かなモード）の L401〜 で 英語を よまないと こたえられない フォニックス（ぶんに あう ことば・つづり・＿＿ に 入る）を きく 問題に
 *  3. 1・2年の L801〜「「…」を えいごに すると？」（🔊 の ない 英語の 文を よむ）も きく 問題に
 *  4. マイクの きょかを まって いる あいだに こどもの ばんが はじまったら、とどいた あとで もういちど とる（メーターが 0 の まま に ならない）
 *  5. かいわの チャンクが「もういちど」でも とれない（デプロイで 名前が かわった）→ ページを 1回だけ 読みなおす
 *  6. おさらいの「もういちど おくる」: さがす はばは この 回 ぜんぶ・この 回の こたえ ぜんぶが おなじ 時刻に ある おくりだけ「とどいた」
 *  7. bee／knot は はつおんの さいてんで 小さな ことば（be／not）に ならない（選択肢の おなじ 音 だけ）
 *  8. エマ先生の 口は「うごきを へらす」を いまの 設定で みる（SVG も）
 *  9. 口の 大きさの 表は さきに とった 音（blob:）を よむ
 * 10. すぎた 月の レポート（保護者ページ）は おくった ときの 力の バー・にがて・数
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const { completeLesson } = await import("@/lib/services/progressService");
const { savedReportNumbers } = await import("@/lib/services/monthlyDeliveryService");
const { ASSESSMENTS, LESSONS, itemsInRange } = await import("@/lib/curriculum");
const { buildLessonFlow, buildTestQuestions } = await import("@/lib/curriculum/questions");
const { questionDemands } = await import("@/lib/curriculum/questionDemands");
const { speechWords, soundWords, isLightWord } = await import("@/lib/speech/speechMatch");

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");

describe("1. きろくしないで さいてんだけ", () => {
  it("ログインした 端末では ごほうびと「すすむ」を 出さず、こたえを のこして あとで おくれる", () => {
    const t = src("src/components/test/TestRunner.tsx");
    expect(t).toContain("const unsaved = offline && hasAccountMark();");
    expect(t).toContain("{!unsaved && result.reward.coins.map(");
    expect(t).toContain("{!unsaved && result.reward.rareGachaTickets > 0 &&");
    expect(t).toContain("{!unsaved && result.unlocksLesson && !result.alreadyPassed && <p");
    expect(t).toContain("{!unsaved && result.passed && result.unlocksLesson && !result.dayDone && <Link");
    expect(t).toContain('data-testid="test-save-later" onClick={() => submit(answers, { retry: true })}');
    expect(t).toContain("if (r.ok && r.data.ok && !(r.data.offline && hasAccountMark())) clearTestResume(s.learnerRef);");
  });
});

describe("2・3. 1・2年の L401〜 は よむ 問題なし", () => {
  const isTpr = (t: string) => t === "tpr_reflex"; // うごきの 選択肢は 絵で えらべる（日本語の 中の 英語）
  it("レッスンの クイズ（L401〜1200・kana）: 英語を よむ・漢字・こわれた 問題が ない", () => {
    const bad: string[] = [];
    for (const l of LESSONS) {
      if (l.lessonNo < 401) continue;
      for (const s of buildLessonFlow(l, l.lessonNo, { kana: true })) {
        if (s.kind !== "quiz") continue;
        for (const q of s.questions) {
          const d = questionDemands(q, "listen");
          if ((d.reading && !isTpr(q.type)) || d.broken || /＿/.test(q.display ?? "") || /ぶんに あう/.test(q.promptJa)) bad.push(`L${l.lessonNo} ${q.type} ${q.promptJa} ${d.broken ?? ""}`);
        }
      }
    }
    expect(bad.slice(0, 5)).toEqual([]);
  }, 120_000);
  it("テスト（L401〜・kana）も おなじ", () => {
    const bad: string[] = [];
    for (const a of ASSESSMENTS) {
      if (a.rangeEnd < 401 || a.kind === "ARENA") continue;
      for (const q of buildTestQuestions(a, { seed: 4301 + a.rangeEnd, kana: true })) {
        const d = questionDemands(q, "listen");
        if ((d.reading && !isTpr(q.type)) || d.broken) bad.push(`${a.id} ${q.type} ${q.promptJa} ${d.broken ?? ""}`);
      }
    }
    expect(bad.slice(0, 5)).toEqual([]);
  }, 120_000);
  it("3〜6年（kana なし）の 問題は そのまま（ぶんに あう ことばは のこる）", () => {
    const l = LESSONS.find((x) => x.lessonNo >= 401 && buildLessonFlow(x, x.lessonNo).some((s) => s.kind === "quiz" && s.questions.some((q) => /ぶんに あう/.test(q.promptJa))));
    expect(l).toBeTruthy();
  });
});

describe("4・5・8・9. 画面の つくり", () => {
  it("マイク: まって いる あいだの start は もういちど とる（しっぱいの あとは とらない）", () => {
    const v = src("src/components/teacher/VirtualClassroom.tsx");
    expect(v).toContain("if (asking.current) { again.current = true; return true; }");
    expect(v).toContain("if (again.current && !attached && !failed) {");
    expect(v).toContain("if (want.current && activeRef.current && !gone.current && !document.hidden) void start();");
  });
  it("かいわの チャンク: もういちど でも だめなら reloadOnce", () => {
    expect(src("src/components/lesson/LessonPlayer.tsx")).toContain("(e) => { if (live && !(tryNo > 0 && manual.current && reloadOnce(e))) setFailed(true); }"); // loop144: 「もういちど」だけ
  });
  it("エマ先生の 口は useReducedMotion（SVG・3DCG とも）", () => {
    const e = src("src/components/teacher/EmmaAnimated.tsx");
    expect(e.match(/const still = useReducedMotion\(\);/g)?.length).toBe(2);
    expect(e).not.toContain('matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;');
    expect(src("src/lib/device/motion.ts")).toContain('m.addEventListener?.("change", h);');
  });
  it("口の 大きさの 表は prefetchedSrc を さきに", () => {
    const a = src("src/lib/speech/audioEnvelope.ts");
    expect(a).toContain('const local = prefetchedSrc(url).replace(/#.*$/, "");');
    expect(a).toContain("if (!res?.ok) res = await fetch(url);");
  });
});

describe("7. おなじ 音の ことばと 小さな ことば", () => {
  it("bee・knot は 小さな ことばに ならない・選択肢の 音の かぎは おなじ", () => {
    expect(speechWords("A bee.")).toEqual(["a", "bee"]);
    expect(isLightWord(speechWords("bee")[0])).toBe(false);
    expect(isLightWord(speechWords("knot")[0])).toBe(false);
    expect(soundWords("bee")).toEqual(soundWords("be"));
    expect(soundWords("knot")).toEqual(soundWords("not"));
    expect(soundWords("sun")).toEqual(soundWords("son"));
    expect(src("src/lib/curriculum/questions.ts")).toContain('v = soundWords(s).join(" ");');
  });
});

const [itemA, itemB] = itemsInRange(1, 1).map((i) => i.id);
const log = (itemId: string) => ({ itemId, skill: "VOCABULARY" as const, questionType: "listen_choose", correct: false });
const t0 = new Date(Date.now() - 20 * 3600_000);
const at = (m: number) => new Date(t0.getTime() + m * 60_000);
beforeEach(() => {
  db.reset();
  db.table("user").push({ id: "c1", parentId: null, nickname: "T", streakDays: 0, longestStreak: 0, lastStudyDate: null, coins: 0, totalCoinsEarned: 0 });
});

describe("6. おさらいの「もういちど おくる」", () => {
  it("まえの おくりが 8時間 まえに とどいて いた（とちゅうで とめた おさらい）→ 2回 きろくしない", async () => {
    await completeLesson("c1", 1, { quizScore: 1, logs: [] }, t0);
    const logs = [log(itemA), log(itemB)];
    await completeLesson("c1", 1, { quizScore: 1, logs, sinceStartMs: 60 * 60_000 }, at(120)); // おさらい（とどいた が 返事なし）
    expect(db.table("itemResponse").length).toBe(2);
    const again = await completeLesson("c1", 1, { quizScore: 1, logs, retry: true, sinceStartMs: 9 * 3600_000 }, at(60 + 9 * 60));
    expect(again.ok && again.again).toBe(true);
    expect(db.table("itemResponse").length).toBe(2);
  });
  it("おなじ ことばを すこし ふくむ べつの おくり だけ → この 回は とどいて いない → きろく", async () => {
    await completeLesson("c1", 1, { quizScore: 1, logs: [] }, t0);
    db.table("itemResponse").push({ id: "x1", userId: "c1", itemId: itemA, skill: "VOCABULARY", questionType: "listen_choose", correct: true, context: "NORMAL", attemptId: null, createdAt: at(100) });
    const r = await completeLesson("c1", 1, { quizScore: 1, logs: [log(itemA), log(itemB)], retry: true, sinceStartMs: 60 * 60_000 }, at(130));
    expect(r.ok).toBe(true);
    expect(db.table("itemResponse").length).toBe(3); // 1（べつの おくり）＋ この 回の 2
  });
});

describe("10. すぎた 月の レポート", () => {
  it("おくった ときの 力の バー・にがて・数を かえす（名前は いまの もの）。おくって いない 月は {}", async () => {
    const mastery = [{ skill: "LISTENING", labelJa: "きく", score: 80 }];
    db.table("reportDelivery").push({ id: "d1", parentId: "p1", childId: "c1", childName: "まえ", month: "2026-12", trigger: "MONTHLY", status: "SENT", summary: { childName: "まえ", month: "2026-12", overall: 66, streakDays: 9, mastery, weakSkills: [], weakItems: [] }, createdAt: new Date("2027-01-01T00:00:00Z"), expiresAt: new Date("2027-02-01T00:00:00Z") });
    const s = await savedReportNumbers("c1", "2026-12");
    expect(s.overall).toBe(66);
    expect(s.streakDays).toBe(9);
    expect(s.mastery).toEqual(mastery);
    expect(s).not.toHaveProperty("childName");
    expect(await savedReportNumbers("c1", "2026-11")).toEqual({});
    const r = src("src/app/api/parent/report/route.ts");
    expect(r).toContain("const saved = month < monthOf(now) ? await savedReportNumbers(child.id, month) : {};");
    expect(src("src/lib/services/monthlyDeliveryService.ts")).toContain("mastery: report.mastery, weakSkills: report.weakSkills, weakItems: report.weakItems,");
  });
});
