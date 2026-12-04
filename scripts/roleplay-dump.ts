/**
 * run20 A: 台本を 書く まえに、ワールドの レッスンの 中身（相手・目標の 文・ばめん）を みじかく 出す。
 *   npx tsx scripts/roleplay-dump.ts 29 [でる ファイル]
 */
import { writeFileSync } from "node:fs";
import { getLesson } from "@/lib/curriculum";
import { pickConversationPartner } from "@/lib/conversation/engine";

const world = Number(process.argv[2]);
if (!Number.isInteger(world) || world < 1) throw new Error("ワールド番号を わたしてね（例: npx tsx scripts/roleplay-dump.ts 29）");
const out: string[] = [];
for (let n = (world - 1) * 30 + 1; n <= world * 30; n++) {
  const l = getLesson(n);
  const c = l?.conversation;
  if (!l || !c) continue;
  out.push(`### L${n} ${l.title} / ${l.titleJa}`);
  out.push(`REQUIRED partner: ${pickConversationPartner(n, c)}`);
  out.push(`vocab: ${l.vocab.map((v) => `${v.en}(${v.ja})`).join(", ")}`);
  out.push(`scene: ${c.scene} / ${c.sceneJa}`);
  for (const x of c.lines) out.push(`  ${x.speaker}: ${x.en}`);
  out.push(`goalJa: ${c.aiTask.goalJa}`);
  out.push(`targetExpressions (each must appear in at least one child answer): ${JSON.stringify(c.aiTask.targetExpressions)}`);
  out.push("");
}
if (process.argv[3]) writeFileSync(process.argv[3], `${out.join("\n")}\n`);
else console.log(out.join("\n"));
