/**
 * run19 P2: かいわの 目標（conversation.aiTask.goalJa）を 1,200 レッスン ぜんぶ かきなおす。
 *  - 「AI」と 書かない（子どもに 見せる 文）。「AI が」「AI に」→ ほんとうの 相手（ハル・リコ・キコ・ビリモ）
 *  - 「AI の セレストと …」のように 相手が べつの 役に なる ときは「ビリモが セレストの やくを するよ。」を さきに つける
 *  - 相手の なまえが ない 目標には「ハルと、…」を つける
 *  - 相手で ない キャラを 相手と して 書いて いる 目標（「キコに きこう」→ 相手は ビリモ）は 相手の なまえに
 * 相手は src/lib/conversation/engine.ts の pickConversationPartner（レッスンで じっさいに 話す キャラ）。
 *
 *   npx tsx scripts/run19-goals.ts          # かきかえる（.tmp/run19-goals.txt に まえ／あと）
 *   npx tsx scripts/run19-goals.ts --dry    # 見る だけ
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { CHARACTER_NAME, pickConversationPartner } from "@/lib/conversation/engine";
import { NAME_JA } from "@/lib/conversation/roleplay";
import type { LessonDef } from "@/lib/domain/types";

const ROOT = process.cwd();
const DIR = path.join(ROOT, "content", "curriculum", "worlds");
const dry = process.argv.includes("--dry");
const MAIN_JA = ["ハル", "リコ", "キコ", "ビリモ"];
/** 「AI の しつもん」のように もちものの「の」（相手の しつもん） */
const POSSESSIVE = /^(しつもん|こたえ|なぞなぞ|ヒント|もんだい|「|文を|ブックトーク|ふくろ|だす|ふしぎな)/;
const PARTICLE = /(にも|には|から|と|に|が|を|は|の|へ)$/;

export function rewriteGoal(goal: string, partnerJa: string): string {
  let g = goal;
  let prefix = "";
  // 1) AI の X
  // 「AI の きしゃ ピップに」「AI の まいごの りょこうしゃを」「AI の モリ はかせと」→ やくの なまえは ことば 2つ まで
  g = g.replace(/AI の ((?:[^\s、。！？（）「」]+の\s){0,3}[^\s、。！？（）「」]+(?:\s(?:はかせ|博士|先生|せんせい|さん|船長|[ァ-ヶー・]+)[^\s、。！？（）「」]*)?)/g, (_m, z: string) => {
    if (POSSESSIVE.test(z)) return `${partnerJa}の ${z}`;
    // 「セレストと グランドフィナーレ」のように 1つめの ことばが「と／に／が…」で おわって いれば、やくの なまえは 1つめ だけ
    const head = z.split(" ")[0];
    const role = (/(にも|には|から|と|に|が|を|は|へ)$/.test(head) ? head : z).replace(PARTICLE, "").replace(/\s+/g, " ").trim();
    const mainHit = MAIN_JA.find((n) => role === n || role.startsWith(n));
    if (mainHit === partnerJa) return z;
    if (mainHit) return z.replace(mainHit, partnerJa);
    // 「まいごの こに」のような ことばの つづきは そのまま。やくの なまえを まえに 出す
    if (!prefix && role && !role.endsWith("の")) prefix = `${partnerJa}が ${role}の やくを するよ。`;
    else if (!prefix) prefix = `${partnerJa}が やくに なりきるよ。`;
    return z;
  });
  // 2) X（AI） → X（パートナー）
  g = g.replace(/（AI）/g, `（${partnerJa}）`);
  // 3) のこりの AI → 相手
  g = g.replace(/AI\s?(?=[がにとはをかの])/g, `${partnerJa}`).replace(/AI/g, partnerJa);
  // 4) 相手で ない キャラを 相手と して 書いて いる → 相手の なまえ
  for (const n of MAIN_JA) {
    if (n === partnerJa) continue;
    g = g.replace(new RegExp(`${n}(?=と\\s|に\\s|が\\s|と(?:いっしょ|おはなし|はなそう))`, "g"), partnerJa);
  }
  g = `${prefix}${g}`;
  // 5) 相手の なまえが ない → 「ハルと、」
  if (!g.includes(partnerJa)) g = `${partnerJa}と、${g}`;
  return g.replace(/\s{2,}/g, " ").trim();
}

function main() {
  const report: string[] = [];
  let changed = 0;
  // --from <git ref>: もとの 目標を その コミットから 読む（きまりを なおして かきなおす とき）
  const fromAt = process.argv.indexOf("--from");
  const fromRef = fromAt >= 0 ? process.argv[fromAt + 1] : null;
  for (const f of readdirSync(DIR).filter((x) => /^world-\d+\.json$/.test(x)).sort()) {
    const file = path.join(DIR, f);
    const data = JSON.parse(readFileSync(file, "utf8")) as { lessons: LessonDef[] };
    const original = fromRef
      ? new Map((JSON.parse(execFileSync("git", ["show", `${fromRef}:content/curriculum/worlds/${f}`], { encoding: "utf8", maxBuffer: 1 << 28 })) as { lessons: LessonDef[] }).lessons.map((l) => [l.lessonNo, l.conversation?.aiTask.goalJa ?? ""]))
      : null;
    let touched = false;
    for (const l of data.lessons) {
      const c = l.conversation;
      if (!c) continue;
      const partner = pickConversationPartner(l.lessonNo, c);
      const pj = NAME_JA[CHARACTER_NAME[partner]];
      const before = original?.get(l.lessonNo) || c.aiTask.goalJa;
      const next = rewriteGoal(before, pj);
      if (next !== before) report.push(`L${l.lessonNo} [${pj}]\n  まえ: ${before}\n  あと: ${next}`);
      if (next !== c.aiTask.goalJa) {
        c.aiTask.goalJa = next;
        touched = true;
        changed++;
      }
    }
    if (touched && !dry) writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
  }
  // まえ／あとの 一覧（docs/run19/goals.md）
  mkdirSync(path.join(ROOT, "docs", "run19"), { recursive: true });
  writeFileSync(path.join(ROOT, "docs", "run19", "goals.md"), `# run19 P2: かいわの 目標（goalJa）の かきかえ\n\n${report.length} レッスン。npx tsx scripts/run19-goals.ts で 作った 一覧。\n\n\`\`\`\n${report.join("\n")}\n\`\`\`\n`);
  console.log(`${dry ? "(dry) " : ""}かきかえた 目標: ${changed}`);
}

if (process.argv[1]?.includes("run19-goals")) main();
