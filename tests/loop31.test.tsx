/**
 * 改善ループ 31: オーナーの 12/16 の きめごと。
 *  1. おうちの方に 見せる いちばん 大きい 数は「おぼえた たんご」（へらない）。総合習得率は 小さい ことわりだけ
 *  2. tts:generate の --reserve / --topup-total（声の 計画の じゅんばん・おなじ よみかたの 声は つくらない）
 */
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const { LESSONS, getLesson, itemsOfLesson } = await import("@/lib/curriculum");
const { learnedBetween, learnedHistory, learnedWordsOf } = await import("@/lib/report/learnedWords");
const { recallNoteJa } = await import("@/lib/report/recallNote");
const { loadLearnedWords } = await import("@/lib/services/progressService");
const { getParentOverview } = await import("@/lib/services/parentService");
const { buildReportForChild } = await import("@/lib/services/monthlyDeliveryService");
const { summaryLinesJa, wordsHeadlineJa } = await import("@/lib/report/monthlyReport");
const { buildMonthlyFlexMessage } = await import("@/lib/line/messaging");
const { buildLessonFlow } = await import("@/lib/curriculum/questions");
const { ChildOverviewSchema, LessonResponseSchema, LessonSchema } = await import("@/lib/api/contracts");
const { ChildCard } = await import("@/components/parent/ChildCard");
const { TrendLine } = await import("@/components/dashboard/MasteryRadar");
const { nextSpeech } = await import("@/components/lesson/ConversationStep");
const { buildSuggestions, scriptedReply, starterLine } = await import("@/lib/conversation/engine");
const { speechSentences } = await import("@/lib/speech/voice");

const items = itemsOfLesson(getLesson(1)!);
const words = items.filter((i) => i.kind === "WORD");
const phonics = items.find((i) => i.kind === "PHONICS")!;
/** キーの じゅんばんを そろえる */
const sorted = (x: unknown): unknown => Array.isArray(x) ? x.map(sorted) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, v]) => [k, sorted(v)])) : x;
const at = (d: string) => new Date(`${d}T03:00:00Z`);

describe("おぼえた たんご（learnedWordsOf）", () => {
  it("単語だけ・1回は 正解した もの・はじめての 日。フォニックスや 表現は かぞえない", () => {
    const w = learnedWordsOf({ firstCorrect: [{ itemId: words[0]!.id, at: at("2026-12-01") }, { itemId: phonics.id, at: at("2026-12-01") }], selfReported: new Set(), memories: [] });
    expect([...w]).toEqual([[words[0]!.text.toLowerCase(), "2026-12-01"]]);
  });

  it("おためしから ひきついだ 記憶（1問ごとの きろく なし）は 正解が ある ときだけ。「いえたよ」だけの ものは かぞえない", () => {
    const mem = (itemId: string, reviewCount: number, lapses: number) => ({ itemId, reviewCount, lapses, lastReviewedAt: at("2026-12-03") });
    const w = learnedWordsOf({
      firstCorrect: [], selfReported: new Set([words[2]!.id]),
      memories: [mem(words[0]!.id, 1, 0), mem(words[1]!.id, 1, 1), mem(words[2]!.id, 2, 0)],
    });
    expect([...w.keys()]).toEqual([words[0]!.text.toLowerCase()]);
  });

  it("期間の 数・へらない 線", () => {
    const w = new Map([["a", "2026-12-01"], ["b", "2026-12-01"], ["c", "2026-12-04"]]);
    expect(learnedBetween(w, "2026-12-02", "2026-12-04")).toBe(1);
    const h = learnedHistory(w, "2026-12-05");
    expect(h.map((x) => x.total)).toEqual([0, 2, 2, 2, 3, 3]);
    expect(h.at(-1)!.date).toBe("2026-12-05");
    expect(learnedHistory(w, "2027-12-05", 60)).toHaveLength(60);
    expect(learnedHistory(new Map(), "2026-12-05")).toEqual([]);
  });
});

