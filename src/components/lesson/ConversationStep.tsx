"use client";
/**
 * レッスンさいごの ステップ「AIキャラと かいわ」（さいだい 6 ターン）。
 *  - 入力: 🎤 音声認識（en-US。使えるブラウザだけ）／ことばを タップ／キーボードで 入力
 *  - 出力: speechSynthesis で キャラの返事を 読み上げ（日本語訳は 表示だけ）
 *  - サーバーに つながらないときは、同じ台本エンジンで その場で 返事を作る（止まらない）
 *  - 音声が使えなくても タップだけで さいごまで できる。とばしても レッスンは クリアできる
 */
import { useEffect, useMemo, useRef, useState } from "react";
import type { LearningItemDef, LessonConversation } from "@/lib/domain/types";
import type { AnswerLog } from "@/lib/services/progressService";
import { apiPost, isUnreachable } from "@/lib/api/client";
import { hasJapanese, KEYBOARD_HINT_JA, normalizeInput } from "@/lib/grading/localGrader";
import { ConversationResponseSchema, type ConversationResponse } from "@/lib/api/contracts";
import {
  GENERIC_CONVERSATION, buildSuggestions, conversationTtsLines, normalizeWords, scriptedReply, starterLine, targetStem, usedTargets,
  type ConversationCharacter, type ConversationTurn,
} from "@/lib/conversation/engine";
import { NAME_SLOT, buildRolePlay, spokenSlotModel } from "@/lib/conversation/roleplay";
import { pickHeard, tidySpoken } from "@/lib/conversation/heard";
import { oneVoice, prefetchSpeech, speakSentences, stopSpeech, type VoiceGroup } from "@/lib/speech/tts";
import { speechSentences } from "@/lib/speech/voice";
import { SIRI_OFF, SIRI_OFF_JA, isSpeechRecognitionSupported, listenForTarget } from "@/lib/speech/recognition";
import { MAX_SPEAK_TRIES } from "@/lib/speech/speakCheck";
import { StandingFigure } from "@/components/characters/StandingArt";
import { COIN_RULES } from "@/lib/domain/config";
import { KANA_MAX_LESSON } from "@/lib/kana";
import { useKanaModeValue } from "@/lib/kana/KanaMode";
import { aiJaForChild, contentJaForChild } from "@/lib/kana/gradeKanji";
import { gradeMaxFor, useGradeJa } from "@/lib/kana/useGradeJa";
import { playUncut, useKeepAwake } from "@/lib/device/away";
import { scrollBehavior } from "@/lib/device/motion";

/** 日本語の 文の 中の あいての 名まえ（改善ループ 25: まえは「Haruと おはなし」。1・2年は ローマ字を 読めない・めあての 文は「ハル」） */
export const NAME_JA: Record<ConversationCharacter, string> = { haru: "ハル", riko: "リコ", kiko: "キコ", birimo: "ビリモ" };

/**
 * 改善ループ 37: 「ばめん」は まえの ステップで きいた かいわの もの なので、はなす あいてで ない 子の 名まえが 入って いる ことが ある
 * （「おみせの 人は ビリモ」なのに ハルが てんいん・「リコの はっぴょう」なのに ハル）→ その ときは 出さない（めあてに あいてが 書いて ある）
 * 改善ループ 38: 「パンやさんは エマせんせい」「ピポを あんない」「エマ先生と ビデオ通話」も おなじ（はなすのは ハルたち）。
 * エマ先生の 話を する だけ（「エマせんせいの かぎを さがそう」など）は そのまま 出す
 */
const OTHER_SPEAKER = /ピポ|エマ(?:せんせい|\u5148\u751f)(?:と|が(?! ?いいました)|の (?:めいっこ|ごっこ|たんじょうび)|）)/;
export const sceneFits = (sceneJa: string, character: ConversationCharacter) =>
  !OTHER_SPEAKER.test(sceneJa) && !Object.values(NAME_JA).some((n) => n !== NAME_JA[character] && sceneJa.includes(n));

/** お手本を 読む とき:〇〇 は「…」（間）に する（「I'm 〇〇.」→「I'm…」・改善ループ 110） */
const spokenModel = spokenSlotModel;

