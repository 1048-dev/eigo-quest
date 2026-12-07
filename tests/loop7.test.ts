/** 改善ループ 7: 日本語キーボード・画面が かくれた とき・マイクを もういちど */
import { afterEach, describe, expect, it, vi } from "vitest";
import { gradeLocally, hasJapanese, KEYBOARD_HINT_JA, normalizeInput } from "@/lib/grading/localGrader";
import { mechanicsRatio } from "@/lib/yearly/scoring";
import { isAway, onAway, playUncut, whenBack } from "@/lib/device/away";
import { initialSpeakState, speakReducer } from "@/lib/speech/speakCheck";

describe("日本語キーボードの こたえ", () => {
  it("「。」「、」・全角の 正しい 文は テスト（school）でも ごうかく", () => {
    for (const a of ["I like soccer。", "Ｉ　ｌｉｋｅ　ｓｏｃｃｅｒ．", "I like soccer｡"]) expect(gradeLocally("I like soccer.", a, "school").verdict, a).toBe("PASS");
    expect(gradeLocally("Hello. I'm Haru.", "Hello。I’m Haru。", "school").verdict).toBe("PASS");
    expect(gradeLocally("Yes, I do.", "Yes、I do。", "school").verdict).toBe("PASS");
    expect(normalizeInput("Hi。")).toBe("Hi.");
  });
  it("ピリオドを わすれた・大文字の まちがいは いままでどおり", () => {
    expect(gradeLocally("I like soccer.", "I like soccer", "school").verdict).toBe("RETRY");
    expect(gradeLocally("I like soccer.", "i like soccer。", "school").verdict).toBe("RETRY");
  });
  it("かなの まま → つづりの まちがいでは なく キーボードの 案内（AI にも きかない）", () => {
    for (const a of ["あっぷる", "アップル", "ｱｯﾌﾟﾙ", "林檎", "appぇ"]) {
      expect(hasJapanese(a), a).toBe(true);
      const g = gradeLocally("apple", a);
      expect([g.verdict, g.certain, g.feedbackJa]).toEqual(["RETRY", true, KEYBOARD_HINT_JA]);
    }
    for (const a of ["apple", "I'm 10.", "Ａｐｐｌｅ", "I like it。"]) expect(hasJapanese(a), a).toBe(false);
    // 1・2年も 見る かもしれない 文 → 漢字なし
    expect(KEYBOARD_HINT_JA).not.toMatch(/[㐀-鿿]/);
  });
  it("ちからだめしの 作文も「。」で 文を 分ける", () => {
    expect(mechanicsRatio("I like dogs。I like cats。")).toBe(mechanicsRatio("I like dogs. I like cats."));
  });
});

describe("画面が かくれた とき", () => {
  afterEach(() => vi.unstubAllGlobals());
  const fakeDoc = () => {
    const t = new EventTarget() as EventTarget & { visibilityState: string };
    t.visibilityState = "visible";
    vi.stubGlobal("document", t);
    return (v: "hidden" | "visible") => { t.visibilityState = v; t.dispatchEvent(new Event("visibilitychange")); };
  };
  const tick = () => new Promise((r) => setTimeout(r, 0));

  it("whenBack は もどるまで またせる", async () => {
    const set = fakeDoc();
    await whenBack();
    set("hidden");
    expect(isAway()).toBe(true);
    let back = false;
    void whenBack().then(() => { back = true; });
    await tick();
    expect(back).toBe(false);
    set("visible");
    await tick();
    expect(back).toBe(true);
  });

  it("playUncut: とちゅうで かくれたら とめて、もどってから もういちど。さいごまで ながれたら 1回だけ", async () => {
    const set = fakeDoc();
    let plays = 0;
    let end: () => void = () => {};
    const stop = vi.fn(() => end());
    let done = false;
    const p = playUncut(() => { plays++; return new Promise<void>((r) => { end = r; }); }, stop, () => true).then(() => { done = true; });
    await tick();
    set("hidden");
    await tick();
    expect([plays, stop.mock.calls.length, done]).toEqual([1, 1, false]);
    set("visible");
    await tick();
    expect(plays).toBe(2);
    end();
    await p;
    expect([plays, done]).toEqual([2, true]);
  });

  it("playUncut: はなれて いる あいだに やめたら もう ながさない", async () => {
    const set = fakeDoc();
    let plays = 0;
    let alive = true;
    set("hidden");
    const p = playUncut(async () => { plays++; }, () => {}, () => alive);
    alive = false;
    set("visible");
    await p;
    expect(plays).toBe(0);
  });

  it("onAway は やめたら よばれない", () => {
    const set = fakeDoc();
    const cb = vi.fn();
    const off = onAway(cb);
    set("hidden");
    off();
    set("visible");
    expect(cb.mock.calls).toEqual([[true]]);
  });
});

describe("マイクを もういちど", () => {
  it("ことわった あと「もういちど ためす」で きける。いえたよ！ も いままでどおり", () => {
    const denied = speakReducer(speakReducer(initialSpeakState(true), { type: "listen" }), { type: "denied" });
    expect(denied.phase).toBe("manual");
    const again = speakReducer(denied, { type: "listen" });
    expect(again.phase).toBe("listening");
    expect(speakReducer(again, { type: "heard", matched: true, transcript: "hi", score: 1 }).phase).toBe("praise");
    expect(speakReducer(denied, { type: "selfDone" })).toMatchObject({ phase: "done", success: true, mode: "self" });
  });
});
