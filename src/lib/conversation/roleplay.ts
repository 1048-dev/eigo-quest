/**
 * run19 P2: 台本（lesson.conversation.lines）→ 2人の ロールプレイ（純粋関数・ブラウザでも つかう）。
 *
 * もとの 台本は 4〜5人の 場面。「つぎの 行」を そのまま 返事に すると、ハルが「I'm Riko.」と いったり、
 * 子どもに「I'm Haru.」と いわせたり、「Haru, your turn!」と 子どもに いったり する（QA の P2）。
 * ここでは 場面を「かいわの 相手（partner）」と「子ども」の 2人の やりとりに くみなおす。
 *
 *  - 相手の セリフ: 相手の 立場で いえる 行だけ（ほかの キャラの 自己紹介・「I'm playing ～」・みんなへの よびかけ・
 *    「See you in World 2!」などは けす。よびかけの なまえ「Kiko, …」「…, Birimo!」は とる → 子どもに むけた ことばに なる）
 *  - 子どもの セリフ: きょうの 目標表現が 入った 行 と、相手の しつもんへの こたえ。
 *    なまえを いう 行（I'm Riko.）は「I'm 〇〇.」（じぶんの なまえ・ニックネーム）。よびかけは 相手の なまえに かえる。
 *  - 2人の セリフを「―」で つないだ 目標（"Q? ― A."）は わけて、子どもには じぶんの ぶんだけ。
 */
import type { LessonConversation } from "@/lib/domain/types";
import { CHARACTER_NAME, concreteTarget, pickConversationPartner, usedTargets, type ConversationCharacter } from "./engine";

/** 子どもの なまえを 入れる ところ（タップの 候補に だけ 出る） */
export const NAME_SLOT = "〇〇";

/**
 * 改善ループ 110: 〇〇 の ある お手本を 声で よむ とき、〇〇 を「…」（間）に する。
 * まえは 〇〇 を ぬいて いた ので「I'm 〇〇ing.」→「I'm ing.」・「I have 〇〇 on Monday.」→「I have on Monday.」・
 * 「My favorite food is 〇〇.」→「My favorite food is.」（おわった 文に きこえる）と よんで いた。
 * 〇〇ing の ように 〇〇 に くっついた つづりも いっしょに「…」。「…」は speechSentences で 文を わけない。
 */
