/**
 * run19 P2: かいわ（台本エンジン）の シミュレーション。1,200 レッスン ぜんぶで 子どもの うごきを まねて、
 * 相手の 返事と タップの 候補が おかしく ないかを しらべる（npm run check:data の「conversation」と tests/run19-conversation.test.ts）。
 *
 * まねる 子ども: ① いつも さいしょの 候補を タップ ② いつも さいごの 候補 ③ だまる → 関係ない ことを いう → 候補
 *               ④ ずっと 関係ない ことを いう
 * しらべる こと:
 *  - 相手が ほかの なまえを 名のらない（Haru が「I'm Riko.」）・じぶんの なまえを 3人称で いわない
 *  - 相手が 子どもを キャラの なまえで よばない（「Haru, your turn!」）
 *  - 候補に キャラの なまえを 名のる 文が ない（子どもは「I'm 〇〇.」）・2人の セリフを「―」で つないで いない・相手の セリフが ない
 *  - とちゅうで「See you in World 2!」「See you next time!」と いわない
 *  - ほめことばは 子どもが 候補／目標を いった ときだけ。「Good job!」は つかわない
 *  - 候補を タップする 子どもは さいだい ターン いないに おわる
 *  - 目標（goalJa）: 相手の なまえが ある・「AI」と いわない・相手で ない キャラを 相手と して 書かない
 */
import type { LessonConversation } from "@/lib/domain/types";
import {
  CHARACTER_NAME, MAX_CONVERSATION_TURNS, pickConversationPartner, scriptedReply, starterLine, usedTargets,
  type ConversationCharacter, type ConversationTurn,
} from "./engine";
import { NAME_JA, NAME_SLOT, buildRolePlay, splitPairedTarget, splitSentences } from "./roleplay";

export interface ConversationIssue { lessonNo: number; kind: string; detail: string }

const NAMES = ["Haru", "Riko", "Kiko", "Birimo", "Emma"];
const NAME_RE = "(?:Ms\\.\\s+)?(Haru|Riko|Kiko|Birimo|Emma)";
const PRAISE_START = /^(Nice!|Great!|Cool!|Wonderful!|Oh, nice!|Good job!|Great job!|Well done!|Excellent!|Perfect!)/;
const JA = /[぀-ヿ㐀-鿿]/;

/** 「I'm Riko.」など 名のって いる なまえ（キャラ だけ） */
function claimedNames(text: string): string[] {
  return [...text.matchAll(new RegExp(`\\b(?:I'm|I am|My name is|Call me|I'm playing)\\s+${NAME_RE}\\b`, "g"))].map((m) => m[1]);
}

/** キャラへの よびかけ（「Haru, your turn!」「Bye, Kiko!」） */
function vocatives(text: string): string[] {
  const out: string[] = [];
  for (const s of splitSentences(text)) {
    // 「Haru, Riko and Kiko are …」のような ならびは よびかけ では ない
    const a = new RegExp(`^${NAME_RE}(?:!|,(?!\\s*(?:${NAMES.join("|")}|and)\\b))`).exec(s);
    const b = new RegExp(`,\\s*${NAME_RE}[.!?]["”]?$`).exec(s);
    if (a) out.push(a[1]);
    if (b) out.push(b[1]);
  }
  return out;
}

