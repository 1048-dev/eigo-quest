/**
 * レッスンさいごの「AIキャラとの かいわ」— 台本ベースのフォールバックエンジン（純粋関数）。
 *
 * - ANTHROPIC_API_KEY が無いとき・AI がエラーのとき、サーバーはこのエンジンで返事を作る。
 * - サーバーに つながらないときは、クライアントも同じエンジンで返事を作る（子どもを止めない）。
 * - run19 P2: 返事は 台本（lesson.conversation.lines）を「相手」と「子ども」の 2人の ロールプレイに くみなおした もの
 *   （roleplay.ts の buildRolePlay）を じゅんばんに すすめて つくる。相手は じぶんの セリフ だけ、候補は 子どもの セリフ だけ。
 *   子どもが 候補と ちがう ことを いったら 1かいだけ お手本を 見せ、2かいめは つぎへ すすむ。
 * - 子どもの名前などの個人情報は くりかえさない（オウム返ししない）。
 */
import type { LessonConversation } from "@/lib/domain/types";
import { CLOSING_DEFAULT, NAME_SLOT, OTHER_DEFAULT, buildRolePlay, splitPairedTarget, spokenSlotModel, type RolePlay, type RolePlayLine } from "./roleplay";

export const MAX_CONVERSATION_TURNS = 6;
/** run20: ロールプレイ台本（4〜6 ターン）の ときの さいだい（だまった ときの お手本の ぶん 2 ターン よゆう） */
export const MAX_ROLEPLAY_TURNS = 8;

/** その かいわの さいだい ターン（ロールプレイ台本が あれば ターン数 + 2、なければ 6） */
export function conversationMaxTurns(conv: LessonConversation | null | undefined): number {
  const n = conv?.rolePlay?.turns.length ?? 0;
  return n > 0 ? Math.min(MAX_ROLEPLAY_TURNS, Math.max(MAX_CONVERSATION_TURNS, n + 2)) : MAX_CONVERSATION_TURNS;
}

export type ConversationCharacter = "haru" | "riko" | "kiko" | "birimo";
export const CONVERSATION_CHARACTERS: readonly ConversationCharacter[] = ["haru", "riko", "kiko", "birimo"];
export const CHARACTER_NAME: Record<ConversationCharacter, string> = { haru: "Haru", riko: "Riko", kiko: "Kiko", birimo: "Birimo" };

const byName = (name: string): ConversationCharacter | undefined =>
  CONVERSATION_CHARACTERS.find((c) => CHARACTER_NAME[c].toLowerCase() === name.trim().toLowerCase());

/**
 * そのレッスンの かいわ相手（Haru → Riko → Kiko → Birimo の じゅんばんで レッスンごとに かわる）。
 *  1. さいしょの ひとことが「I'm Haru.」のような 自己紹介なら、その キャラ（セリフと 話し手を そろえる）
 *  2. その回の 台本で 話している キャラの 中から えらぶ（Ms. Emma は 先生なので かいわ相手に しない）
 *     - じゅんばんの キャラが 台本に いれば その キャラ、いなければ 台本の キャラを じゅんばんに
 *     - ひとことの 中で 3人称で 出てくる キャラ（"Birimo's birthday", "Haru says"）は 相手に しない
 *  3. 台本に だれも いなければ じゅんばんの キャラ
 */
export function pickConversationPartner(lessonNo: number, conv: LessonConversation | null | undefined): ConversationCharacter {
  const n = Number.isInteger(lessonNo) && lessonNo > 0 ? lessonNo : 1;
  const turn = CONVERSATION_CHARACTERS[(n - 1) % CONVERSATION_CHARACTERS.length];
  if (!conv) return turn;
  // run20 B: ロールプレイ台本が あれば その 相手
  if (conv.rolePlay?.partner) return conv.rolePlay.partner;
  const starter = conv.aiTask?.starterEn ?? "";
  const self = /\bI'?m ([A-Z][a-z]+)\b/.exec(starter);
  const selfChar = self ? byName(self[1]) : undefined;
  if (selfChar) return selfChar;
  const mentioned = new Set(CONVERSATION_CHARACTERS.filter((c) => new RegExp(`\\b${CHARACTER_NAME[c]}\\b`).test(starter)));
  const speakers: ConversationCharacter[] = [];
  for (const line of conv.lines ?? []) {
    const c = byName(line.speaker ?? "");
    if (c && !speakers.includes(c)) speakers.push(c);
  }
  const ok = speakers.filter((c) => !mentioned.has(c));
  const pool = ok.length > 0 ? ok : speakers;
  if (pool.length === 0) return turn;
  if (pool.includes(turn)) return turn;
  // 台本に いる キャラを、じゅんばん（Haru → Riko → Kiko → Birimo）に ならべて レッスン番号で まわす
  const ordered = CONVERSATION_CHARACTERS.filter((c) => pool.includes(c));
  return ordered[(n - 1) % ordered.length];
}

