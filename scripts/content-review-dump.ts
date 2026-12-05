/**
 * FINAL 3: ワールドごとの 内容レビュー（3人レビュー）の ための 読みやすい テキスト。
 *   npx tsx scripts/content-review-dump.ts 1 [でる ファイル]
 * 1 レッスンの 文字の 欄を ぜんぶ（JSON の パス つき）＋ 生成される クイズの 問題・解説（seed = レッスン番号）を 出す。
 * パスは content/curriculum/worlds/world-NN.json の lessons[i] から（なおす とき そのまま つかえる）。
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";

const world = Number(process.argv[2]);
if (!Number.isInteger(world) || world < 1 || world > 40) throw new Error("ワールド番号（1〜40）を わたしてね");
const file = path.join("content/curriculum/worlds", `world-${String(world).padStart(2, "0")}.json`);
const data = JSON.parse(readFileSync(file, "utf8")) as { lessons: Record<string, unknown>[] };

const SKIP = new Set(["lessonNo", "world", "reviewed", "emoji", "gesture", "core", "abstract", "pauseMs", "minutes", "kind", "lang", "rule", "grade", "partner", "speaker", "sounds"]);
/** スライドの 項目は 字幕・ことばの くりかえし なので 出さない（タイトルは 出す） */
const SKIP_PATH = /\.slide\.items$/;
const out: string[] = [];

function walk(v: unknown, p: string, lines: string[]) {
  if (SKIP_PATH.test(p)) return;
  if (typeof v === "string") {
    if (v.trim()) lines.push(`${p}: ${v}`);
  } else if (Array.isArray(v)) {
    if (v.every((x) => typeof x === "string") && v.join("").length < 160) {
      if (v.length) lines.push(`${p}: ${v.join(" | ")}`);
    } else v.forEach((x, i) => walk(x, `${p}[${i}]`, lines));
  } else if (v && typeof v === "object") {
    const o = v as Record<string, unknown>;
    // 話す人は 文の まえに つける
    const who = typeof o.speaker === "string" ? ` (${o.speaker})` : "";
    for (const [k, x] of Object.entries(o)) {
      if (SKIP.has(k) && typeof x !== "object") continue;
      walk(x, `${p}.${k}${k === "en" || k === "say" ? who : ""}`, lines);
    }
  }
}

data.lessons.forEach((raw, i) => {
  const n = raw.lessonNo as number;
  const lesson = getLesson(n);
  out.push(`## L${n} (lessons[${i}]) ${raw.title} / ${raw.titleJa}`);
  const school = raw.school as { grade?: string } | undefined;
  if (school?.grade) out.push(`grade: ${school.grade}`);
  const lines: string[] = [];
  for (const [k, x] of Object.entries(raw)) {
    if (SKIP.has(k) || k === "title" || k === "titleJa") continue;
    walk(x, k, lines);
  }
  out.push(...lines);
  if (lesson) {
    const quiz = buildLessonFlow(lesson).find((s) => s.kind === "quiz");
    if (quiz && quiz.kind === "quiz") {
      out.push("generated quiz (seed = lessonNo; text comes from the item data above):");
      for (const q of quiz.questions) {
        const ch = (q.choices ?? []).map((c) => `${c.id === q.answer ? "*" : ""}${c.label}`).join(" / ");
        out.push(`  - [${q.type}] ${q.promptJa}${q.display ? ` 〔${q.display}〕` : ""}${ch ? ` → ${ch}` : ` → answer: ${q.answer}`} ／ 解説: ${q.explanationJa}`);
      }
    }
  }
  out.push("");
});

const text = `${out.join("\n")}\n`;
const dest = process.argv[3];
if (!dest) process.stdout.write(text);
else {
  writeFileSync(dest, text);
  // 前半（1〜15 こめ）と 後半（16〜30 こめ）にも わける（1人の レビュアーが 1 回で 読める ながさ）
  const parts = text.split(/(?=^## L)/m);
  const half = Math.ceil(parts.length / 2);
  writeFileSync(dest.replace(/\.txt$/, "a.txt"), parts.slice(0, half).join(""));
  writeFileSync(dest.replace(/\.txt$/, "b.txt"), parts.slice(half).join(""));
}
