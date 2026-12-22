/**
 * 改善ループ 153:
 *  1. LINE の「PDFをひらく」（/d/<トークン>）は 合い言葉の ゲートの 外（LINE の 中の ブラウザに cookie が ない）
 *  2. 合い言葉の 入力らんを パスワードとして 保存させない（autocomplete="off"）
 *  3. お子さまの 追加: 学年は はじめ 未選択（まえは 1年）
 *  4. はじめての ガイド: 電波なしでも その子の きろく（lastLearner）
 *  5. レッスンの おわりの シール: 学年の ない 子の L400 までも かな（kana）
 *  6. としょかんの 読みあげ: よめた／もういちど よもう
 *  7. ひきついだ テストの createdAt は その 日の 昼
 *  8. l の 💡ヒントは 口の カードと おなじ「はぐき」
 *  9. 口の カード: 音が focus より 多い ときは さいしょの 音（y の /i/・ou に cup を 出さない・th＋wh は w も）
 * 10. うごきを へらす 設定の b・p は とじた くちびる
 * 11. PDF の 名前の 絵文字は けす
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { NextRequest } from "next/server";

const gate = await import("@/lib/siteGate");
const { middleware } = await import("@/middleware");
const { mouthCardsFor } = await import("@/lib/phonics/mouthCards");
const { getLesson } = await import("@/lib/curriculum");
const { nameForPdf } = await import("@/lib/report/pdf");

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const TOKEN = "A".repeat(20) + "b_-9" + "c".repeat(19); // 43 文字
const req = (p: string) => new NextRequest(`https://app.example.test${p}`, { headers: { host: "app.example.test" } });

describe("1. /d/<トークン> は ゲートの 外", () => {
  beforeEach(() => vi.stubEnv("SITE_ACCESS_PASSWORD", "kirin-ringo-7Hq2-sora-umi-31"));
  afterEach(() => vi.unstubAllEnvs());

  it("トークンの 形の ページと ファイルだけ", async () => {
    expect(TOKEN).toHaveLength(43);
    expect(gate.isGateExempt(`/d/${TOKEN}`)).toBe(true);
    expect(gate.isGateExempt(`/d/${TOKEN}/`)).toBe(true);
    expect(gate.isGateExempt(`/d/${TOKEN}/report`)).toBe(true);
    expect((await middleware(req(`/d/${TOKEN}`))).status).toBe(200);
    for (const p of ["/d", "/d/", "/d/short", `/d/${TOKEN}x`, `/d/${TOKEN}/report/x`, `/d/${TOKEN}/../map`, "/dx/" + TOKEN, "/workbooks/month-01.pdf", "/map"]) {
      expect(gate.isGateExempt(p), p).toBe(false);
    }
    expect((await middleware(req("/map"))).status).toBe(401);
  });

  it("2. 合い言葉は パスワードとして 保存させない", () => {
    const html = gate.gatePageHtml("/map");
    expect(html).toContain('autocomplete="off"');
    expect(html).not.toContain("current-password");
  });
});

describe("3. お子さまの 追加の 学年", () => {
  it("はじめは 未選択・えらぶ まで おくらない", () => {
    const s = src("src/components/parent/SettingsPanels.tsx");
    expect(s).toContain("useState<number | null>(null)");
    expect(s).toContain('if (grade == null) { setError("学年を選んでください。"); return; }');
    for (const f of ["scripts/e2e-check.ts", "scripts/cross-browser-check.ts", "scripts/a11y-check.ts", "scripts/kana-ui-check.ts", "scripts/prod-verify.ts", "scripts/final10-lighthouse.ts"]) {
      expect(src(f), f).toContain('getByRole("radio", { name: "1年", exact: true })');
    }
  });
});

describe("4〜7. 画面と ひきつぎ", () => {
  it("はじめての ガイドは 電波なしでも その子の しるし", () => {
    expect(src("src/app/map/page.tsx")).toContain("learnerRef={data.learnerRef ?? (offline ? lastLearner() : undefined)}");
  });
  it("シールの やくは kana（学年の ない 子の L400 まで も）", () => {
    expect(src("src/components/lesson/LessonPlayer.tsx")).toContain("contentJaForChild(sticker.ja, kana)");
  });
  it("としょかんの 読みあげは よめた／もういちど よもう", () => {
    const s = src("src/app/library/page.tsx");
    expect(s).toContain("よめた（${best}もん せいかい）");
    expect(s).toContain("もういちど よもう（${best}もん せいかい）");
  });
  it("ひきついだ テストの createdAt は その 日の 昼", () => {
    expect(src("src/lib/services/trialCarryService.ts")).toContain("createdAt: notAfter(atNoonJst(t.takenOn), now)");
  });
});

describe("8〜10. フォニックスの 口の カード", () => {
  const cardsOf = (n: number) => { const p = getLesson(n)!.phonics; return mouthCardsFor(p.focus, p.sounds).map((c) => c.key); };

  it("音が 多い ときは さいしょの 音", () => {
    expect(cardsOf(444)).toEqual([]); // y の /i/ /aɪ/ /j/
    expect(cardsOf(449)).toEqual([]);
    expect(cardsOf(445)).toEqual(["y"]); // /j/ が さいしょ
    expect(cardsOf(561)).toEqual([]); // ou の /aʊ/
    expect(cardsOf(562)).toEqual([]);
    expect(cardsOf(565)).toEqual([]);
    expect(cardsOf(87)).toEqual(["th", "w"]); // th ＋ wh
    expect(cardsOf(74)).toEqual(["th", "dh"]);
    expect(cardsOf(478)).toEqual(["ae"]); // -ed ＋ a
    expect(cardsOf(370)).toEqual(["s"]);
  });

  it("l の 💡ヒントは はぐき（口の カードと おなじ）", () => {
    for (const [w, n] of [["01", 1], ["04", 1], ["05", 2], ["26", 1]] as const) {
      const s = src(`content/curriculum/worlds/world-${w}.json`);
      const tips = s.split("\n").filter((l) => l.includes('"tipJa"') && l.includes("l は") || l.includes('"tipJa"') && /おわりの l/.test(l));
      expect(tips.filter((l) => l.includes("はぐき")).length, w).toBeGreaterThanOrEqual(n);
      expect(tips.filter((l) => /うわの はの うらに|うえの はの うらに/.test(l)).length, w).toBe(0);
    }
  });

  it("うごきを へらす 設定: b・p は 1コマめ", () => {
    expect(src("src/components/lesson/MouthCard.tsx")).toContain('card.key === "b" || card.key === "p" ? " mouthcard-hold-from" : ""');
    expect(src("src/app/globals.css")).toContain(".mouthcard-hold-from .mouthcard-from { opacity: 1; } .mouthcard-hold-from .mouthcard-to { opacity: 0; }");
  });
});

describe("11. PDF の 名前", () => {
  it("絵文字を けす", () => {
    expect(nameForPdf("ゆい🌸")).toBe("ゆい");
    expect(nameForPdf("はる👍🏽くん")).toBe("はるくん");
    expect(nameForPdf("👨‍👩‍👧")).toBe("お子さま");
    expect(nameForPdf("そら 2")).toBe("そら 2");
  });
});