describe("おうちの方の ページ・レポート・LINE", () => {
  const seed = () => {
    db.reset();
    db.table("parent").push({ id: "p1", settings: {} });
    db.table("user").push({ id: "u1", nickname: "ハナ", friendCode: "F1", isTrial: false, parentId: "p1", coins: 0, streakDays: 1, longestStreak: 1, lastStudyDate: "2026-12-06", createdAt: at("2026-11-20") });
    db.table("lessonProgress").push({ id: "lp1", userId: "u1", lessonNo: 1, status: "COMPLETED", completedOn: "2026-11-25" });
    const r = (itemId: string, correct: boolean, day: string, questionType = "listen_choose") => db.table("itemResponse").push({ userId: "u1", itemId, correct, questionType, skill: "VOCABULARY", createdAt: at(day) });
    r(words[0]!.id, true, "2026-11-25");
    r(words[0]!.id, false, "2026-12-05"); // あとで まちがえても へらない
    r(words[1]!.id, false, "2026-11-25");
    r(words[1]!.id, true, "2026-12-05");
    r(words[2]!.id, true, "2026-12-05", "speak_self");
  };

  it("いまの 数・この 7日で ふえた 数・その月に ふえた 数", async () => {
    seed();
    expect((await loadLearnedWords("u1")).size).toBe(2);
    const [c] = await getParentOverview("p1", at("2026-12-06"));
    expect(c).toMatchObject({ wordsLearned: 2, wordsThisWeek: 1 });
    expect(await buildReportForChild("u1", "2026-11", at("2026-12-06"))).toMatchObject({ wordsLearned: 2, wordsThisMonth: 1 });
    // 1年 たっても へらない
    expect((await getParentOverview("p1", at("2027-12-06")))[0]).toMatchObject({ wordsLearned: 2, wordsThisWeek: 0 });
  });

  it("カード: 大きい 数は おぼえた たんご。割合は 小さい ことわりだけ（総合習得率の 見出しは ない）", async () => {
    seed();
    const [c] = await getParentOverview("p1", at("2026-12-06"));
    const child = ChildOverviewSchema.parse(JSON.parse(JSON.stringify(c)));
    const html = renderToStaticMarkup(<ChildCard child={child} index={0} birthYear={null} guard={() => true} onChanged={() => {}} />);
    expect(html).toMatch(/おぼえた たんご.*text-5xl">2<.*\+1 こ（この1週間）/s);
    expect(html).toContain("いま思い出せる割合");
    expect(html).not.toContain("習得率");
    // カードの なかの % は ことわりと 進みぐあいだけ
    expect(html).not.toMatch(/伸ばしたい力：<\/span>[^<]*%/);
  });

  it("LINE: いちばん 大きい 字は おぼえた たんご・割合は さいごの 小さい 字。古い 記録でも こわれない", () => {
    const s = { childName: "ハナ", month: "2026-11", monthLabelJa: "2026年11月", lessonsThisMonth: 1, studyDaysThisMonth: 1, testsPassedThisMonth: 0, streakDays: 1, longestStreak: 1, overall: 36.6, lessonsDone: 1, totalLessons: 1200, world: 1, worldNameJa: "はじまりのもり", wordsLearned: 128, wordsThisMonth: 40 };
    expect(wordsHeadlineJa(s)).toEqual({ label: "おぼえた たんご", value: "128こ", plus: "+40こ（11月）" });
    expect(wordsHeadlineJa({ month: "2026-11" })).toEqual({ label: "おぼえた たんご", value: "0こ", plus: null });
    expect(summaryLinesJa(s).join()).not.toMatch(/習得|%/);
    const body = (buildMonthlyFlexMessage([{ summary: s, url: "https://example.com/d/x" }]).contents as { body: { contents: { text?: string; size?: string }[] } }).body.contents;
    expect(body.find((x) => x.size === "3xl")!.text).toBe("128こ");
    expect(body.find((x) => x.text === recallNoteJa(36.6))!.size).toBe("xxs");
    expect(recallNoteJa(36.6)).toContain("37%");
  });

  it("推移の グラフ: 上限と 単位を かえられる（子どもの 画面は いままでどおり %）", () => {
    const points = [{ date: "2026-12-01", value: 0 }, { date: "2026-12-02", value: 300 }];
    const html = renderToStaticMarkup(<TrendLine points={points} max={300} unit="こ" label="おぼえた たんごの推移" />);
    expect(html).toContain("おぼえた たんごの推移");
    expect(html).toContain("L296,24"); // 300 こ が いちばん 上（100 の ままなら わくの そと）
  });
});

describe("声を つくる 道具（tts-generate）", () => {
  const src = readFileSync("scripts/tts-generate.ts", "utf8");
  it("--reserve は 20,000 より 小さく できない。つけなければ プランの 1わりを のこす", () => {
    expect(src).toContain('Math.max(20_000, num("reserve", 20_000))');
    expect(src).toContain("reserve !== null ? Math.max(0, remaining - floor) : budgetOf(snap.limit, remaining)");
  });
});

describe("かいわの 声を 先に よみこむ（nextSpeech）", () => {
  const lesson = getLesson(1)!;
  const conversation = lesson.conversation!;
  const base = { conversation, maxTurns: 6, character: "haru" as const, lessonNo: 1 };
  const first = starterLine(conversation, "haru", 1);

  it("はじめる 前は さいしょの ひとこと", () => {
    expect(nextSpeech({ ...base, history: [], suggestions: [] })).toEqual(speechSentences(first, "en"));
  });

  it("どの 候補を えらんでも、つぎの 返事の 文が ぜんぶ はいって いる", () => {
    const history = [{ role: "ai" as const, text: first }];
    const suggestions = ["Hello!", "Hi!", "I'm 〇〇."];
    const got = nextSpeech({ ...base, history, suggestions });
    for (const childText of suggestions) {
      for (const s of speechSentences(scriptedReply({ ...base, history, childText }).replyEn, "en")) expect(got).toContain(s);
    }
    expect(got.join()).not.toContain("〇〇");
    expect(new Set(got).size).toBe(got.length);
  });
});

describe("レッスンの データが API の 約束（contracts）で きえない", () => {
  it("1,200 レッスン ぜんぶ: かいわ（台本も）・ことば・表現・TPR・フォニックスが そのまま 画面に とどく", () => {
    const lost: string[] = [];
    for (const l of LESSONS) {
      const raw = JSON.parse(JSON.stringify(l));
      const got = JSON.parse(JSON.stringify(LessonSchema.parse(raw)));
      for (const k of Object.keys(raw)) if (k !== "reviewed" /* 編集の しるし。画面は つかわない */ && JSON.stringify(sorted(raw[k])) !== JSON.stringify(sorted(got[k]))) lost.push(`L${l.lessonNo} ${k}`);
    }
    expect([...new Set(lost.map((x) => x.split(" ")[1]))]).toEqual([]);
  });

  it("レッスンの ステップと 問題も そのまま とどく（40 レッスンに 1つ）", () => {
    const lost = new Set<string>();
    const walk = (a: unknown, b: unknown, at: string) => {
      if (Array.isArray(a)) { a.forEach((x, i) => walk(x, (b as unknown[] | undefined)?.[i], `${at}[]`)); return; }
      if (a && typeof a === "object") { for (const k of Object.keys(a)) walk((a as Record<string, unknown>)[k], (b as Record<string, unknown> | undefined)?.[k], `${at}.${k}`); return; }
      if (a !== b) lost.add(at);
    };
    for (let n = 1; n <= 1200; n += 40) {
      const steps = JSON.parse(JSON.stringify(buildLessonFlow(getLesson(n)!)));
      const got = LessonResponseSchema.parse({ success: true, lesson: JSON.parse(JSON.stringify(getLesson(n))), steps, items: [] });
      steps.forEach((x: { kind: string }, i: number) => walk(x, JSON.parse(JSON.stringify(got.steps[i] ?? null)), x.kind));
    }
    expect([...lost]).toEqual([]);
  });

  it("かいわの さいしょの 候補は 台本の とおり（画面が うけとる データで）", () => {
    for (const n of [1, 45, 300, 800, 1150]) {
      const full = getLesson(n)!.conversation!;
      const got = LessonSchema.parse(JSON.parse(JSON.stringify(getLesson(n)))).conversation!;
      expect(buildSuggestions(got, [], 3, full.rolePlay!.partner, n)).toEqual(full.rolePlay!.turns[0]!.answers.slice(0, 3).map((a) => a.en));
    }
  });
});
