/**
 * run19: 絵文字の 確認（npm run check:emoji。npm run check:all の「emoji」ステップ）。BRIEF の 4つの きまりを L1〜1200 ぜんぶに かける。
 *
 *  1. Unicode 14 いこうの 絵文字（ふるい スマホで □）・国旗 が どこにも ない
 *     … レッスンの データ・先生の 授業（できあがった タイムライン）・まとめ動画・出題された 問題・としょかん・力だめし・
 *       それと src/・content/・prisma/・public/・worksheets/ の ファイルの 文字（git に ある もの）
 *  2. 1つの レッスンの「絵で えらぶ」ことば・うごきは ぜんぶ ちがう 絵。出題された 絵を えらぶ 問題の 選択肢も ぜんぶ ちがう 絵
 *  3. 絵文字の かわりの ただの 文字（"11" "A" など）が ない（emoji と いう なまえの ところ・絵を えらぶ 問題の 選択肢）
 *  4. 絵に できない ことば（abstract）は 絵を えらぶ 問題に 出ない（正解にも まちがいの 選択肢にも）
 *
 * check:data の「emoji」セクション（EMOJI_REVIEWED_THROUGH まで）より ひろい: みなおしの 範囲に かかわらず ぜんぶの レッスン・ぜんぶの 出題・ぜんぶの ファイル。
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { ASSESSMENTS, LESSONS, getItem, itemsOfLesson } from "../../src/lib/curriculum";
import { buildLessonFlow, buildTestQuestions, type Question } from "../../src/lib/curriculum/questions";
import { hasFlagEmoji, isNewEmoji, isPictureEmoji, lessonEmojiProblems } from "../../src/lib/curriculum/emoji";
import type { LessonDef } from "../../src/lib/domain/types";
import type { ArenaMode } from "../../src/lib/domain/arena";
import { buildTeacherTimeline } from "../../src/lib/teacher/timeline";
import { pickConversationPartner } from "../../src/lib/conversation/engine";
import { buildRecapScript } from "../../src/lib/recap/script";
import { STORY_STAGES, loadChants, loadStoryStage, loadTalkThemes } from "../../src/lib/library/catalog";
import { loadYearlyTest } from "../../src/lib/yearly/catalog";
import { YEARLY_STAGES } from "../../src/lib/yearly/spec";
import { DEFAULT_SEEDS, stepQuestions, treasureAssessment } from "./dataCheck";

export interface EmojiCheckResult {
  problems: string[];
  counts: Record<string, number>;
}

/** 絵文字 1つ（クラスタ）ずつ。Unicode 14+ の ものを ぬきだす（ZWJ の くみあわせも 1つに） */
const newEmojiIn = (s: string): string[] => {
  const seg = new Intl.Segmenter("en", { granularity: "grapheme" });
  return [...new Set([...seg.segment(s)].map((x) => x.segment).filter((g) => isNewEmoji(g)))];
};
const flagsIn = (s: string): string[] => [...new Set(s.match(/[\u{1F1E6}-\u{1F1FF}]{1,2}/gu) ?? [])];