function checkReply(lessonNo: number, partnerName: string, acting: string | null, reply: string, done: boolean, who: string): ConversationIssue[] {
  const issues: ConversationIssue[] = [];
  const add = (kind: string, detail: string) => issues.push({ lessonNo, kind, detail: `${who}: ${detail}` });
  if (!reply.trim()) add("empty-reply", "返事が からっぽ");
  // お手本（Say, "Bye, Kiko!"）の 中は 子どもの セリフなので のぞいて しらべる
  const own = reply.replace(/"[^"]*"/g, "").replace(/「[^」]*」/g, "");
  const actingName = acting?.replace(/^(?:Ms|Mr|Mrs|Dr)\.\s+/, "") ?? null;
  for (const n of claimedNames(own)) if (n !== partnerName && n !== actingName) add("partner-claims-other-name", `${partnerName} が「${reply}」`);
  for (const n of vocatives(own)) add("partner-calls-child-by-name", `${partnerName} が 子どもを ${n} と よんだ「${reply}」`);
  const stripped = own.replace(new RegExp(`\\b(I'm|I am)\\s+${partnerName}\\b`, "g"), "");
  if (new RegExp(`\\b${partnerName}\\b`).test(stripped)) add("partner-third-person", `じぶんの なまえを 3人称で「${reply}」`);
  if (!done && /See you next time|See you in World|Let's go to World|Off to World|See you tomorrow, everyone/i.test(own)) add("farewell-mid-talk", `とちゅうで「${reply}」`);
  if (/\bGood job!/.test(reply)) add("praise-good-job", `「${reply}」`);
  if (JA.test(reply)) add("japanese-in-reply", `「${reply}」`);
  return issues;
}

function checkSuggestions(lessonNo: number, partnerName: string, partnerLines: Set<string>, suggestions: string[], who: string, maxWords: number): ConversationIssue[] {
  const issues: ConversationIssue[] = [];
  const add = (kind: string, detail: string) => issues.push({ lessonNo, kind, detail: `${who}: ${detail}` });
  for (const s of suggestions) {
    if (!s.trim()) add("empty-suggestion", "からっぽの 候補");
    for (const n of claimedNames(s)) add(n === partnerName ? "child-told-partner-name" : "child-told-character-name", `候補「${s}」`);
    if (/[―—]/.test(s)) add("two-speaker-suggestion", `候補「${s}」`);
    // 相手が いった ばかりの 文（4語 いじょう）を そのまま いわせない
    if (s.split(/\s+/).length >= 4 && partnerLines.has(s.toLowerCase())) add("suggestion-is-partner-line", `候補「${s}」`);
    if (JA.test(s.replace(NAME_SLOT, ""))) add("japanese-in-suggestion", `候補「${s}」`);
    const n = s.split(/\s+/).filter(Boolean).length;
    if (n > maxWords + 4) add("long-suggestion", `${n} 語「${s}」`);
  }
  return issues;
}

/** キャラの 日本語名（目標の チェック用） */
const KATA: Record<string, string> = { Haru: NAME_JA.Haru, Riko: NAME_JA.Riko, Kiko: NAME_JA.Kiko, Birimo: NAME_JA.Birimo };

/** 目標（goalJa）の チェック */
export function goalIssues(lessonNo: number, conv: LessonConversation, character?: ConversationCharacter): ConversationIssue[] {
  const partner = character ?? pickConversationPartner(lessonNo, conv);
  const pn = CHARACTER_NAME[partner];
  const g = conv.aiTask.goalJa;
  const issues: ConversationIssue[] = [];
  const add = (kind: string, detail: string) => issues.push({ lessonNo, kind, detail });
  if (/AI/.test(g)) add("goal-says-ai", `「AI」と かいて ある: ${g}`);
  if (!g.includes(KATA[pn])) add("goal-missing-partner", `相手（${KATA[pn]}）の なまえが ない: ${g}`);
  for (const [n, k] of Object.entries(KATA)) {
    if (n === pn) continue;
    // 「キコと おはなし」「キコに きいて」「キコが いう」のように 相手と して 書いて いる（「キコの ひみつ」「キコについて」は よい）
    if (new RegExp(`${k}(?:と\\s|に\\s|が\\s|と(?:いっしょ|おはなし|はなそう))`).test(g)) add("goal-names-other-partner", `相手は ${KATA[pn]} なのに「${k}」: ${g}`);
  }
  return issues;
}

type Child = (suggestions: string[], turn: number) => string;
const CHILDREN: Record<string, Child> = {
  first: (s) => s[0] ?? "OK!",
  last: (s) => s[s.length - 1] ?? "OK!",
  shy: (s, t) => (t === 1 ? "" : t === 2 ? "Banana." : s[0] ?? "OK!"),
  random: () => "Banana.",
  /** マイクが なく「I'm 〇〇.」も そのまま タップする 子 */
  tap: (s) => s[0] ?? "OK!",
};

/** 1つの レッスンの かいわを シミュレーションする */
export function simulateConversation(lessonNo: number, conv: LessonConversation, character?: ConversationCharacter, maxTurns = MAX_CONVERSATION_TURNS): ConversationIssue[] {
  const partner = character ?? pickConversationPartner(lessonNo, conv);
  const rp = buildRolePlay(lessonNo, conv, partner);
  const pn = rp.partnerName;
  const maxWords = lessonNo <= 400 ? 12 : lessonNo <= 800 ? 16 : 22;
  const targets = conv.aiTask.targetExpressions.flatMap(splitPairedTarget);
  const issues: ConversationIssue[] = [...goalIssues(lessonNo, conv, partner)];
  const starter = starterLine(conv, partner, lessonNo);
  issues.push(...checkReply(lessonNo, pn, rp.acting, starter, false, "starter"));
  issues.push(...checkSuggestions(lessonNo, pn, new Set([starter, ...splitSentences(starter)].map((x) => x.toLowerCase())), rp.steps[0].child, "start", maxWords));
  // ロールプレイの どの ステップでも、子どもの セリフに 相手の セリフ（その ステップで 相手が いう 文）を まぜない
  rp.steps.forEach((s, k) => {
    const said = new Set([s.partner.en, ...splitSentences(s.partner.en)].map((x) => x.toLowerCase()));
    issues.push(...checkSuggestions(lessonNo, pn, said, s.child, `step${k}`, maxWords));
  });

  for (const [who, child] of Object.entries(CHILDREN)) {
    const history: ConversationTurn[] = [{ role: "ai", text: starter }];
    let suggestions = rp.steps[0].child;
    let done = false;
    let prev = starter;
    for (let turn = 1; turn <= maxTurns && !done; turn++) {
      const raw = child(suggestions, turn);
      const said = who === "tap" ? raw : raw.replace(NAME_SLOT, "Ken");
      const r = scriptedReply({ conversation: conv, history, childText: said, maxTurns, character: partner, lessonNo });
      const tag = `${who} t${turn}「${said}」→`;
      issues.push(...checkReply(lessonNo, pn, rp.acting, r.replyEn, r.done, tag));
      const fromSuggestion = suggestions.some((s) => s === said || s.replace(NAME_SLOT, "Ken") === said);
      const usedTarget = usedTargets(said, targets).length > 0;
      if (PRAISE_START.test(r.replyEn) && !fromSuggestion && !usedTarget) issues.push({ lessonNo, kind: "praise-unrelated", detail: `${tag}「${r.replyEn}」` });
      if (r.replyEn === prev) issues.push({ lessonNo, kind: "repeated-reply", detail: `${tag}「${r.replyEn}」` });
      if (!r.done && r.suggestions.length === 0) issues.push({ lessonNo, kind: "no-suggestions", detail: tag });
      // 相手が いま いった 文を そのまま いわせて いないか
      const justSaid = new Set([r.replyEn, ...splitSentences(r.replyEn)].map((x) => x.toLowerCase()));
      issues.push(...checkSuggestions(lessonNo, pn, justSaid, r.suggestions, tag, maxWords));
      history.push({ role: "child", text: said }, { role: "ai", text: r.replyEn });
      suggestions = r.suggestions;
      done = r.done;
      prev = r.replyEn;
    }
    if ((who === "first" || who === "last" || who === "tap") && !done) issues.push({ lessonNo, kind: "never-finishes", detail: `${who}: ${maxTurns} ターンで おわらない` });
  }
  return issues;
}

/** ぜんぶの レッスン */
export function simulateAllConversations(lessons: readonly { lessonNo: number; conversation?: LessonConversation }[], character?: (lessonNo: number, conv: LessonConversation) => ConversationCharacter): ConversationIssue[] {
  const out: ConversationIssue[] = [];
  for (const l of lessons) {
    if (!l.conversation) continue;
    out.push(...simulateConversation(l.lessonNo, l.conversation, character?.(l.lessonNo, l.conversation)));
  }
  return out;
}

export const CONVERSATION_NAMES = NAMES;
