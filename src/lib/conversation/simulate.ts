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
  CHARACTER_NAME, conversationMaxTurns, matchedOptionIndex, normalizeWords, pickConversationPartner, scriptedReply, starterLine, usedTargets,
  type ConversationCharacter, type ConversationTurn,
} from "./engine";
import { NAME_JA, NAME_SLOT, buildRolePlay, splitPairedTarget, splitSentences, type RolePlay } from "./roleplay";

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

/** じぶんの なまえを いう 言いかた（I'm Kiko. ／ でんわの This is Kiko. ・ Hi, it's Kiko.）。3人称の チェックから のぞく */
export function selfIntro(name: string): RegExp {
  return new RegExp(`\\b(I'm|I am|[Tt]his is|[Ii]t's)\\s+${name}\\b`, "g");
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
  const stripped = own.replace(selfIntro(partnerName), "");
  if (new RegExp(`\\b${partnerName}\\b`).test(stripped)) add("partner-third-person", `じぶんの なまえを 3人称で「${reply}」`);
  if (!done && /See you next time|See you in World|Let's go to World|Off to World|See you tomorrow, everyone/i.test(own)) add("farewell-mid-talk", `とちゅうで「${reply}」`);
  if (/\bGood job!/.test(reply)) add("praise-good-job", `「${reply}」`);
  if (JA.test(reply)) add("japanese-in-reply", `「${reply}」`);
  return issues;
}

function checkSuggestions(lessonNo: number, partnerName: string, partnerLines: Set<string>, suggestions: string[], who: string, maxWords: number, targets: string[] = []): ConversationIssue[] {
  const issues: ConversationIssue[] = [];
  const add = (kind: string, detail: string) => issues.push({ lessonNo, kind, detail: `${who}: ${detail}` });
  for (const s of suggestions) {
    if (!s.trim()) add("empty-suggestion", "からっぽの 候補");
    // 目標の 文の なかの 引用（L1172「We said, Hello! I'm Haru.」）の なまえは かぞえない
    const outsideTargets = targets.reduce((x, tg) => (tg.trim() ? x.split(tg.trim()).join(" ") : x), s);
    for (const n of claimedNames(outsideTargets)) add(n === partnerName ? "child-told-partner-name" : "child-told-character-name", `候補「${s}」`);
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

// ---------------------------------------------------------------------------
// run20 B: ロールプレイ台本（conversation.rolePlay）の チェック（台本が ある レッスン だけ）
// ---------------------------------------------------------------------------
const NUM = /\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|\d+)\b/i;
const COLOR = /\b(red|blue|yellow|green|pink|orange|purple|black|white|brown|gray|grey|gold|silver|rainbow)\b/i;
const YES_NO = /^(?:yes|no|yeah|sure|of course|not really|me too|me neither|maybe|i\b|i'm\b|ok\b|okay\b|um)/i;

/** しつもんの 形 → こたえに あって ほしい 形（あてはまる きまりが 1つでも あれば、どれかに あえば OK） */
const ANSWER_RULES: [RegExp, RegExp][] = [
  [/\bwhat'?s your name\b|\bwho are you\b/i, /\b(?:I'm|I am|My name is|Call me)\b/i],
  [/\bhow are you\b|\bhow do you feel\b|\bhow'?s it going\b|\bare you ok\b/i, /\b(?:I'm|I am)\b|\b(?:fine|good|great|ok|okay|happy|sad|hungry|sleepy|tired|cold|hot|yes|no)\b/i],
  [/\bhow many\b/i, NUM],
  [/\bhow old\b/i, NUM],
  [/\bwhat colou?r\b/i, COLOR],
  [/\bwhat'?s (?:this|that)\b|\bwhat is (?:this|that|it)\b/i, /^(?:It's|It is|That's|This is|A|An|The)\b|^[A-Za-z]+[!.]$|\bit's\b/i],
  [/\bwho'?s (?:this|that)\b|\bwho is (?:this|that|he|she)\b/i, /\b(?:This is|It's|That's|He's|She's|My)\b/i],
  [/\bhow'?s the weather\b|\bwhat'?s the weather\b/i, /\bIt's\b|\b(?:sunny|rainy|cloudy|snowy|windy|hot|cold|warm|cool)\b/i],
  [/\bwhat can you do\b/i, /\bI can\b/i],
  [/\bwhat (?:\w+ )?do you like\b|\bwhich (?:\w+ )?do you like\b|\bwhat'?s your favorite\b/i, /\b(?:I like|I love|My favorite|I'd like)\b|\b(?:it's|is)\b|^(?:(?:a|an|the)\s+)?[A-Za-z]+(?:,? please)?[!.]$/i],
  [/\bwhere\b/i, /\b(?:in|on|under|at|here|there|it's|by|next to|behind|near|between|over)\b/i],
  [/\bwhat time\b/i, /\b(?:it's|o'clock|at)\b|\d/i],
  [/\bwhat day\b/i, /\b(?:it's|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i],
  [/\bwhy\b/i, /\b(?:because|I|it's|it is)\b/i],
  [/^(?:do|does|did) you\b/i, YES_NO],
  [/^(?:can|could|will|would) you\b/i, /^(?:yes|no|sure|ok|okay|i can|i can't|of course|here|let's|yeah|all right)\b/i],
  [/^(?:are|is|was|were) (?:you|it|this|that|he|she|they)\b/i, /^(?:yes|no|yeah|not|i'm|i am|it's|it is|he's|she's|they're|me|maybe)\b/i],
];
/** しつもん で ない セリフ（さそい・おれい・あやまる など）→ こたえの 形 */
const PROMPT_RULES: [RegExp, RegExp][] = [
  [/\bhere you are\b|\bhere you go\b|\bthis is for you\b/i, /\bthank/i],
  [/^thank(?:s| you)\b/i, /\byou're welcome\b|\bno problem\b|\bsure\b/i],
  [/\bI'm sorry\b|^sorry\b/i, /\bthat's (?:ok|okay|all right)\b|\bit's (?:ok|okay)\b|\bno problem\b|\bdon't worry\b/i],
  [/\b(?:goodbye|bye|see you)\b/i, /\b(?:goodbye|bye|see you|good night)\b/i],
  [/\bnice to meet you\b/i, /\bnice to meet you\b/i],
];
/** 子どもが こたえられる きっかけ（しつもん いがいの さいごの 文） */
const PROMPT = /^(?:let's|your turn|now you|you try|tell me|show me|ask me|ask|say|guess|try|help|look|here|here you are|here you go|this is for you|thank|thanks|sorry|i'm sorry|happy birthday|congratulations|nice to meet you|hello|hi|good morning|good afternoon|goodbye|bye|see you|welcome|touch|open|close|put|point|count|give|catch|pick|choose|draw|stand|sit|clap|jump|turn|ready|go|come|please)\b/i;

const lastSentence = (s: string) => splitSentences(s).slice(-1)[0] ?? s;

/**
 * 子どもの こたえ（answer）が 相手の セリフ（partner）への こたえと して ありえるか。
 * あわない ときは わけを かえす（あえば null）。〇〇 は「Ken」に して しらべる
 */
export function implausibleAnswer(partner: string, answer: string): string | null {
  const a = answer.replace(NAME_SLOT, "Ken").trim();
  const sentences = splitSentences(partner);
  const qs = sentences.filter((s) => /\?["”]?$/.test(s));
  const last = lastSentence(partner);
  if (qs.length > 0) {
    const q = qs[qs.length - 1];
    const rules = ANSWER_RULES.filter(([re]) => re.test(q));
    // 「A or B?」は どちらかを こたえる
    const or = /\b([a-z]+)s? or ([a-z]+?)s?\?/i.exec(q);
    if (or && !/^(?:yes|no)\b/i.test(a)) {
      const w = new Set(normalizeWords(a).map((x) => x.replace(/s$/, "")));
      if (!w.has(or[1].toLowerCase().replace(/s$/, "")) && !w.has(or[2].toLowerCase().replace(/s$/, "")) && !/\bboth\b/i.test(a)) return `「${q}」の どちらでも ない`;
      return null;
    }
    if (rules.length > 0 && !rules.some(([, ans]) => ans.test(a))) return `「${q}」への こたえの 形で ない`;
    return null;
  }
  // 「I like Fridays. Your turn!」→ 子どもも「I like ～.」で こたえる（「It's ten o'clock.」は へん。QA の L150）
  if (/^(?:your turn|now you|what about you|how about you|and you)\b/i.test(last) && sentences.length >= 2) {
    const prev = sentences[sentences.length - 2];
    const m = /^(I(?:'m| am| like| love| can| have| want| play| go| live| get| eat| usually| often| always| sometimes| went| was| will))\b/i.exec(prev);
    if (m) {
      const stem = normalizeWords(m[1].replace(/\bI am\b/i, "I'm")).join(" ");
      if (!` ${normalizeWords(a.replace(/\bI am\b/i, "I'm")).join(" ")} `.includes(` ${stem} `)) return `「${prev} ${last}」なのに「${m[1]} ～」で こたえて いない`;
    }
    return null;
  }
  const prompts = PROMPT_RULES.filter(([re]) => re.test(last));
  if (prompts.length > 0) return prompts.some(([, ans]) => ans.test(a)) ? null : `「${last}」への こたえの 形で ない`;
  if (!PROMPT.test(last) && !/!["”]?$/.test(last)) return `「${last}」は しつもんでも よびかけでも ない`;
  return null;
}

const KANJI = /[㐀-鿿]/;

/** ロールプレイ台本の データの チェック（ターン数・候補の 数・こたえの 形・なまえ・日本語・目標） */
export function rolePlayDataIssues(lessonNo: number, conv: LessonConversation): ConversationIssue[] {
  const d = conv.rolePlay;
  if (!d) return [];
  const issues: ConversationIssue[] = [];
  const add = (kind: string, detail: string) => issues.push({ lessonNo, kind, detail });
  const pn = CHARACTER_NAME[d.partner];
  const [minT, maxT] = lessonNo <= 200 ? [3, 4] : [4, 6];
  if (d.turns.length < minT || d.turns.length > maxT) add("roleplay-turn-count", `${d.turns.length} ターン（${minT}〜${maxT}）`);
  const maxWords = lessonNo <= 400 ? 12 : lessonNo <= 800 ? 16 : 22;
  const kanaOnly = lessonNo <= 400;
  const targets = conv.aiTask.targetExpressions.flatMap(splitPairedTarget);
  const usedTargetSet = new Set<string>();
  let turnsWithTarget = 0;
  const checkJa = (where: string, ja: string) => {
    if (!ja.trim()) add("roleplay-missing-ja", `${where}: 日本語が ない`);
    else if (kanaOnly && KANJI.test(ja)) add("roleplay-kanji", `${where}: 漢字「${ja}」`);
  };
  const checkPartnerText = (where: string, en: string, mid: boolean) => {
    if (!en.trim()) add("roleplay-empty", `${where}: からっぽ`);
    if (JA.test(en)) add("japanese-in-reply", `${where}:「${en}」`);
    for (const n of claimedNames(en)) if (n !== pn) add("partner-claims-other-name", `${where}: ${pn} が「${en}」`);
    for (const n of vocatives(en)) add("partner-calls-child-by-name", `${where}: 子どもを ${n} と よんだ「${en}」`);
    if (new RegExp(`\\b${pn}\\b`).test(en.replace(selfIntro(pn), ""))) add("partner-third-person", `${where}:「${en}」`);
    if (/\bWorld \d+\b|\bLesson \d+\b/i.test(en)) add("roleplay-world-travel", `${where}:「${en}」`);
    // さよならの レッスン（L2）では とちゅうでも Goodbye! を いう。「See you next time!」（かいわを おえる ことば）だけ だめ
    if (mid && /\bSee you next time\b/i.test(en)) add("farewell-mid-talk", `${where}:「${en}」`);
    if (/\bGood job!/.test(en)) add("praise-good-job", `${where}:「${en}」`);
  };
  d.turns.forEach((t, k) => {
    const at = `turn${k + 1}`;
    const mid = k < d.turns.length - 1;
    checkPartnerText(`${at} partner`, t.partner.en, true);
    checkJa(`${at} partner`, t.partner.ja);
    if (t.answers.length < 2 || t.answers.length > 3) add("roleplay-answer-count", `${at}: 候補が ${t.answers.length}こ（2〜3）`);
    if (new Set(t.answers.map((a) => a.en.toLowerCase())).size !== t.answers.length) add("roleplay-duplicate-answer", `${at}: おなじ 候補`);
    if (t.other) { checkPartnerText(`${at} other`, t.other.en, mid); checkJa(`${at} other`, t.other.ja); }
    let hit = false;
    for (const a of t.answers) {
      const w = `${at}「${a.en}」`;
      const why = implausibleAnswer(t.partner.en, a.en);
      if (why) add("roleplay-implausible-answer", `${w}: ${why}`);
      // 目標の 文 そのものに ある なまえ・「World 37」（L1172「We said, Hello! I'm Haru.」・L1176「…I wrote in World 37.」）は 引用なので かぞえない
      const outsideTargets = targets.reduce((s, tg) => (tg.trim() ? s.split(tg.trim()).join(" ") : s), a.en);
      for (const n of claimedNames(outsideTargets)) add(n === pn ? "child-told-partner-name" : "child-told-character-name", w);
      for (const n of vocatives(a.en)) if (n !== pn) add("child-addresses-other-character", `${w}: 相手は ${pn} なのに ${n} に よびかけ`);
      if (/[―—]/.test(a.en)) add("two-speaker-suggestion", w);
      if (JA.test(a.en.replace(NAME_SLOT, ""))) add("japanese-in-suggestion", w);
      if (/\bWorld \d+\b/.test(outsideTargets)) add("roleplay-world-travel", w);
      const n = normalizeWords(a.en).length;
      // 目標の 文 そのもの（L845 の 25語の 目標 など）は ながくても よい。目標より ながい 候補は だめ
      const isWholeTarget = targets.some((t) => normalizeWords(t).join(" ") === normalizeWords(a.en).join(" "));
      if (n > maxWords && !isWholeTarget) add("long-suggestion", `${w}: ${n} 語`);
      if (a.en.trim().toLowerCase() === t.partner.en.trim().toLowerCase()) add("suggestion-is-partner-line", w);
      checkJa(w, a.ja);
      checkPartnerText(`${w} reply`, a.reply.en, mid);
      checkJa(`${w} reply`, a.reply.ja);
      // 〇〇 の 候補への 反応は 子どもの ことばを 知らないので、きまった ものを くりかえさない（なまえ・すきな ものを いわない）
      const used = usedTargets(a.en.replace(NAME_SLOT, "Ken"), targets);
      used.forEach((u) => usedTargetSet.add(u));
      if (used.length > 0) hit = true;
    }
    if (hit) turnsWithTarget++;
  });
  checkPartnerText("closing", d.closing.en, false);
  checkJa("closing", d.closing.ja);
  for (const t of targets) if (!usedTargetSet.has(t)) add("roleplay-target-unused", `目標「${t}」を つかう 候補が ない`);
  if (turnsWithTarget < Math.ceil(d.turns.length / 2)) add("roleplay-few-targets", `目標を つかう 候補の ある ターンが ${turnsWithTarget}/${d.turns.length}`);
  if (pickConversationPartner(lessonNo, conv) !== d.partner) add("roleplay-partner-mismatch", `相手 ${d.partner}`);
  return issues;
}

/** 1つの レッスンの かいわを シミュレーションする */
export function simulateConversation(lessonNo: number, conv: LessonConversation, character?: ConversationCharacter, maxTurnsIn?: number): ConversationIssue[] {
  const maxTurns = maxTurnsIn ?? conversationMaxTurns(conv);
  const partner = character ?? pickConversationPartner(lessonNo, conv);
  const rp = buildRolePlay(lessonNo, conv, partner);
  if (conv.rolePlay) return [...rolePlayDataIssues(lessonNo, conv), ...simulateScripted(lessonNo, conv, rp, maxTurns)];
  // run20 B: 1,200 レッスン ぜんぶに 台本（rolePlay）が いる。ない レッスンは それだけで 問題（下の くみたての チェックも つづける）
  const missing: ConversationIssue = { lessonNo, kind: "roleplay-missing", detail: "conversation.rolePlay（ロールプレイ台本）が ない" };
  return [missing, ...simulateFallback(lessonNo, conv, partner, rp, maxTurns)];
}

/** 台本の ない ときの くみたて（run19 の フォールバック）の シミュレーション */
function simulateFallback(lessonNo: number, conv: LessonConversation, partner: ConversationCharacter, rp: RolePlay, maxTurns: number): ConversationIssue[] {
  const pn = rp.partnerName;
  const maxWords = lessonNo <= 400 ? 12 : lessonNo <= 800 ? 16 : 22;
  const targets = conv.aiTask.targetExpressions.flatMap(splitPairedTarget);
  const issues: ConversationIssue[] = [...goalIssues(lessonNo, conv, partner)];
  const starter = starterLine(conv, partner, lessonNo);
  issues.push(...checkReply(lessonNo, pn, rp.acting, starter, false, "starter"));
  issues.push(...checkSuggestions(lessonNo, pn, new Set([starter, ...splitSentences(starter)].map((x) => x.toLowerCase())), rp.steps[0].child, "start", maxWords, targets));
  // ロールプレイの どの ステップでも、子どもの セリフに 相手の セリフ（その ステップで 相手が いう 文）を まぜない
  rp.steps.forEach((s, k) => {
    const said = new Set([s.partner.en, ...splitSentences(s.partner.en)].map((x) => x.toLowerCase()));
    issues.push(...checkSuggestions(lessonNo, pn, said, s.child, `step${k}`, maxWords, targets));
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
      issues.push(...checkSuggestions(lessonNo, pn, justSaid, r.suggestions, tag, maxWords, targets));
      history.push({ role: "child", text: said }, { role: "ai", text: r.replyEn });
      suggestions = r.suggestions;
      done = r.done;
      prev = r.replyEn;
    }
    if ((who === "first" || who === "last" || who === "tap") && !done) issues.push({ lessonNo, kind: "never-finishes", detail: `${who}: ${maxTurns} ターンで おわらない` });
  }
  return issues;
}

/**
 * run20: ロールプレイ台本の シミュレーション。候補の どれを えらんでも（いつも 1ばんめ／2ばんめ／3ばんめ）その 候補への 反応が かえり、
 * さいごまで いく。だまる・ちがう ことを いう 子も とまらない。
 */
function simulateScripted(lessonNo: number, conv: LessonConversation, rp: RolePlay, maxTurns: number): ConversationIssue[] {
  const issues: ConversationIssue[] = [];
  const pn = rp.partnerName;
  const maxWords = lessonNo <= 400 ? 12 : lessonNo <= 800 ? 16 : 22;
  const targets = conv.aiTask.targetExpressions.flatMap(splitPairedTarget);
  // 候補を いうと その 候補だと わかる（反応が いれかわらない）
  rp.steps.forEach((s, k) => {
    s.child.forEach((c, i) => {
      const spoken = c.replace(NAME_SLOT, "Ken");
      if (matchedOptionIndex(c, s.child) !== i) issues.push({ lessonNo, kind: "roleplay-answer-mismatch", detail: `turn${k + 1}「${c}」を タップしても その 候補に ならない` });
      if (matchedOptionIndex(spoken, s.child) !== i) issues.push({ lessonNo, kind: "roleplay-answer-mismatch", detail: `turn${k + 1}「${spoken}」と いっても その 候補に ならない` });
    });
  });
  const kids: Record<string, Child> = {
    alt0: (s) => s[0] ?? "OK!",
    alt1: (s) => s[Math.min(1, s.length - 1)] ?? "OK!",
    alt2: (s) => s[Math.min(2, s.length - 1)] ?? "OK!",
    shy: CHILDREN.shy,
    random: CHILDREN.random,
    tap: CHILDREN.tap,
  };
  for (const [who, child] of Object.entries(kids)) {
    const history: ConversationTurn[] = [{ role: "ai", text: rp.steps[0].partner.en }];
    let suggestions = rp.steps[0].child;
    let done = false;
    let step = 0;
    let turns = 0;
    for (let turn = 1; turn <= maxTurns && !done; turn++) {
      const raw = child(suggestions, turn);
      const said = who === "tap" ? raw : raw.replace(NAME_SLOT, "Ken");
      const r = scriptedReply({ conversation: conv, history, childText: said, maxTurns, lessonNo });
      const tag = `${who} t${turn}「${said}」→`;
      issues.push(...checkReply(lessonNo, pn, null, r.replyEn, r.done, tag));
      if (!r.replyJa.trim()) issues.push({ lessonNo, kind: "roleplay-missing-ja", detail: `${tag} 返事の 日本語が ない` });
      if (!r.done && r.suggestions.length === 0) issues.push({ lessonNo, kind: "no-suggestions", detail: tag });
      // えらんだ 候補への 反応が かえって くる
      const idx = suggestions.indexOf(raw);
      const cur = rp.steps[step];
      if (cur && idx >= 0 && cur.replies?.[idx] && !r.replyEn.startsWith(cur.replies[idx].en)) {
        issues.push({ lessonNo, kind: "roleplay-wrong-reaction", detail: `${tag}「${r.replyEn}」（反応は「${cur.replies[idx].en}」の はず）` });
      }
      const justSaid = new Set([r.replyEn, ...splitSentences(r.replyEn)].map((x) => x.toLowerCase()));
      issues.push(...checkSuggestions(lessonNo, pn, justSaid, r.suggestions, tag, maxWords, targets));
      history.push({ role: "child", text: said }, { role: "ai", text: r.replyEn });
      if (r.suggestions !== suggestions || r.done) step = r.done ? step : rp.steps.findIndex((s) => s.child === r.suggestions);
      suggestions = r.suggestions;
      done = r.done;
      turns = turn;
    }
    if (who !== "random" && who !== "shy" && !done) issues.push({ lessonNo, kind: "never-finishes", detail: `${who}: ${maxTurns} ターンで おわらない` });
    if (who.startsWith("alt") && done && turns !== rp.steps.length) issues.push({ lessonNo, kind: "roleplay-turns", detail: `${who}: ${turns} ターンで おわった（台本は ${rp.steps.length}）` });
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