/** オブジェクトの 中の 文字を ぜんぶ みて Unicode 14+・国旗を さがす。キーが emoji の ところは 絵文字で ある ことも みる */
export function deepEmojiProblems(obj: unknown, where: string): string[] {
  const out: string[] = [];
  const seen = new Set<unknown>();
  const walk = (v: unknown, at: string, key: string) => {
    if (typeof v === "string") {
      const n = newEmojiIn(v);
      if (n.length) out.push(`${where}${at}: Unicode 14 いこうの 絵文字「${n.join("")}」（ふるい スマホで □）`);
      const f = flagsIn(v);
      if (f.length) out.push(`${where}${at}: 国旗の 絵文字「${f.join("")}」（Windows で 文字に なる）`);
      if (/^emoji$/i.test(key) && v.trim() && !isPictureEmoji(v)) out.push(`${where}${at}: 絵文字で ない「${v}」`);
      return;
    }
    if (!v || typeof v !== "object" || seen.has(v)) return;
    seen.add(v);
    if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${at}[${i}]`, key));
    else for (const [k, x] of Object.entries(v)) walk(x, `${at}.${k}`, k);
  };
  walk(obj, "", "");
  return out;
}

/** 絵を えらぶ ことばの 絵（abstract で ない WORD）→ ある。出題された 選択肢が 絵に できる ことばの 絵か を みる */
function concretePictureSet(): Set<string> {
  const s = new Set<string>();
  for (const l of LESSONS) for (const it of itemsOfLesson(l)) if (it.kind === "WORD" && !it.abstract && it.emoji) s.add(it.emoji);
  return s;
}

/** 出題された 1問の 絵文字の きまり */
export function questionEmojiProblems(q: Question, where: string, concrete: ReadonlySet<string>): string[] {
  const out: string[] = [];
  const at = `${where} ${q.id} ${q.type} ${q.itemId}`;
  out.push(...deepEmojiProblems({ promptJa: q.promptJa, display: q.display, explanationJa: q.explanationJa, choices: q.choices }, at));
  const cs = q.choices ?? [];
  if (q.type === "listen_choose") {
    const item = getItem(q.itemId);
    if (item?.abstract) out.push(`${at}: 絵に できない ことば「${item.text}」を 絵で えらばせて いる`);
    const labels = cs.map((c) => c.label);
    for (const l of labels) {
      if (!isPictureEmoji(l) || hasFlagEmoji(l)) out.push(`${at}: 絵の 選択肢が 絵文字で ない「${l}」`);
      else if (!concrete.has(l)) out.push(`${at}: 選択肢「${l}」が 絵に できる ことばの 絵で ない（絵に できない ことばが まざって いる）`);
    }
    if (new Set(labels).size !== labels.length) out.push(`${at}: おなじ 絵が ならぶ「${labels.join(" ")}」`);
  }
  if (q.type === "tpr_reflex") {
    // 「🙌 てを あげる」の 絵の ところ。1・2年は 絵で えらぶので、絵が ない／おなじ 絵は だめ
    const pics = cs.map((c) => c.label.split(" ")[0] ?? "");
    for (const [i, p] of pics.entries()) if (!isPictureEmoji(p)) out.push(`${at}: うごきの 選択肢「${cs[i].label}」に 絵が ない`);
    if (new Set(pics).size !== pics.length) out.push(`${at}: うごきの 選択肢に おなじ 絵「${pics.join(" ")}」`);
  }
  return out;
}

/** Unicode 14+ か 国旗 かも しれない 文字（ZWJ の くみあわせ・14+ の ブロック・国旗）。これが ない 行は とばす */
const MAYBE_NEW = /[\u{1F1E6}-\u{1F1FF}\u{1F6D8}-\u{1F6DF}\u{1F979}\u{1F9CC}\u{1F7F0}\u{1FA70}-\u{1FAFF}‍]/u;

/** git に ある ファイルの 文字で Unicode 14+・国旗を さがす（こどもに 見える ところ: src・content・prisma・public・worksheets） */
export function sourceEmojiProblems(root: string): { problems: string[]; files: number } {
  const r = spawnSync("git", ["ls-files", "src", "content", "prisma", "public", "worksheets"], { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024, timeout: 60_000 });
  if (r.status !== 0) return { problems: [`git ls-files が 失敗（${r.error?.message ?? `exit ${r.status}`}）`], files: 0 };
  const files = (r.stdout ?? "").split(/\r?\n/).filter((f) => /\.(tsx?|jsx?|mjs|json|md|txt|py|html|css|ya?ml|csv)$/i.test(f))
    // きまりの 本体（正規表現の せつめいに 14+ の れいが ある）
    .filter((f) => f !== "src/lib/curriculum/emoji.ts");
  const out: string[] = [];
  for (const f of files) {
    const text = readFileSync(path.join(root, f), "utf8");
    if (!MAYBE_NEW.test(text)) continue;
    text.split(/\r?\n/).forEach((line, i) => {
      if (!MAYBE_NEW.test(line)) return;
      const n = newEmojiIn(line);
      if (n.length) out.push(`${f}:${i + 1}: Unicode 14 いこうの 絵文字「${n.join("")}」`);
      const fl = flagsIn(line);
      if (fl.length) out.push(`${f}:${i + 1}: 国旗の 絵文字「${fl.join("")}」`);
    });
  }
  return { problems: out, files: files.length };
}

export interface EmojiCheckOptions {
  seeds?: readonly number[];
  root?: string;
  progress?: (msg: string) => void;
  /** しらべる レッスンを しぼる（テスト用。なければ ぜんぶ） */
  lessons?: readonly LessonDef[];
  /** 出題（レッスンの ながれ・テスト）を しらべるか（既定 true） */
  questions?: boolean;
  /** ファイルの 文字を しらべるか（既定 true） */
  sources?: boolean;
}

/** vitest の ワーカーが ながく とまると RPC が 時間切れに なるので、ときどき イベントループに もどす */
const yieldNow = () => new Promise<void>((r) => setImmediate(r));

export async function runEmojiChecks(opts: EmojiCheckOptions = {}): Promise<EmojiCheckResult> {
  const seeds = opts.seeds ?? DEFAULT_SEEDS;
  const log = opts.progress ?? (() => {});
  const lessons = opts.lessons ?? LESSONS;
  const problems: string[] = [];
  const counts: Record<string, number> = {};
  const concrete = concretePictureSet();

  // 1. レッスンの データ（ことば・うごき・先生の スライド）＋ できあがった 先生の 授業・まとめ動画
  log(`▶ レッスンの データ・先生の 授業・まとめ動画（${lessons.length} レッスン）`);
  let pairs = 0;
  for (const [i, l] of lessons.entries()) {
    pairs += l.vocab.length + l.tpr.length;
    problems.push(...lessonEmojiProblems(l));
    problems.push(...deepEmojiProblems({ vocab: l.vocab, tpr: l.tpr, teacher: l.teacher, conversation: l.conversation, title: l.title }, `L${l.lessonNo}`));
    const partner = l.conversation ? pickConversationPartner(l.lessonNo, l.conversation) : undefined;
    for (const listenFirst of [false, true]) {
      const tl = buildTeacherTimeline(l, { partner, listenFirst });
      problems.push(...deepEmojiProblems(tl.segments.map((s) => ({ slide: s.slide, focus: s.focus, say: s.say, subtitleJa: s.subtitleJa, subtitleEn: s.subtitleEn })), `L${l.lessonNo} 先生${listenFirst ? "（きいてから）" : ""}`));
    }
    problems.push(...deepEmojiProblems(buildRecapScript(l).segments, `L${l.lessonNo} まとめ`));
    if ((i + 1) % 300 === 0) log(`    … ${i + 1}/${lessons.length}`);
    if (i % 20 === 0) await yieldNow();
  }
  counts["レッスン"] = lessons.length;
  counts["ことばとうごき"] = pairs;

  // 2. 出題された 問題（レッスンの クイズ・スピードリスニング、ぜんぶの テスト × seed × モード）
  if (opts.questions !== false) {
    log("▶ レッスンの 問題");
    let qn = 0;
    let pictureQ = 0;
    for (const [i, l] of lessons.entries()) {
      for (const seed of [l.lessonNo, ...seeds]) {
        for (const step of buildLessonFlow(l, seed)) {
          for (const q of stepQuestions(step)) {
            qn++;
            if (q.type === "listen_choose") pictureQ++;
            problems.push(...questionEmojiProblems(q, `L${l.lessonNo} seed=${seed} ${step.kind}`, concrete));
          }
        }
      }
      if ((i + 1) % 300 === 0) log(`    … ${i + 1}/${lessons.length}`);
      if (i % 10 === 0) await yieldNow();
    }
    log("▶ テスト（復習・まとめ・ボス・アリーナ・お宝）");
    const nos = new Set(lessons.map((l) => l.lessonNo));
    const tests = [...ASSESSMENTS.filter((a) => nos.has(a.rangeEnd) || nos.has(a.rangeStart)), ...lessons.map((l) => treasureAssessment(l.lessonNo))];
    for (const [i, a] of tests.entries()) {
      const modes: (ArenaMode | undefined)[] = a.kind === "ARENA" ? [undefined, "MIXED", "LISTENING"] : [undefined];
      for (const seed of seeds) {
        for (const arenaMode of modes) {
          for (const q of buildTestQuestions(a, { seed, arenaMode, now: new Date("2026-11-27T09:00:00+09:00") })) {
            qn++;
            if (q.type === "listen_choose") pictureQ++;
            problems.push(...questionEmojiProblems(q, `${a.id} seed=${seed}${arenaMode ? ` ${arenaMode}` : ""}`, concrete));
          }
        }
      }
      if ((i + 1) % 500 === 0) log(`    … ${i + 1}/${tests.length}`);
      if (i % 20 === 0) await yieldNow();
    }
    counts["テスト"] = tests.length;
    counts["問題"] = qn;
    counts["絵を えらぶ 問題"] = pictureQ;
  }

  // 3. としょかん・力だめし
  if (!opts.lessons) {
    log("▶ としょかん・力だめし");
    let lib = 0;
    for (const st of STORY_STAGES) for (const s of await loadStoryStage(st)) { lib++; problems.push(...deepEmojiProblems(s, `おはなし ${s.id}`)); }
    for (const c of await loadChants()) { lib++; problems.push(...deepEmojiProblems(c, `チャンツ ${c.id}`)); }
    for (const t of await loadTalkThemes()) { lib++; problems.push(...deepEmojiProblems(t, `フリートーク ${t.id}`)); }
    for (const st of YEARLY_STAGES) {
      const y = await loadYearlyTest(st);
      if (y) { lib++; problems.push(...deepEmojiProblems(y, `力だめし ${st}`)); }
    }
    counts["としょかんと力だめし"] = lib;
  }

  // 4. ファイルの 文字
  if (opts.sources !== false && opts.root) {
    log("▶ ファイルの 文字（src・content・prisma・public・worksheets）");
    const s = sourceEmojiProblems(opts.root);
    problems.push(...s.problems);
    counts["ファイル"] = s.files;
  }
  return { problems: [...new Set(problems)], counts };
}
