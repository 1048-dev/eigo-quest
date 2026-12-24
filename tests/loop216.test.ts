/**
 * 改善ループ 216（ElevenLabs の クレジットが 0 → 声が かわらない 日本語 だけ）:
 *  1. あたらしい みかた: やりかたを おしえる ヒント（L・t の したの ばしょ = はぐき・wh = ワ・w の あとの a）・L105 かに
 *  2. ランダム 25 レッスン（L802 はいて・L1070・L376）
 *  3. 画面と おうちの方むけ（たんまつ → この きかい・スキル名を 1 しゅるいに・一発クリア・担当者・料金ページ・PDF の アプリ名）
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { SKILL_LABELS_JA } from "@/lib/domain/mastery";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop216-content.mjs";

type Op = [number, string, unknown, unknown];
const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i].subtitleJa ?? "";
const tip = (n: number) => (lesson(n) as { phonics?: { tipJa?: string } }).phonics?.tipJa ?? "";
const src = (f: string) => readFileSync(f, "utf8");

describe("ループ 216: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない", () => {
    expect(execFileSync(process.execPath, ["scripts/loop216-content.mjs", "--dry"], { encoding: "utf8" })).toMatch(/dry: 0 かえた/);
  });

  it("声に はいる ところ（say・subtitleEn・黒板・英語）は かえて いない", () => {
    expect((OPS as Op[]).length).toBe(12);
    for (const [n, path] of OPS as Op[]) {
      expect(path, `L${n}`).not.toMatch(/\.(say|subtitleEn|items|en)(\.|$)/);
      expect(path, `L${n}`).toMatch(/(subtitleJa|tipJa)$/);
    }
  });

  it("L と t の したの ばしょは マウスカードと おなじ はぐき", () => {
    for (const n of [2, 1191, 1200]) expect(tip(n), `L${n}`).toContain("はぐき");
    expect(seg(773, 9)).toContain("はぐき");
    expect(seg(1191, 9)).toContain("はぐき");
    expect(tip(158)).not.toContain("ホワイト");
    expect(tip(366)).toContain("ワッシズ");
    expect(JSON.stringify(lesson(105))).not.toContain("カニ");
  });

  it("ランダム 25 レッスンの なおし", () => {
    expect(seg(802, 2)).toContain("はいて");
    expect(seg(1070, 8)).toContain("やくに たつ");
  });

  it("画面と おうちの方むけ", () => {
    for (const f of ["src/components/common/OtherChildCard.tsx", "src/components/yearly/YearlyView.tsx", "src/app/library/page.tsx", "src/lib/yearly/client.ts"]) {
      expect(src(f), f).not.toContain("たんまつ");
    }
    expect(Object.values(SKILL_LABELS_JA)).toEqual(["学校テスト", "フォニックス", "リスニング", "発音", "語彙", "筆記・スペル"]);
    expect(src("src/components/parent/SkillsPanel.tsx")).toContain('WRITING: "筆記・スペル"');
    expect(src("src/lib/game/companion.ts")).not.toContain("一発合格");
    expect(src("src/lib/auth/recoveryMessages.ts")).not.toContain("担当者");
    expect(src("src/lib/report/pdf.ts")).toContain("英語クエスト 学習レポート");
  });
});
