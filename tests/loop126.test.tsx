/**
 * 改善ループ 126（オーナーの きめた こと 12/22「漢字は 子どもの 学年で」）:
 *  1. かなモードは 子どもの いまの 学年で きまる（小1・小2 = かな・小3〜6 = 漢字。レッスンの 番号では ない）
 *  2. 学年が わからない（おためし・学年未設定）ときだけ いままでどおり レッスン（L400 まで かな）
 *  3. 4月に 学年が 1つ すすむと（2年 → 3年）漢字の 文に なる
 *  4. 「だれが あそぶ？」の まえ（子を えらんで いない）は、ひとりでも かなの 子が いれば かな
 *  5. 1・2年の 子は L401 いこうの かいわでも タイプしない（ConversationStep）
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { CookieJar, FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
const jar = new CookieJar();
vi.mock("next/headers", () => ({ cookies: async () => jar }));
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const register = await import("@/app/api/auth/register/route");
const children = await import("@/app/api/children/route");
const select = await import("@/app/api/children/[id]/select/route");
const kanaMode = await import("@/app/api/kana-mode/route");
const { resetAllLimiters } = await import("@/lib/auth/rateLimit");
const { isKanaFor, isKanaLesson, KANA_MAX_GRADE } = await import("@/lib/kana");
const { KanaModeResponseSchema } = await import("@/lib/api/contracts");

const { GRADE_KANJI, kanjiAllLearned, maxKanjiGrade, pickForGrade, inSecondTermOrLater } = await import("@/lib/kana/gradeKanji");
const { renderToStaticMarkup } = await import("react-dom/server");
const { KanaModeProvider, K, useK } = await import("@/lib/kana/KanaMode");
const { createElement } = await import("react");
const may = new Date("2026-05-10T03:00:00Z");
const dec = new Date("2026-12-22T03:00:00Z");

const { EMMA_PHOTO_POSES, emmaPosePool, emmaReactionPool } = await import("@/lib/teacher/emmaPose");
const { hasEmmaMouth } = await import("@/lib/teacher/emmaMouth");
type AnyHandler = (req: Request, ctx: never) => Promise<Response>;
async function call(handler: AnyHandler, method: string, body?: unknown, params: Record<string, string> = {}) {
  const req = new Request("http://localhost:3000/api/test", { method, headers: { "content-type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) });
  const res = await handler(req, { params: Promise.resolve(params) } as never);
  return { status: res.status, body: JSON.parse(await res.text()) };
}

async function parent() {
  expect((await call(register.POST, "POST", { email: "k@example.com", password: "passw0rd-x", pin: "1234" })).status).toBe(201);
}
async function addChild(nickname: string, schoolGrade: number, cleared: number): Promise<string> {
  const r = await call(children.POST, "POST", { nickname, schoolGrade });
  expect(r.status).toBe(201);
  const id = r.body.child.id as string;
  for (let lessonNo = 1; lessonNo <= cleared; lessonNo++) db.table("lessonProgress").push({ userId: id, lessonNo, status: "COMPLETED", completedOn: "2026-01-01", completedAt: new Date(0) });
  return id;
}
async function pick(id: string) {
  expect((await call(select.POST, "POST", undefined, { id })).status).toBe(200);
}

beforeEach(() => { db.reset(); jar.clear(); resetAllLimiters(); });

describe("isKanaFor（学年で きめる）", () => {
  it("学年が わかる: 0〜2 は かな、3〜6 は 漢字（レッスンの 番号は みない）", () => {
    expect(KANA_MAX_GRADE).toBe(2);
    for (const lesson of [1, 300, 400, 401, 1200]) {
      expect(isKanaFor(0, lesson)).toBe(true);
      expect(isKanaFor(1, lesson)).toBe(true);
      expect(isKanaFor(2, lesson)).toBe(true);
      expect(isKanaFor(3, lesson)).toBe(false);
      expect(isKanaFor(6, lesson)).toBe(false);
    }
  });
  it("学年が わからない: いままでどおり レッスン（L400 まで かな）", () => {
    for (const lesson of [1, 400, 401, 900]) {
      expect(isKanaFor(null, lesson)).toBe(isKanaLesson(lesson));
      expect(isKanaFor(undefined, lesson)).toBe(isKanaLesson(lesson));
    }
  });
});

describe("GET /api/kana-mode", () => {
  it("5年の 子は L3 でも 漢字の 文", async () => {
    await parent();
    await pick(await addChild("たろう", 5, 2));
    expect((await call(kanaMode.GET, "GET")).body).toEqual({ success: true, currentLesson: 3, kana: false, schoolGrade: 5 });
  });

  it("3年の 子も L1 から 漢字の 文", async () => {
    await parent();
    await pick(await addChild("みお", 3, 0));
    expect((await call(kanaMode.GET, "GET")).body).toMatchObject({ currentLesson: 1, kana: false, schoolGrade: 3 });
  });

  it("1年の 子は L501 でも かな", async () => {
    await parent();
    await pick(await addChild("めい", 1, 500));
    expect((await call(kanaMode.GET, "GET")).body).toMatchObject({ currentLesson: 501, kana: true, schoolGrade: 1 });
  });

  it("4月に 2年 → 3年 に なると 漢字の 文（DB の 数字は 登録した 年度の 学年）", async () => {
    await parent();
    const id = await addChild("そら", 2, 10);
    const u = db.table("user").find((r) => r.id === id)!;
    u.createdAt = new Date(Date.now() - 400 * 86_400_000); // 去年度に 2年で 登録
    u.schoolGrade = 2;
    await pick(id);
    expect((await call(kanaMode.GET, "GET")).body).toMatchObject({ kana: false, schoolGrade: 3 });
  });

  it("子を えらぶ まえ: ひとりでも 1・2年の 子が いれば かな・みんな 3年 いじょう なら 漢字", async () => {
    await parent();
    await addChild("あに", 5, 30);
    expect((await call(kanaMode.GET, "GET")).body).toMatchObject({ currentLesson: 31, kana: false, schoolGrade: 5 }); // 改善ループ 128: みんな 3年 いじょう → いちばん 下の 学年
    await addChild("いもうと", 2, 3);
    expect((await call(kanaMode.GET, "GET")).body).toMatchObject({ currentLesson: 4, kana: true, schoolGrade: null });
  });

  it("おためし（学年なし・だれも いない）は いままでどおり L1 の かな", async () => {
    expect((await call(kanaMode.GET, "GET")).body).toMatchObject({ currentLesson: 1, kana: true });
  });

  it("契約: 学年が ない まえの 形の こたえも よめる（schoolGrade は null）", () => {
    const old = KanaModeResponseSchema.parse({ currentLesson: 5, kana: true });
    expect(old.kana).toBe(true);
    expect(old.schoolGrade ?? null).toBeNull();
  });
});

describe("小3〜6: 学校で ならった 漢字だけ（gradeKanji）", () => {

  it("学年別漢字配当表: 80・160・200・202・193・191 字（ぜんぶで 1,026・かさなり なし）", () => {
    expect(GRADE_KANJI.map((s) => [...s].length)).toEqual([80, 160, 200, 202, 193, 191]);
    expect(new Set(GRADE_KANJI.join("")).size).toBe(1026);
  });

  it("じぶんの 学年の 漢字は 2学期（9月）から", () => {
    expect(inSecondTermOrLater(may)).toBe(false);
    expect(inSecondTermOrLater(dec)).toBe(true);
    expect(inSecondTermOrLater(new Date("2027-02-01T03:00:00Z"))).toBe(true);
    expect(maxKanjiGrade(3, may)).toBe(2);
    expect(maxKanjiGrade(3, dec)).toBe(3);
    expect(maxKanjiGrade(6, dec)).toBe(6);
  });

  it("ならって いない 漢字が 1 つでも あれば かなの 文・表に ない 漢字（召喚）は 6年でも かな", () => {
    expect(kanjiAllLearned("今日の 学校", 2)).toBe(true);
    expect(kanjiAllLearned("駅へ 行く", 2)).toBe(false); // 駅 = 3年
    expect(kanjiAllLearned("駅へ 行く", 3)).toBe(true);
    expect(kanjiAllLearned("人々", 1)).toBe(true);
    expect(pickForGrade(false, 6, "召喚の 神殿", "しょうかんの しんでん", dec)).toBe("しょうかんの しんでん");
    expect(pickForGrade(false, 3, "駅に ついた", "えきに ついた", may)).toBe("えきに ついた");
    expect(pickForGrade(false, 3, "駅に ついた", "えきに ついた", dec)).toBe("駅に ついた");
    expect(pickForGrade(true, 6, "駅", "えき", dec)).toBe("えき");
    expect(pickForGrade(false, null, "召喚", "しょうかん", dec)).toBe("召喚"); // 学年が わからない ときは いままでどおり
  });

  it("useK と <K>: provider の 学年で えらぶ（学年なし・provider の そとは 漢字の 文）", () => {
    function Probe() {
      const k = useK();
      return createElement("p", null, `${k("学校", "がっこう")}|${k("召喚", "しょうかん")}|`, createElement(K, { kanji: "今日", kana: "きょう" }));
    }
    const html = (fixed?: { kana: boolean; currentLesson: number; schoolGrade?: number | null }) =>
      renderToStaticMarkup(fixed ? createElement(KanaModeProvider, { fixed, children: createElement(Probe) }) : createElement(Probe));
    expect(html({ kana: false, currentLesson: 3, schoolGrade: 4 })).toContain("学校|しょうかん|今日");
    expect(html({ kana: true, currentLesson: 3, schoolGrade: 1 })).toContain("がっこう|しょうかん|きょう");
    expect(html({ kana: false, currentLesson: 600 })).toContain("学校|召喚|今日");
    expect(html()).toContain("学校|召喚|今日");
  });
});

describe("エマ先生の ポーズ 40（PLAN Dec 22 Emma 3）", () => {
  const NEW = ["thumbs_up", "cheeks", "bow", "point_you", "writing", "picture_card", "count_fingers", "clap_high", "calm_smile",
    "your_turn", "stretch", "ok_sign", "peace", "star", "magnifier", "hands_hips", "wink"];

  it("40 ポーズ・あたらしい 17 は どこかの ばめんで 出る", () => {
    expect(EMMA_PHOTO_POSES.length).toBe(40);
    const used = new Set<string>([...emmaReactionPool(true), ...emmaReactionPool(false), "stretch"]);
    const gestures = ["rest", "talk", "wave", "point", "nod", "clap", "think", "open_hands", "mime"];
    const kinds = [undefined, "greet", "goal", "words", "expressions", "phonics", "tpr", "repeat", "check", "wrap"] as const;
    for (const gesture of gestures) for (const kind of kinds) for (const phase of [undefined, "listening", "pausing", "done"]) {
      for (const p of emmaPosePool({ gesture, kind, phase })) used.add(p);
    }
    for (const p of NEW) expect(used.has(p), p).toBe(true);
  });

  it("話す ばめんに 出す あたらしい ポーズは 口の 絵が ある ものだけ（ない と 話して いても 口が うごかない）", () => {
    const talking = ["talk", "point", "open_hands"];
    const kinds = [undefined, "greet", "goal", "words", "expressions", "phonics", "repeat", "wrap"] as const;
    for (const gesture of talking) for (const kind of kinds) {
      for (const p of emmaPosePool({ gesture, kind })) if (NEW.includes(p)) expect(hasEmmaMouth(p), `${gesture}/${kind}: ${p}`).toBe(true);
    }
  });

  it("ことばを おしえる ときは 絵カード（口 あり）・きょうは おしまい → のび", () => {
    expect(emmaPosePool({ gesture: "point", kind: "words" })[0]).toBe("picture_card");
    expect(hasEmmaMouth("picture_card")).toBe(true);
    const player = readFileSync("src/components/lesson/LessonPlayer.tsx", "utf8");
    expect(player).toMatch(/<EmmaBust pose="stretch"[^>]*testId="emma-day-done"/);
  });
});

describe("画面の きまり（ソース）", () => {
  const conv = readFileSync("src/components/lesson/ConversationStep.tsx", "utf8");
  const player = readFileSync("src/components/lesson/LessonPlayer.tsx", "utf8");
  const provider = readFileSync("src/lib/kana/KanaMode.tsx", "utf8");
  it("かいわ: 1・2年（かなモード）の 子は L401 いこうも タイプしない", () => {
    // 改善ループ 128: 学年が わかる 3〜6年は L400 までも タイプできる（画面と おなじ きまり）
    expect(conv).toMatch(/noTyping = kanaMode\.kana \|\| \(!variant\.endpoint && \(kanaMode\.schoolGrade \?\? null\) === null && lessonNo <= KANA_MAX_LESSON\)/ /* loop152: としょかんも かなモードは タイプなし */);
  });
  it("レッスン: 学年が わかる 子は 学年だけ（L400 までの きまりは 学年が ない ときだけ）", () => {
    expect(player).toMatch(/kanaMode\.kana \|\| \(\(kanaMode\.schoolGrade \?\? null\) === null && lesson\.lessonNo <= KANA_MAX_LESSON\)/);
  });
  it("ブラウザ: サーバーが きめた kana を つかい、おぼえる（レッスンで きめなおさない）", () => {
    expect(provider).toMatch(/kana: r\.data\.kana/);
    expect(provider).not.toMatch(/isKanaLesson\(/);
  });
});
