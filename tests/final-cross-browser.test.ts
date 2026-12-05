/**
 * FINAL 2: ちがう ブラウザ（iPhone の Safari・Firefox）で とまらない ための きまり。
 *  - ブラウザの 読み上げ（speechSynthesis）が onend も onerror も 出さなくても、speak() は 見つもりの 時間の あとで おわる
 *  - 確認の スクリプト（scripts/cross-browser-check.ts）が WebKit（iPhone 13）と Firefox を しらべる
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { browserSpeakSafetyMs } from "@/lib/speech/tts";

const src = (p: string) => readFileSync(path.join(__dirname, "..", p), "utf8");

describe("ブラウザの 読み上げの 安全の 時間切れ", () => {
  it("みじかい ことばでも 4 秒より ながく、ながい 文ほど ながい", () => {
    const short = browserSpeakSafetyMs("Great job!", 1);
    const long = browserSpeakSafetyMs("I like apples and bananas, and I eat them every morning with my family.", 1);
    expect(short).toBeGreaterThan(4000);
    expect(long).toBeGreaterThan(short);
    expect(long).toBeLessThan(30_000);
  });
  it("ゆっくり（0.85）は ふつうより ながく まつ", () => {
    expect(browserSpeakSafetyMs("Good morning, everyone.", 0.85)).toBeGreaterThanOrEqual(browserSpeakSafetyMs("Good morning, everyone.", 1));
  });
  it("browserSpeak は 安全の タイマーで おわりに する", () => {
    const tts = src("src/lib/speech/tts.ts");
    const body = tts.slice(tts.indexOf("function browserSpeak("), tts.indexOf("export function browserSpeakSafetyMs"));
    expect(body).toMatch(/setTimeout\(done, browserSpeakSafetyMs\(/);
    expect(body).toMatch(/clearTimeout\(safety\)/);
  });
});

describe("JS の まえに 入った 文字を すてない（とうろく・ログイン）", () => {
  it("register・login は useAdoptTyped で フォームの 入力欄を とりこむ", () => {
    const reg = src("src/app/register/page.tsx");
    expect(reg).toMatch(/useAdoptTyped\(formRef, \[setEmail, setPassword, setPassword2,/);
    expect(reg).toMatch(/<form ref=\{formRef\}/);
    const login = src("src/app/login/page.tsx");
    expect(login).toMatch(/useAdoptTyped\(formRef, \[setEmail, setPassword\]\)/);
    expect(login).toMatch(/<form ref=\{formRef\}/);
  });
  it("typedValues は 入力欄を じゅんばん どおり よむ（hidden・checkbox は とばす）", async () => {
    const { typedValues } = await import("@/components/account/useAdoptTyped");
    const fake = { querySelectorAll: (sel: string) => { expect(sel).toContain(':not([type="hidden"])'); return [{ value: "a@b.jp" }, { value: "" }, { value: "pw1234ab" }]; } };
    expect(typedValues(fake as unknown as ParentNode)).toEqual(["a@b.jp", "", "pw1234ab"]);
    expect(typedValues(null)).toEqual([]);
  });
});

describe("cross-browser-check", () => {
  it("WebKit は iPhone 13・Firefox も しらべる", () => {
    const s = src("scripts/cross-browser-check.ts");
    expect(s).toMatch(/devices\["iPhone 13"\]/);
    expect(s).toMatch(/chromium,webkit,firefox/);
    for (const name of ["lesson1-robot", "lesson1-native", "test-mini-1-5", "recap-1", "map", "gacha", "parent"]) expect(s).toContain(`"${name}"`);
  });
});
