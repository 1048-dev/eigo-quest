/**
 * 改善ループ 159:
 *  1. 日にちの かな（ループ 158 の のこり）: 「、」の あと・10 / 14 にち（とおか・じゅうよっか）・ついたち・いつかぶん・UI の なのかかん
 *  2. アメリカ英語: tap → faucet・break time → recess・bird post → bird mail・bin → trash can・coach・Monday through Friday
 *  3. ことばの スライドの 絵文字 ＝ vocab の 絵文字（run19 の なおしが スライドに なかった）
 *  4. こたえ・「Your turn」の 黒板 ＝ 先生が いう ことば（L718・L199・L730・L512・L584・L738・L803・L715・L902・L961・L1164・L856・L819）
 *  5. コードの せつめい: ar / or の r の した・much の リスト・touch・page / huge・CH_K_WORD
 *  6. L546 er の きまり・L620 ロールプレイ
 */
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ALL_ITEMS, getLesson } from "@/lib/curriculum";
import { CH_K_WORD, w13Question } from "@/lib/curriculum/phonicsQ/w13";
import { R_MOUTH } from "@/lib/curriculum/rControlled";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const worlds = readdirSync("content/curriculum/worlds").filter((f) => f.endsWith(".json")).map((f) => `content/curriculum/worlds/${f}`);
const roleplays = readdirSync("scripts/roleplay").filter((f) => /^world-\d+\.ts$/.test(f)).map((f) => `scripts/roleplay/${f}`);
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