/**
 * 改善ループ 51: キーボードで 書いた ことば。まえは 日本語の まま おくると だまって いた のと おなじ あつかいで、
 * わけを いわずに 1回ぶん つかって いた（全角の「Ｉ ｌｉｋｅ ｄｏｇｓ」も）。
 *  - 全角・「。」などは 半角に そろえる
 *  - 日本語が ある → キーボードの かえかたを しらせる。おなじ ものを もう 1回 おくったら おくる（かえられない 子も すすめる）
 */
export function typedLine(text: string, warned: string | null): { send: string } | { warn: string } {
  const t = normalizeInput(text).slice(0, 200);
  return hasJapanese(t) && warned !== t ? { warn: t } : { send: t };
}

/**
 * loop144: 🎤 で きこえた ものに 英語の ことば（2もじ いじょう）が ない（「8」「A」「um」「uh, 2」）。
 * 1・2年の 子の「えーと…」が こう なり、そのまま おくって 6ターンの 1つを つかって いた。"Yes." "No." "OK." は ことば
 */
export function isNoiseTranscript(t: string, numberOk = false): boolean {
  // loop145: 数を きかれた（How many…? / How old…? / What time…?）ときの「9」「7」は こたえ（認識は 数を 数字で かく）
  if (numberOk && /\d/.test(t)) return false;
  // 「I'm 8.」は ことば（' を のぞいて Im）
  return !/[a-z]{2,}/i.test(t.replace(/['’]/g, "").replace(/\b(?:u+h+|u+m+|e+r+m*|a+h+|h+m+|m+)\b/gi, " "));
}

/** loop145: 数で こたえる ばんか（さいごの あいての ことば・こたえの 候補に 数が ある） */
const ASKS_NUMBER = /\b(?:how (?:many|old|much|long|tall|far)|what time|what number|what(?:'s| is) the (?:date|number|score|price))\b/i;
// loop146: 「one」は のぞく（This one, please. / the red one の「えーと」→「8」を また おくって いた。数の しつもんは ASKS_NUMBER で わかる）
const NUMBER_WORD = /\d|\b(?:zero|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand)\b/i;
export const expectsNumber = (lastAiText: string | undefined, suggestions: readonly string[]) =>
  ASKS_NUMBER.test(lastAiText ?? "") || suggestions.some((s) => NUMBER_WORD.test(s));

export interface Bubble extends ConversationTurn { ja?: string }

/**
 * 改善ループ 31: つぎに ならす かもしれない 文（文ごと）。かいわの 声が エマ先生の mp3 に なった ので、よわい 電波では
 * 返事が 出てから とりに いって だまって いた → 子どもが かんがえて いる あいだに とって おく。
 * どの 候補を えらんでも いう 文（つぎの セリフ）を さきに・そのあと 候補の 🔊。はじめる 前（history が からっぽ）は さいしょの ひとこと。
 */
export function nextSpeech(a: { conversation: LessonConversation; history: ConversationTurn[]; suggestions: string[]; maxTurns: number; character: ConversationCharacter; lessonNo: number }): string[] {
  const first = starterLine(a.conversation, a.character, a.lessonNo);
  if (a.history.length === 0) return speechSentences(first, "en");
  const count = new Map<string, number>();
  for (const childText of a.suggestions) {
    for (const s of new Set(speechSentences(scriptedReply({ ...a, childText }).replyEn, "en"))) count.set(s, (count.get(s) ?? 0) + 1);
  }
  const replies = [...count].sort((x, y) => y[1] - x[1]).map(([s]) => s);
  return [...new Set([...replies, ...a.suggestions.flatMap((s) => speechSentences(spokenModel(s), "en"))])];
}

/** 子どもの ことばに 入っていた目標表現 → レッスンの EXPRESSION 項目（SPEAKING のログ用） */
export function conversationLogs(childTexts: string[], targets: string[], items: LearningItemDef[]): AnswerLog[] {
  const exprs = items.filter((i) => i.kind === "EXPRESSION");
  const out = new Map<string, AnswerLog>();
  for (const text of childTexts) {
    for (const hit of usedTargets(text, targets)) {
      const stem = targetStem(hit).join(" ");
      const item = exprs.find((i) => ` ${normalizeWords(i.text).join(" ")} `.includes(` ${stem} `));
      if (item && !out.has(item.id)) out.set(item.id, { itemId: item.id, skill: "SPEAKING", questionType: "conversation", correct: true, score: 1, answer: text.slice(0, 200) });
    }
  }
  return [...out.values()];
}

/** レッスン以外（としょかんの フリートーク）で つかう ときの 文言と 送り先 */
export interface ConversationVariant {
  /** 返事を もらう API と、毎回 いっしょに 送る 値（既定: /api/conversation に lessonNo と character） */
  endpoint?: { url: string; body: Record<string, unknown> };
  /** はじめる 画面の ごほうびの 一言（null で 出さない） */
  coinNote?: string | null;
  /** おわった ときの 文 と ボタン */
  doneText?: string;
  doneLabel?: string;
  skipLabel?: string;
}

/** はじめの 状態（npm run check:render が とちゅう・おわりの 画面を サーバーで 描くため。ふだんは わたさない） */
export interface ConversationInitial {
  started?: boolean;
  bubbles?: Bubble[];
  suggestions?: string[];
  done?: boolean;
  stars?: number;
  busy?: boolean;
  listening?: boolean;
  micOk?: boolean;
  heardNothing?: boolean;
}

export function ConversationStep({ lessonNo, conversation, character = "haru", maxTurns = 6, items, onDone, variant = {}, initial }: {
  lessonNo: number;
  conversation: LessonConversation | null | undefined;
  character?: ConversationCharacter;
  maxTurns?: number;
  items: LearningItemDef[];
  /** finished = さいごまで おはなし できた（レッスンごとに1回 コイン+5）。turns = 子どもが 話した 回数 */
  onDone: (logs: AnswerLog[], finished: boolean, turns: number) => void;
  variant?: ConversationVariant;
  initial?: ConversationInitial;
}) {
  const conv = conversation ?? GENERIC_CONVERSATION;
  const name = NAME_JA[character];
  const endpoint = variant.endpoint ?? { url: "/api/conversation", body: { lessonNo, character } };
  const coinNote = variant.coinNote === undefined ? `さいごまで おはなし すると 🪙+${COIN_RULES.conversationFinished}` : variant.coinNote;
  const [started, setStarted] = useState(initial?.started ?? false);
  const [bubbles, setBubbles] = useState<Bubble[]>(initial?.bubbles ?? []);
  const [suggestions, setSuggestions] = useState<string[]>(initial?.suggestions ?? []);
  const [suggestionsJa, setSuggestionsJa] = useState<string[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(initial?.busy ?? false);
  const [talking, setTalking] = useState(false);
  const [listening, setListening] = useState(initial?.listening ?? false);
  const [done, setDone] = useState(initial?.done ?? false);
  const [stars, setStars] = useState(initial?.stars ?? 0);
  const [micOk, setMicOk] = useState(initial?.micOk ?? false);
  const [heardNothing, setHeardNothing] = useState(initial?.heardNothing ?? false);
  const [interim, setInterim] = useState("");
  const [micTries, setMicTries] = useState(0);
  const [needSlot, setNeedSlot] = useState(false);
  const [micIssue, setMicIssue] = useState<"denied" | "unavailable" | "siri" | null>(null);
  /**
   * 改善ループ 15: キーボードで 書きはじめた 子（スマホの キーボードが 出ると あいての ふきだしは 画面の 上に きえる）には、
   * 入力欄の すぐ 上に あいての さいごの ことばを 出す。いちど 書いたら かいわの おわりまで 出したまま
   * （フォーカスが はずれた ときに けすと「おくる」を おす しゅんかんに ボタンが うごいて おせない）
   */
  const [typedOnce, setTypedOnce] = useState(false);
  const [kanaWarned, setKanaWarned] = useState<string | null>(null);
  const listenRef = useRef<{ stop: () => void } | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const alive = useRef(true);
  /** 改善ループ 40: いちど とどかなかったら、この かいわの のこりは まちうけずに この 端末の 台本で（まえは 1ターンごとに 8秒「かんがえちゅう…」） */
  const away = useRef(false);

  useEffect(() => { setMicOk(isSpeechRecognitionSupported()); }, []);
  useEffect(() => { endRef.current?.scrollIntoView?.({ behavior: scrollBehavior(), block: "nearest" }); }, [bubbles.length]);
  useEffect(() => { alive.current = true; return () => { alive.current = false; listenRef.current?.stop(); stopSpeech(); }; }, []);

  useKeepAwake(started && !done);

  /**
   * 改善ループ 7: いまの 🎤 の ばん。ことばを タップしたら かわる。
   * まえは きいて いる とちゅうで タップすると、タップと マイクの りょうほうを おくり、ふるい 候補で また ききはじめて あいての 声も とめた
   */
  const micTurn = useRef(0);
  /** loop144: いま おくって いる（busy より はやく かわる） */
  const sending = useRef(false);
  /** いまの 声の ばん（あたらしい 声・マイク・画面を はなれると かわる） */
  const voiceTurn = useRef(0);
  const stopMic = () => {
    micTurn.current++;
    voiceTurn.current++;
    setTalking(false);
    stopSpeech();
    listenRef.current?.stop();
    listenRef.current = null;
    setListening(false);
    setInterim("");
  };

  /** 改善ループ 32: この かいわの 文の 8わり いじょうに エマ先生の 声が ない とき（としょかんの フリートーク・L1188〜）は ぜんぶ ブラウザの 声（1つの かいわで 声が なんども かわらない） */
  const voices = useMemo<VoiceGroup>(() => ({ texts: conversationTtsLines(conv, character, lessonNo).flatMap((l) => speechSentences(l, "en")), share: 0.8 }), [conv, character, lessonNo]);

  /**
   * 改善ループ 45: 声の とちゅうで 画面が かくれた（電話・ロック）→ とめて、もどってから はじめから。かくれて いる あいだに 返事が とどいても ならさない
   * （まえは かくれて いる あいだも あいての 声と マイクを 3回まで くりかえす 形だった）
   */
  const voice = async (en: string): Promise<boolean> => {
    const id = ++voiceTurn.current;
    const mine = () => alive.current && voiceTurn.current === id;
    stopSpeech();
    await playUncut(() => speakSentences(en, undefined, voices), stopSpeech, mine);
    return mine();
  };
  const say = async (en: string): Promise<boolean> => {
    setTalking(true);
    // 改善ループ 22: 「反応 ＋ つぎの セリフ」は 文ごとの エマ先生の 声で（つないだ ままの 文には mp3 が ない）
    const mine = await voice(en);
    if (mine) setTalking(false);
    return mine;
  };

  /** こたえの 候補を きくだけ（おくらない）。〇〇（きみの こたえ）は 読まない */
  const hear = (en: string) => voice(spokenModel(en));

  const start = () => {
    const first = starterLine(conv, character, lessonNo);
    // run20: ロールプレイ台本には 最初の ひとことと 候補の 日本語が ある
    const rp = conv.rolePlay ? buildRolePlay(lessonNo, conv, character) : null;
    setStarted(true);
    setBubbles([{ role: "ai", text: first, ja: rp?.steps[0].partner.ja || undefined }]);
    setSuggestions(buildSuggestions(conv, [], 3, character, lessonNo));
    setSuggestionsJa(rp?.steps[0].childJa ?? []);
    void say(first);
  };

  // 改善ループ 31: つぎの 声を さきに とる（はじめる 画面では さいしょの ひとこと・かいわ 中は 候補ごとの 返事）
  const waiting = !done && !busy && (bubbles.length === 0 || bubbles[bubbles.length - 1]!.role === "ai");
  useEffect(() => {
    if (!waiting || !oneVoice(voices)) return;
    const texts = nextSpeech({ conversation: conv, history: bubbles.map(({ role, text: t }) => ({ role, text: t })), suggestions, maxTurns, character, lessonNo });
    prefetchSpeech(texts.slice(0, 8));
    if (texts.length > 8) prefetchSpeech(texts.slice(8, 14));
    // bubbles と suggestions は いっしょに かわる（返事が とどいた とき）
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [waiting, bubbles.length]);

  const kanaMode = useKanaModeValue();
  // loop147: 小3〜6 は サーバーの かいわの やく（replyJa・suggestionsJa。lessonForChild を とおらない）も よみに
  const gradeJa = useGradeJa();
  const childTurns = bubbles.filter((b) => b.role === "child").length;
  // 改善ループ 3: 1・2年の レッスンは タイプさせない（PLAN の きまり）。えらぶ ことばが ある ときは 入力らんを 出さない。
  // としょかんの フリートーク（variant.endpoint あり・lessonNo は いつも 1）は いままでどおり
  // 改善ループ 126: 1・2年の 子（学年で きめた かなモード）は L401 いこうでも タイプさせない
  // 改善ループ 128: 学年が わかる 3〜6年の 子は L400 までも タイプできる（画面と おなじ 学年の きまり。まえは 5年の 子も L1〜400 は ボタン だけ）
  // loop152: としょかんの フリートークでも かなモードの 子（1・2年）は タイプさせない（えらぶ ことばが ない ときは 入力らんを のこす）
  const noTyping = kanaMode.kana || (!variant.endpoint && (kanaMode.schoolGrade ?? null) === null && lessonNo <= KANA_MAX_LESSON);

  const send = async (raw: string) => {
    const said = raw.trim();
    // loop144: 🎤 の 結果の すぐ あとに ことばを タップ → busy が まだ false で 2回 おくって いた（すぐ かわる ref で とめる）
    if (busy || sending.current || done || !said) return;
    sending.current = true;
    setBusy(true);
    setText("");
    setHeardNothing(false);
    setNeedSlot(false);
    setKanaWarned(null);
    const history: ConversationTurn[] = bubbles.map(({ role, text: t }) => ({ role, text: t }));
    setBubbles((b) => [...b, { role: "child", text: said }]);
    // loop148: 子が 読める 漢字の 学年を AI に つたえる（やくが 漢字で 出せなく ならない ように）
    const kanaNow = kanaMode.kana || (!variant.endpoint && (kanaMode.schoolGrade ?? null) === null && lessonNo <= KANA_MAX_LESSON);
    const kanjiMax = kanaNow ? 0 : (gradeMaxFor(false, kanaMode.schoolGrade) ?? undefined);
    const r = away.current ? null : await apiPost(endpoint.url, ConversationResponseSchema, { ...endpoint.body, history, childText: said, ...(kanjiMax !== undefined ? { kanjiMax } : {}) });
    // 改善ループ 41: 返事を まって いる あいだに「◀ マップ」「ここで おわりにする」→ まえは つぎの 画面で あいての 声が ながれた
    if (!alive.current) return;
    if (r && isUnreachable(r)) away.current = true;
    const reply: ConversationResponse = r?.ok
      ? r.data
      : (() => {
          const s = scriptedReply({ conversation: conv, history, childText: said, maxTurns, character, lessonNo });
          return { success: true, ...s, suggestionsJa: s.suggestionsJa ?? [] };
        })();
    // loop133: AI の 日本語は 漢字の チェックを とおって いない → 1・2年（かな）に 漢字・小3〜6 に まだ ならって いない 漢字なら 出さない
    // loop134: 学年が わからない 子の L400 までは かな（LessonPlayer と おなじ きまり。まえは kanaMode.kana だけ → L401 いこうの 子の おさらいで 漢字）
    const aiKana = kanaNow;
    // loop139: 台本の 返事（サーバーの レッスンは lessonForChild を とおって いない）も 1・2年（かな）なら 漢字の ある やくを 出さない
    // loop148: 小3〜6 は まだ ならって いない 漢字の ことばを さきに よみに して から しらべる（まえは 宇宙 1 語で やくが まるごと きえた）
    const jaOk = (t: string | undefined) => (reply.source === "ai" ? aiJaForChild(t ? gradeJa(t) : t, aiKana, kanaMode.schoolGrade) : contentJaForChild(t, kanaMode.kana) || undefined);
    setBubbles((b) => [...b, { role: "ai", text: reply.replyEn, ja: jaOk(reply.replyJa) }]);
    setSuggestions(reply.suggestions);
    setSuggestionsJa((reply.suggestionsJa ?? []).map((t) => jaOk(t) ?? ""));
    if (reply.usedTarget) setStars((s) => s + 1);
    // サーバーが done を返さなくても、さいだいターンで おわり
    const finished = reply.done || childTurns + 1 >= maxTurns;
    if (finished) setDone(true);
    setBusy(false);
    sending.current = false;
    void say(reply.replyEn);
  };

  /**
   * run15 B: 🎤 で きく（とちゅうの 結果あり）。こたえの 候補に 近ければ その 文で おくる（目標表現を まちがいなく 数える）。
   * きこえない → あいてが お手本を いって もういちど きく。3 回 きこえなければ「ことばを タップしてね」（かってに すすまない）。
   */
  const mic = async (tryNo = 1) => {
    if (busy || done) return;
    if (tryNo === 1 && listening) return;
    const turn = ++micTurn.current;
    voiceTurn.current++;
    setTalking(false);
    stopSpeech();
    setListening(true);
    setMicIssue(null);
    setHeardNothing(false);
    setInterim("");
    const opts = suggestions;
    // 改善ループ 8: いい おわってから、ほんとうに いった 候補だけ（ちがえば いった とおりに おくる）。heard.ts
    let incomplete = false;
    const l = listenForTarget("", (_t, ts) => {
      const p = pickHeard(opts, ts);
      incomplete = p.incomplete;
      return p;
    }, { timeoutMs: 8000, onInterim: setInterim, latest: true });
    listenRef.current = l;
    const o = await l.result;
    if (!alive.current || micTurn.current !== turn) return;
    listenRef.current = null;
    setListening(false);
    setInterim("");
    // loop144: 「えーと」が「8」「A」「um」に なった だけ（英語の ことばが ない）は おくらない → きこえなかった と おなじ（ターンを つかわない）
    const numberOk = expectsNumber([...bubbles].reverse().find((b) => b.role === "ai")?.text, opts);
    if (o.kind === "heard" && o.transcript && !incomplete && (opts.includes(o.transcript) || !isNoiseTranscript(o.transcript, numberOk))) { setMicTries(0); setNeedSlot(false); void send(tidySpoken(o.transcript)); return; }
    // 改善ループ 45: 電話・ロックで きれた → なにも なかった ことに（もどったら 🎤 を もういちど おせる）
    if (o.kind === "away") return;
    // 改善ループ 9:「I'm 〇〇.」の 〇〇（なまえ・こたえ）を いわなかった → 「きこえなかった」では なく 〇〇 を いれてと いう（お手本は よまない）
    if (o.kind === "heard" && incomplete) { setNeedSlot(true); return; }
    setNeedSlot(false);
    if (o.kind === "denied" || o.kind === "unavailable") {
      // 電波の せいなら 🎤 は のこす（もどったら また つかえる）
      if (o.kind === "denied" || o.reason !== "network") setMicOk(false);
      setMicIssue(o.kind === "unavailable" && o.reason === SIRI_OFF ? "siri" : o.kind);
      return;
    }
    // きこえなかった
    setMicTries(tryNo);
    setHeardNothing(true);
    if (tryNo < MAX_SPEAK_TRIES && opts[0]) {
      // run20: 「I like 〇〇.」の 〇〇 は 読まない
      if (!(await say(spokenModel(opts[0]))) || micTurn.current !== turn) return;
      void mic(tryNo + 1);
    }
  };

  const finish = () => {
    stopSpeech();
    const childTexts = bubbles.filter((b) => b.role === "child").map((b) => b.text);
    onDone(conversationLogs(childTexts, conv.aiTask.targetExpressions, items), done, childTexts.length);
  };

  if (!started) {
    return (
      <div className="card p-6 text-center">
        <p className="font-title text-lg">💬 {name}と おはなし しよう！</p>
        <div className="my-3 flex justify-center"><StandingFigure id={character} pose="wave" height={150} /></div>
        {!!conv.sceneJa && sceneFits(conv.sceneJa, character) &&<p className="text-sm text-[var(--ink-2)]">ばめん：{conv.sceneJa}</p>}
        <p className="mt-2 rounded-lg bg-[var(--surface)] p-3 font-bold">🎯 {conv.aiTask.goalJa}</p>
        <p className="mt-2 text-xs text-[var(--ink-2)]">{micOk ? "🎤 で えいごを はなしてね。ことばを タップしても いいよ。" : noTyping ? "ことばを タップして こたえてね。" : "ことばを タップするか、キーボードで いれてね。"}</p>
        {coinNote && <p className="mt-2 text-sm font-black text-[var(--coin)]">{coinNote}</p>}
        <button className="btn btn-coin mt-4 w-full" onClick={start}>▶ はじめる</button>
        <button className="mt-2 inline-flex min-h-10 items-center px-2 text-sm text-[var(--ink-2)] underline" onClick={() => onDone([], false, 0)}>{variant.skipLabel ?? "きょうは とばす"}</button>
      </div>
    );
  }

  const lastAi = [...bubbles].reverse().find((b) => b.role === "ai");
  return (
    <div className="card p-4">
      <div className="flex items-center justify-between">
        <p className="font-black">💬 {name}と おはなし</p>
        <p className="text-sm font-bold text-[var(--ink-2)]" aria-label="はなした かいすう">🎤 {childTurns}/{maxTurns}　⭐ {stars}</p>
      </div>
      <div className="mt-3 flex gap-3">
        {/* 改善ループ 17: 大きい 字では 絵（120px）の よこで ふきだしが 137px・10行、ふつうの 字でも 360px の スマホで 101px・5行 に なった
            → 大きい 字（lt-hide）と はば 380px 以下の スマホでは 絵を かくして ふきだしに はばを */}
        <div className={`lt-hide shrink-0 max-[380px]:hidden ${talking ? "bob" : ""}`} aria-hidden><StandingFigure id={character} pose={done ? "cheer" : talking ? "wave" : "idle"} height={120} /></div>
        <ul className="flex max-h-80 flex-1 flex-col gap-2 overflow-y-auto" aria-live="polite">
          {bubbles.map((b, i) => (
            <li key={i} className={b.role === "ai" ? "self-start max-w-[90%]" : "self-end max-w-[90%]"}>
              {b.role === "ai" ? (
                <button className="rounded-2xl rounded-tl-sm border-2 border-[#7a4e0c]/50 bg-white p-2 text-left text-[#2a1a03]" onClick={() => { stopMic(); void say(b.text); }} aria-label={`${name}: ${b.text}（もういちど きく）`}>
                  <span className="block text-lg font-black">{b.text} <span aria-hidden className="text-sm">🔊</span></span>
                  {b.ja && <span className="block text-xs text-[#6b5a3a]">{gradeJa(b.ja)}</span>}
                </button>
              ) : (
                <p className="rounded-2xl rounded-tr-sm bg-[#2fd08a] p-2 text-lg font-black text-white">{b.text}</p>
              )}
            </li>
          ))}
          {busy && <li className="self-start text-sm text-[var(--ink-2)]">{name}が かんがえちゅう…</li>}
          <div ref={endRef} />
        </ul>
      </div>

      {done ? (
        <div className="mt-4 text-center">
          <p className="text-4xl">🎉</p>
          <p className="font-black">{variant.doneText ?? `かいわ クリア！ 🪙+${COIN_RULES.conversationFinished}`} {stars > 0 ? `つかえた ひょうげん ⭐×${stars}` : "さいごまで おはなし できたね！"}</p>
          <button className="btn btn-coin mt-3 w-full" onClick={finish}>{variant.doneLabel ?? "レッスン クリア！ ▶"}</button>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {micOk && (
            <button className={`btn w-full ${listening ? "bg-[#e05656] text-white" : "btn-primary"}`} onClick={() => void mic()} disabled={busy}>
              {listening ? "🎤 きいてるよ… はなしてね" : "🎤 おして えいごで はなす"}
            </button>
          )}
          {listening && interim && <p className="text-center text-sm text-[var(--ink-2)]" lang="en">“{interim}”</p>}
          {needSlot && !listening && (
            <p className="text-center text-sm font-bold text-[var(--ink-2)]">
              {suggestions.some((s) => /\b(?:I'm|I am|My name is|Call me)\s+〇〇/.test(s))
                ? "きみの なまえも いれて いってね（たとえば「I'm Ken.」）。もういちど 🎤 を おしてね。"
                : `${NAME_SLOT} の ところに きみの こたえを いれて いってね。もういちど 🎤 を おしてね。`}
            </p>
          )}
          {heardNothing && !listening && (
            <p className="text-center text-sm font-bold text-[var(--ink-2)]">
              {micTries >= MAX_SPEAK_TRIES ? "だいじょうぶ！ したの ことばを タップしても いいよ。" : "うまく きこえなかったよ。もういちど はなすか、したの ことばを タップしてね。"}
            </p>
          )}
          {heardNothing && listening && micTries > 0 && <p className="text-center text-xs font-bold text-[var(--ink-2)]">👂 {name}の まねを して いってみよう（{micTries + 1} / {MAX_SPEAK_TRIES}）</p>}
          {micIssue && (
            <p className="rounded-lg bg-[var(--surface)] p-2 text-center text-xs text-[var(--ink-2)]">
              {micIssue === "denied"
                ? "🎤 マイクが つかえない みたい。おうちの ひとと ブラウザの せっていで マイクを「ゆるす（きょか）」に してね。いまは ことばを タップしても おはなし できるよ。"
                : micIssue === "siri"
                  ? `${SIRI_OFF_JA} いまは ことばを タップしても おはなし できるよ。`
                  : noTyping ? "🎤 いまは マイクで きけないよ。ことばを タップして こたえてね。" : "🎤 いまは マイクで きけないよ。ことばを タップするか、キーボードで いれてね。"}
            </p>
          )}
          {/* loop145: 1回 マイクが だめでも（「ゆるさない」を おした・ほかの アプリが マイクを つかって いた）、せっていを なおしたら もういちど ためせる（SpeakCheck と おなじ） */}
          {micIssue && !micOk && !listening && isSpeechRecognitionSupported() && (
            <button className="min-h-10 w-full text-sm font-bold text-[var(--ink-2)] underline" onClick={() => { setMicOk(true); setMicIssue(null); void mic(); }} disabled={busy} data-testid="conv-mic-again">🎤 マイクを もういちど ためす</button>
          )}
          {suggestions.length > 0 && (
            <div>
              <p className="text-xs font-bold text-[var(--ink-2)]">こんなふうに いえるよ（タップ）</p>
              {suggestions.some((s) => s.includes(NAME_SLOT)) && (
                suggestions.some((s) => /\b(?:I'm|I am|My name is|Call me)\s+〇〇/.test(s))
                  ? <p className="text-xs text-[var(--ink-2)]">{NAME_SLOT} は きみの なまえ（ニックネームで いいよ）。{micOk ? "🎤 で なまえを いれて いってね。" : "タップしても いいよ。"}</p>
                  : <p className="text-xs text-[var(--ink-2)]">{NAME_SLOT} には きみの こたえを いれてね。{micOk ? "🎤 で いってね。" : "タップしても いいよ。"}</p>
              )}
              <div className="mt-1 flex flex-wrap gap-2">
                {suggestions.map((s, i) => (
                  <div key={s} className="flex max-w-full items-stretch gap-1">
                    <button className="btn min-w-0 flex-col bg-[var(--surface)] px-3 py-1 text-base" onClick={() => { stopMic(); void send(s); }} disabled={busy}>
                      <span>{s}</span>
                      {suggestionsJa[i] && <span className="block text-xs font-normal text-[var(--ink-2)]">{gradeJa(suggestionsJa[i])}</span>}
                    </button>
                    {/* 改善ループ 25: 英語を まだ 読めない 子（1・2年）が、えらぶ まえに きける（run19 の「えらぶ ことばには 🔊」）。〇〇 は 読まない */}
                    <button type="button" data-hear className="min-h-10 min-w-10 shrink-0 rounded-xl border-2 border-[#7a4e0c]/40 bg-[var(--surface)] text-lg" onClick={() => { stopMic(); void hear(s); }} disabled={busy} aria-label={`${s}（きく）`}>🔊</button>
                  </div>
                ))}
              </div>
            </div>
          )}
          {!(noTyping && suggestions.length > 0) && <form className="flex flex-wrap gap-2" onSubmit={(e) => {
            e.preventDefault();
            const line = typedLine(text, kanaWarned);
            if ("warn" in line) { setKanaWarned(line.warn); return; }
            stopMic();
            void send(line.send);
          }}>
            {typedOnce && lastAi && (
              <button type="button" data-testid="conv-last-line" className="w-full rounded-lg border border-[#7a4e0c]/40 bg-white/90 px-2 py-1 text-left text-sm text-[#2a1a03]"
                onClick={() => { stopMic(); void say(lastAi.text); }} aria-label={`${name}: ${lastAi.text}（もういちど きく）`}>
                <span className="font-black">{name}:</span> <span lang="en">{lastAi.text}</span> <span aria-hidden>🔊</span>
              </button>
            )}
            <input
              onFocus={() => setTypedOnce(true)}
              className="min-w-0 flex-1 rounded-lg border-2 border-[#7a4e0c]/50 bg-white px-3 py-2 text-lg text-[#2a1a03] placeholder:text-[#8a7a5a]"
              value={text} onChange={(e) => setText(e.target.value.slice(0, 200))}
              placeholder="えいごで かいてね" aria-label="えいごで かく" autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} lang="en" enterKeyHint="send"
            />
            <button className="btn btn-primary" type="submit" disabled={busy || !text.trim()}>おくる</button>
            {kanaWarned && hasJapanese(text) && <p className="w-full text-sm font-bold text-[var(--ng)]" role="alert">⌨️ {KEYBOARD_HINT_JA}</p>}
          </form>}
          {childTurns >= 2 && <button className="min-h-10 w-full text-sm text-[var(--ink-2)] underline" onClick={finish}>ここで おわりにする</button>}
        </div>
      )}
    </div>
  );
}
