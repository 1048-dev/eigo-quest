// ループ 163: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop163-content.mjs [--dry] [--list]
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { quizChoices } from "./loop161-content.mjs";
import { safeReplaceAll } from "./loop162-content.mjs";

const DRY = process.argv.includes("--dry");
const LIST = process.argv.includes("--list");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;
const LIB = (n) => `content/library/stories-${n}.json`;

/** ファイル まるごとの おきかえ [file, from, to] */
export const RAW = [
  // 6. L243: キコの たんじょうびが「3がつ みっか」（L187・L190・L209 は 12がつ ようか）
  [RP(9), "My birthday is March third. When is your birthday?\", \"わたしの たんじょうびは 3がつ みっか。", "My birthday is December 8th. When is your birthday?\", \"わたしの たんじょうびは 12がつ ようか。"],
  // 7. L242: リコの すきな どうぶつが うさぎ（つぎの L244 で パンダ）
  [RP(9), "My favorite animal is the rabbit! So fluffy!\", \"いちばん すきな どうぶつは うさぎ！ ふわふわ！", "My favorite animal is the panda! So cute!\", \"いちばん すきな どうぶつは パンダ！ かわいい！"],
  // 8. L244: ビリモの すきな たべものが わたあめ（L312・L351・L353 は パン）
  [RP(9), "My favorite food is cotton candy! It's fluffy!\", \"いちばん すきな たべものは わたあめ！ ふわふわ！", "My favorite food is bread! It's soft and warm!\", \"いちばん すきな たべものは パン！ ふわふわで あったかい！"],
  // 8. L351: キコの すきな たべものが いちご（L365〜 は さかな。いちごは L189 で 「だいすきな くだもの」）
  [RP(12), "My favorite food is strawberries!\", \"いちばん すきな たべものは いちご！", "I love fish! And strawberries, too!\", \"さかなが だいすき！ いちごも！"],
  // 10. L353 ロールプレイ: ハルが「ふゆが いちばん」（L56・L821 は なつ。ふゆが すきなのは キコ）
  [RP(12), "Winter is my favorite season! Now you ask me!\", \"ふゆは ぼくの いちばん すきな きせつ！", "Summer is my favorite season! Now you ask me!\", \"なつは ぼくの いちばん すきな きせつ！"],
  [RP(12), "[\"Why do you like winter?\", \"どうして ふゆが すきなの？\", \"Because I can play in the snow!\", \"ゆきで あそべるから！\"]", "[\"Why do you like summer?\", \"どうして なつが すきなの？\", \"Because I can swim in the sea!\", \"うみで およげるから！\"]"],
  // 7. L414: たまごが たべられない リコ（L408）が「たまごも おいしいよね」
  [RP(14), "Yes! Eggs are yummy, too.\", \"そう！ たまごも おいしいよね。", "Yes! Eggs are good for lots of people.\", \"うん！ たまごは みんなの からだに いいよね。"],
  // 9. L329: ハルの ゆめが バスケットボール（ワールド 11 では ずっと サッカーせんしゅ）
  [RP(11), "I want to be a basketball player!\", \"ぼくは バスケットボールの せんしゅに なりたい！", "I want to be a soccer player!\", \"ぼくは サッカーせんしゅに なりたい！"],
  [RP(11), "I want to join the basketball team!\", \"ぼくは バスケットボールぶに はいりたい！", "I want to join the soccer team!\", \"ぼくは サッカーぶに はいりたい！"],
  // 9. L312: キコの ゆめが さっか（ワールド 11 では かしゅ）。-er の ことば singer に
  ...[W(11)].flatMap((f) => [
    [f, "わたしは さっかに なりたいな。おはなしが すきだから。", "わたしは かしゅに なりたいな。おんがくが すきだから。"],
    [f, "キコちゃん「わたしは さっかに なりたい。おはなしが すきだから。」", "キコちゃん「わたしは かしゅに なりたい。おんがくが すきだから。」"],
    // 9. L313: キコが「すいえいの せんしゅに なりたい」→ はやい スイマーに（めあて。swimmer は のこす）
    [f, "I practice swimming every day. I want to be a swimmer.", "I practice swimming every day. I want to be a fast swimmer!"],
    [f, "わたしは まいにち すいえいの れんしゅう。すいえいの せんしゅに なりたいの。", "わたしは まいにち すいえいの れんしゅう。はやい スイマーに なりたいの！"],
    [f, "わたしは まいにち すいえいの れんしゅう。スイマーに なりたいの。", "わたしは まいにち すいえいの れんしゅう。はやい スイマーに なりたいの！"],
  ]),
  // 7. L167: リコが「トーストと たまご」（L408 から リコは たまごが たべられない）
  ...[W(6)].flatMap((f) => [
    [f, "I eat toast and eggs. I drink milk.", "I eat toast and fruit. I drink milk."],
    [f, "トーストと たまご。ぎゅうにゅうを のむ", "トーストと くだもの。ぎゅうにゅうを のむ"],
  ]),
  // 7. L210: リコの すきな きょうかが りか（L194 では おんがく・ピアノ）
  ...[W(7)].flatMap((f) => [
    [f, "My favorite subject is science. I have science on Thursday.", "My favorite subject is music. I have music on Thursday."],
    [f, "いちばん すきな きょうかは りか。もくようびに あるよ。", "いちばん すきな きょうかは おんがく。もくようびに あるよ。"],
  ]),
  // 8. L382: ハルの すきな たべものが カレー（L242・L245 は ラーメン。カレーは リコ）
  ...[W(13)].flatMap((f) => [
    [f, "Really? Me too! My favorite food is curry. What about you, Kiko?", "Really? Me too! My favorite food is ramen. What about you, Kiko?"],
    [f, "ぼくの すきな たべものは カレー。キコは？", "ぼくの すきな たべものは ラーメン。キコは？"],
    [f, "ぼくも！ すきな たべものは カレー。キコは？", "ぼくも！ すきな たべものは ラーメン。キコは？"],
  ]),
];