describe("ループ 159", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（158 も）", () => {
    expect(execFileSync(process.execPath, ["scripts/loop159-content.mjs", "--dry"], { encoding: "utf8" })).toContain("dry: 0 かえた");
    expect(execFileSync(process.execPath, ["scripts/loop158-content.mjs", "--dry"], { encoding: "utf8" })).toContain("dry: 0 かえた");
  });

  it("日にちの かずが かなで よめる（「、」の あと・10 / 14 にちも）", () => {
    const re = /(?<![0-9０-９]|[0-9０-９] ?[、,])(24|20|14|10|[2-9]) ?にち(?!よう|じ)/;
    const files = [...worlds, ...roleplays, "content/library/chants.json", "content/yearly/stage-1.json"];
    for (const f of files) expect(re.test(readFileSync(f, "utf8")), f).toBe(false);
    expect(JSON.stringify(lesson(188))).toContain("ううん、みっか");
    expect(JSON.stringify(lesson(918))).toContain("とおか");
    expect(JSON.stringify(lesson(685))).toContain("いちにちめ、ふつかめ、みっかめ");
    expect(JSON.stringify(lesson(685))).toContain("じゅうよっかめ");
    expect(seg(59, 16).subtitleJa).toContain("1がつ ついたち");
    expect(seg(794, 11).subtitleJa).toContain("いつかぶん");
    expect(readFileSync("src/app/ranking/page.tsx", "utf8")).toContain("さいきん なのかかんの コイン");
    expect(readFileSync("src/components/library/StampCard.tsx", "utf8")).toContain("さいきん なのかかんの スタンプ");
  });

  it("アメリカ英語の ことば（faucet・recess・bird mail・trash can）", () => {
    for (const n of [...range(954, 960), 1158]) expect(JSON.stringify(lesson(n)), `L${n}`).not.toMatch(/\b[Tt]aps?\b(?!,| your| the| water)/);
    expect(lesson(955).school.expressions[0].en).toBe("We can save water by turning off the faucet.");
    expect(lesson(954).vocab.map((v) => v.en)).toContain("faucet");
    expect(lesson(1158).vocab.map((v) => v.en)).toContain("faucet");
    for (const n of range(1023, 1035)) expect(JSON.stringify(lesson(n)), `L${n}`).not.toMatch(/[Bb]reak time/);
    expect(lesson(1023).vocab[0].en).toBe("recess");
    for (const n of [627, 628]) expect(JSON.stringify(lesson(n))).not.toMatch(/[Bb]ird [Pp]ost/);
    expect(JSON.stringify(lesson(595))).not.toContain("in the bin");
    expect(seg(351, 5).say).not.toContain("trainer");
    expect(seg(794, 11).say).toContain("Monday through Friday");
    for (const f of ["scripts/roleplay/world-32.ts", "scripts/roleplay/world-39.ts"]) expect(readFileSync(f, "utf8")).not.toContain("the tap");
  });

  it("ことばの スライドの 絵文字は vocab と おなじ", () => {
    for (let n = 1; n <= 1200; n++) {
      const l = lesson(n);
      const vmap = new Map(l.vocab.map((v) => [v.en.toLowerCase(), v.emoji]));
      for (const s of l.teacher?.segments ?? []) {
        if (s.kind !== "words" || !s.slide?.emoji || s.slide.items.length !== 1) continue;
        const ve = vmap.get(s.slide.items[0].toLowerCase());
        if (ve) expect(s.slide.emoji, `L${n} ${s.slide.items[0]}`).toBe(ve);
      }
    }
    expect(seg(902, 4).slide!.emoji).toBe("🪵");
    expect(seg(961, 5).slide!.emoji).toBe("💨");
  });

  it("こたえ・Your turn の 黒板は 先生が いう ことば", () => {
    expect(seg(718, 17).slide!.items[0]).toContain("I want to visit ～ someday!"); // ループ 234: Your turn は わく // loop160: ハルの せりふは イタリア（先生の ことばも なおした）
    expect(seg(199, 19).slide!.items).toEqual(["She is good at drawing."]);
    expect(seg(730, 17).slide!.items[0]).toContain("pencil");
    expect(seg(512, 18).slide!.items).toEqual(["The cat is shorter than the giraffe."]);
    expect(seg(856, 19).slide!.items).toEqual(["A galley is a kitchen on a ship."]);
    expect(seg(819, 20).slide!.items).not.toContain("anime");
    expect(seg(1164, 18).slide!.items).toContain("That's wrong.");
    for (const [n, i] of [[718, 17], [730, 17], [738, 17], [803, 17], [715, 17], [902, 17], [961, 18], [199, 19], [512, 18], [584, 19], [856, 19]] as const) {
      const say = seg(n, i).say.toLowerCase().replace(/[^a-z' ]/g, " ").replace(/\s+/g, " ");
      for (const item of seg(n, i).slide!.items.filter((t) => !t.includes("～"))) { // ループ 234: ～ の わくは のぞく
        const it2 = item.toLowerCase().replace(/[^a-z' ]/g, " ").replace(/\s+/g, " ").trim();
        expect(say, `L${n} s${i}: ${item}`).toContain(it2);
      }
    }
  });

  it("ar / or の せつめいにも r の した", () => {
    for (const v of Object.values(R_MOUTH)) expect(v).toContain("したを まるめて");
  });

  it("ch / ge の せつめい（much・touch・page・ache）", () => {
    for (const item of ALL_ITEMS) {
      const q = w13Question(item, () => 0.3);
      const e = q?.explanationJa ?? "";
      if (/\bmuch\b/i.test(item.text) && q?.answer === "ch") expect(e, item.text).not.toMatch(/（[^）]*much[^）]*も）/);
      if (/\btouch/i.test(item.text) && q?.answer === "ch") expect(e, item.text).toContain("とくべつ");
      if (/^(page|huge)$/i.test(item.text) && q?.answer === "ge") expect(e, item.text).toContain("おわりの e");
    }
    for (const w of ["teacher", "reaches", "peaches"]) expect(CH_K_WORD.test(w), w).toBe(false);
    for (const w of ["headache", "echo", "stomach", "school"]) expect(CH_K_WORD.test(w), w).toBe(true);
  });

  it("L546 er の きまり・L620 ロールプレイ", () => {
    expect(seg(546, 9).say).toContain("it can name a tool or machine");
    expect(seg(546, 9).subtitleJa).toContain("ことが あるよ");
    const s = JSON.stringify(lesson(620));
    expect(s).not.toContain("you and I didn't eat");
    // loop160: 「So ～ didn't ～」の かたちに もどした（あいては ビリモ）
    expect(s).toContain("So you and Kiko didn't eat the pie!");
  });
});
