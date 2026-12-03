/**
 * run19 P5: L1〜400（小1・小2）の 子どもが 見る 日本語から 漢字を なくす（scripts/lib/kidsKana.ts の 読みかえ表）。
 *
 *   npx tsx scripts/run19-kana.ts --dry   # かわる 文の 一覧だけ（.tmp/run19-kana.txt）
 *   npx tsx scripts/run19-kana.ts         # content/curriculum/worlds/world-01〜14.json を 書きかえる
 *
 * 対象の 欄は KIDS_JA_FIELDS（scripts/lib/dataCheck.ts と おなじ）。TTS だけの say・保護者向けの grade / grammar は さわらない
 * （L1〜46 の 録音ずみの 声を かえない）。
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { KANJI, toKidsKana } from "./lib/kidsKana";
import { KIDS_JA_MAX_LESSON, kidsJaStrings } from "./lib/kidsText";
import type { WorldFile } from "../src/lib/curriculum/types";

const ROOT = path.resolve(__dirname, "..");
const dry = process.argv.includes("--dry");
const report: string[] = [];
let changed = 0;
let left = 0;

for (let w = 1; w <= 40; w++) {
  const file = path.join(ROOT, "content", "curriculum", "worlds", `world-${String(w).padStart(2, "0")}.json`);
  const data = JSON.parse(readFileSync(file, "utf8")) as WorldFile;
  if (data.lessons[0].lessonNo > KIDS_JA_MAX_LESSON) break;
  let touched = false;
  for (const l of data.lessons) {
    if (l.lessonNo > KIDS_JA_MAX_LESSON) continue;
    for (const ref of kidsJaStrings(l)) {
      const before = ref.get();
      if (!KANJI.test(before)) continue;
      const after = toKidsKana(before);
      if (after !== before) {
        report.push(`L${l.lessonNo} ${ref.path}\n  - ${before}\n  + ${after}`);
        changed++;
        if (!dry) { ref.set(after); touched = true; }
      }
      if (KANJI.test(after)) { left++; report.push(`!! L${l.lessonNo} ${ref.path} まだ 漢字: ${after}`); }
    }
  }
  if (touched) writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
}
mkdirSync(path.join(ROOT, ".tmp"), { recursive: true });
writeFileSync(path.join(ROOT, ".tmp", "run19-kana.txt"), report.join("\n"));
console.log(`${dry ? "(dry) " : ""}かえた 文: ${changed} ・ のこった 漢字: ${left}（.tmp/run19-kana.txt）`);
