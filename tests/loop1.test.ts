/** 改善ループ 1（docs/final/BACKLOG.md） */
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { cleanForSpeech } from "@/lib/speech/voice";
import { isAccountPath } from "@/components/account/AccountBar";
import { TRIAL_START_TIMEOUT_MS } from "@/lib/auth/client";
import { OFFLINE_LABEL } from "@/components/common/OfflineNote";
import { tidyNestedParens } from "@/lib/curriculum/tidyJa";

const css = readFileSync(path.join(__dirname, "..", "src", "app", "globals.css"), "utf8");

describe("改善ループ 1", () => {
  it("かなの ことばの まんなかで 改行しない（keep-all）・英語と 規約は いままでどおり", () => {
    expect(css).toMatch(/body \{ word-break: keep-all; overflow-wrap: anywhere; \}/);
    expect(css).toMatch(/\.ja-prose \{ word-break: normal; word-break: auto-phrase;/);
    expect(css).toMatch(/:lang\(en\) \{ overflow-wrap: break-word; \}/);
    // Tailwind の 画面ごとの 指定が かつ ように base の レイヤー
    expect(css.indexOf("@layer base")).toBeGreaterThan(-1);
    expect(css.indexOf("@layer base")).toBeLessThan(css.indexOf("word-break: keep-all"));
  });

  it("ト書き・「pause here」は 読み上げない（英語だけ）", () => {
    expect(cleanForSpeech("(whispering) The bus leaves at nine.")).toBe("The bus leaves at nine.");
    expect(cleanForSpeech("Anglerfish live in the dark, pause here, so they make their own light.")).toBe("Anglerfish live in the dark. so they make their own light.");
    // ふつうの かっこ・ことばは のこす
    expect(cleanForSpeech("What does he (she) do?")).toBe("What does he she do?");
    expect(cleanForSpeech("Please pause here.")).toBe("Please pause here.");
    expect(cleanForSpeech("（surprised）ほんと？", "ja")).toBe("surprisedほんと？");
  });

  it("おためしの はじめは よわい 電波でも まつ（4秒 → 15秒）", () => {
    expect(TRIAL_START_TIMEOUT_MS).toBeGreaterThanOrEqual(15_000);
  });

  it("つながらない ときの しるしは「おためしモード」と いわない（おためし学習者と まぎれる）", () => {
    for (const s of OFFLINE_LABEL) expect(s).not.toContain("おためし");
  });

  it("解説の かさなった かっこ（（ を 1つに", () => {
    expect(tidyNestedParens("ache（（ずきずき）いたむ）")).toBe("ache（ずきずき いたむ）");
    expect(tidyNestedParens("branch（（木の）えだ）だよ。")).toBe("branch（木の えだ）だよ。");
    expect(tidyNestedParens("cat（ねこ）")).toBe("cat（ねこ）");
    expect(tidyNestedParens("（れっしゃの）〜ごうしゃ")).toBe("（れっしゃの）〜ごうしゃ");
  });

  it("料金ページは 保護者の 画面（子どもの メニューを 出さない）", () => {
    expect(isAccountPath("/pricing")).toBe(true);
    expect(isAccountPath("/map")).toBe(false);
  });
});
