/**
 * run20 A: scripts/roleplay/world-NN.ts の ロールプレイ台本を content/curriculum/worlds/world-NN.json の
 * conversation.rolePlay に 入れる（aiTask.starterEn も 台本の さいしょの セリフに そろえる）。
 *   npm run roleplay:merge -- 1        （ワールド1）
 *   npm run roleplay:merge -- 1 --check（入れずに ちがいが あるかだけ。あれば exit 1）
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import type { LessonRolePlay } from "./roleplay/helpers";

async function main() {
  const world = Number(process.argv[2]);
  const check = process.argv.includes("--check");
  if (!Number.isInteger(world) || world < 1) throw new Error("ワールド番号を わたしてね（例: npm run roleplay:merge -- 1）");
  const nn = String(world).padStart(2, "0");
  const mod = await import(pathToFileURL(path.join(__dirname, "roleplay", `world-${nn}.ts`)).href);
  const data: LessonRolePlay[] = mod[`WORLD_${nn}`] ?? mod.default;
  const file = path.join(__dirname, "..", "content", "curriculum", "worlds", `world-${nn}.json`);
  const raw = readFileSync(file, "utf8");
  const json = JSON.parse(raw);
  const byNo = new Map(data.map((d) => [d.lessonNo, d.rolePlay]));
  let changed = 0;
  for (const l of json.lessons) {
    const rp = byNo.get(l.lessonNo);
    if (!rp || !l.conversation) continue;
    l.conversation.rolePlay = rp;
    l.conversation.aiTask.starterEn = rp.turns[0].partner.en;
    byNo.delete(l.lessonNo);
    changed++;
  }
  if (byNo.size > 0) throw new Error(`ワールド${world} に ない レッスン: ${[...byNo.keys()].join(", ")}`);
  // 改善ループ 100: 改行コード（CRLF の ワールド）は くらべない・書く ときは もとの 改行コードの まま
  const crlf = raw.includes("\r\n");
  const lf = `${JSON.stringify(json, null, 2)}\n`;
  const out = crlf ? lf.replace(/\n/g, "\r\n") : lf;
  if (check) {
    if (lf !== raw.replace(/\r\n/g, "\n")) { console.error(`world-${nn}.json の ロールプレイ台本が scripts/roleplay/world-${nn}.ts と ちがう`); process.exit(1); }
    console.log(`world-${nn}: ${changed} レッスン 一致`);
    return;
  }
  writeFileSync(file, out);
  console.log(`world-${nn}: ${changed} レッスンに ロールプレイ台本を 入れた`);
}

main().catch((e) => { console.error(e); process.exit(1); });
