/**
 * 改善ループ 162:
 *  1. クイズの 黒板が 選択肢と かんけい ない（レッスン名・トピックの 1語・かいわの 1文・ちがう しつもん）→ A と B（84）
 *  2. こたえの 黒板に こたえが ない（L1106・L1057・L1199・L929）
 *  3. L1190: こうたい した リコが キコの ゆめを いう
 *  4. L638: ループ 161 の「And I say,」→ キコの ことば
 *  5. L839: 「1しゅるい」（～ is a kind of ～）を もどす
 *  6. L962: outer core を おしえる・まとめの ことば
 *  7. L347 B の 文・L661 めがね・Your turn の 黒板（L922・L661・L962）・こちらは（L197・L198）・オートミール（L384）・L610 ってことに しよう
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { QUIZ_BOARDS, safeReplaceAll } from "../scripts/loop162-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const text = (n: number) => JSON.stringify(lesson(n));
const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
const STOP = new Set("a an the is are was were to of and or in on at it i you he she we they my your his her its be do did does for with this that what why how who".split(" "));

describe("ループ 162", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（ループ 160・161 も）", () => {
    for (const f of ["scripts/loop160-content.mjs", "scripts/loop161-content.mjs", "scripts/loop162-content.mjs"]) {
      expect(execFileSync(process.execPath, [f, "--dry"], { encoding: "utf8" }), f).toContain("dry: 0 かえた");
    }
    expect(readFileSync("scripts/loop162-content.mjs", "utf8")).toMatch(/if \(process\.argv\[1\] && import\.meta\.url === pathToFileURL\(process\.argv\[1\]\)\.href\) main\(\);/);
  });

  it("safeReplaceAll: to が from を ふくんでも 2かいめは かわらない", () => {
    const once = safeReplaceAll("x Hello! y", "Hello!", "Let's pretend. Hello!");
    expect(once).toEqual({ s: "x Let's pretend. Hello! y", n: 1 });
    expect(safeReplaceAll(once.s, "Hello!", "Let's pretend. Hello!")).toEqual({ s: once.s, n: 0 });
  });

  it("クイズの 黒板は A と B（84 こ）", () => {
    expect(QUIZ_BOARDS).toHaveLength(82);
    for (const [n, i] of QUIZ_BOARDS as [number, number][]) {
      const s = seg(n, i);
      expect(s.slide!.items, `L${n} s${i}`).toHaveLength(2);
      for (const it of s.slide!.items!) expect(` ${words(s.say)} `, `L${n} s${i}`).toContain(` ${words(it)} `);
    }
    expect(seg(1106, 18).slide!.items).toEqual(["the noise gave him headaches", "he loved goats"]);
    expect(seg(549, 18).slide!.items).toEqual(["I give up.", "Let's try again!"]);
    expect(seg(493, 18).slide!.items).toEqual(["willn't", "won't"]);
    expect(seg(1046, 18).slide!.items).toEqual(["a fact", "an opinion"]);
  });

  it("L401〜 の クイズの 黒板で、ことばの 半分 いじょうが せりふに ない ものは のこって いない（「～」・つづりの 問題 は べつ）", () => {
    const bad: string[] = [];
    for (let n = 401; n <= 1200; n++) {
      lesson(n).teacher!.segments.forEach((s, i) => {
        if (s.kind !== "check" || !s.slide || !/\bA, .+\bB, /.test(s.say)) return;
        const items = s.slide.items ?? [];
        if (items.some((x) => x.includes("～")) || /Spelling|\b[A-Z] [A-Z] [A-Z]\b/.test(s.say)) return;
        if (n === 994 && i === 17) return; // ループ 241: ゲート番号（41C／23B）は 声では forty-one C（ループ 168 と おなじ わけ）
        const said = new Set(words(s.say).split(" "));
        const ws = items.flatMap((x) => words(x).split(" ")).filter((x) => x && !STOP.has(x) && !/^\d+$/.test(x));
        if (ws.length && ws.filter((x) => said.has(x)).length / ws.length < 0.5) bad.push(`L${n} s${i} ${items.join(" | ")}`);
      });
    }
    expect(bad).toEqual([]);
  });

  it("こたえの 黒板に こたえが ある", () => {
    expect(seg(1106, 19).slide!.items).toEqual(["The noise gave him headaches."]);
    expect(seg(1057, 18).slide!.items).toContain("Ask who wrote it and check a book, too.");
    expect(seg(1199, 18).slide!.items).toContain("No, we'll keep reading, singing and talking.");
    expect(seg(929, 19).slide!.items).toEqual(["The show had already started.", "We were late!"]);
  });

  it("黒板の ことばは レッスンの 文 か その セグメントで いう 文", () => {
    const ns = new Set<number>([197, 198, 347, 384, 493, 610, 638, 661, 839, 840, 922, 929, 962, 1046, 1057, 1106, 1190, 1199]);
    for (const [n] of QUIZ_BOARDS as [number, number][]) ns.add(n);
    for (const n of ns) expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
  });

  it("L1190: こうたい した リコは じぶんの ゆめ（こどもの ほん）を いう", () => {
    const rp = lesson(1190).conversation!.rolePlay!;
    expect(rp.partner).toBe("riko");
    const t = JSON.stringify(rp.turns.slice(3, 5));
    expect(t).not.toMatch(/flute|music teacher|フルート|おんがく/);
    expect(t).toContain("I'd like to write children's books and translate stories");
    // かいわの キコの ことばは そのまま
    expect(lesson(1190).conversation!.lines[5].en).toContain("music teacher and play the flute");
  });

  it("L638: But Kai protected it! は キコの ことば（かいわと おなじ）", () => {
    const s = seg(638, 7);
    expect(lesson(638).conversation!.lines[6].speaker).toBe("Kiko");
    expect(s.say).toContain("Kiko says, But Kai protected it!");
    expect(s.say).not.toContain("And I say");
    expect(s.subtitleEn).toBe(s.say);
    expect(s.subtitleJa).toContain("キコちゃん「でも カイが まもったの！");
  });

  it("L839・L840: おもちは「おこめで つくる たべものの 1しゅるい」", () => {
    expect(text(839)).toContain("おもちは おこめで つくる たべものの 1しゅるい");
    for (const n of [839, 840]) expect(text(n), `L${n}`).not.toContain("おこめで できた たべもの");
  });

  it("L962: 4つの そうを ぜんぶ おしえて から きく・まとめは おしえた こと", () => {
    expect(seg(962, 5).say).toContain("Around it is the outer core.");
    expect(seg(962, 5).subtitleJa).toContain("がいかく");
    expect(seg(962, 20).say).toContain("raise your hand instead of interrupting");
    expect(seg(962, 20).say).not.toContain("sorry");
    expect(seg(962, 12).say).toContain("raise your hand before you speak");
  });

  it("L347・L661: しぜんな 英語", () => {
    expect(seg(347, 18).say).toContain("B, I will see a giant panda tomorrow.");
    expect(seg(347, 18).subtitleEn).not.toContain("I see a giant panda tomorrow");
    expect(seg(661, 12).say).toContain("My glasses are all fogged up!");
    expect(seg(661, 12).subtitleEn).toBe(seg(661, 12).say);
  });

  it("Your turn の 黒板 ＝ 先生の れいぶん", () => {
    expect(seg(922, 17).slide!.items).toEqual(["I respect him because he is kind."]);
    expect(seg(661, 17).slide!.items).toEqual(["Doctors help sick people here."]);
    expect(seg(962, 17).slide!.items).toEqual(["A sandwich is made of layers.", "A cake is made of layers."]);
    for (const [n, i] of [[922, 17], [661, 17], [962, 17]]) {
      for (const it of seg(n, i).slide!.items!) expect(seg(n, i).say, `L${n}`).toContain(it);
    }
  });

  it("こちらは（L197・L198）・オートミール（L384）・L610 は ってことに しよう", () => {
    for (const n of [197, 198]) expect(text(n), `L${n}`).not.toMatch(/これは (しんゆうだよ！|ママ。)/);
    expect(text(384)).not.toContain("おかゆを");
    expect(text(384)).toContain("オートミールを たべる");
    const t0 = lesson(610).conversation!.rolePlay!.turns[0].partner;
    expect(t0.en).toBe("Let's pretend I'm your friend far away. Hello from far away! Can you hear me?");
    expect(t0.ja).toMatch(/^わたしは とおくに すむ ともだちって ことに しよう。/);
  });
});
