/**
 * FINAL 3: 3人の レビュアーの 指摘（JSONL）を あつめて、おなじ 欄ごとに まとめる。
 *   npx tsx scripts/content-review-merge.ts <findings の フォルダ> <ワールド番号> [でる ファイル]
 * findings: <フォルダ>/wNN{a|b}-{A|B|C}.jsonl（1行 1つ: {"L","path","before","after","cat","objective","why"}）
 * 出力: 欄ごとに だれが 何を いったか（2人 いじょう・objective を さきに）。
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

interface Finding { L: number; path: string; before: string; after: string; cat?: string; objective?: boolean; why?: string; reviewer?: string }

const [dir, worldArg, outFile] = process.argv.slice(2);
const world = Number(worldArg);
const ww = String(world).padStart(2, "0");
const all: Finding[] = [];
const bad: string[] = [];
for (const half of ["a", "b"]) for (const r of ["A", "B", "C"]) {
  const f = path.join(dir, `w${ww}${half}-${r}.jsonl`);
  if (!existsSync(f)) { bad.push(`ない: ${f}`); continue; }
  for (const line of readFileSync(f, "utf8").split(/\r?\n/)) {
    if (!line.trim()) continue;
    try { all.push({ ...(JSON.parse(line) as Finding), reviewer: r }); } catch { bad.push(`よめない ${f}: ${line.slice(0, 80)}`); }
  }
}
const groups = new Map<string, Finding[]>();
for (const f of all) {
  const k = `${f.L}|${f.path}`;
  groups.set(k, [...(groups.get(k) ?? []), f]);
}
const rows = [...groups.entries()].map(([k, fs]) => {
  const who = new Set(fs.map((f) => f.reviewer));
  return { k, fs, votes: who.size, objective: fs.some((f) => f.objective) };
});
rows.sort((a, b) => (b.votes >= 2 ? 1 : 0) - (a.votes >= 2 ? 1 : 0) || Number(b.objective) - Number(a.objective) || a.fs[0].L - b.fs[0].L);
const out: string[] = [`# world ${ww}: 指摘 ${all.length}（欄 ${rows.length}・2人 いじょう ${rows.filter((r) => r.votes >= 2).length}・objective ${rows.filter((r) => r.objective).length}）`, ...bad];
for (const r of rows) {
  const [L, p] = r.k.split("|");
  out.push(`\n## L${L} ${p}  votes=${r.votes}${r.objective ? " OBJ" : ""}`);
  out.push(`before: ${r.fs[0].before}`);
  for (const f of r.fs) out.push(`- ${f.reviewer}${f.objective ? "*" : ""} [${f.cat ?? ""}] → ${f.after}\n    ${f.why ?? ""}`);
}
const text = `${out.join("\n")}\n`;
if (outFile) writeFileSync(outFile, text);
else process.stdout.write(text);
console.error(`指摘 ${all.length}・欄 ${rows.length}・2人いじょう ${rows.filter((r) => r.votes >= 2).length}・objective ${rows.filter((r) => r.objective).length}`);
