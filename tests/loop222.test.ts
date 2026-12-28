/**
 * 改善ループ 222: QA（レッスンの おまけ＝tpr／school／会話／vocab・ロールプレイの 日本語）で 見つけた なおし
 *  1. L1146 会話 7: 「But do they taste different?」への こたえが「No way.」（6年では「うそでしょ」と おしえる）→「No.」「ううん。」
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";

describe("ループ 222", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない", () => {
    expect(execFileSync(process.execPath, ["scripts/loop222-content.mjs", "--dry"], { encoding: "utf8" })).toMatch(/dry: 0 かえた/);
  });

  it("L1146 会話: Do they taste different? → No.（No way. では ない）", () => {
    const lines = getLesson(1146)!.conversation!.lines;
    expect(lines[6].en).toContain("taste different?");
    expect(lines[7].en).toMatch(/^No\. Tiago's uncle/);
    expect(lines[7].ja).toMatch(/^ううん。/);
    expect(lines.some((l) => /No way/.test(l.en))).toBe(false);
  });
});
