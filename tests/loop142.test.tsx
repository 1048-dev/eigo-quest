/**
 * 改善ループ 142（C: の あきが 1.24 GB で ビルド なし。コードと テストだけ）:
 *  1. 0時を またいだ レッスン（はじめた 日の ぶん）の すぐ あとの テストも おなじ 日（sittingDay）。1回 すわって れんぞくが 2日 ふえない
 *  2. 1・2年（かなモード）の 子は「がっこうで つかう えいご」で えらぶ 問題が なくても かかない（まえは「かいてみよう：「」」が 空）
 *  3. 選択肢に おなじ 音の ことば（sun／son・see／sea）を ならべない（かなモードの「きこえた ことばは どれ？」で 2つが おなじ 音）
 *  4. かいわの チャンクが とれなくても ページを 読みなおさず また よむ（next/dynamic は しっぱいを おぼえて いた）
 *  5. ほめる ポーズの まま 話しはじめたら 口の ある ポーズ
 *  6. マイクの メーターは こどもの ばんだけ マイクを ひらく・画面を かくしたら はなす・だんが かわった ときだけ 描く
 *  7. ちからだめし ステージ1・2 の ヒントは かな だけ・3〜 は かなモードで 漢字なら 出さない
 *  8. テストの 出題で サーバーの DB が とまった ときも 子の kana・もういちど おくる レッスンの さがす はば
 */
import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const { sittingDay } = await import("@/lib/services/progressService");
const { ASSESSMENTS } = await import("@/lib/curriculum");
const { buildTestQuestions } = await import("@/lib/curriculum/questions");
const { speechWords } = await import("@/lib/speech/speechMatch");
const { reactionPoolWhile, emmaReactionPool } = await import("@/lib/teacher/emmaPose");
const { hasEmmaMouth } = await import("@/lib/teacher/emmaMouth");

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");

describe("1. 0時を またいだ レッスンの あとの テスト", () => {
  it("0:10 に おわった（12/31 の ぶん）レッスンの あと 0:15 の テストは 12/31・23:50 に おわった レッスンの あとは 1/1", async () => {
    db.reset();
    const now = new Date("2026-12-31T15:15:00Z"); // 1/1 0:15 JST
    expect(await sittingDay("u1", now)).toBe("2027-01-01");
    db.table("lessonProgress").push({ userId: "u1", lessonNo: 5, status: "COMPLETED", completedAt: new Date("2026-12-31T15:10:00Z"), completedOn: "2026-12-31" });
    expect(await sittingDay("u1", now)).toBe("2026-12-31");
    // ほかの 子の レッスンは みない
    expect(await sittingDay("u2", now)).toBe("2027-01-01");
    db.reset();
    db.table("lessonProgress").push({ userId: "u1", lessonNo: 5, status: "COMPLETED", completedAt: new Date("2026-12-31T14:50:00Z"), completedOn: "2026-12-31" }); // 23:50 に おわった
    expect(await sittingDay("u1", now)).toBe("2027-01-01");
    db.reset();
  });
  it("submitTest は sittingDay で きめる・もういちど おくる レッスンの さがす はばは 6時間まで", () => {
    const ps = src("src/lib/services/progressService.ts");
    expect(ps).toContain("const today = await sittingDay(userId, now);");
    // loop143: はばは この 回 ぜんぶに もどし、かわりに おなじ 時刻の おくりが この 回の こたえを ぜんぶ ふくむか で みる
    expect(ps).toContain("const start = new Date(now.getTime() - input.sinceStartMs - 5_000);");
    expect(ps).not.toContain("sentStreakReward(tx, userId, localDate(sent.createdAt)");
  });
});

describe("2. 1・2年は かかない", () => {
  it("かなモードなら いつも「おとで えらぼう」（えらぶ 問題が なければ リストと つぎへ）", () => {
    expect(src("src/components/lesson/LessonPlayer.tsx")).toContain('mode={kanaMode.kana ? "listen" : s.mode}');
  });
});

describe("3. おなじ 音の 選択肢", () => {
  it("SAME に よく ある おなじ 音の ことば", () => {
    for (const [a, b] of [["sun", "son"], ["flower", "flour"], ["hour", "our"], ["pear", "pair"], ["where", "wear"]]) {
      expect(speechWords(a)).toEqual(speechWords(b));
    }
    expect(speechWords("sun")).not.toEqual(speechWords("sea"));
  });
  it("ぜんぶの テスト（kana あり・なし）で 1つの 問題に おなじ 音の 選択肢が 2つ ない", () => {
    const bad: string[] = [];
    for (const a of ASSESSMENTS) {
      for (const kana of [false, true]) {
        for (const q of buildTestQuestions(a, { seed: 7, kana })) {
          // フォニックスの「どの つづり？」（meet／meat・to／two）は わざと おなじ 音。日本語の 選択肢も のぞく
          if (q.type.startsWith("phonics")) continue;
          const keys = (q.choices ?? []).map((c) => c.audio ?? (/^[\x20-\x7e’]+$/.test(c.label) ? c.label : "")).filter(Boolean).map((t) => speechWords(t).join(" ")).filter(Boolean);
          if (new Set(keys).size !== keys.length) bad.push(`${a.id} ${kana} ${q.id}: ${keys.join(" / ")}`);
        }
      }
    }
    expect(bad).toEqual([]);
  }, 120_000); // ループ 184: ひとりで 13 秒・shard が おもいと 30 秒を こえた
});