export function spokenSlotModel(en: string): string {
  if (!en.includes(NAME_SLOT)) return en;
  return en
    .replace(/\s*〇〇[A-Za-z'’]*(?:[.,](?=\s|$))?/g, "…")
    .replace(/\s+…/g, "…")
    .replace(/…+/g, "…")
    .replace(/,…/g, ", …")
    .replace(/…\s+([.!?])/g, "…$1")
    .replace(/…(?=[A-Za-z])/g, "… ")
    .replace(/\s+([.!?,])/g, "$1")
    .trim();
}

export interface RolePlayLine { en: string; ja: string }

export interface RolePlayStep {
  /** 相手が いう こと（さいしょの ステップは 最初の ひとこと） */
  partner: RolePlayLine;
  /** この あと 子どもが いえる こと（さいしょが 台本どおり。どれも 子どもの セリフ） */
  child: string[];
  /** （作る とちゅう だけ）こうたいで 子どもが 相手の しつもんを きく ステップ */
  swap?: boolean;
  /** run20: 台本データ（conversation.rolePlay）から 作った とき — child[i] の 日本語 */
  childJa?: string[];
  /** run20: child[i] を いった ときの 相手の 反応 */
  replies?: RolePlayLine[];
  /** run20: 候補と ちがう ことを いった ときの ひとこと */
  other?: RolePlayLine;
}

export interface RolePlay {
  partner: ConversationCharacter;
  partnerName: string;
  /** 相手が「Let's pretend I'm Celeste.」で なりきって いる 役の なまえ */
  acting: string | null;
  steps: RolePlayStep[];
  /** さいごの ひとこと */
  closing: RolePlayLine;
  /** run20: 台本データ（conversation.rolePlay）から 作った（反応は データの reply を つかう・ちがう ことを いっても すすむ） */
  scripted?: boolean;
}

/** run20: 候補と ちがう ことを いった ときの きまった ひとこと（ほめことば では ない） */
export const OTHER_DEFAULT: RolePlayLine = { en: "Oh, I see!", ja: "そっか！" };

/** run20 B: conversation.rolePlay（手で 書いた ロールプレイ台本）を エンジンの 形に */
export function rolePlayFromData(conv: LessonConversation): RolePlay | null {
  const d = conv.rolePlay;
  if (!d || d.turns.length === 0) return null;
  const partner = d.partner;
  return {
    partner,
    partnerName: CHARACTER_NAME[partner],
    // 台本の さいしょの「Let's pretend I'm Celeste.」の 役（L1200 など）。AI の プロンプト・チェックで つかう
    acting: actingRole(d.turns[0].partner.en),
    scripted: true,
    steps: d.turns.map((t) => ({
      partner: { en: t.partner.en, ja: t.partner.ja },
      child: t.answers.map((a) => a.en),
      childJa: t.answers.map((a) => a.ja),
      replies: t.answers.map((a) => ({ en: a.reply.en, ja: a.reply.ja })),
      other: t.other ?? OTHER_DEFAULT,
    })),
    closing: { en: d.closing.en, ja: d.closing.ja },
  };
}

const MAIN = ["Haru", "Riko", "Kiko", "Birimo"] as const;
export const NAME_JA: Record<string, string> = { Haru: "ハル", Riko: "リコ", Kiko: "キコ", Birimo: "ビリモ", Emma: "エマ" };
const PEOPLE = "(?:Ms\\.\\s+Emma|Emma|Haru|Riko|Kiko|Birimo)";
const PEOPLE_JA = "(?:エマせんせい|エマ先生|エマ|ハル|リコ|キコ|ビリモ)(?:くん|ちゃん|さん|せんせい|先生)?";
const ABBR = /\b(Ms|Mr|Mrs|Dr|St|Prof)\./g;

export const CLOSING_DEFAULT: RolePlayLine = { en: "That was fun! See you next time!", ja: "たのしかった！ また こんどね！" };

/** 英文を 文に わける（Ms. / Dr. などの ピリオドでは きらない） */
export function splitSentences(s: string): string[] {
  const safe = s.replace(ABBR, "$1․").replace(/\bP\.E\./g, "P․E․");
  return (safe.match(/[^.!?]+(?:[.!?]+["”’)]?|$)/g) ?? [safe]).map((x) => x.replace(/․/g, ".").trim()).filter(Boolean);
}

/** 日本語を 文に わける */
export function splitSentencesJa(s: string): string[] {
  return (s.match(/[^。！？!?]+(?:[。！？!?]+」?|$)/g) ?? [s]).map((x) => x.trim()).filter(Boolean);
}

const words = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(Boolean);
const isQuestion = (s: string) => /\?["”’)]?\s*$/.test(s.trim());
/** さいしょの 文が しつもん（"Then where should we go first? I vote for …"） */
const asksFirst = (s: string) => isQuestion(splitSentences(s)[0] ?? "");
const capFirst =(s: string) => s.replace(/^(["“]?)([a-z])/, (_m, q: string, c: string) => q + c.toUpperCase());

/** 「Let's pretend I'm Celeste.」の Celeste（なりきる 役） */
export function actingRole(starter: string): string | null {
  const m = /pretend (?:that )?I'm ((?:(?:Dr|Mr|Ms|Mrs)\.\s+|(?:Professor|Captain|Mayor|Grandma|Grandpa|Uncle|Aunt|Coach|Chef|Officer|Doctor)\s+)?[A-Z][a-z]+)/.exec(starter);
  return m ? m[1] : null;
}

/** 「Kiko, …」「…, Birimo!」「Birimo!」の よびかけを とる（en） */
function stripVocativeEn(s: string): string {
  let t = s.trim();
  if (new RegExp(`^${PEOPLE}[!.?]["”]?$`).test(t)) return "";
  // "Bye, Kiko!" → "Bye!"、"Thank you, Ms. Emma." → "Thank you."、"Look, Haru, a bird!" → "Look, a bird!"
  t = t.replace(new RegExp(`,\\s*${PEOPLE}(?=[.!?]["”]?$)`), "");
  t = t.replace(new RegExp(`,\\s*${PEOPLE},`), ",");
  t = t.replace(new RegExp(`^${PEOPLE},\\s*`), "");
  t = t.replace(new RegExp(`^(Hi|Hello|Hey|Bye|Thanks|Goodbye)\\s+${PEOPLE}(?=[.!?]["”]?$)`), "$1");
  return capFirst(t.trim());
}

/** 子どもの よびかけを 相手の なまえに かえる（en） */
function swapVocativeEn(s: string, partnerName: string): string {
  return s
    .replace(new RegExp(`^${PEOPLE}(?=,)`), partnerName)
    .replace(new RegExp(`(,\\s*)${PEOPLE}(?=[.!?]["”]?$)`), `$1${partnerName}`)
    .replace(new RegExp(`^${PEOPLE}(?=!$)`), partnerName);
}

function stripVocativeJa(s: string): string {
  return s
    .replace(new RegExp(`^${PEOPLE_JA}[、,]\\s*`), "")
    .replace(new RegExp(`[、,]\\s*${PEOPLE_JA}(?=[！？。!?]|$)`), "")
    .replace(new RegExp(`^${PEOPLE_JA}[！!]$`), "")
    .trim();
}

/** 文の 中の「I'm Riko.」など なまえの 名のり（なまえ）。なければ null */
function selfIntroName(s: string): string | null {
  const m = new RegExp(`\\b(?:I'm|I am|My name is|Call me)\\s+(${PEOPLE}|[A-Z][a-z]+)(?=[\\s.!?,]|$)(?!['’])`).exec(s);
  if (!m) return null;
  const n = m[1].replace(/^Ms\.\s+/, "");
  // "I'm Sorry" のような ふつうの ことばは なまえ ではない（大文字の なまえ だけ）
  return /^(Sorry|Fine|Good|OK|Okay|Ready|Home|Here|Back|Hungry|Happy|Sad|Tired|Full|Not|So|Very|In|At|On|From|The|A|An|Sure|Done|Next|First|Last|Free|Busy|Glad|Excited)$/.test(n) ? null : n;
}

const META_PARTNER = [
  /\bI'?m playing\b/i, /\bNow I'm\b.*\bplaying\b/i, /\bpretend\b/i,
  // 「Good job!」だけの 文（子どもが なにを いっても ほめる ことに なる）
  /^(?:Good|Great) job(?:,\s*[A-Za-z. ]+)?[.!]$/,
  /\bWorld \d+\b/, /\bLesson \d+\b/,
  /(^|[,!.]\s*)everyone\b[!,.]?/i, /,\s*everyone[!.?]/i, /\bclass[!,]/i, /\bboys and girls\b/i,
];

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** 文の はじめの「なまえ, しつもん／さそい」（Bobo, are you …? / Puff, look!） */
const OTHER_VOCATIVE = /^([A-Z][a-z]+),\s+(?=(?:are|is|do|does|did|can|could|will|would|have|has|what|where|when|why|how|who|which|let's|look|come|please|you|your|thank|thanks|good|great|nice|i|we|it's|that's)\b)/i;
const COMMON_START = new Set(["Look", "Oh", "Yes", "No", "Well", "OK", "Okay", "So", "Now", "Then", "First", "Next", "Finally", "And", "But", "Wow", "Hey", "Hi", "Hello", "Sorry", "Please", "Great", "Good", "Nice", "Thanks", "Hmm", "Ah", "Um", "Also", "However", "Today", "Yesterday", "Tomorrow", "Here", "There", "Sure", "Right", "Really", "Cool", "Hooray", "Ready", "Wait", "Listen", "Remember", "Everyone", "Excuse", "Ouch", "Oops", "Yay", "Second", "Third", "Last", "Besides", "Actually", "Maybe", "Of", "In", "At", "On", "After", "Before", "When", "If", "Because", "Until", "Since", "While"]);

interface Token { side: "partner" | "child"; speaker: string; en: string; ja: string; vocative: string | null; targets: string[] }

/** ある 行を 相手の セリフに する（いえない 文を けす・よびかけを とる）。なにも のこらなければ null */
function asPartner(line: { speaker: string; en: string; ja: string }, partnerName: string, acting: string | null, closing = false): { en: string; ja: string; vocative: string | null } | null {
  const en = splitSentences(line.en);
  const ja = splitSentencesJa(line.ja);
  const aligned = en.length === ja.length;
  const outEn: string[] = [];
  const outJa: string[] = [];
  let vocative: string | null = null;
  let dropped = false;
  en.forEach((s, i) => {
    const intro = selfIntroName(s);
    const meta = META_PARTNER.some((r) => r.test(s)) && !(closing && /\bWorld \d+\b/.test(s));
    const bad = (intro && intro !== partnerName && intro !== acting) || meta;
    if (bad) { dropped = true; return; }
    const voc = new RegExp(`^(${PEOPLE})[,!]|,\\s*(${PEOPLE})[.!?]["”]?$`).exec(s);
    if (voc && !vocative) vocative = (voc[1] ?? voc[2]).replace(/^Ms\.\s+/, "");
    let stripped = stripVocativeEn(s);
    // 場面だけの なまえへの よびかけ（"Bobo, are you going to bed soon?"）も とる
    const other = OTHER_VOCATIVE.exec(stripped);
    let otherVoc = false;
    if (other && /^[A-Z]/.test(other[1]) && !COMMON_START.has(other[1])) { stripped = capFirst(stripped.slice(other[0].length)); otherVoc = true; }
    // 相手の なまえ・なりきって いる 役の なまえを 3人称で いう 文（相手が いうと へん）は けす
    const self = [partnerName, ...(acting ? [acting] : [])].some((n) => new RegExp(`\\b${escapeRe(n)}\\b`).test(stripped));
    if (!stripped || self) { dropped = true; return; }
    outEn.push(stripped);
    if (aligned) {
      let j = stripVocativeJa(ja[i]);
      if (otherVoc) j = j.replace(/^[ァ-ヶー・]+(?:くん|ちゃん|さん)?[、,]\s*/, "");
      if (j) outJa.push(j);
    } else if (otherVoc) dropped = true;
  });
  if (outEn.length === 0) return null;
  let jaText: string;
  if (aligned) jaText = outJa.join(" ");
  else if (!dropped) jaText = stripVocativeJa(line.ja);
  else return null; // 日本語と 文の 数が あわず、文を けした → 訳が つけられないので この 行は つかわない
  return { en: outEn.join(" "), ja: fixAddresseeJa(jaText, vocative), vocative };
}

/** よびかけた 相手（エマせんせい・リコ など）を 日本語でも「きみ」に（「せんせいは？」「リコは なにが…」→「きみは？」） */
function fixAddresseeJa(ja: string, vocative: string | null): string {
  let t = ja.replace(/(^|\s)(?:エマ)?(?:せんせい|先生)(は|も)？/g, "$1きみ$2？");
  if (vocative && NAME_JA[vocative]) t = t.replace(new RegExp(`${NAME_JA[vocative]}(?:くん|ちゃん|さん|せんせい|先生)?(は|も)`, "g"), "きみ$1");
  return t;
}

/** a の ことばが ほとんど b に 入って いる（おうむ返し） */
function echoes(a: string, b: string): boolean {
  const aw = words(a).filter((w) => w.length > 2);
  if (aw.length === 0) return false;
  const bw = new Set(words(b));
  return aw.filter((w) => bw.has(w)).length / aw.length >= 0.8;
}

/** ある 行を 子どもの セリフに する */
function asChild(line: { en: string }, partnerName: string, acting: string | null, targets: string[], maxWords: number): string | null {
  const callName = acting ?? partnerName;
  const raw = splitSentences(line.en).filter((s) => !/\bI'?m playing\b|\bpretend\b|\bWorld \d+\b/i.test(s));
  // 目標に あうかは かきかえる まえの 文で しらべる（"Thank you so much, Ms. Emma!" の よびかけを かえる まえ）
  const hit = raw.map((p) => usedTargets(p, targets).length > 0);
  const parts = raw
    .map((s) => {
      const intro = selfIntroName(s);
      let t = s;
      if (intro) t = t.replace(new RegExp(`\\b(I'm|I am|My name is|Call me)\\s+(?:Ms\\.\\s+)?${intro}\\b`), `$1 ${NAME_SLOT}`);
      // みんなへの よびかけ（Goodbye, everyone!）は 相手への よびかけに
      t = t.replace(/,\s*everyone(?=[.!?]["”]?$)/i, `, ${callName}`);
      return swapVocativeEn(t, callName);
    });
  if (parts.length === 0) return null;
  // 目標の 入った 文を 中心に。目標の ない しつもん文（"Is that Orbit?"）は 子どもの こたえに 入れない
  let out = hit.some(Boolean)
    ? parts.filter((p, k) => hit[k] || !isQuestion(p))
    : parts;
  if (words(out.join(" ")).length > maxWords) {
    out = hit.some(Boolean) ? parts.filter((_, k) => hit[k]) : [parts[0]];
    while (out.length > 1 && words(out.join(" ")).length > maxWords) out = out.slice(0, -1);
  }
  const text = out.join(" ").trim();
  if (acting && new RegExp(`\\bI'm ${acting}\\b`).test(text)) return null;
  return text || null;
}

/** 2人の セリフを「―」で つないだ 目標を わける */
export function splitPairedTarget(t: string): string[] {
  return t.split(/\s*[―—]\s*/).map((x) => x.trim()).filter(Boolean);
}

/**
 * 相手が 台本の だれの 役を するか。ふつうは 相手 じしん。最初の ひとことが ほかの 人の セリフに にて いれば
 * その 人の 役（ハルが「Welcome to my sticker shop!」→ おみせの ビリモの 役）。
 */
function roleOf(conv: LessonConversation, partnerName: string, starter: string): string {
  const sw = new Set(words(starter).filter((w) => w.length > 3));
  const score = new Map<string, number>();
  for (const l of conv.lines) {
    const hit = new Set(words(l.en).filter((w) => w.length > 3 && sw.has(w))).size;
    score.set(l.speaker, (score.get(l.speaker) ?? 0) + hit);
  }
  const own = score.get(partnerName);
  let best = partnerName;
  let bestScore = own ?? -1;
  for (const [sp, sc] of score) if (sp !== partnerName && sc >= 2 && sc > bestScore + 1) { best = sp; bestScore = sc; }
  return best;
}

const GREETING = /^(hello|hi|bye|goodbye|good (morning|afternoon|evening|night)|see you|thank|thanks|nice to meet you|you're welcome|yes|no|ok|sure)\b/i;

const BRIDGE_TELLS: RolePlayLine[] = [
  { en: "Tell me more!", ja: "もっと おしえて！" },
  { en: "What else?", ja: "ほかには？" },
  { en: "Oh, really? And then?", ja: "へえ、そうなの？ それから？" },
];
const BRIDGE_ASKS: RolePlayLine[] = [
  { en: "Now you ask me!", ja: "こんどは きみが きいてみて！" },
  { en: "Your turn to ask!", ja: "きみが きく ばんだよ！" },
];
/** きいて もらう ひとこと（ステップ番号で かわりばんこ → つづけて おなじに ならない） */
const askAt = (k: number) => BRIDGE_ASKS[k % BRIDGE_ASKS.length];
const BRIDGE_THINK: RolePlayLine = { en: "Good question! What do you think?", ja: "いい しつもん！ きみは どう おもう？" };
/** 相手の 決まった ひとこと（シミュレーションと 返事の えらびかたで つかう） */
export const BRIDGES: readonly RolePlayLine[] = [...BRIDGE_TELLS, ...BRIDGE_ASKS, BRIDGE_THINK];

export function buildRolePlay(lessonNo: number, conv: LessonConversation, character?: ConversationCharacter, maxSteps = 6): RolePlay {
  // run20 B: 手で 書いた ロールプレイ台本が あれば それを つかう（相手も 台本の 相手）
  const scripted = rolePlayFromData(conv);
  if (scripted) return scripted;
  const partner = character ?? pickConversationPartner(lessonNo, conv);
  const partnerName = CHARACTER_NAME[partner];
  const starterRaw = conv.aiTask.starterEn?.trim() || `Hello! I'm ${partnerName}. Let's talk!`;
  const acting = actingRole(starterRaw);
  // 最初の ひとことで ほかの キャラを 名のって いたら 相手の なまえに（としょかんの テーマなど）
  const starter = starterRaw.replace(/\b(I'm|My name is)\s+(Haru|Riko|Kiko|Birimo)\b/g, (m, a: string, n: string) => (n === partnerName ? m : `${a} ${partnerName}`));
  const targets = conv.aiTask.targetExpressions.flatMap(splitPairedTarget);
  const maxWords = lessonNo <= 400 ? 12 : lessonNo <= 800 ? 16 : 22;
  const roleSpeaker = roleOf(conv, partnerName, starter);

  // 1) 行を 相手 / 子ども に わける（子どもの 番か どうかを 追いながら）
  const tokens: Token[] = [];
  let childTurn = true; // 最初の ひとことの あとは 子どもの 番
  let lastPartnerAsked = isQuestion(starter);
  let lastChild: Token | null = null;
  const lines = conv.lines.filter((l) => l.en.trim());
  lines.forEach((l, idx) => {
    const isLast = idx === lines.length - 1;
    const hits = usedTargets(l.en, targets);
    const eligible = hits.length > 0 && l.speaker !== roleSpeaker;
    // 相手が いま いった ことの おうむ返し（"Oh no! Where is my key?"）は 子どもに いわせない
    const lastPartnerText = [...tokens].reverse().find((t) => t.side === "partner" && t.en)?.en ?? starter;
    if (childTurn && echoes(l.en, lastPartnerText)) return;
    const pushChild = () => {
      const en = asChild(l, partnerName, acting, targets, maxWords);
      if (!en) return false;
      const t: Token = { side: "child", speaker: l.speaker, en, ja: l.ja, vocative: null, targets: hits };
      tokens.push(t);
      lastChild = t;
      childTurn = false;
      return true;
    };
    const pushPartner = () => {
      const p = asPartner(l, partnerName, acting, isLast);
      if (!p) return;
      tokens.push({ side: "partner", speaker: l.speaker, en: p.en, ja: p.ja, vocative: p.vocative, targets: hits });
      lastPartnerAsked = isQuestion(p.en);
      childTurn = true;
    };
    if (childTurn) {
      // 子どもの 番: 目標の 入った 行、または 相手の しつもんへの こたえ
      if (eligible || (lastPartnerAsked && lastChild !== null && !isQuestion(l.en) && l.speaker !== "Ms. Emma")) { if (pushChild()) return; }
      if (lastChild === null) return; // 子どもが まだ 話して いない 場面の はじまりは 最初の ひとことが かわりに なる
      pushPartner();
      return;
    }
    // 相手の 番
    const prev = lastChild as Token | null;
    if (eligible && prev) {
      if (isQuestion(prev.en) && !isQuestion(l.en)) { pushPartner(); return; } // 子どもの しつもんへの こたえ → 相手
      if (isQuestion(l.en) && !isQuestion(prev.en)) { pushPartner(); return; } // つぎの しつもん → 相手が きく
      if (l.speaker === prev.speaker) {
        // おなじ 人の つづき → 子どもの 文に つなげる（ながすぎなければ）
        const more = asChild(l, partnerName, acting, targets, maxWords);
        if (more && words(`${prev.en} ${more}`).length <= maxWords) { prev.en = `${prev.en} ${more}`; return; }
        if (more) { tokens.push({ side: "partner", speaker: "", en: "", ja: "", vocative: null, targets: [] }); pushChild(); return; }
        return;
      }
      // べつの 人が おなじ 目標で こたえた → おなじ ステップの えらべる こたえ
      if (hits.some((h) => prev.targets.includes(h))) {
        const alt = asChild(l, partnerName, acting, targets, maxWords);
        if (alt) tokens.push({ side: "child", speaker: l.speaker, en: alt, ja: l.ja, vocative: null, targets: hits });
        return;
      }
      // べつの 人が べつの 目標で こたえた → 子どもの ことばへの 返事なので 相手が いう（お手本に なる）
      pushPartner();
      return;
    }
    pushPartner();
  });

  // 2) ステップに まとめる
  const steps: RolePlayStep[] = [{ partner: { en: starter, ja: "" }, child: [] }];
  let closingExtra: RolePlayLine | null = null;
  let i = 0;
  while (i < tokens.length) {
    const t = tokens[i];
    if (t.side === "child") {
      // つづけて 出てくる 子どもの セリフ（べつの 人・おなじ 目標）は えらべる こたえ
      const alts: Token[] = [];
      while (i < tokens.length && tokens[i].side === "child") alts.push(tokens[i++]);
      const cur = steps[steps.length - 1];
      // つぎの 相手の セリフが だれかに よびかけて いたら、その 人の こたえだけ のこす（「Birimo! Lunch is not a subject!」）
      const next = tokens[i];
      let keep = alts;
      if (alts.length > 1 && next?.side === "partner" && next.vocative) {
        const to = alts.filter((a) => a.speaker === next.vocative);
        if (to.length > 0) keep = to;
      }
      for (const a of keep) if (!cur.child.includes(a.en)) cur.child.push(a.en);
      continue;
    }
    // 相手の セリフ（つづけて 出てくる ものは 1つに。3文 まで）
    const block: Token[] = [];
    while (i < tokens.length && tokens[i].side === "partner") block.push(tokens[i++]);
    // べつの 人の 行を つなげる ときの「Me too!」「Yes!」だけの 行は とる（相手が ひとりで「I'm hungry! Me too!」と いわない）
    const real = block.filter((b, k) => b.en && !(k > 0 && /^(?:me,? too|yes|no|ok|okay|wow|really|cool|nice|great|yay|sure|right)[!.?]*$/i.test(b.en.trim())));
    // 3文 まで。子どもが こたえるのは さいごの 行（しつもん）なので、うしろから のこす
    let sentences: string[] = [];
    let jas: string[] = [];
    for (const b of [...real].reverse()) {
      const s = splitSentences(b.en);
      if (sentences.length > 0 && sentences.length + s.length > 3) break;
      sentences = [...s, ...sentences];
      jas = [b.ja, ...jas];
    }
    const hasMoreChild = tokens.slice(i).some((x) => x.side === "child");
    if (!hasMoreChild) {
      if (sentences.length > 0) closingExtra = { en: sentences.join(" "), ja: jas.join(" ") };
      break;
    }
    const nextChild = tokens.slice(i).find((x) => x.side === "child")!;
    const line = sentences.length > 0 ? { en: sentences.join(" "), ja: jas.join(" ") } : asksFirst(nextChild.en) ? askAt(steps.length) : BRIDGE_TELLS[steps.length % BRIDGE_TELLS.length];
    steps.push({ partner: line, child: [] });
  }

  // 3) 子どもの セリフが ない ステップを のぞく・目標の 候補で おぎなう
  const filled = steps.filter((s, k) => k === 0 || s.child.length > 0);
  /** 目標と お手本（学校の 表現）から 作る 子どもの セリフ */
  const targetOptions = () => {
    const fromTargets = targets.map((t) => concreteTarget(t, conv)).filter((t) => !/[～~＿_]|\.\.\./.test(t));
    const examples = (conv.aiTask.examples ?? []).filter((e) => usedTargets(e, targets).length > 0);
    const opts = [...fromTargets, ...examples].flatMap(splitPairedTarget).map((e) => asChild({ en: e }, partnerName, acting, targets, maxWords)).filter((x): x is string => !!x);
    return [...new Set(opts)];
  };
  if (filled[0].child.length === 0) {
    filled[0].child.push(...targetOptions().filter((o) => !echoes(o, starter)).slice(0, 2));
    if (filled[0].child.length === 0) filled[0].child.push(...targetOptions().slice(0, 2));
    if (filled[0].child.length === 0) filled[0].child.push("Hello!");
  }
  // みじかすぎる かいわ（子どもが 1回 話して おわり）は、まだ つかって いない 目標で 1〜2 ステップ たす
  if (filled.length < 3) {
    const said = filled.flatMap((s) => s.child).join(" ");
    const partnerSaid = [...filled.map((s) => s.partner.en), closingExtra?.en ?? ""].join(" ");
    const extra = targets
      .map((t) => concreteTarget(t, conv))
      .filter((t) => !/\.\.\.|[～~＿_]/.test(t))
      .map((t) => asChild({ en: t }, partnerName, acting, targets, maxWords))
      .filter((t): t is string => !!t && words(t).length >= 3 && !GREETING.test(t) && !echoes(t, said) && !echoes(t, partnerSaid));
    // こうたい: 相手の さいしょの しつもんを こんどは 子どもが きく → 相手は 最初の ひとことの 中の じぶんの こたえで こたえる
    const starterSentences = splitSentences(starter);
    const q = [...starterSentences].reverse().find(isQuestion);
    const qWords = new Set(words(q ?? "").filter((w) => w.length > 3));
    const overlap = (s: string) => words(s).filter((w) => qWords.has(w)).length;
    // じぶんの ことを いう 文（I ～ / My ～）を すこし ゆうせん。「This is my pencil case.」の ような しょうかいは こたえに しない
    const answerScore = (s: string) => overlap(s) * 2 + (/^(I|My)\b/.test(s) ? 1 : 0) - (/^This is\b/.test(s) ? 3 : 0);
    const a = starterSentences
      .filter((s) => !isQuestion(s) && words(s).length >= 3 && overlap(s) > 0 && !/\bI'm\s+[A-Z]|pretend|\b(you|your)\b/i.test(s))
      .sort((x, y) => answerScore(y) - answerScore(x))[0];
    // はい／いいえの しつもん（Do you like apples?）は こたえが 文に ない ことが おおいので こうたい しない
    const yesNo = /^(do|does|did|are|is|was|were|can|could|will|would|have|has|should)\b/i.test(q ?? "");
    // 「Where is the fish from?」に「The beef is from Australia.」と こたえない（the／your の あとの ことばが こたえに ある）
    const keyNouns = [...(q ?? "").matchAll(/\b(?:the|your|this|that)\s+([a-z]+)/gi)].map((m) => m[1].toLowerCase());
    const answers = !!a && keyNouns.every((n) => words(a).includes(n));
    if (q && a && answers && !yesNo && words(q).length <= 10 && !filled.some((s) => s.child.some((c) => echoes(q, c)))) {
      const childQ = q.replace(/^(?:So|And|Now|OK|Well),\s*/i, "");
      const ask = askAt(filled.length);
      const lead = closingExtra && !/\bWorld \d+\b/.test(closingExtra.en) ? closingExtra : null;
      filled.push({ partner: lead ? { en: `${lead.en} ${ask.en}`, ja: `${lead.ja} ${ask.ja}`.trim() } : ask, child: [capFirst(childQ)], swap: true });
      closingExtra = { en: a, ja: "" };
    }
    for (const e of [...new Set(extra)]) {
      // こうたいで おわる（相手が こたえて おしまい）ほうが しぜんなので、その あとには たさない
      if (filled.length >= 3 || filled[filled.length - 1].swap) break;
      const lastAsked = isQuestion(filled[filled.length - 1].child[0] ?? "");
      // 相手が じぶんの セリフの あとに いう ときは「Oh, really?」を つかわない（Tell me more! / What else?）
      const bridge = asksFirst(e) ? askAt(filled.length) : lastAsked && !closingExtra ? BRIDGE_THINK : BRIDGE_TELLS[filled.length % (closingExtra ? 2 : BRIDGE_TELLS.length)];
      // 台本の さいごの 相手の セリフ（子どもの しつもんへの こたえ など）は ここで いう。「Let's go to World 8!」は いわない
      const leadEn = closingExtra ? splitSentences(closingExtra.en).filter((s) => !/\bWorld \d+\b/.test(s)) : [];
      const lead = closingExtra && leadEn.length === splitSentences(closingExtra.en).length ? closingExtra : null;
      closingExtra = null;
      filled.push({ partner: lead ? { en: `${lead.en} ${bridge.en}`, ja: `${lead.ja} ${bridge.ja}`.trim() } : bridge, child: [e] });
    }
  }
  const capped = filled.slice(0, maxSteps);
  // 最後に 1つ: 相手が いった ばかりの 文と おなじ 文は 子どもに いわせない（あいさつ など みじかい ものは よい）
  const partnerTexts = new Set(capped.map((s) => s.partner.en.toLowerCase()));
  const allPartner = [...capped.map((s) => s.partner.en), closingExtra?.en ?? ""];
  const just = new Set(allPartner.flatMap((p) => splitSentences(p)).map((x) => x.toLowerCase()));
  for (const s of capped) {
    if (s.swap) { delete s.swap; continue; }
    const fine =(c: string) => !partnerTexts.has(c.toLowerCase()) && !(words(c).length >= 4 && just.has(c.toLowerCase()));
    let ok = s.child.filter(fine);
    if (ok.length === 0) ok = targetOptions().filter(fine);
    s.child = (ok.length > 0 ? ok : s.child.filter((c) => !partnerTexts.has(c.toLowerCase()))).slice(0, 3);
    if (s.child.length === 0) s.child = ["OK!"];
  }
  const closing = closingExtra && capped.length === filled.length
    ? { en: `${closingExtra.en} ${CLOSING_DEFAULT.en}`, ja: `${closingExtra.ja} ${CLOSING_DEFAULT.ja}`.trim() }
    : CLOSING_DEFAULT;
  return { partner, partnerName, acting, steps: capped, closing };
}

export const MAIN_CHARACTERS = MAIN;
