/**
 * FINAL 3: 子どもに みせる・声に する 文の 漢字を かなに する パッチを つくる（1・2年生の きまり）。
 *   npx tsx scripts/content-kana-sweep.ts <さいしょの ワールド> <さいごの ワールド> <でる patches.json> [さいごの レッスン番号]
 * さいごの レッスン番号（ふつうは 400）より あとの レッスン（3年生 いこう。漢字 あり）は さわらない。
 * でた patches.json は scripts/content-review-apply.ts で 入れる（before → after が きろくに のこる）。
 * school.grade（小1 など、もともと みせて いる もの）は さわらない。のこった 漢字は 標準エラーに 出す（手で なおす）。
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

/** じゅんばんが だいじ（ながい ものから） */
export const KANA_MAP: [string, string][] = [
  ["城下町", "じょうかまち"],
  ["まなびの城", "まなびのしろ"],
  ["城", "しろ"],
  ["ひかりの島", "ひかりのしま"],
  ["島", "しま"],
  ["たびだちの道", "たびだちのみち"],
  ["そらの大陸", "そらのたいりく"],
  ["いのちの海", "いのちのうみ"],
  ["エマ先生", "エマせんせい"],
  ["先生", "せんせい"],
  ["英語", "えいご"],
  ["大きな", "おおきな"],
  ["大きく", "おおきく"],
  ["大ひろま", "おおひろま"],
  ["1日", "1にち"],
  ["こどもの日", "こどもの ひ"],
  ["日でなくても", "ひで なくても"],
  ["日でも", "ひでも"],
  ["日で", "ひで"],
  ["の 日", "の ひ"],
  ["4つの 文", "4つの ぶん"],
  ["やる気", "やるき"],
  ["ゆめの都", "ゆめのみやこ"],
  ["えいごの王国", "えいごのおうこく"],
  ["あさひの港町", "あさひのみなとまち"],
  ["本当", "ほんとう"],
  ["3人称単数", "3にんしょう たんすう"],
  ["子音", "しいん"],
  ["母音", "ぼいん"],
  ["音読", "おんどく"],
  ["文章", "ぶんしょう"],
  ["文", "ぶん"],
  ["まとめの 回", "まとめの かい"],
];

/** ひづけの とくべつな よみ（5がつ 5にち → 5がつ いつか）。かなで 書くと 声も 字も ただしく なる */
const DAY_READING: Record<number, string> = {
  1: "ついたち", 2: "ふつか", 3: "みっか", 4: "よっか", 5: "いつか", 6: "むいか", 7: "なのか", 8: "ようか", 9: "ここのか", 10: "とおか",
  14: "じゅうよっか", 20: "はつか", 24: "にじゅうよっか",
};
export function fixDateReading(s: string): string {
  return s.replace(/(\d{1,2})がつ\s?(\d{1,2})にち/g, (m, mo: string, d: string) => {
    const r = DAY_READING[Number(d)];
    return r ? `${mo}がつ ${r}` : m;
  });
}

const SKIP_PATHS = new Set(["school.grade"]);

// テストから fixDateReading を よむ ときは うごかさない
if (/content-kana-sweep/.test(process.argv[1] ?? "")) main();

function main() {
const [fromArg, toArg, outFile, maxArg] = process.argv.slice(2);
const maxLesson = maxArg ? Number(maxArg) : 400;
const from = Number(fromArg);
const to = Number(toArg);
if (!from || !to || !outFile) throw new Error("つかいかた: content-kana-sweep.ts 6 10 .tmp/patches.json");

const patches: { L: number; path: string; before: string; after: string; why: string }[] = [];
const left: string[] = [];
function walk(v: unknown, p: string, L: number) {
  if (typeof v === "string") {
    if (SKIP_PATHS.has(p)) return;
    let next = v;
    const used: string[] = [];
    for (const [k, r] of KANA_MAP) if (next.includes(k)) { next = next.split(k).join(r); used.push(k); }
    const dated = fixDateReading(next);
    if (dated !== next) { next = dated; used.push("ひづけの よみ"); }
    if (next !== v) patches.push({ L, path: p, before: v, after: next, why: `漢字（1・2年生は かなだけ）: ${used.join("・")}` });
    if (/[一-鿿々]/u.test(next)) left.push(`L${L} ${p}: ${next.slice(0, 120)}`);
  } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${p}[${i}]`, L));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, p ? `${p}.${k}` : k, L);
}
for (let w = from; w <= to; w++) {
  const file = path.join("content/curriculum/worlds", `world-${String(w).padStart(2, "0")}.json`);
  const data = JSON.parse(readFileSync(file, "utf8")) as { lessons: Record<string, unknown>[] };
  for (const lesson of data.lessons) if ((lesson.lessonNo as number) <= maxLesson) walk(lesson, "", lesson.lessonNo as number);
}
writeFileSync(outFile, `${JSON.stringify(patches, null, 1)}\n`);
console.log(`パッチ ${patches.length}`);
if (left.length) console.error(`のこった 漢字 ${left.length}:\n${left.join("\n")}`);
}