/** クイズの 黒板 ＝ A と B（ループ 162 の つづき）。L401〜 で 黒板に 選択肢が 2つとも ない もの */
const norm = (s) => String(s).toLowerCase().replace(/[“”"'’.,!?;:―\-()（）]/g, " ").replace(/\s+/g, " ").trim();
export function quizBoardFix(seg) {
  if (seg.kind !== "check" || !/quiz/i.test(seg.say)) return null;
  const items = seg.slide?.items ?? [];
  if (!items.length || items.some((it) => /～|___/.test(it) || /^[-/]/.test(it))) return null;
  const ch = quizChoices(seg.say);
  if (!ch) return null;
  const nch = ch.map(norm);
  const shown = nch.filter((c) => items.some((it) => norm(it).includes(c) || (c.length > 3 && norm(it).length > 3 && c.includes(norm(it)))));
  if (shown.length >= 2) return null;
  // つづり・1もじの 問題（S T U D Y E D・the W）は そのまま
  if (ch.some((c) => /Or spelling|^the [A-Z]\b|^[A-Z]( [A-Z])+\b/.test(c))) return null;
  const clean = ch.map((c) => c.replace(/\s+(Which answer fits\?|Press your buzzer!).*$/, "").replace(/\.\s+Remember,.*$/, "").trim());
  return clean.map((c) => (/^[a-z]/.test(c) ? c.replace(/\.$/, "") : c));
}

/** 黒板を かえない（L763 は 「,」「…」の きごう・L994 は ゲートが 2つとも 出て いる）・手で かえる（L1044・L1134・L1156） */
export const BOARD_SKIP = new Set([763, 994, 1044, 1134, 1156]);
/** よみかた・アクセントの クイズは 数や ことばを のこして その あとに A と B（1600・7:15・summary など） */
export const BOARD_KEEP_FIRST = new Set([871, 895, 906, 907, 909, 920, 930, 946, 991, 1011, 1018, 1020, 1056, 1179]);

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 1. A と B が うまく とれない 3 こ
  [1044, "teacher.segments.18.slide.items", null, ["more plastic", "less plastic"]],
  [1134, "teacher.segments.18.slide.items", null, ["the exact words someone said", "the big title at the top"]],
  //    L1156 は クイズの なかで こたえ（Take what you need…）を いって しまって いた
  ...["say", "subtitleEn"].map((k) => [1156, `teacher.segments.17.${k}`, "A, yes. B, no. Take what you need, and leave some for others. Think!", "A, yes. B, no. Think!"]),
  [1156, "teacher.segments.17.subtitleJa", "B、ううん。ひつような ぶんだけ とって、ほかの 人の ぶんも のこす。かんがえて！", "B、ううん。かんがえて！"],
  [1156, "teacher.segments.17.slide.items", null, ["yes", "no"]],
  // ループ 176 で「It's B, no! It's not fair.」を たした（scripts/loop176-content.mjs）
  ...["say", "subtitleEn"].map((k) => [1156, `teacher.segments.18.${k}`, null, "It's B, no! It's not fair. Take what you need, and leave some for others. Sharing is only fair when everyone gets some. Excellent thinking!"]),
  [1156, "teacher.segments.18.subtitleJa", null, "こたえは B、ううん！ フェアじゃ ないね。ひつような ぶんだけ とって、ほかの 人の ぶんも のこす。みんなに いきわたって こそ、フェアな わけあい。すばらしい かんがえ！"],
  // 2. こたえの 黒板に こたえが ない
  [736, "teacher.segments.18.slide.items", null, ["It has keys, but it can't open a door.", "a piano", "a cat"]],
  [736, "teacher.segments.19.slide.items", null, ["A piano!"]],
  [992, "teacher.segments.19.slide.items", null, ["Fifteen. Strong at the end."]],
  [1024, "teacher.segments.18.slide.items", null, ["most students", "only a few"]],
  [1024, "teacher.segments.19.slide.items", null, ["Most students!", "Seventeen is much more than half."]],
  [576, "teacher.segments.20.slide.items", null, ["An adult lights the candle, because fire is hot."]],
  [423, "teacher.segments.19.slide.items", null, ["Haru is a boy, so he's running."]],
  ...["say", "subtitleEn"].map((k) => [1117, `teacher.segments.20.${k}`, "It's A! Being nervous is normal.", "It's A! One mistake doesn't stop the music. And being nervous is normal."]),
  [1117, "teacher.segments.20.subtitleJa", "こたえは A！ きんちょう するのは", "こたえは A！ まちがいが 1つ あっても 音楽は とまらない。それに、きんちょう するのは"],
  [1117, "teacher.segments.20.slide.items", null, ["One mistake doesn't stop the music.", "Being nervous is normal."]],
  ...["say", "subtitleEn"].map((k) => [932, `teacher.segments.19.${k}`, "It's A! No clouds, so", "It's A! The dry air doesn't keep the heat in. No clouds, so"]),
  [932, "teacher.segments.19.subtitleJa", "こたえは A！ くもが ないから", "こたえは A！ かわいた くうきは あつさを とじこめて おけない。くもが ないから"],
  [932, "teacher.segments.19.slide.items", null, ["The dry air doesn't keep the heat in."]],
  ...["say", "subtitleEn"].map((k) => [981, `teacher.segments.19.${k}`, "It's A! Heavy jobs", "It's A! Let's lift it together. Heavy jobs"]),
  [981, "teacher.segments.19.subtitleJa", "こたえは A！ おもい しごとも", "こたえは A！「いっしょに もちあげよう。」 おもい しごとも"],
  [981, "teacher.segments.19.slide.items", null, ["Let's lift it together."]],
  // 3. Your turn の 黒板 ＝ 先生が いう れいぶん
  [423, "teacher.segments.17.slide.items", null, ["Look! He's jumping.", "Look! She's dancing."]],
  [818, "teacher.segments.17.slide.items", null, ["I think spring is the best!"]],
  [932, "teacher.segments.17.slide.items", null, ["It's very busy in the morning, but quiet at night."]],
  [981, "teacher.segments.17.slide.items", null, ["How can we help? We can wash the cups."]],
  [1149, "teacher.segments.16.slide.items", null, ["It seems that many friends like soccer."]],
  // 4. L1024: 「金曜日だけ」は エマ先生の ことば（かいわ line5）なのに キコの ことばに きこえる
  ...["say", "subtitleEn"].map((k) => [1024, `teacher.segments.7.${k}`, "might feel left out. What if we choose seats only on Fridays?", "might feel left out. I say, That's a kind point. What if we choose our seats only on Fridays?"]),
  [1024, "teacher.segments.7.subtitleJa", "いるかも。」 金曜日だけ せきを えらぶのは どう？", "いるかも。」 わたし「やさしい 見かたね。金曜日だけ せきを えらべる ことに したら どう？」"],
  [1024, "teacher.segments.7.slide.items", null, ["I partly agree, but some people might feel left out.", "That's a kind point. What if we choose our seats only on Fridays?"]],
  // 9. L312: キコの ゆめ（en は かいわと 先生 だけ。expressions の れいと 子の こたえ「writer」は のこす）
  [312, "conversation.lines.4.en", null, "I want to be a singer because I love music."],
  ...["say", "subtitleEn"].map((k) => [312, `teacher.segments.7.${k}`, "Kiko says, I want to be a writer because I like stories.", "Kiko says, I want to be a singer because I love music."]),
  [312, "teacher.segments.7.slide.items", null, ["I want to be a singer because I love music.", "Wonderful reasons, everyone!"]],
  // 6. L188: キコの たんじょうびが 7がつ みっか（L187・L190・L209 は 12がつ ようか）
  [188, "conversation.lines.0.en", "July 3rd.", "December 8th."],
  [188, "conversation.lines.0.ja", "7がつ みっか。", "12がつ ようか。"],
  [188, "conversation.lines.1.en", "July 3rd?", "December 8th?"],
  [188, "conversation.lines.1.ja", "7がつ みっか？", "12がつ ようか？"],
  ...["say", "subtitleEn"].map((k) => [188, `teacher.segments.6.${k}`, "My birthday is July 3rd. Haru says, July 3rd?", "My birthday is December 8th. Haru says, December 8th?"]),
  [188, "teacher.segments.6.say", "5がつは 7がつより さき だね。", "5がつは 12がつより さき だね。"],
  [188, "teacher.segments.6.subtitleJa", "7がつ みっか。」 ハルくん「7がつ みっか？", "12がつ ようか。」 ハルくん「12がつ ようか？"],
  [188, "teacher.segments.6.subtitleJa", "5がつは 7がつより さき だね。", "5がつは 12がつより さき だね。"],
  [188, "teacher.segments.6.slide.items", null, ["My birthday is December 8th.", "December 8th? My birthday is May 5th. I'm first!"]],
  // 10. L196: キコが「およげない」（L116・L120・L313 は およげる）→ およげないのは ビリモ（L700・ロールプレイ と おなじ）
  [196, "conversation.lines.0.en", "Can you swim, Kiko?", "Can you swim, Birimo?"],
  [196, "conversation.lines.0.ja", "キコ、およげる？", "ビリモ、およげる？"],
  [196, "conversation.lines.1.speaker", "Kiko", "Birimo"],
  [196, "conversation.lines.4.speaker", "Birimo", "Kiko"],
  [196, "conversation.lines.4.en", null, "I can swim, too! Splash!"],
  [196, "conversation.lines.4.ja", null, "わたしも およげるよ！ バシャッ！"],
  ...["say", "subtitleEn"].map((k) => [196, `teacher.segments.6.${k}`, "Riko asks, Can you swim, Kiko? Kiko says,", "Riko asks, Can you swim, Birimo? Birimo says,"]),
  [196, "teacher.segments.6.say", "キコちゃんは できる ことを いったね。", "ビリモは できる ことを いったね。"],
  [196, "teacher.segments.6.subtitleJa", null, "リコちゃん「ビリモ、およげる？」 ビリモ「ううん、およげない。でも ボートは こげる！」 いいね！ ビリモは できる ことを いったね。"],
  [196, "teacher.segments.6.slide.items", null, ["Can you swim, Birimo?", "No, I can't. But I can row a boat!"]],
  ...["say", "subtitleEn"].map((k) => [196, `teacher.segments.7.${k}`, "And Birimo says, I can float! Look!", "And Kiko says, I can swim, too! Splash!"]),
  [196, "teacher.segments.7.say", "ビリモは ぷかぷか。", "キコちゃんも およげるね。"],
  [196, "teacher.segments.7.subtitleJa", null, "ハルくん「リコは およげる？」 リコちゃん「うん、およげる。はやく およげるよ！」 そして キコちゃん「わたしも およげるよ！ バシャッ！」 キコちゃんも およげるね。"],
  [196, "teacher.segments.7.slide.items", null, ["Can you swim, Riko?", "Yes, I can. I can swim fast!", "I can swim, too! Splash!"]],
  ...["say", "subtitleEn"].map((k) => [196, `teacher.segments.18.${k}`, "Kiko can't swim, but she can row a boat. What does Kiko say?", "Birimo can't swim, but he can row a boat. What does Birimo say?"]),
  [196, "teacher.segments.18.subtitleJa", "キコちゃんは およげないけど、ボートは こげる。キコちゃんは なんて いう？", "ビリモは およげないけど、ボートは こげる。ビリモは なんて いう？"],
  // 10. L353: ハルが「ふゆが すき」（L56・L821 は なつ）→ ふゆが すきなのは キコ（L56・L59・L823）
  [353, "conversation.lines.0.en", "Why do you like winter, Haru?", "Why do you like winter, Kiko?"],
  [353, "conversation.lines.0.ja", "ハル、どうして", "キコ、どうして"],
  [353, "conversation.lines.1.speaker", "Haru", "Kiko"],
  [353, "conversation.lines.2.speaker", "Kiko", "Haru"],
  ...["say", "subtitleEn"].map((k) => [353, `teacher.segments.6.${k}`, "Riko asks, Why do you like winter, Haru? Haru grins. Because I can ski and play in the snow! Then Kiko asks,", "Riko asks, Why do you like winter, Kiko? Kiko grins. Because I can ski and play in the snow! Then Haru asks,"]),
  [353, "teacher.segments.6.subtitleJa", null, "リコちゃん「キコ、どうして ふゆが すきなの？」 キコちゃんは にっこり。「スキーが できるし、ゆきで あそべるから！」 つぎに ハルくん「リコは どうやって がっこうへ いくの？」 リコちゃん「ともだちと あるいて いくよ。」"],
  [353, "teacher.segments.6.slide.items", null, ["Why do you like winter, Kiko?", "Because I can ski and play in the snow!", "How do you go to school, Riko?", "I walk with my friends."]],
];

/** 図書館（手で ととのえた JSON なので 文字の おきかえ）[file, from, to] */
export const LIBRAW = [
  // 7. s1-16: リコの たんじょうびが 7がつ（レッスンでは 6がつ ふつか）
  [LIB(1), "Riko's birthday is in July.\", \"ja\": \"リコの たんじょうびは 7がつです。", "Riko's birthday is in June.\", \"ja\": \"リコの たんじょうびは 6がつです。"],
  // 5. s1-20「My Dream」: ゆめが ワールド 11（L311〜330）と ぜんぶ ちがう（ハル サッカー・リコ せんせい・キコ かしゅ・ビリモ パンや）
  [LIB(1), "I want to be a pilot. I want to fly around the world.", "I want to be a soccer player. I want to score lots of goals."],
  [LIB(1), "ハル「パイロットに なりたい。せかいじゅうを とびたいんだ。」", "ハル「サッカーせんしゅに なりたい。ゴールを たくさん きめたいんだ。」"],
  [LIB(1), "I want to be a vet. I love animals.", "I want to be a teacher. I want to teach children."],
  [LIB(1), "リコ「じゅういに なりたい。どうぶつが だいすきなの。」", "リコ「せんせいに なりたい。こどもたちに おしえたいの。」"],
  [LIB(1), "I want to be a writer. I like making stories.", "I want to be a singer. I love music."],
  [LIB(1), "キコ「さっかに なりたい。おはなしを つくるのが すきなの。」", "キコ「かしゅに なりたい。おんがくが だいすきなの。」"],
  [LIB(1), "I want to be... a teacher like Ms. Emma!", "I want to be... a baker!"],
  [LIB(1), "「ぼくは……エマせんせいみたいな せんせいに なりたい！」", "「ぼくは……パンやさんに なりたい！」"],
  [LIB(1), "Because English is fun! I want to share it!", "Because I love bread! I want to share it!"],
  [LIB(1), "「えいごは たのしいから！ みんなに つたえたいんだ！」", "「パンが だいすきだから！ みんなに わけたいんだ！」"],
  [LIB(1), '{ "en": "pilot", "ja": "パイロット" },', '{ "en": "soccer player", "ja": "サッカーせんしゅ" },'],
  [LIB(1), '{ "en": "vet", "ja": "じゅうい" },', '{ "en": "singer", "ja": "かしゅ" },'],
  [LIB(1), '"choices": ["a vet", "a pilot", "a writer"], "answer": 1', '"choices": ["a singer", "a soccer player", "a baker"], "answer": 1'],
  [LIB(1), '"q": "Why does Riko want to be a vet?", "qJa": "リコは どうして じゅういに なりたい？", "choices": ["She loves animals.", "She likes flying.", "She likes stories."]', '"q": "Why does Riko want to be a teacher?", "qJa": "リコは どうして せんせいに なりたい？", "choices": ["She wants to teach children.", "She likes flying.", "She loves bread."]'],
  [LIB(1), '"choices": ["a pilot", "a writer", "a teacher"], "answer": 2', '"choices": ["a soccer player", "a singer", "a baker"], "answer": 2'],
  // 9. s4-08: 「キコは ずっと かがくしゃに なりたかった」（キコの ゆめは かしゅ → おんがくの せんせい）
  [LIB(4), "Kiko has always wanted to become a scientist.\", \"ja\": \"キコは ずっと かがくしゃに なりたいと おもって きました。", "Kiko wonders what it is like to be a scientist.\", \"ja\": \"キコは かがくしゃって どんな しごとかな、と おもって います。"],
];

function main() {
  let changed = 0;
  const raws = new Map();
  const readRaw = (f) => {
    if (!raws.has(f)) raws.set(f, { s: readFileSync(f, "utf8"), changed: false });
    return raws.get(f);
  };
  for (const [f, from, to] of [...RAW, ...LIBRAW]) {
    const r = readRaw(f);
    const { s, n } = safeReplaceAll(r.s, from, to);
    if (!n) continue;
    r.s = s;
    r.changed = true;
    changed += n;
    console.log(`${f}: ${from.slice(0, 50)} ×${n}`);
  }
  if (!DRY) for (const [f, r] of raws) if (r.changed) writeFileSync(f, r.s);

  const files = new Map();
  function load(f) {
    if (!files.has(f)) {
      const raw = raws.get(f)?.changed ? raws.get(f).s : readFileSync(f, "utf8");
      files.set(f, { crlf: raw.includes("\r\n"), json: JSON.parse(raw), changed: false });
    }
    return files.get(f);
  }
  for (let w = 14; w <= 40; w++) {
    const file = load(W(w));
    for (const lesson of file.json.lessons) {
      if (lesson.lessonNo < 401 || BOARD_SKIP.has(lesson.lessonNo)) continue;
      lesson.teacher.segments.forEach((seg, i) => {
        let fix = quizBoardFix(seg);
        if (!fix) return;
        if (BOARD_KEEP_FIRST.has(lesson.lessonNo)) fix = [seg.slide.items[0], ...fix];
        if (LIST) console.log(`L${lesson.lessonNo} s${i} ${JSON.stringify(seg.slide.items)} → ${JSON.stringify(fix)}`);
        seg.slide.items = fix;
        file.changed = true;
        changed++;
      });
    }
  }
  for (const [n, path, from, to] of OPS) {
    const file = load(W(Math.ceil(n / 30)));
    const lesson = file.json.lessons.find((l) => l.lessonNo === n);
    if (!lesson) throw new Error(`L${n} not found`);
    const keys = path.split(".");
    let parent = lesson;
    for (const k of keys.slice(0, -1)) parent = parent?.[k];
    const last = keys.at(-1);
    const cur = parent?.[last];
    if (cur === undefined) throw new Error(`L${n} ${path}: not found`);
    if (from === null) {
      if (JSON.stringify(cur) === JSON.stringify(to)) continue;
      parent[last] = to;
    } else {
      if (typeof cur !== "string") throw new Error(`L${n} ${path}: not a string`);
      if (cur.includes(to) || (cur === to)) continue;
      if (!cur.includes(from)) throw new Error(`L${n} ${path}: "${from}" が ない: ${cur}`);
      parent[last] = cur.replace(from, to);
    }
    file.changed = true;
    changed++;
    if (!LIST) console.log(`L${n} ${path}`);
  }
  if (!DRY) for (const [f, file] of files) {
    if (!file.changed) continue;
    let s = JSON.stringify(file.json, null, 2) + "\n";
    if (file.crlf) s = s.replace(/\n/g, "\r\n");
    writeFileSync(f, s);
  }
  console.log(`${DRY ? "dry: " : ""}${changed} かえた`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
