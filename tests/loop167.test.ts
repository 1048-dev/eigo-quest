/**
 * 改善ループ 167:
 *  1. ロールプレイの つじつま（えらんだ こたえの あとの あいての ことば）: L354・L132・L148・L316・L702・L736・L752・L1017・L31
 *  2. 発音記号（IPA）だけの 黒板: L738・L739・L74
 *  3〜7. クイズ／こたえ／Your turn の 黒板（L456・L955・L395・L1009・L692・L1045・L1019・L388・L417・L361）
 *  8. L1174 dumplings = ぎょうざ（おだんご では ない）
 *  9. こたえの 黒板に 先生が いわない 文（L365・L459・L602・L749・L1092・L1194）
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { unknownSlideItems } from "@/lib/teacher/timing";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const turns = (n: number) => lesson(n).conversation!.rolePlay!.turns;
const allWorlds = () =>
  Array.from({ length: 40 }, (_, i) => readFileSync(`content/curriculum/worlds/world-${String(i + 1).padStart(2, "0")}.json`, "utf8")).join("\n");

describe("ループ 167", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（ループ 166 も）", () => {
    for (const f of ["scripts/loop166-content.mjs", "scripts/loop167-content.mjs"]) {
      expect(execFileSync(process.execPath, [f, "--dry"], { encoding: "utf8" }), f).toContain("dry: 0 かえた");
    }
  });

  it("ロールプレイ: どの こたえを えらんでも つぎの ことばが つじつまが あう", () => {
    // L354: エジプトは t0 a0 の とき だけ でて いた → t2 で じぶんから いう
    expect(turns(354)[2].partner.en).toMatch(/^I want to go to Egypt!/);
    // L132: カレンダーは どようび（つぎは「どようびの つぎは？」）
    expect(turns(132)[2].answers.map((a) => a.en).join(" ")).not.toContain("Friday");
    // L148: t1 の ようびと むじゅん しない
    expect(turns(148)[3].answers[0].en).not.toContain("soccer on Mondays");
    // L316: ハルは サッカー（ループ 163 の きめた こと）。バスケに「ぼくも！」と いわない
    expect(turns(316)[0].answers[1].reply.en).not.toMatch(/^Me too/);
    expect(turns(316)[2].answers.map((a) => a.reply.en).join(" ")).not.toContain("basketball");
    // L702: のりおくれない ための こたえ
    expect(JSON.stringify(turns(702))).not.toContain("Snacks first, then the train");
    // L736: いすも なぞなぞに あう
    expect(turns(736)[1].answers[1].reply.en).toContain("That works, too!");
    // L752: t1 で うたう → t2「うたうのは すき？」の むじゅん
    expect(turns(752)[1].answers.map((a) => a.en)).not.toContain("I enjoy singing on the stage.");
    // L1017: えらんだ ツアーの じかんを きく
    expect(turns(1017)[3].answers[0].reply.en).toContain("Castle Walk");
    // L31: 「ほんが すき」の あとで ゲームに さそう
    expect(turns(31)[2].answers[1].reply.en).toContain("let's try a game, too");
  });

  it("発音記号だけの 黒板が ない（L738・L739・L74）", () => {
    expect(seg(738, 10).slide!.items).toEqual(["huge", "giant", "enormous", "tiny"]);
    expect(seg(739, 10).slide!.items).toEqual(["large", "little", "glad", "correct"]);
    expect(seg(74, 8).slide!.items).toEqual(["thick, moth", "that, than"]);
  });

  it("クイズ・こたえ・Your turn の 黒板", () => {
    expect(seg(456, 18).slide!.items).toEqual(["ringed", "rang"]);
    expect(seg(456, 18).subtitleEn).toBe(seg(456, 18).say);
    expect(seg(955, 18).slide!.items).toEqual(["turning off the faucet", "turn off the faucet"]);
    expect(seg(1009, 18).say).toContain("Stay calm and tell your grown-up.");
    expect(seg(1009, 18).subtitleEn).toBe(seg(1009, 18).say);
    expect(seg(692, 4).say).not.toContain("yen");
    expect(seg(1045, 17).slide!.items).toEqual(["Would you mind helping me carry the books?"]);
    expect(seg(1019, 17).slide!.items).toEqual(["Could I have some water, please?"]);
    expect(seg(417, 18).slide!.items).toEqual(["the W", "the R"]);
    for (const [n, i] of [[1092, 19], [1194, 19]] as const) expect(seg(n, i).subtitleEn, `L${n}`).toBe(seg(n, i).say);
    for (const n of [74, 361, 365, 388, 395, 417, 456, 459, 602, 692, 738, 739, 749, 955, 1009, 1019, 1045, 1092, 1194]) {
      expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
    }
  });

  it("L1174: dumplings は ぎょうざ（おだんご では ない）", () => {
    expect(allWorlds()).not.toContain("おだんご");
    expect(readFileSync("scripts/roleplay/world-40.ts", "utf8")).not.toContain("おだんご");
  });
});