describe("4. かいわの チャンク", () => {
  it("next/dynamic を つかわず、しっぱいは おぼえない・もういちど は 読みなおさない・電波が もどったら また よむ", () => {
    const p = src("src/components/lesson/LessonPlayer.tsx");
    expect(p).not.toMatch(/const ConversationStep = dynamic\(/);
    expect(p).toContain("function ConversationStep(props: ConversationProps)");
    expect(p).toContain('window.addEventListener("online", h);');
    expect(p).not.toContain("onClick={() => window.location.reload()}>もういちど");
  });
});

describe("5. ほめる ポーズで 話す", () => {
  it("話して いる あいだは 口の ある ほめる ポーズ だけ（なければ undefined）・こどもの ばんは そのまま", () => {
    const yes = emmaReactionPool(true);
    expect(reactionPoolWhile(yes, "pausing")).toBe(yes);
    const talking = reactionPoolWhile(yes, "speaking");
    expect(talking === undefined || talking.every(hasEmmaMouth)).toBe(true);
    if (!hasEmmaMouth("clap")) expect(reactionPoolWhile(["clap"], "speaking")).toBeUndefined();
    expect(src("src/components/teacher/VirtualClassroom.tsx")).toContain("(reaction && reactionPoolWhile(reaction.pool, posePhase)) ?? emmaPosePool(");
  });
});

describe("6. マイクの メーター", () => {
  it("こどもの ばんだけ・画面を かくしたら はなす・resume・だんが かわった とき だけ 描く", () => {
    const v = src("src/components/teacher/VirtualClassroom.tsx");
    expect(v).toContain('const mic = useMicMeter(state.phase === "pausing" && !state.paused);');
    expect(v).toContain("if (!on || !active) { release(); return; }");
    expect(v).toContain('document.addEventListener("visibilitychange", vis);');
    expect(v).toContain("void ctx.resume?.().catch(() => {});");
    expect(v).toContain("if (v !== shown) { shown = v; setLevel(v); }");
  });
});

describe("7. ちからだめしの 漢字", () => {
  it("ステージ1・2 の 日本語の ヒント・きく 問題・かく 問題に 漢字なし", () => {
    for (const n of [1, 2]) {
      const t = JSON.parse(readFileSync(`content/yearly/stage-${n}.json`, "utf8"));
      const ja: string[] = [];
      const walk = (o: unknown, key = "") => {
        if (typeof o === "string") { if (/Ja$/.test(key) && key !== "titleJa") ja.push(o); return; }
        if (Array.isArray(o)) { o.forEach((x) => walk(x, key)); return; }
        if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) walk(v, k);
      };
      walk(t);
      expect(ja.length).toBeGreaterThan(3);
      expect(ja.filter((s) => /[㐀-鿿]/.test(s))).toEqual([]);
    }
    expect(src("src/lib/yearly/validate.ts")).toContain("ステージ1・2 の promptJa に 漢字");
  });
  it("ステージ3〜 の ヒント・問題文・はじめの ことばは かなモードで 漢字なら 出さない", () => {
    // loop147: その うえで 3〜6年の よみ（gradeJa）
    expect(src("src/components/yearly/SpeakingTask.tsx")).toContain("const askJa = gradeJa(contentJaForChild(prompt.askJa, useKanaMode()) ?? \"\");");
    expect(src("src/components/yearly/WritingTaskView.tsx")).toContain("const promptJa = gradeJa(contentJaForChild(task.promptJa, useKanaMode()) ?? \"\");");
    expect(src("src/components/yearly/YearlyView.tsx")).toContain("contentJaForChild(test.speaking.introJa, kana)");
  });
});

describe("8. テストの 出題の kana", () => {
  it("画面は start にも kana を おくる（サーバーの DB が とまった ときの 出題だけ つかう）", () => {
    expect(src("src/components/test/TestRunner.tsx")).toContain("{ arenaMode, reviewAlertId, kana: kanaRef.current }");
    expect(src("src/app/api/tests/[assessmentId]/start/route.ts")).toContain("kana: z.boolean().optional().catch(undefined),");
  });
});
