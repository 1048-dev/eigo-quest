/**
 * 改善ループ 133（C: の あきが 1.8 GB で ビルド なし。コードと テストだけ）:
 *  1. ガチャを 1かい まわした あとも learnerRef を のこす（2かいめから きょうだいの コインを つかえた）
 *  2. レッスンの「ここまで 来た」きろくも、べつの タブで えらばれた きょうだいには 入れない（1日の 回数の とくべつに つかう）
 *  3. 子で はじめて いまは おためし ＝ ログインが きれた →「べつの こ」では なく LOGIN_GONE
 *  4. ログインした 子の「きろくしないで おわる」は コイン・クリアを 見せない・おさらいの あとは マップへ・クイズの やりなおしは 点が たりない ときだけ
 *  5. 1日の 回数は 1つずつ 保存（すばやく かえても 画面と DB が ずれない）
 *  6. AI の 日本語は 学年の 漢字を とおった ときだけ
 *  7. としょかん・シールの 声も その 子の 速さ
 *  8. ログインが きれて /who に まわされた 子は、えらんだ あと ひらこうと した 画面へ
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

type L = { userId: string; kind: "child" | "trial" | "none" };
let current: L = { userId: "k2", kind: "child" };
vi.mock("@/lib/auth", async (orig) => ({
  ...(await orig<typeof import("@/lib/auth")>()),
  resolveLearner: async () => current,
  currentUserId: async () => current.userId,
}));

const { learnerRefOf, learnerMismatch } = await import("@/lib/auth/learnerRef");
const step = await import("@/app/api/lessons/[lessonNo]/step/route");
const { aiJaForChild } = await import("@/lib/kana/gradeKanji");
const { childRate, SPEECH_RATE_KEY } = await import("@/lib/speech/voice");
const { LAST_LEARNER_KEY } = await import("@/lib/offline/lastLearner");
const { safeAfterWho, rememberAfterWho, takeAfterWho } = await import("@/lib/auth/accountMark");

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const post = (body: unknown) => new Request("http://localhost/api/x", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
const refA = learnerRefOf({ userId: "k1", kind: "child" });
const params = (n: number) => ({ params: Promise.resolve({ lessonNo: String(n) }) });

describe("1. ガチャの 2かいめ", () => {
  it("まわした あとの setCol は まえの 値（learnerRef）を のこす", () => {
    expect(src("src/app/gacha/page.tsx")).toMatch(/setCol\(\(c\) => \(\{\n\s+\.\.\.c,\n\s+coins: r\.data\.coins/);
  });
});

describe("2. レッスンの ステップ きろく", () => {
  it("べつの 子が えらばれて いれば きろくしない・おなじ 子なら きろく", async () => {
    current = { userId: "k2", kind: "child" };
    const r1 = await step.POST(post({ step: 1, kind: "quiz", learnerRef: refA }), params(3));
    expect(await r1.json()).toMatchObject({ ok: true, saved: false });
    expect(db.table("lessonStepReach").length).toBe(0);
    current = { userId: "k1", kind: "child" };
    const r2 = await step.POST(post({ step: 1, kind: "quiz", learnerRef: refA }), params(3));
    expect(await r2.json()).toMatchObject({ ok: true, saved: true });
    expect(db.table("lessonStepReach").map((x) => x.userId)).toEqual(["k1"]);
  });
  it("画面は learnerRef を おくる", () => {
    expect(src("src/components/lesson/LessonPlayer.tsx")).toContain("JSON.stringify({ step, kind: stepKind, learnerRef })");
  });
});

describe("3. ログインが きれた", () => {
  it("子で はじめて いまは おためし → 409 LOGIN_GONE・きょうだい → OTHER_CHILD", async () => {
    const gone = learnerMismatch(refA, { userId: "t1", kind: "trial" })!;
    expect(gone.status).toBe(409);
    expect((await gone.json()).code).toBe("LOGIN_GONE");
    const other = learnerMismatch(refA, { userId: "k2", kind: "child" })!;
    expect((await other.json()).code).toBe("OTHER_CHILD");
  });
  it("レッスン・テスト・力だめしの 画面が LOGIN_GONE を うけとる", () => {
    expect(src("src/components/lesson/LessonPlayer.tsx")).toContain('result?.code === "LOGIN_GONE"');
    expect(src("src/components/test/TestRunner.tsx")).toContain('r.data.code === "LOGIN_GONE"');
    expect(src("src/components/yearly/YearlyView.tsx")).toContain('outcome.code === "LOGIN_GONE"');
  });
});

describe("4. レッスンの おわりの 画面", () => {
  const s = src("src/components/lesson/LessonPlayer.tsx");
  it("きろくしないで おわる → コイン・クリア・つぎの レッスンを 見せない", () => {
    expect(s).toContain("const unsaved = offline && hasAccountMark();");
    expect(s).toContain('unsaved ? "さいごまで できたね！"');
    expect(s).toContain("{result.ok && !unsaved && (result.again");
    expect(s).toContain("!result.again && !unsaved && <Link href={`/lesson/${lesson.lessonNo + 1}`}");
  });
  it("まとめテストは サーバーの nextTest の とおり（loop134: おさらいでも まだの テストは さそう・きろくしない おわりは さそわない）・クイズの やりなおしは QUIZ_LOW だけ", () => {
    expect(s).toContain("const gate = !unsaved &&");
    expect(s).toContain('result.code === "QUIZ_LOW" && <button');
    expect(src("src/lib/services/progressService.ts")).toContain('7わり できたら クリアだよ。", code: "QUIZ_LOW"');
  });
});

describe("5. 1日の 回数", () => {
  it("おくって いる あいだは つぎを まち、さいごに いちばん あたらしい 値だけ おくる", () => {
    const s = src("src/components/parent/ChildCard.tsx");
    expect(s).toContain("if (limitSending.current) return;");
    expect(s).toContain("while (wantLimit.current !== null)");
  });
});

describe("6. AI の 日本語", () => {
  const apr = new Date("2026-04-20T03:00:00Z");
  it("かなモードは 漢字が あれば 出さない", () => {
    expect(aiJaForChild("好きな食べ物は何？", true, 1, apr)).toBeUndefined();
    expect(aiJaForChild("すきな たべものは なに？", true, 1, apr)).toBe("すきな たべものは なに？");
  });
  it("小3 の 4月は 2年までの 漢字だけ", () => {
    expect(aiJaForChild("何を見たの？", false, 3, apr)).toBe("何を見たの？");
    expect(aiJaForChild("動物園に行ったよ", false, 3, apr)).toBeUndefined();
  });
  it("学年が わからない → そのまま・から → 出さない", () => {
    expect(aiJaForChild("動物園", false, null, apr)).toBe("動物園");
    expect(aiJaForChild("", false, 3, apr)).toBeUndefined();
  });
  it("ConversationStep は source が ai の ときだけ とおす", () => {
    expect(src("src/components/lesson/ConversationStep.tsx")).toContain('reply.source === "ai" ? aiJaForChild(');
  });
});

describe("7. としょかん・シールの 声の 速さ", () => {
  const g = globalThis as unknown as { window?: unknown; document?: unknown };
  afterEach(() => { delete g.window; delete g.document; });
  it("その 子の 速さ × 画面の 速さ（0.6〜1.2）", () => {
    const store = new Map<string, string>([[LAST_LEARNER_KEY, "cAoi0001"], [`${SPEECH_RATE_KEY}:cAoi0001`, "0.85"]]);
    g.window = { localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, x: string) => void store.set(k, x), removeItem: (k: string) => void store.delete(k) } };
    g.document = { cookie: "eq_account=1" };
    expect(childRate(0.75)).toBe(0.64);
    expect(childRate()).toBe(0.85);
    store.set(`${SPEECH_RATE_KEY}:cAoi0001`, "1.15");
    expect(childRate(0.85)).toBe(0.98);
    expect(childRate(1.2)).toBe(1.2);
  });
  it("おはなし・チャンツ・ことば・シールが childRate を つかう", () => {
    expect(src("src/components/library/StoryView.tsx")).toContain("childRate(slow ? 0.75 : 1)");
    expect(src("src/components/library/ChantView.tsx")).toContain("childRate(slow ? 0.75 : 1)");
    expect(src("src/components/library/ReadAlong.tsx")).toContain("speak(w, childRate(0.75))");
    expect(src("src/app/stickers/page.tsx")).toContain("speak(s.text, childRate(0.85))");
  });
});

describe("8. ログインの あと もとの 画面へ", () => {
  const g = globalThis as unknown as { sessionStorage?: unknown };
  afterEach(() => { delete g.sessionStorage; });
  it("子どもの 画面の パスだけ", () => {
    expect(safeAfterWho("/lesson/12")).toBe("/lesson/12");
    expect(safeAfterWho("/test/mini-1-5")).toBe("/test/mini-1-5");
    expect(safeAfterWho("/map")).toBeNull();
    expect(safeAfterWho("/parent")).toBeNull();
    expect(safeAfterWho("//evil.example/lesson")).toBeNull();
    expect(safeAfterWho("https://evil.example/lesson/1")).toBeNull();
    expect(safeAfterWho("/lesson/1?x=1")).toBeNull();
  });
  it("おぼえて 1かい だけ とりだす・15分で きえる", () => {
    const store = new Map<string, string>();
    g.sessionStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, x: string) => void store.set(k, x), removeItem: (k: string) => void store.delete(k) };
    rememberAfterWho("/lesson/12", 1_000);
    expect(takeAfterWho(2_000)).toBe("/lesson/12");
    expect(takeAfterWho(3_000)).toBeNull();
    rememberAfterWho("/lesson/12", 1_000);
    expect(takeAfterWho(1_000 + 16 * 60_000)).toBeNull();
  });
});
