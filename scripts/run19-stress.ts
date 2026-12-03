/**
 * run19 P7: レッスンの データから 強勢・間の しるし（toGETHer ‖・EL-e-phant・beLIEVE）を とる。
 *
 *   npx tsx scripts/run19-stress.ts          … かきかえて docs/run19/stress.md に まえ → あと を 書く
 *   npx tsx scripts/run19-stress.ts --check  … しるしが のこって いたら 失敗（かきかえない）
 *
 * - 読み上げ・英語の 字幕・黒板（say・subtitleEn・slide・teacherScript・phonics.sounds）→ ふつうの 英語（stripStressMarkup）
 * - 日本語の せつめい（subtitleJa・phonics.tipJa・testPoints・topic・grammar・まとめの ポイント）→ ふつうの つづり ＋（to・「geth」・er）（stressMarkupToJa）
 * - フォニックスの 問題（「つよく よむ ところは どれ？」の 選択肢）は 問題 そのものなので かえない（src/lib/curriculum/w18Phonics.ts など）
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { stressMarkupToJa, stripStressMarkup } from "../src/lib/curriculum/stressMarkup";
import type { WorldFile } from "../src/lib/curriculum/types";
import { lessonStressFields } from "./lib/stressFields";

const ROOT = path.resolve(__dirname, "..");
const DIR = path.join(ROOT, "content", "curriculum", "worlds");
const check = process.argv.includes("--check");

/**
 * しるしを とった あとの 説明の ことば: 「大文字の ところを つよく」「Say the capital part」は もう 大文字が ない（または ことば まるごとの 大文字だけ）。
 * 日本語は つよい ところを「」で 見せるので「「」の ところ」（ことば まるごとの 大文字も のこる ときは「大文字や「」の ところ」）、英語は「the strong part」
 */
function fixWording(after: string, before: string): string {
  if (after === before) return after;
  const wholeCaps = /(?<![A-Za-z])(?!OK\b|TV\b|AI\b)[A-Z]{2,}(?![A-Za-z])/.test(after);
  return after
    .replace(/(大文字|おおもじ)の ところ/g, wholeCaps ? "大文字や「」の ところ" : "「」の ところ")
    .replace(/the capital part/g, "the strong part");
}

const log: string[] = [];
let changed = 0;
let left = 0;
for (const f of readdirSync(DIR).filter((x) => /^world-\d+\.json$/.test(x)).sort()) {
  const file = path.join(DIR, f);
  const data = JSON.parse(readFileSync(file, "utf8")) as WorldFile;
  let touched = false;
  for (const lesson of data.lessons) {
    for (const field of lessonStressFields(lesson)) {
      const after = fixWording(field.lang === "ja" ? stressMarkupToJa(field.value) : stripStressMarkup(field.value), field.value);
      if (after === field.value) continue;
      if (check) { left++; console.log(`L${lesson.lessonNo} ${field.path}: ${field.value}`); continue; }
      field.set(after);
      touched = true;
      changed++;
      log.push(`- L${lesson.lessonNo} \`${field.path}\`\n  - まえ: ${field.value}\n  - あと: ${after}`);
    }
  }
  if (touched) writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
}

if (check) {
  console.log(left === 0 ? "stress: しるし 0" : `stress: しるし ${left}`);
  process.exit(left === 0 ? 0 : 1);
}
if (changed > 0) {
  const head = [
    "# run19 P7: 強勢・間の しるしの かきかえ",
    "",
    `npx tsx scripts/run19-stress.ts で ${changed} か所。英語（読み上げ・字幕・黒板）は ふつうの つづり、日本語の せつめいは ふつうの つづり ＋（to・「geth」・er）。`,
    "",
  ];
  writeFileSync(path.join(ROOT, "docs", "run19", "stress.md"), `${[...head, ...log].join("\n")}\n`);
}
console.log(`stress: ${changed} か所 かきかえ`);
