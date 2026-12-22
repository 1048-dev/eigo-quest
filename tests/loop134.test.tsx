/**
 * 改善ループ 134（C: の あきが 1.3 GB で ビルド なし。コードと テストだけ）:
 *  1. ガチャ・としょかん・まとめの 409 も ログインが きれた ときは「べつの こ」と いわない（LOGIN_GONE）
 *  2. おさらいの あとも まだ ごうかく して いない まとめテストへ さそう（サーバーの nextTest の とおり）・きろくしない おわりは さそわない
 *  3. /who?next= は まわされた ときに あそんで いた 子と おなじ 子を えらんだ とき だけ
 *  4. /who で えらんだ 子を すぐ おぼえる（その 子の 声の 速さ）
 *  5. 学年の わからない 子の L400 までの AI の 日本語は かなだけ
 *  6. としょかんの フリートークは ひらいた 子で しらべる（ちがえば 台本の 返事・403 に しない）
 *  7. レッスンの フォニックス・よみもの・力だめしの「はなす」の 声も その 子の 速さ
 *  8. 子どもの 画面で サーバーの おとなの 5xx の ことば（漢字）を 出さない
 *  9. /welcome の 同意の ことわりも かなモード
 * 10. 子の 名前の へんしゅうでも < > を さきに ことわる
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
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

const { learnerRefOf } = await import("@/lib/auth/learnerRef");
const contracts = await import("@/lib/api/contracts");
const { LessonPlayer } = await import("@/components/lesson/LessonPlayer");
const { offlineLesson } = await import("@/lib/offline/lesson");
const { rememberAfterWho, takeAfterWho } = await import("@/lib/auth/accountMark");
const talkRoute = await import("@/app/api/library/talk/route");
const { apiPost } = await import("@/lib/api/client");

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const refA = learnerRefOf({ userId: "k1", kind: "child" });
const refB = learnerRefOf({ userId: "k2", kind: "child" });

describe("1. ガチャ・としょかん・まとめの LOGIN_GONE", () => {
  it("3つの こたえの 形が code を のこす", () => {
    expect(contracts.GachaResponseSchema.parse({ code: "LOGIN_GONE" }).code).toBe("LOGIN_GONE");
    expect(contracts.RecapWatchedResponseSchema.parse({ code: "LOGIN_GONE" }).code).toBe("LOGIN_GONE");
    expect(contracts.LibraryRewardResponseSchema.parse({ code: "LOGIN_GONE" }).code).toBe("LOGIN_GONE");
    expect(contracts.GachaResponseSchema.parse({ code: 3 }).code).toBeUndefined();
  });
  it("画面が LOGIN_GONE で ちがう ことばを 出す（かなだけ）", () => {
    expect(src("src/app/gacha/page.tsx")).toContain('r.data.code === "LOGIN_GONE"');
    expect(src("src/lib/library/client.ts")).toContain('r.data.code === "LOGIN_GONE" ? `${stampMsg} ${LOGIN_GONE_KID_JA}`');
    expect(src("src/components/recap/RecapPlayer.tsx")).toContain('r.data.code === "LOGIN_GONE" ? RECAP_LOGIN_GONE_JA : RECAP_OTHER_CHILD_JA');
    expect(contracts.LOGIN_GONE_KID_JA).not.toMatch(/[\u4e00-\u9fff]/);
  });
});

describe("2. おさらいの あとの まとめテスト", () => {
  const screen = (result: unknown, offline = false) =>
    renderToStaticMarkup(<LessonPlayer data={offlineLesson(5) as never} offline={offline} initial={{ result: contracts.LessonCompleteResponseSchema.parse(result) }} />);
  it("おさらいでも サーバーが まだの テスト（mini）を かえせば「まとめテストへ」", () => {
    const html = screen({ ok: true, again: true, nextTest: "mini-1-5", reward: { total: 0, coins: [] } });
    expect(html).toContain("おさらい できたね");
    expect(html).toContain("まとめテストへ");
    expect(html).not.toContain("つぎのレッスンへ");
  });
  it("ごうかくずみ（サーバーは ふくしゅうクエスト）なら さそわない", () => {
    const html = screen({ ok: true, again: true, nextTest: "check-5", reward: { total: 0, coins: [] } });
    expect(html).not.toContain("まとめテストへ");
  });
  it("きろくしないで おわる（unsaved）は テストへ さそわない", () => {
    expect(src("src/components/lesson/LessonPlayer.tsx")).toContain("const gate = !unsaved && /^(mini|boss)-/");
  });
});

describe("3・4. /who の ?next= と えらんだ 子", () => {
  const g = globalThis as unknown as { sessionStorage?: unknown };
  afterEach(() => { delete g.sessionStorage; });
  const mem = () => {
    const store = new Map<string, string>();
    g.sessionStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, x: string) => void store.set(k, x), removeItem: (k: string) => void store.delete(k) };
  };
  it("まわされた ときの 子と ちがう 子を えらぶと マップ（null）・おなじ 子なら もどる", () => {
    mem();
    rememberAfterWho("/lesson/240", 1_000, refA);
    expect(takeAfterWho(2_000, refB)).toBeNull();
    rememberAfterWho("/lesson/240", 1_000, refA);
    expect(takeAfterWho(2_000, refA)).toBe("/lesson/240");
  });
  it("だれだったか わからない（古い 端末）ときは いままでどおり", () => {
    mem();
    rememberAfterWho("/lesson/12", 1_000);
    expect(takeAfterWho(2_000, refB)).toBe("/lesson/12");
  });
  it("えらぶ API が learnerRef を かえし、/who が すぐ おぼえる", () => {
    expect(contracts.ChildResponseSchema.parse({ ok: true, learnerRef: refA }).learnerRef).toBe(refA);
    expect(src("src/app/api/children/[id]/select/route.ts")).toContain('learnerRef: learnerRefOf({ userId: child.id, kind: "child" })');
    const who = src("src/app/who/page.tsx");
    expect(who).toContain("rememberLearner(ref);");
    expect(who).toContain("takeAfterWho(Date.now(), ref, me?.children.length)");
    expect(who).toContain("Date.now(), lastLearner())");
  });
});

describe("5. AI の 日本語（学年が わからない 子）", () => {
  it("L400 までは かなの きまり（LessonPlayer と おなじ）", () => {
    expect(src("src/components/lesson/ConversationStep.tsx")).toContain("const kanaNow = kanaMode.kana || (!variant.endpoint && (kanaMode.schoolGrade ?? null) === null && lessonNo <= KANA_MAX_LESSON);"); // loop148: kanaNow → aiKana
  });
});

describe("6. としょかんの フリートーク", () => {
  it("ひらいた 子と いまの 子が ちがう → 403 に しないで 台本の 返事", async () => {
    current = { userId: "k2", kind: "child" };
    const res = await (talkRoute.POST as (r: Request) => Promise<Response>)(new Request("http://localhost/api/library/talk", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ themeId: "t-food", history: [], childText: "I like curry.", learnerRef: refA }) }));
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ success: true, source: "script" });
  });
  it("おなじ 子で まだ ひらいて いなければ いままでどおり 403", async () => {
    current = { userId: "k2", kind: "child" };
    const res = await (talkRoute.POST as (r: Request) => Promise<Response>)(new Request("http://localhost/api/library/talk", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ themeId: "t-food", history: [], childText: "I like curry.", learnerRef: refB }) }));
    expect(res.status).toBe(403);
  });
  it("画面が learnerRef を おくる", () => {
    expect(src("src/components/library/TalkView.tsx")).toContain("learnerRef: state.learnerRef");
  });
});

describe("7. きまった 速さの 声", () => {
  it("レッスンの フォニックス・よみもの・力だめしの はなす は childRate", () => {
    const steps = src("src/components/lesson/LessonSteps.tsx");
    expect(steps).not.toMatch(/speak\((say|example|en|l\.en|q\.audioText!), 0\.\d+\)/);
    expect(steps).toContain("speak(say, childRate(0.6, 0.5))");
    expect(steps).toContain("speak(q.audioText!, childRate(0.9))");
    expect(src("src/components/yearly/SpeakingTask.tsx")).toContain("childRate(stage <= 2 ? 0.85 : 0.95)");
  });
});

describe("8. 子どもの 画面の 5xx の ことば", () => {
  const realFetch = globalThis.fetch;
  afterEach(() => { globalThis.fetch = realFetch; });
  const answer = (status: number, error: string) => {
    globalThis.fetch = (async () => new Response(JSON.stringify({ success: false, ok: false, error, messageJa: error }), { status, headers: { "content-type": "application/json" } })) as typeof fetch;
  };
  it("漢字の ある 5xx は 子ども むけの ことばに かえる", async () => {
    answer(503, "ただいまアカウント機能を利用できません。しばらくしてからもう一度お試しください（おためしモードはそのまま遊べます）。");
    const r = await apiPost("/api/children/x/select", contracts.ChildResponseSchema, {});
    expect(r.error).toBe("サーバーで もんだいが おきたよ。じかんを おいて ためしてね。");
  });
  it("かなの 5xx・4xx（暗証番号 など）は そのまま", async () => {
    answer(503, "もう いっかい ためしてね。");
    expect((await apiPost("/api/x", contracts.ChildResponseSchema, {})).error).toBe("もう いっかい ためしてね。");
    answer(401, "暗証番号が違います。");
    expect((await apiPost("/api/x", contracts.ChildResponseSchema, {})).error).toBe("暗証番号が違います。");
  });
});

describe("9・10. 同意の ことわり・名前の へんしゅう", () => {
  it("同意の ことわりは useK", () => {
    const s = src("src/components/legal/LegalLinks.tsx");
    expect(s).toContain('k("に同意したことになります。", "に どういした ことに なります。")');
    expect(s).toContain("k(LEGAL_DOCS.terms.labelJa, LEGAL_DOCS.terms.labelKana)");
  });
  it("へんしゅうでも < > を さきに ことわる", () => {
    expect(src("src/components/parent/ChildCard.tsx")).toContain('if (/[<>]/.test(name)) { setError("ニックネームに < > は使えません。"); return; }');
  });
});