export interface ConversationTurn {
  role: "ai" | "child";
  text: string;
}

export interface ConversationReply {
  replyEn: string;
  replyJa: string;
  /** 子どもが つぎに 言えそうな ことば（タップで えらべる） */
  suggestions: string[];
  /** run20: suggestions の 日本語（ロールプレイ台本の とき だけ） */
  suggestionsJa?: string[];
  /** 子どもの ことばに 目標表現が入っていた */
  usedTarget: boolean;
  /** これで かいわ おしまい */
  done: boolean;
  /** 子どもが 話した回数（今回をふくむ） */
  turn: number;
  maxTurns: number;
  source: "ai" | "script";
}

// ---------------------------------------------------------------------------
// 文字列ユーティリティ
// ---------------------------------------------------------------------------
export function normalizeWords(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[^a-z0-9' ]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

const STOPWORDS = new Set(["a", "an", "the", "is", "are", "am", "i", "you", "it", "to", "and", "too", "this", "that", "my", "your", "do", "me", "so", "oh", "of", "in", "on"]);
const contentWords = (s: string) => normalizeWords(s).filter((w) => !STOPWORDS.has(w));

/** 目標表現 "I'm ～." → ["i'm"]、"Nice to meet you." → ["nice","to","meet","you"]（～ より前の部分） */
export function targetStem(expr: string): string[] {
  const head = expr.split(/[～~＿_]|\.\.\./)[0] ?? "";
  const stem = normalizeWords(head);
  return stem.length > 0 ? stem : normalizeWords(expr);
}

function containsSequence(words: string[], seq: string[]): boolean {
  if (seq.length === 0) return false;
  outer: for (let i = 0; i + seq.length <= words.length; i++) {
    for (let j = 0; j < seq.length; j++) if (words[i + j] !== seq[j]) continue outer;
    return true;
  }
  return false;
}

/** 子どもの ことばに 目標表現のどれかが入っているか（大文字・記号は気にしない） */
export function usedTargets(childText: string, targets: string[]): string[] {
  // run10: 子どもの ことばは 個人情報を 伏せてから くる（"In 2050, …" → "In ***, …"）ので、目標の 表現も 同じように 伏せて くらべる
  // （伏せないと 年号・数の 入った 目標「It was built in 1600.」を 言っても つかった ことに ならない）
  const text = maskPersonalInfo(childText);
  const w = normalizeWords(text).map(article);
  // "I am" は "I'm" と同じあつかい
  const expanded = normalizeWords(text.replace(/\b(i)\s+am\b/gi, "i'm").replace(/\bit\s+is\b/gi, "it's")).map(article);
  const sentences = text.split(/\s*[―—]\s*/).flatMap((p) => p.match(/[^.!?]+[.!?]?/g) ?? [p]);
  return targets.filter((t) => targetVariants(maskPersonalInfo(t)).some((v) => {
    const stem = targetStem(v).map(article);
    // ～ で はじまる 目標（"～ is ～ing."）は ～ の まえが ないので、形で くらべる（run10）
    const head = normalizeWords(v.split(/[～~＿_]|\.\.\./)[0] ?? "");
    if (head.length > 0 && (containsSequence(w, stem) || containsSequence(expanded, stem))) return true;
    return /[～~＿_]|\.\.\./.test(v) && sentences.some((s) => fillTemplate(v, s) !== null);
  }));
}

/** a と an は おなじ あつかい（"It's a ～." に "It's an apple." で あう） */
const article = (w: string) => (w === "an" ? "a" : w);

const TEMPLATE_SUBJECTS = new Set(["I", "He", "She", "They", "We"]);
const NOT_A_SUBJECT = new Set([
  "the", "this", "that", "these", "those", "a", "an", "my", "our", "your", "his", "her", "their", "its", "look", "then", "and", "but", "so", "now",
  "first", "next", "finally", "after", "wow", "oh", "yes", "no", "it", "there", "here", "what", "who", "where", "when", "why", "how", "please",
  "today", "tomorrow", "yesterday", "every", "some", "many", "all", "one",
]);
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** 1語: さいしょの 文字の 大文字・小文字・a / an・うしろの , は 気にしない */
const tokenRe = (t: string) => {
  const core = t.replace(/,$/, "");
  const body = core === "a" || core === "A" ? "[Aa]n?" : /^[A-Za-z]/.test(core) ? `[${core[0].toUpperCase()}${core[0].toLowerCase()}]${escapeRe(core.slice(1))}` : escapeRe(core);
  return t.endsWith(",") ? `${body},?` : body;
};

/**
 * run10: 目標の 形（"He has ～." "～ is ～ing." "I went to ～."）が 文に あうか。あえば その 文
 * （主語が 名前など ちがう ときは 目標の 主語に かえる: "Birimo has a new map." → "He has a new map."）、あわなければ null。
 * ～ は 1語 以上。疑問文の 目標には 疑問文、ふつうの 文には ふつうの 文だけ あわせる。
 */
export function fillTemplate(template: string, sentence: string, names?: ReadonlySet<string>): string | null {
  const t = template.replace(/[～~＿_]+|\.\.\./g, "～").trim();
  if (!t.includes("～")) return null;
  const s = sentence.trim();
  if (t.endsWith("?") !== s.endsWith("?")) return null;
  const tt = t.replace(/\s*[.!?]+$/, "");
  const first = /^([A-Za-z]+)\s/.exec(tt);
  const subj = first && TEMPLATE_SUBJECTS.has(first[1]) ? first[1] : null;
  const body = subj ? tt.slice(first![1].length) : tt;
  const parts = body.split("～");
  let re = subj ? "((?:Ms\\.\\s+|Mr\\.\\s+)?[A-Z][a-z]+|[Hh]e|[Ss]he|[Tt]hey|[Ww]e|I)" : "";
  parts.forEach((p, i) => {
    // run20: ～ の ところが "…" で はじまっても よい（～ said, "Well done!" の 目標）
    if (i > 0) re += i === parts.length - 1 && !p.trim() ? "([\"“]?[A-Za-z0-9*'’][A-Za-z0-9*'’, -]*)" : "([\"“]?[A-Za-z0-9*'’][A-Za-z0-9*'’ -]*?)";
    const lead = /^\s/.test(p) ? "\\s+" : "";
    const trail = /\s$/.test(p) && i < parts.length - 1 ? "\\s+" : "";
    const words = p.trim() ? p.trim().split(/\s+/).map(tokenRe).join("\\s+") : "";
    re += words ? `${lead}${words}${trail}` : lead || trail;
  });
  const m = new RegExp(`(^|[^A-Za-z'])${re}(?=$|[^A-Za-z'])`).exec(s);
  if (!m) return null;
  if (!subj) return s;
  const said = m[2];
  // 主語に できるのは 名前と 代名詞だけ（"The people …" の The・"My grandma …" の My などは かえない）
  if (NOT_A_SUBJECT.has(said.toLowerCase())) return null;
  // お手本を 作る ときは、代名詞 以外は その回の 名前（話し手・文の とちゅうで 大文字の ことば）だけ かえる（"Long ago, …" の Long は かえない）
  if (names && !/^(he|she|they|we|i)$/i.test(said) && !names.has(said.replace(/^(Ms|Mr)\.\s+/, ""))) return null;
  if (said === subj || said.toLowerCase() === subj.toLowerCase()) return s;
  const at = m.index + m[1].length;
  const atStart = !/[A-Za-z]/.test(s.slice(0, at));
  const who = subj === "I" || atStart ? subj : subj.toLowerCase();
  return `${s.slice(0, at)}${who}${s.slice(at + said.length)}`;
}

/** 個人情報っぽいもの（3けた以上の数字・メール・URL）を伏せる。AI に送る前と記録の前に使う */
export function redactPersonalInfo(s: string): string {
  return maskPersonalInfo(s).slice(0, 200);
}

/** 伏せる だけ（長さは きらない。目標の 表現との くらべに つかう） */
function maskPersonalInfo(s: string): string {
  return s
    .replace(/\S+@\S+/g, "***")
    .replace(/https?:\/\/\S+/gi, "***")
    .replace(/\d[\d\- ]{2,}\d/g, "***");
}

/**
 * run10: "He / She is a ～." のような「どちらか」の 目標を ["He is a ～.", "She is a ～."] に わける（"/" が なければ そのまま 1つ）。
 * 子どもは どちらか 一方しか 言わないので、目標を つかったかの 判定と お手本さがしは わけた 形で する
 */
export function targetVariants(expr: string): string[] {
  // "A / B / C" の ならび 1つ: さいしょは "/" の まえの 1語、さいごは うしろの 1語、あいだは まるごと（"behind / next to / between"）
  const segs = expr.split("/");
  if (segs.length < 2) return [expr];
  // 文の ならび（"Me too! / Really?"）: どれも 文の おわりの しるしで おわる ときは 1つ1つが べつの 目標
  if (segs.slice(0, -1).every((s) => /[.!?]\s*$/.test(s))) return segs.map((s) => s.trim()).filter(Boolean);
  const head = /^(.*?)([A-Za-z']+)\s*$/s.exec(segs[0]);
  const tail = /^\s*([A-Za-z']+)(.*)$/s.exec(segs[segs.length - 1]);
  if (!head || !tail) return [expr];
  const alts = [head[2], ...segs.slice(1, -1).map((s) => s.trim()), tail[1]].filter(Boolean);
  return alts.map((a) => `${head[1]}${a}${tail[2]}`);
}

/**
 * "I'm ～." のような目標表現を、台本の中の具体的な文に置きかえる（タップ候補・お手本用）。
 * 台本に なければ その回の 学校の 表現（aiTask.examples）から さがす（run10: "It's in ...." と 出さない）
 */
export function concreteTarget(expr: string, conv: LessonConversation): string {
  if (!/[～~＿_]|\.\.\./.test(expr)) return expr;
  const sources = [...conv.lines.map((l) => l.en), ...(conv.aiTask.examples ?? [])];
  const sentencesOf = (text: string) => text.split(/\s*[―—]\s*/).flatMap((p) => p.match(/[^.!?]+[.!?]?/g) ?? [p]).map((s) => s.trim()).filter(Boolean);
  const variants = targetVariants(expr);
  for (const v of variants) {
    // ～ で はじまる 目標（"～ is ～ing."）は ～ の まえの ことばが ないので 形で さがす（下）
    if (!normalizeWords(v.split(/[～~＿_]|\.\.\./)[0] ?? "").length) continue;
    const stem = targetStem(v).map(article);
    for (const text of sources) {
      if (!containsSequence(normalizeWords(text).map(article), stem)) continue;
      // 文が2つ以上なら（"Who is this? ― This is Ms. Emma." も）、目標表現をふくむ文だけ取り出す
      const hit = sentencesOf(text).find((s) => containsSequence(normalizeWords(s).map(article), stem));
      return (hit ?? text).trim();
    }
  }
  // run10: 形で さがす（"He has ～." ← "Birimo has a new map." → "He has a new map."、"～ is ～ing." ← "Haru is running."）
  // 名前 = 話し手 ＋ 文の とちゅうで 大文字で はじまる ことば（Riko, Birimo, Ember …）
  const names = new Set<string>(conv.lines.map((l) => l.speaker.replace(/^(Ms|Mr)\.\s+/, "")));
  for (const text of sources) for (const m of text.matchAll(/[a-z,]\s+([A-Z][a-z]+)/g)) names.add(m[1]);
  for (const v of variants) {
    for (const text of sources) {
      for (const s of sentencesOf(text)) {
        const hit = fillTemplate(v, s, names);
        if (hit) return hit;
      }
    }
  }
  return expr.replace(/[～~＿_]+/g, "...").trim();
}

// ---------------------------------------------------------------------------
// 候補（タップで えらぶ ことば）
// ---------------------------------------------------------------------------
/**
 * 子どもが つぎに いえる ことば（タップの 候補）。run19 P2: ロールプレイの いまの ステップの 子どもの セリフだけ
 * （相手の セリフ・2人の セリフを つないだ 文・相手の なまえを 名のる 文は 出さない）
 */
export function buildSuggestions(conv: LessonConversation, history: ConversationTurn[], max = 3, character?: ConversationCharacter, lessonNo = 0): string[] {
  const rp = buildRolePlay(lessonNo, conv, character);
  return rolePlaySuggestions(rp, history, conv.aiTask.targetExpressions).slice(0, max);
}

// ---------------------------------------------------------------------------
// 返事をえらぶ（run19 P2: 台本を 2人の ロールプレイに くみなおして、その じゅんばんで すすむ）
// ---------------------------------------------------------------------------
const PRAISE = ["Nice!", "Great!", "Cool!", "Wonderful!", "Oh, nice!"];
const REACT_JA: Record<string, string> = {
  "Nice!": "いいね！", "Great!": "すごい！", "Cool!": "かっこいい！", "Wonderful!": "すばらしい！", "Oh, nice!": "わあ、いいね！",
  "I see!": "なるほど！", "Good question!": "いい しつもん！", "You're welcome!": "どういたしまして！", "Hi!": "やあ！",
  "Nice to meet you, too!": "こちらこそ、よろしくね！",
};
const ENCOURAGE = { en: "Let's try together!", ja: "いっしょに いってみよう！" };
const TRY_THIS = { en: "Let's try this one!", ja: "これを いってみよう！" };
const ASK_NAME = { en: "Tell me your name!", ja: "なまえを おしえて！（ニックネームで いいよ）" };

export interface ScriptedInput {
  conversation: LessonConversation;
  history: ConversationTurn[];
  childText: string;
  maxTurns?: number;
  /** かいわの 相手（ない ときは レッスン番号で きめる） */
  character?: ConversationCharacter;
  lessonNo?: number;
}

/** AI キャラの さいしょの ひとこと（ロールプレイの さいしょの セリフ） */
export function starterLine(conv: LessonConversation | null | undefined, character: ConversationCharacter = "haru", lessonNo = 0): string {
  if (!conv) return `Hello! I'm ${CHARACTER_NAME[character]}. Let's talk!`;
  return buildRolePlay(lessonNo, conv, character).steps[0].partner.en;
}

/** ロールプレイの 候補に 子どもの ことばが あうか（目標を つかった・候補と ことばが にて いる・「I'm 〇〇.」の 形） */
export function matchesChildLine(text: string, options: string[], targets: string[]): boolean {
  // 「I'm 〇〇.」を そのまま タップした（マイクが ない とき）
  if (text.includes(NAME_SLOT)) return options.some((o) => o.trim() === text.trim());
  if (usedTargets(text, targets.flatMap(splitPairedTarget)).length > 0) return true;
  const said = normalizeWords(text);
  const saidContent = new Set(contentWords(text));
  return options.some((o) => {
    if (o.includes(NAME_SLOT)) {
      // 〇〇 の まえの ことば（I'm）の あとに なにか（なまえ）を いった
      const pre = normalizeWords(o.split(NAME_SLOT)[0] ?? "");
      if (pre.length === 0) return false;
      for (let i = 0; i + pre.length < said.length; i++) if (pre.every((w, j) => said[i + j] === w)) return true;
      return false;
    }
    const ow = contentWords(o);
    if (ow.length === 0) {
      const all = normalizeWords(o);
      return all.length > 0 && all.every((w) => said.includes(w));
    }
    return ow.filter((w) => saidContent.has(w)).length / ow.length >= 0.5;
  });
}

/**
 * run20: 子どもの ことばが どの 候補に あたるか（なければ -1）。相手の 反応（reply）を えらぶのに つかう。
 *  - 「I like 〇〇.」を そのまま タップ → その 候補
 *  - ふつうの 候補: 内容語の 半分 いじょうが あい、ほかの 候補と ちがう ことば（red / blue）が 1つ いじょう あう
 *  - それが なければ 〇〇 の 候補（〇〇 の まえの ことば ＋ なにか）
 */
export function matchedOptionIndex(rawText: string, rawOptions: string[]): number {
  // 改善ループ 8: 認識が「I'm」を「I am」と 書いても「I'm 〇〇.」に あう
  const short = (s: string) => s.replace(/\bI am\b/gi, "I'm").replace(/\bit is\b/gi, "it's");
  const options = rawOptions.map(short);
  const t = short(rawText).trim();
  if (t.includes(NAME_SLOT)) return options.findIndex((o) => o.trim() === t);
  const said = normalizeWords(t);
  const saidContent = new Set(contentWords(t));
  // 〇〇 の 候補の ことば（I like 〇〇. の like）も「ほかの 候補に ある ことば」に 入れる（I like green. を I like white. に しない）
  const contents = options.map((o) => contentWords(o.replace(NAME_SLOT, " ")));
  let best = -1;
  let bestScore = 0;
  let bestHits = 0;
  options.forEach((o, i) => {
    if (o.includes(NAME_SLOT)) return;
    const ow = contents[i];
    if (ow.length === 0) {
      const all = normalizeWords(o);
      if (all.length > 0 && all.every((w) => said.includes(w)) && (bestScore < 1 || (bestScore === 1 && bestHits < all.length))) { best = i; bestScore = 1; bestHits = all.length; }
      return;
    }
    const others = contents.filter((_, j) => j !== i);
    const distinct = ow.filter((w) => !others.some((c) => c.includes(w)));
    if (distinct.length > 0 && !distinct.some((w) => saidContent.has(w))) return;
    const hits = ow.filter((w) => saidContent.has(w)).length;
    const score = hits / ow.length;
    // おなじ わりあいなら あった ことばが おおい ほう（"How are you?" より "How are you, Riko?"）
    if (score >= 0.5 && (score > bestScore || (score === bestScore && hits > bestHits))) { best = i; bestScore = score; bestHits = hits; }
  });
  if (best >= 0) return best;
  const hasPrefix = (pre: string[]) => {
    if (pre.length === 0) return false;
    for (let i = 0; i + pre.length < said.length; i++) if (pre.every((w, j) => said[i + j] === w)) return true;
    return false;
  };
  const prefixes = options.map((o) => (o.includes(NAME_SLOT) ? normalizeWords(o.split(NAME_SLOT)[0] ?? "") : null));
  // まず 〇〇 の まえが ぜんぶ あう 候補（「Hi! I'm Ken.」→「Hi! I'm 〇〇.」）
  const full = prefixes.findIndex((p) => p !== null && hasPrefix(p));
  if (full >= 0) return full;
  // つぎに はじめの あいさつを のぞいて（「I'm Ken.」→「Hello! I'm 〇〇.」）
  return prefixes.findIndex((p) => p !== null && hasPrefix(p.filter((w, k) => !(k < p.length - 1 && /^(hello|hi|hey|oh|ok|okay|yes|well)$/.test(w)))));
}

export interface RolePlayProgress {
  /** いま 子どもが こたえる ステップ */
  step: number;
  /** この ステップで いちど お手本を 見せた */
  retried: boolean;
}

type TurnOutcome = "match" | "off" | "silent";
function judge(rp: RolePlay, step: number, text: string, targets: string[]): TurnOutcome {
  const t = redactPersonalInfo(text ?? "").trim();
  if (normalizeWords(t).length === 0) return "silent";
  const options = rp.steps[step]?.child ?? [];
  if (rp.scripted) return matchedOptionIndex(t, options) >= 0 || usedTargets(t, targets.flatMap(splitPairedTarget)).length > 0 ? "match" : "off";
  return matchesChildLine(t, options, targets) ? "match" : "off";
}

/**
 * つぎの ステップへ すすむか。ロールプレイ台本（run20）は なにか いえば すすむ（候補と ちがえば やさしい ひとことで つなぐ）。
 * だまった ときだけ 1かい お手本を 見せる。台本から くみたてた もの（run19）は 候補と ちがえば 1かい お手本。
 */
const advances = (rp: RolePlay, o: TurnOutcome, retried: boolean) => retried || (rp.scripted ? o !== "silent" : o === "match");

/** 履歴（子どもの ことば）を ロールプレイに あてはめて、いま どこか（サーバーは 状態を もたない） */
export function rolePlayProgress(rp: RolePlay, history: ConversationTurn[], targets: string[]): RolePlayProgress {
  let step = 0;
  let retried = false;
  for (const t of history) {
    if (t.role !== "child" || step >= rp.steps.length) continue;
    const o = judge(rp, step, t.text, targets);
    if (advances(rp, o, retried)) { step++; retried = false; } else retried = true;
  }
  return { step, retried };
}

/** 子どもが つぎに いえる こと（ロールプレイの いまの ステップの 子どもの セリフ） */
export function rolePlaySuggestions(rp: RolePlay, history: ConversationTurn[], targets: string[]): string[] {
  const { step } = rolePlayProgress(rp, history, targets);
  return rp.steps[step]?.child ?? [];
}

const INTERJECTION = /^(yes|no|oh|wow|nice|great|cool|good|thank|thanks|ok|okay|sure|ha|hmm|me too|really|you're welcome|hello|hi|bye|goodbye|see you|here you are|here it is|correct|wonderful|that's|i see|look|yay|hooray|welcome|congratulations|beep|well done|amazing|awesome|perfect|right|of course|tell me|now you)\b/i;
const FAREWELL = /\b(bye|goodbye|see you|good night)\b/i;

/** 子どもの ことばへの みじかい 反応（つぎの セリフに あう ものだけ。「Good job!」は つかわない） */
export function reactionTo(childText: string, matched: boolean, next: string, turn: number): string | null {
  const c = childText.trim();
  const opens = INTERJECTION.test(next.trim());
  if (FAREWELL.test(c)) return null;
  if (/\bnice to meet you\b/i.test(c)) return /nice to meet you/i.test(next) ? null : "Nice to meet you, too!";
  if (/\bthank(s| you)\b/i.test(c) && !/\?\s*$/.test(c)) return opens ? null : "You're welcome!";
  if (/\?\s*["”]?$/.test(c)) return opens ? null : "Good question!";
  if (opens) return null;
  if (/^(hello|hi)\b/i.test(c) && normalizeWords(c).length <= 3) return "Hi!";
  if (!matched) return "I see!";
  return PRAISE[(turn - 1) % PRAISE.length];
}

const PRAISE_ONLY = /^(?:Nice|Great|Cool|Wonderful|Excellent|Perfect|Amazing|Awesome|Well done|Good|Great job|Nice job|Oh, nice|Wow, nice|Good idea|Great idea|Nice try)[!.]\s*/;
const PRAISE_ONLY_JA = /^(?:いいね|すごい|かっこいい|すばらしい|よくできたね|よく できたね|やったね|いい かんがえ|いい アイデア|ばっちり|かんぺき)[！!。]\s*/;
/** 子どもが 候補と ちがう ことを いった ときは、つぎの セリフの はじめの ほめことば だけの 文を とる */
function withoutLeadingPraise(l: { en: string; ja: string }): { en: string; ja: string } {
  if (!PRAISE_ONLY.test(l.en)) return l;
  const en = l.en.replace(PRAISE_ONLY, "").trim();
  if (!en) return l;
  return { en, ja: l.ja.replace(PRAISE_ONLY_JA, "").trim() };
}
const joinLine = (a: string | null, b: string) => (a ? `${a} ${b}` : b);
const joinJa = (a: string | null, b: string) => (a ? `${REACT_JA[a] ?? ""} ${b}`.trim() : b);

export function scriptedReply(input: ScriptedInput): ConversationReply {
  const { conversation: conv, history } = input;
  const cap = conv.rolePlay ? MAX_ROLEPLAY_TURNS : MAX_CONVERSATION_TURNS;
  const maxTurns = Math.max(1, Math.min(cap, input.maxTurns ?? conversationMaxTurns(conv)));
  const childText = redactPersonalInfo(input.childText ?? "").trim();
  const turn = history.filter((t) => t.role === "child").length + 1;
  const targets = conv.aiTask.targetExpressions;
  const usedTarget = usedTargets(childText, targets.flatMap(splitPairedTarget)).length > 0;
  const rp = buildRolePlay(input.lessonNo ?? 0, conv, input.character);
  const { step, retried } = rolePlayProgress(rp, history, targets);
  const outcome = step < rp.steps.length ? judge(rp, step, childText, targets) : "match";
  const advance = step >= rp.steps.length || advances(rp, outcome, retried);
  const nextStep = advance ? step + 1 : step;
  const base = { usedTarget, turn, maxTurns, source: "script" as const };

  if (rp.scripted) return scriptedRolePlayReply(rp, step, outcome, advance, childText, base);

  // おわり（さいだい ターン・ロールプレイの さいご）
  if (turn >= maxTurns || (advance && nextStep >= rp.steps.length)) {
    // とちゅうで さいだい ターンに なった ときは 台本の のこりを とばして ふつうの おわりの ひとこと
    const close = turn >= maxTurns && !(advance && nextStep >= rp.steps.length) ? CLOSING_DEFAULT : outcome === "match" ? rp.closing : withoutLeadingPraise(rp.closing);
    const r = outcome === "silent" ? null : reactionTo(childText, outcome === "match", close.en, turn);
    return { ...base, replyEn: joinLine(r, close.en), replyJa: joinJa(r, close.ja), suggestions: [], done: true };
  }

  if (!advance) {
    const options = rp.steps[step].child;
    const model = options[0] ?? "Hello!";
    if (model.includes(NAME_SLOT)) {
      const lead = outcome === "silent" ? ENCOURAGE : { en: "", ja: "" };
      return { ...base, replyEn: `${lead.en} ${ASK_NAME.en}`.trim(), replyJa: `${lead.ja} ${ASK_NAME.ja}`.trim(), suggestions: options, done: false };
    }
    const lead = outcome === "silent" ? ENCOURAGE : TRY_THIS;
    return { ...base, replyEn: `${lead.en} Say, "${model}"`, replyJa: `${lead.ja}「${model}」`, suggestions: options, done: false };
  }

  const next = rp.steps[nextStep];
  const line = outcome === "match" ? next.partner : withoutLeadingPraise(next.partner);
  const r = reactionTo(childText, outcome === "match", line.en, turn);
  return { ...base, replyEn: joinLine(r, line.en), replyJa: joinJa(r, line.ja), suggestions: next.child, done: false };
}

/**
 * run20 B: ロールプレイ台本（conversation.rolePlay）の 返事。
 *  - 候補に あたった → その 候補の reply（相手の 反応）＋ つぎの ターンの 相手の セリフ
 *  - ちがう ことを いった → その ターンの other（やさしい ひとこと）＋ つぎの セリフ
 *  - だまった → 1かいだけ お手本（2かいめは つぎへ）
 *  - さいごの ターンの あと・さいだい ターン → 反応 ＋ closing
 */
function scriptedRolePlayReply(
  rp: RolePlay, step: number, outcome: TurnOutcome, advance: boolean, childText: string,
  base: { usedTarget: boolean; turn: number; maxTurns: number; source: "script" },
): ConversationReply {
  const cur = rp.steps[step];
  const join = (a: RolePlayLine | null, b: RolePlayLine): RolePlayLine => (a ? { en: `${a.en} ${b.en}`, ja: `${a.ja} ${b.ja}`.trim() } : b);
  if (cur && !advance) {
    const model = cur.child[0] ?? "Hello!";
    const opts = { suggestions: cur.child, suggestionsJa: cur.childJa, done: false };
    if (model.includes(NAME_SLOT)) return { ...base, ...opts, replyEn: `${ENCOURAGE.en} ${ASK_NAME.en}`, replyJa: `${ENCOURAGE.ja} ${ASK_NAME.ja}` };
    return { ...base, ...opts, replyEn: `${ENCOURAGE.en} Say, "${model}"`, replyJa: `${ENCOURAGE.ja}「${model}」` };
  }
  let reaction: RolePlayLine | null = null;
  if (cur && outcome !== "silent") {
    const idx = matchedOptionIndex(childText, cur.child);
    reaction = idx >= 0 && cur.replies?.[idx] ? cur.replies[idx] : cur.other ?? OTHER_DEFAULT;
  }
  const nextStep = step + 1;
  if (nextStep >= rp.steps.length || base.turn >= base.maxTurns) {
    const line = join(reaction, rp.closing);
    return { ...base, replyEn: line.en, replyJa: line.ja, suggestions: [], done: true };
  }
  const next = rp.steps[nextStep];
  const line = join(reaction, next.partner);
  return { ...base, replyEn: line.en, replyJa: line.ja, suggestions: next.child, suggestionsJa: next.childJa, done: false };
}

/**
 * 改善ループ 22: かいわの あいてが いう かもしれない 文（エマ先生の 声を 前もって つくる ため・ttsPlan）。
 * あいての 返事は「反応 ＋ つぎの セリフ」を つないだ もの なので、ConversationStep は 文ごとに 声を ならす（speakSentences）。
 * ここでは つなぐ 前の 部品を ぜんぶ ならべる（台本・反応・ほめことば・お手本の「Say, "…"」・おわりの ひとこと）。
 */
export function conversationTtsLines(conv: LessonConversation, character: ConversationCharacter, lessonNo: number): string[] {
  const rp = buildRolePlay(lessonNo, conv, character);
  const out: string[] = [starterLine(conv, character, lessonNo)];
  const add = (l: RolePlayLine | null | undefined) => { if (l?.en) out.push(l.en); };
  for (const s of rp.steps) {
    add(s.partner);
    add(withoutLeadingPraise(s.partner));
    s.replies?.forEach(add);
    add(s.other);
    const model = s.child[0];
    if (model && !model.includes(NAME_SLOT)) out.push(`Say, "${model}"`);
    // きこえなかった ときの お手本（ConversationStep の mic: 〇〇 は 読まない）
    // 改善ループ 25: 候補の 🔊（きく）は どの こたえも
    // 改善ループ 110: 〇〇 は「…」（間）に（ConversationStep の spokenModel と おなじ）
    for (const c of s.child) if (c) out.push(spokenSlotModel(c));
  }
  add(rp.closing);
  add(withoutLeadingPraise(rp.closing));
  out.push(OTHER_DEFAULT.en, CLOSING_DEFAULT.en, ENCOURAGE.en, TRY_THIS.en, ASK_NAME.en, ...PRAISE, "I see!", "Hi!", "Good question!", "You're welcome!", "Nice to meet you, too!");
  return out;
}

/** conversation データが無いレッスン用（旧データ）。あいさつだけの短い かいわ */
export const GENERIC_CONVERSATION: LessonConversation = {
  scene: "Saying hello",
  sceneJa: "あいさつ",
  lines: [
    { speaker: "Haru", en: "Hello!", ja: "こんにちは！" },
    { speaker: "Riko", en: "Hi!", ja: "やあ！" },
    { speaker: "Haru", en: "How are you?", ja: "げんき？" },
    { speaker: "Riko", en: "I'm good, thanks!", ja: "げんきだよ、ありがとう！" },
    { speaker: "Haru", en: "Bye! See you!", ja: "バイバイ！ またね！" },
  ],
  aiTask: { goalJa: "Hello! と あいさつしよう", starterEn: "Hello! How are you?", targetExpressions: ["Hello!", "I'm good."] },
};
