/**
 * run19 P3・P4: ワールド 1〜40（L1〜1200）の ことば（vocab）・うごき（TPR）の 絵文字を 1つずつ みなおした 結果を データに 入れる。
 *
 *   npx tsx scripts/run19-emoji.ts          … content/curriculum/worlds/world-01〜40.json を かきかえ、docs/run19/emoji/world-NN.md を 書く
 *   npx tsx scripts/run19-emoji.ts --check  … かきかえが もう 入って いるかだけ みる（入って いなければ exit 1）
 *
 * 分類（QA の P4 と おなじ）:
 *   WRONG     … ちがう ものの 絵（🙌 = ばんざい なのに hi・🧴 = ローション なのに のり）
 *   AMBIGUOUS … まぎらわしい（おなじ レッスンや となりの ことばと にて いる・なにを さすか わかりにくい）
 *   ABSTRACT  … 絵に できない ことば → abstract: true（絵を えらぶ 問題に 出さない。絵文字は カードの ヒントと して のこす）
 *   NEW       … Unicode 14 いこう（ふるい スマホで □）
 *   DUP       … おなじ レッスンで ほかの ことば・うごきと おなじ 絵
 *   TEXT      … 絵文字で なく ただの 文字（"11"）
 *   FLAG      … 国旗（Windows で「GB」の 文字に なる）
 *   CONSIST   … おなじ ことばが ほかの レッスンと ちがう 絵だった ので そろえた
 *
 * 絵に できる ものが ない 道具（のり・けしゴム・ホッチキス・えんぴつけずり）は 🔊（音で おぼえる）に して abstract。
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { FIXES_W06_10, SLIDE_REPLACE_W06_10 } from "./run19-emoji-w06-10";
import { FIXES_W11_15, SLIDE_REPLACE_W11_15 } from "./run19-emoji-w11-15";
import { FIXES_W16_20, SLIDE_REPLACE_W16_20 } from "./run19-emoji-w16-20";
import { FIXES_W21_25, SLIDE_REPLACE_W21_25 } from "./run19-emoji-w21-25";
import { FIXES_W26_30, SLIDE_REPLACE_W26_30 } from "./run19-emoji-w26-30";
import { FIXES_W31_35, SLIDE_REPLACE_W31_35 } from "./run19-emoji-w31-35";
import { FIXES_W36_40, SLIDE_REPLACE_W36_40 } from "./run19-emoji-w36-40";

type Cat = "WRONG" | "AMBIGUOUS" | "ABSTRACT" | "NEW" | "DUP" | "TEXT" | "FLAG" | "CONSIST";
/** [レッスン, V=ことば / T=うごき, 英語, あたらしい 絵文字（null = かえない）, abstract にするか, 分類, メモ] */
type Fix = [number, "V" | "T", string, string | null, boolean, Cat[], string];

const A = true;
const _ = false;

export const FIXES: Fix[] = [
  // ---------------- ワールド 1（L1〜30） ----------------
  [1, "V", "hi", "🙋", A, ["WRONG", "ABSTRACT"], "🙌 は ばんざい。hello と おなじ あいさつで 絵では 区別できない"],
  [1, "V", "name", "🏷️", A, ["WRONG", "ABSTRACT"], "📛 は 日本の 名札（チューリップ形）で 炎に 見える。なまえは 絵に できない"],
  [1, "T", "Come here!", "👈", _, ["NEW"], "🫴（Unicode 14）→ こっちを さす 手"],
  [2, "V", "bye-bye", "👋", A, ["AMBIGUOUS", "ABSTRACT"], "🙋 は「てを あげる」。goodbye と おなじ いみ"],
  [2, "V", "goodbye", null, A, ["ABSTRACT"], "👋 は hello と おなじ 絵。さようならは 絵では hello と 区別できない"],
  [2, "V", "see you", "👋", A, ["WRONG", "ABSTRACT"], "😊 は えがお"],
  [2, "V", "tomorrow", null, A, ["ABSTRACT"], "あしたは 絵に できない（📅 は カードの ヒント）"],
  [3, "V", "good morning", "🌅", _, ["AMBIGUOUS"], "☀️ は sunny（はれ）と おなじ 絵 → あさひ"],
  [4, "T", "Stretch.", "🙌", _, ["WRONG"], "🙆 は 日本の「まる（OK）」の ポーズ → りょうてを うえに"],
  [5, "V", "goodbye", "👋", A, ["CONSIST", "ABSTRACT"], "🚶（あるく）→ L2 と おなじ"],
  [5, "V", "fine", "👍", _, ["AMBIGUOUS"], "🙂 と happy 😊 が ほぼ おなじ かお → げんき 👍"],
  [3, "V", "fine", "👍", _, ["CONSIST"], "L5 と そろえた（great 😄 と 区別）"],
  [7, "V", "pink", "💗", _, ["NEW"], "🩷（Unicode 15）→ ピンクの ハート（L79 と おなじ）"],
  [9, "T", "Hide!", "🌳", _, ["NEW", "DUP"], "🫣（Unicode 14）。🙈 は Cover your eyes で つかって いる → きの うしろ"],
  [10, "V", "please", null, A, ["ABSTRACT"], "おねがいしますは 絵に できない"],
  [14, "V", "sorry", null, A, ["ABSTRACT"], "ごめんねは 絵に できない（🙇 は おじぎ）"],
  [15, "V", "my turn", null, A, ["ABSTRACT"], "わたしの ばんは 絵に できない"],
  [23, "T", "Smile!", "😁", _, ["AMBIGUOUS"], "📸 は カメラ"],
  [26, "V", "square", "🟦", _, ["AMBIGUOUS"], "🔲 は ボタンの 記号 → しかく（L97 と おなじ）"],
  [29, "V", "please", null, A, ["ABSTRACT"], "おねがいしますは 絵に できない"],
  [29, "V", "thank you", null, A, ["ABSTRACT"], "ありがとうは 絵に できない（💖 は ヒント）"],
  [29, "V", "you're welcome", null, A, ["ABSTRACT"], "どういたしましては 絵に できない"],
  [29, "T", "High five!", "✋", _, ["WRONG"], "🙌 は ばんざい → ひらいた 手（L130 と おなじ）"],
  [30, "V", "like", null, A, ["ABSTRACT"], "すきは 絵に できない"],
  [30, "V", "can", null, A, ["ABSTRACT"], "できるは 絵に できない"],
  [30, "T", "Look! Stop! Come here! Go!", "👀", _, ["WRONG"], "⚡ は かみなり"],
  [30, "T", "Touch your head. Touch your toes.", "🦶", _, ["WRONG"], "🔥 は ひ"],
  [30, "T", "Stand up! Sit down! Jump!", "🧍", _, ["WRONG"], "💨 は けむり"],

  // ---------------- ワールド 2（L31〜60） ----------------
  [32, "V", "class", null, A, ["AMBIGUOUS", "ABSTRACT"], "🏫 は school（がっこう）"],
  [32, "V", "together", "👫", A, ["NEW", "ABSTRACT"], "🫶（Unicode 14）。いっしょには 絵に できない"],
  [35, "V", "like", null, A, ["ABSTRACT"], "すきは 絵に できない"],
  [35, "V", "favorite", null, A, ["ABSTRACT"], "いちばん すきは 絵に できない（⭐ は star）"],
  [38, "V", "vanilla", null, A, ["AMBIGUOUS", "ABSTRACT"], "🍦 は ソフトクリーム。あじは 絵に できない"],
  [38, "V", "cone", "🍦", A, ["WRONG", "ABSTRACT"], "🧇 は ワッフル。コーンだけの 絵文字は ない（ice cream 🍨 と まぎらわしい）"],
  [39, "T", "Rub your tummy.", "😋", _, ["WRONG"], "🤤 は よだれ"],
  [40, "V", "want", null, A, ["ABSTRACT"], "ほしいは 絵に できない"],
  [41, "V", "wing", "🪶", A, ["NEW", "ABSTRACT"], "🪽（Unicode 15）。はねだけの 絵文字は ない（🪶 は ヒント）"],
  [41, "T", "Flap your wings.", "🦅", _, ["NEW"], "🪽（Unicode 15）→ はねを ひろげた とり"],
  [43, "V", "small", null, A, ["ABSTRACT"], "ちいさいは 絵に できない（くらべる ことば）"],
  [45, "V", "quiz", null, A, ["ABSTRACT"], "クイズは 絵に できない"],
  [46, "V", "room", null, A, ["AMBIGUOUS", "ABSTRACT"], "🚪 は door（ドア・L48）"],
  [48, "V", "shelf", "📚", A, ["WRONG", "ABSTRACT"], "🗄️ は ファイル キャビネット。たなの 絵文字は ない"],
  [48, "V", "under", null, A, ["ABSTRACT"], "したは 絵に できない（いちの ことば）"],
  [49, "V", "mess", null, A, ["ABSTRACT"], "ちらかった ようすは 絵に できない（🌪️ は たつまき）"],
  [50, "V", "where", null, A, ["ABSTRACT"], "どこは 絵に できない"],
  [50, "V", "on", "⬆️", A, ["WRONG", "ABSTRACT"], "🔝 は「TOP」の 記号"],
  [50, "V", "in", null, A, ["ABSTRACT"], "なかには 絵に できない"],
  [50, "T", "Look on the table.", "🍽️", _, ["WRONG"], "🔝 は「TOP」の 記号 → テーブル"],
  [52, "T", "Ring the bell.", "🔔", _, ["AMBIGUOUS"], "🛎️ は ホテルの よびりん"],
  [53, "V", "wait", null, A, ["ABSTRACT"], "まつは 絵に できない"],
  [55, "V", "go", null, A, ["ABSTRACT"], "いくは 絵に できない"],
  [56, "V", "season", null, A, ["ABSTRACT"], "きせつは 絵に できない"],
  [60, "V", "like", null, A, ["ABSTRACT"], "すきは 絵に できない"],
  [60, "V", "want", null, A, ["ABSTRACT"], "ほしいは 絵に できない"],
  [60, "V", "where", null, A, ["ABSTRACT"], "どこは 絵に できない"],
  [60, "V", "season", null, A, ["ABSTRACT"], "きせつは 絵に できない"],
  [60, "T", "Look! Stop! Come here! Go!", "👀", _, ["WRONG"], "⚡ は かみなり"],
  [60, "T", "Flap your wings. Swim like a fish.", "🐦", _, ["WRONG"], "🔥 は ひ"],
  [60, "T", "Look under the table. Look in the box.", "📦", _, ["WRONG"], "💨 は けむり"],

  // ---------------- ワールド 3（L61〜90） ----------------
  [61, "V", "country", null, A, ["AMBIGUOUS", "ABSTRACT"], "🗺️ は 世界地図（world と まぎらわしい）"],
  [62, "V", "name", "🏷️", A, ["WRONG", "ABSTRACT"], "📛 は 日本の 名札（炎に 見える）"],
  [62, "V", "you", null, A, ["ABSTRACT"], "あなたは 絵に できない"],
  [62, "V", "and", null, A, ["ABSTRACT"], "と・そしては 絵に できない"],
  [63, "V", "card", "📇", _, ["NEW"], "🪪（Unicode 14）→ カード"],
  [64, "V", "together", null, A, ["ABSTRACT"], "いっしょには 絵に できない"],
  [65, "V", "name", "🏷️", A, ["WRONG", "ABSTRACT"], "📛 は 日本の 名札（炎に 見える）"],
  [66, "V", "today", null, A, ["ABSTRACT"], "きょうは 絵に できない"],
  [67, "V", "break", null, A, ["ABSTRACT"], "ひとやすみは 絵に できない（☕ は のみもの）"],
  [67, "T", "Stretch your arms.", "🙌", _, ["WRONG"], "🙆 は「まる（OK）」の ポーズ"],
  [68, "V", "hungry", "🍽️", _, ["CONSIST", "AMBIGUOUS"], "😋 は yummy（おいしい）→ L4 と おなじ"],
  [68, "T", "Shake your head.", "↔️", _, ["WRONG"], "🙅 は「だめ」の ポーズ → よこに ふる"],
  [69, "T", "Rub your hands.", "🤲", _, ["WRONG"], "🙌 は ばんざい"],
  [71, "V", "eleven", "1️⃣1️⃣", _, ["TEXT"], "ただの 文字 11 → キーキャップ（L8〜9 と おなじ）"],
  [71, "V", "twelve", "1️⃣2️⃣", _, ["TEXT"], "ただの 文字 12"],
  [71, "V", "thirteen", "1️⃣3️⃣", _, ["TEXT"], "ただの 文字 13"],
  [71, "V", "fourteen", "1️⃣4️⃣", _, ["TEXT"], "ただの 文字 14"],
  [71, "V", "fifteen", "1️⃣5️⃣", _, ["TEXT"], "ただの 文字 15"],
  [71, "T", "Count with me.", "🧮", _, ["WRONG"], "🔢 は「数字 入力」の 記号 → そろばん"],
  [72, "V", "sixteen", "1️⃣6️⃣", _, ["TEXT"], "ただの 文字 16"],
  [72, "V", "seventeen", "1️⃣7️⃣", _, ["TEXT"], "ただの 文字 17"],
  [72, "V", "eighteen", "1️⃣8️⃣", _, ["TEXT"], "ただの 文字 18"],
  [72, "V", "nineteen", "1️⃣9️⃣", _, ["TEXT"], "ただの 文字 19"],
  [72, "V", "twenty", "2️⃣0️⃣", _, ["TEXT"], "ただの 文字 20"],
  [72, "T", "Spin around.", "🔄", _, ["WRONG"], "🌀 は たいふう"],
  [72, "T", "Count to twenty.", "🧮", _, ["WRONG"], "🔢 は「数字 入力」の 記号"],
  [73, "V", "number", null, A, ["ABSTRACT"], "かずは 絵に できない"],
  [73, "T", "Catch the ball.", "🤲", _, ["WRONG"], "🙌 は ばんざい"],
  [75, "V", "point", null, A, ["ABSTRACT"], "てんは 絵に できない（⭐ は star）"],
  [75, "V", "team", null, A, ["ABSTRACT"], "チームは 絵に できない（👫 は 2人）"],
  [75, "V", "turn", null, A, ["ABSTRACT"], "じゅんばんは 絵に できない"],
  [75, "T", "Count the pins.", "🧮", _, ["WRONG"], "🔢 は「数字 入力」の 記号"],
  [78, "V", "mix", null, A, ["ABSTRACT"], "まぜるは 絵に できない（🥣 は ボウル）"],
  [79, "T", "Count the colors.", "🧮", _, ["WRONG"], "🔢 は「数字 入力」の 記号"],
  [84, "V", "play", null, A, ["ABSTRACT"], "（スポーツを）するは 絵に できない（🤾 は ハンドボール）"],
  [85, "V", "survey", null, A, ["ABSTRACT"], "アンケートは 絵に できない（📋 は クリップボード）"],
  [86, "V", "card", "📇", _, ["NEW"], "🪪（Unicode 14）→ カード"],
  [86, "V", "favorite", null, A, ["ABSTRACT"], "いちばん すきは 絵に できない"],
  [86, "T", "Show your card.", "📇", _, ["NEW"], "🪪（Unicode 14）→ カード"],
  [87, "V", "feeling", null, A, ["ABSTRACT"], "きもちは 絵に できない"],
  [88, "V", "quiz", null, A, ["ABSTRACT"], "クイズは 絵に できない"],
  [88, "V", "guess", null, A, ["ABSTRACT"], "あてるは 絵に できない"],
  [88, "V", "wrong", "👎", A, ["WRONG", "ABSTRACT"], "🙅 は「だめ」の ポーズ。まちがいは 絵に できない（👎 は ヒント・L103 と おなじ。バツ印は つかわない）"],
  [90, "V", "like", null, A, ["ABSTRACT"], "すきは 絵に できない"],
  [90, "V", "presentation", null, A, ["ABSTRACT"], "はっぴょうは 絵に できない（🎤 は マイク）"],
  [90, "T", "Look! Stop! Come here! Go!", "👀", _, ["WRONG"], "⚡ は かみなり"],
  [90, "T", "Kick! Shoot! Swim!", "⚽", _, ["WRONG"], "💨 は けむり"],

  // ---------------- ワールド 4（L91〜120） ----------------
  [91, "V", "letter", null, A, ["AMBIGUOUS", "ABSTRACT"], "🔤 は alphabet の 🔠 と ほぼ おなじ。もじは 絵に できない"],
  [92, "V", "want", null, A, ["ABSTRACT"], "ほしいは 絵に できない"],
  [92, "V", "queen", "👑", _, ["AMBIGUOUS"], "👸 は おひめさま → おうかん"],
  [92, "T", "Spin around.", "🔄", _, ["WRONG"], "🌀 は たいふう"],
  [93, "V", "see", null, A, ["ABSTRACT"], "みるは 絵に できない（👀 は eyes）"],
  [93, "T", "Snap your fingers.", "🤌", _, ["NEW"], "🫰（Unicode 14）→ ゆびを あわせた 手"],
  [93, "T", "Look up.", "☝️", _, ["DUP"], "👀 は see と おなじ → うえを さす"],
  [94, "V", "make", null, A, ["ABSTRACT"], "つくるは 絵に できない（🛠️ は どうぐ）"],
  [94, "V", "line", null, A, ["ABSTRACT"], "せんは 絵に できない（📏 は ruler）"],
  [94, "T", "Make a Y with your arms.", "🙌", _, ["WRONG"], "🙆 は「まる（OK）」の ポーズ → りょうてを うえに（Y）"],
  [95, "V", "swap", null, A, ["ABSTRACT"], "こうかんするは 絵に できない"],
  [95, "V", "word", null, A, ["ABSTRACT"], "ことばは 絵に できない"],
  [95, "V", "collect", null, A, ["ABSTRACT"], "あつめるは 絵に できない（🧺 は かご）"],
  [97, "V", "sticker", "⭐", A, ["AMBIGUOUS", "ABSTRACT"], "✨ は きらきら。シールの 絵文字は ない（⭐ は ヒント）"],
  [97, "T", "Count the stars.", "🧮", _, ["WRONG"], "🔢 は「数字 入力」の 記号"],
  [98, "V", "glue", "🔊", A, ["WRONG", "ABSTRACT"], "🧴 は ローション。のりの 絵文字は ない → 音で おぼえる"],
  [98, "T", "Glue it on.", "👇", _, ["WRONG"], "🧴 は ローション → おさえる 手"],
  [99, "V", "for you", null, A, ["ABSTRACT"], "あなたには 絵に できない"],
  [100, "V", "thank you", null, A, ["ABSTRACT"], "ありがとうは 絵に できない"],
  [100, "V", "friend", "🧑‍🤝‍🧑", _, ["CONSIST"], "🧒（こども）→ ほかの レッスンと おなじ"],
  [100, "V", "school nurse", "🧑‍⚕️", _, ["CONSIST"], "🩺（ちょうしんき）→ L70 nurse と おなじ"],
  [101, "V", "quiz", null, A, ["ABSTRACT"], "クイズは 絵に できない"],
  [101, "V", "guess", null, A, ["ABSTRACT"], "あてるは 絵に できない"],
  [102, "V", "hint", null, A, ["ABSTRACT"], "ヒントは 絵に できない（💡 は でんき）"],
  [102, "V", "round", null, A, ["ABSTRACT"], "まるいは 絵に できない"],
  [102, "V", "answer", null, A, ["ABSTRACT"], "こたえは 絵に できない"],
  [102, "T", "Raise your hand.", "🙋", _, ["CONSIST"], "✋ → ほかの レッスンと おなじ"],
  [103, "V", "right", null, A, ["ABSTRACT"], "せいかいは 絵に できない（⭕ は ヒント）"],
  [103, "V", "wrong", null, A, ["ABSTRACT"], "まちがいは 絵に できない（👎 は ヒント）"],
  [88, "V", "right", null, A, ["ABSTRACT"], "せいかいは 絵に できない（⭕ は ヒント）"],
  [103, "T", "Grab the ball.", "✊", _, ["NEW"], "🫳（Unicode 14）→ にぎる 手"],
  [103, "T", "Shake your head.", "↔️", _, ["WRONG"], "🙅 は「だめ」の ポーズ"],
  [105, "V", "team", null, A, ["ABSTRACT"], "チームは 絵に できない"],
  [105, "V", "point", null, A, ["ABSTRACT"], "てんは 絵に できない（💯 は ヒント）"],
  [106, "V", "who", null, A, ["ABSTRACT"], "だれは 絵に できない"],
  [106, "T", "Twist your body.", "🔄", _, ["WRONG"], "🌪️ は たつまき"],
  [108, "V", "wing", "🪶", A, ["NEW", "ABSTRACT"], "🪽（Unicode 15）。はねだけの 絵文字は ない"],
  [108, "T", "Flap your wings.", "🦅", _, ["NEW"], "🪽（Unicode 15）→ はねを ひろげた とり"],
  [109, "V", "story", null, A, ["ABSTRACT"], "おはなしは 絵に できない（📚 は ほん）"],
  [110, "V", "play", null, A, ["ABSTRACT"], "げきは 絵に できない（🎬 は かちんこ）"],
  [110, "V", "stage", null, A, ["AMBIGUOUS", "ABSTRACT"], "🎤 は マイク。ステージの 絵文字は ない"],
  [111, "V", "long", null, A, ["ABSTRACT"], "ながいは 絵に できない（くらべる ことば）"],
  [111, "V", "short", null, A, ["ABSTRACT"], "みじかいは 絵に できない"],
  [111, "T", "Stretch your arms.", "🙌", _, ["WRONG"], "🙆 は「まる（OK）」の ポーズ"],
  [112, "V", "small", null, A, ["ABSTRACT"], "ちいさいは 絵に できない（🐜 は ant）"],
  [112, "V", "big", null, A, ["ABSTRACT"], "おおきいは 絵に できない（⛰️ は やま）"],
  [112, "V", "gray", "🔘", _, ["NEW"], "🩶（Unicode 15）→ はいいろの まる"],
  [113, "V", "fast", null, A, ["ABSTRACT"], "はやいは 絵に できない"],
  [113, "V", "slow", null, A, ["ABSTRACT"], "ゆっくりは 絵に できない（🐌 は snail）"],
  [113, "V", "strong", null, A, ["ABSTRACT"], "つよいは 絵に できない"],
  [114, "V", "riddle", null, A, ["ABSTRACT"], "なぞなぞは 絵に できない"],
  [114, "V", "green", "🟢", _, ["CONSIST"], "💚 → ほかの いろと おなじ まる"],
  [115, "V", "guide", null, A, ["ABSTRACT"], "ガイドは 絵に できない（🧭 は コンパス）"],
  [116, "V", "sunset", "🌇", _, ["WRONG"], "🌅 は あさひ（sunrise）"],
  [117, "T", "Show it to your friend.", "🤲", _, ["WRONG"], "🙌 は ばんざい"],
  [118, "V", "practice", null, A, ["ABSTRACT"], "れんしゅうは 絵に できない"],
  [118, "V", "voice", null, A, ["ABSTRACT"], "こえは 絵に できない"],
  [118, "V", "loud", null, A, ["ABSTRACT"], "おおきい こえは 絵に できない（📢 は ヒント）"],
  [119, "V", "question", null, A, ["ABSTRACT"], "しつもんは 絵に できない"],
  [119, "V", "answer", null, A, ["ABSTRACT"], "こたえは 絵に できない"],
  [119, "T", "Nod your head.", "↕️", _, ["WRONG"], "😊 は えがお → たてに ふる"],
  [120, "V", "presentation", null, A, ["ABSTRACT"], "はっぴょうは 絵に できない"],
  [120, "V", "riddle", null, A, ["ABSTRACT"], "なぞなぞは 絵に できない"],
  [120, "T", "Look! Stop! Come here! Go!", "👀", _, ["WRONG"], "⚡ は かみなり"],
  [120, "T", "Make a T with your body.", "🧍", _, ["WRONG"], "🙆 は「まる（OK）」の ポーズ"],

  // ---------------- ワールド 5（L121〜150） ----------------
  [121, "T", "Stretch your arms.", "🙌", _, ["WRONG"], "🙆 は「まる（OK）」の ポーズ"],
  [122, "V", "country", null, A, ["ABSTRACT"], "くには 絵に できない"],
  [124, "V", "goodbye", null, A, ["ABSTRACT"], "さようならは hello と おなじ 👋"],
  [124, "V", "later", null, A, ["ABSTRACT"], "あとでは 絵に できない"],
  [124, "V", "day", null, A, ["ABSTRACT"], "ひ・1にちは 絵に できない"],
  [125, "V", "jam", null, A, ["AMBIGUOUS", "ABSTRACT"], "🍓 は strawberry。ジャムの 絵文字は ない"],
  [126, "V", "weather", null, A, ["ABSTRACT"], "てんきは 絵に できない（🌤️ は ヒント）"],
  [127, "V", "dodgeball", "🤾", _, ["WRONG"], "🔴 は あかい まる → ボールを なげる 人"],
  [128, "V", "inside", null, A, ["ABSTRACT"], "なかでは 絵に できない"],
  [129, "T", "Swim like a fish.", "🐟", _, ["CONSIST"], "🏊 → ほかの レッスンと おなじ"],
  [130, "V", "plan", null, A, ["ABSTRACT"], "よていは 絵に できない"],
  [130, "V", "outside", null, A, ["ABSTRACT"], "そとでは 絵に できない"],
  [131, "V", "Monday", "🌙", A, ["DUP", "ABSTRACT"], "4つ とも 📅。ようびは 絵に できない → 月ようびの 🌙 を ヒントに"],
  [131, "V", "Tuesday", "🔥", A, ["DUP", "ABSTRACT"], "火ようびの 🔥 を ヒントに"],
  [131, "V", "Wednesday", "💧", A, ["DUP", "ABSTRACT"], "水ようびの 💧 を ヒントに"],
  [131, "V", "Thursday", "🌳", A, ["DUP", "ABSTRACT"], "木ようびの 🌳 を ヒントに"],
  [131, "T", "Count the days.", "🧮", _, ["WRONG"], "🔢 は「数字 入力」の 記号"],
  [132, "V", "Friday", "🪙", A, ["DUP", "ABSTRACT"], "3つ とも 📅 → 金ようびの 🪙 を ヒントに"],
  [132, "V", "Saturday", "🟫", A, ["DUP", "ABSTRACT"], "土ようびの つちいろ 🟫 を ヒントに"],
  [132, "V", "Sunday", "☀️", A, ["DUP", "ABSTRACT"], "日ようびの ☀️ を ヒントに"],
  [132, "V", "week", null, A, ["ABSTRACT"], "しゅうは 絵に できない"],
  [132, "T", "Hold up seven fingers.", "7️⃣", _, ["WRONG"], "✋ は 5ほん"],
  [133, "V", "favorite", null, A, ["ABSTRACT"], "いちばん すきは 絵に できない"],
  [133, "T", "Shake your head.", "↔️", _, ["WRONG"], "🙅 は「だめ」の ポーズ"],
  [134, "V", "weekend", null, A, ["ABSTRACT"], "しゅうまつは 絵に できない（🎈 は ふうせん）"],
  [134, "V", "today", null, A, ["ABSTRACT"], "きょうは 絵に できない"],
  [134, "V", "tomorrow", "📅", A, ["ABSTRACT"], "あしたは 絵に できない（➡️ → L2 と おなじ ヒント）"],
  [135, "V", "schedule", null, A, ["ABSTRACT"], "よていひょうは 絵に できない"],
  [135, "V", "sticker", null, A, ["ABSTRACT"], "シールの 絵文字は ない（⭐ は ヒント）"],
  [135, "V", "class", null, A, ["ABSTRACT"], "じゅぎょうは 絵に できない"],
  [135, "V", "club", null, A, ["ABSTRACT"], "クラブは 絵に できない（🏅 は メダル）"],
  [136, "V", "o'clock", null, A, ["ABSTRACT"], "〜じは 絵に できない（🕐 は ヒント）"],
  [136, "V", "time", null, A, ["ABSTRACT"], "じかんは 絵に できない"],
  [138, "V", "pajamas", "🛌", A, ["WRONG", "ABSTRACT"], "👕 は Tシャツ。パジャマの 絵文字は ない（🛌 は ヒント）"],
  [138, "T", "Wake up and stretch.", "🙌", _, ["WRONG"], "🙆 は「まる（OK）」の ポーズ"],
  [138, "T", "Put on your pajamas.", "🛌", _, ["WRONG"], "👕 は Tシャツ"],
  [139, "V", "London", "💂", _, ["FLAG"], "🇬🇧 は Windows で「GB」の 文字 → ロンドンの えいへい"],
  [140, "V", "quiz", null, A, ["ABSTRACT"], "クイズは 絵に できない"],
  [140, "V", "minute", null, A, ["ABSTRACT"], "ふんは 絵に できない"],
  [140, "V", "now", null, A, ["ABSTRACT"], "いまは 絵に できない"],
  [141, "V", "eraser", "🔊", A, ["WRONG", "ABSTRACT"], "⬜ は しろい しかく。けしゴムの 絵文字は ない → 音で おぼえる"],
  [141, "T", "Put your eraser on the desk.", "⬇️", _, ["WRONG"], "⬜ は しろい しかく → おく"],
  [142, "V", "glue stick", "🔊", A, ["WRONG", "ABSTRACT"], "🧴 は ローション。のりの 絵文字は ない"],
  [142, "V", "marker", null, A, ["AMBIGUOUS", "ABSTRACT"], "🖍️ は crayon（クレヨン）。マーカーの 絵文字は ない"],
  [143, "V", "pencil sharpener", "🔊", A, ["AMBIGUOUS", "ABSTRACT"], "✏️ は pencil。えんぴつけずりの 絵文字は ない"],
  [143, "V", "stapler", "🔊", A, ["WRONG", "ABSTRACT"], "📎 は クリップ。ホッチキスの 絵文字は ない"],
  [144, "T", "Count your pencils.", "🧮", _, ["WRONG"], "🔢 は「数字 入力」の 記号"],
  [144, "T", "Hold up three fingers.", "3️⃣", _, ["WRONG"], "🤟 は「アイ ラブ ユー」の 手話"],
  [145, "V", "red pen", null, A, ["AMBIGUOUS", "ABSTRACT"], "🖊️ は いろが わからない（あおく 見える 機種も）。いろ＋どうぐは 絵で えらべない"],
  [145, "V", "blue pencil", null, A, ["AMBIGUOUS", "ABSTRACT"], "✏️ は きいろい えんぴつ"],
  [145, "V", "yellow marker", null, A, ["AMBIGUOUS", "ABSTRACT"], "🖍️ は クレヨン"],
  [145, "T", "Give it back.", "↩️", _, ["AMBIGUOUS"], "🔁 は くりかえし"],
  [146, "V", "curtain", null, A, ["AMBIGUOUS", "ABSTRACT"], "🪟 は まど。カーテンの 絵文字は ない"],
  [150, "V", "every day", null, A, ["ABSTRACT"], "まいにちは 絵に できない"],
  [150, "V", "life", null, A, ["ABSTRACT"], "くらしは 絵に できない"],
  [150, "T", "Look! Stop! Come here! Go!", "👀", _, ["WRONG"], "⚡ は かみなり"],

  // ワールド 6〜10（L151〜300）は scripts/run19-emoji-w06-10.ts
  ...FIXES_W06_10,
  // ワールド 11〜15（L301〜450）は scripts/run19-emoji-w11-15.ts
  ...FIXES_W11_15,
  // ワールド 16〜20（L451〜600）は scripts/run19-emoji-w16-20.ts
  ...FIXES_W16_20,
  // ワールド 21〜25（L601〜750）は scripts/run19-emoji-w21-25.ts
  ...FIXES_W21_25,
  // ワールド 26〜30（L751〜900）は scripts/run19-emoji-w26-30.ts
  ...FIXES_W26_30,
  // ワールド 31〜35（L901〜1050）は scripts/run19-emoji-w31-35.ts
  ...FIXES_W31_35,
  // ワールド 36〜40（L1051〜1200）は scripts/run19-emoji-w36-40.ts
  ...FIXES_W36_40,
];

/** 先生の スライド（slide.emoji）の Unicode 14 いこうの 絵文字の おきかえ */
export const SLIDE_REPLACE: Record<string, string> = {
  "🫴": "👈", "🩷": "💗", "🫣": "🙈", "🫶": "👫", "🪽": "🪶", "🪪": "📇", "🫰": "🤌", "🫳": "✊", "🩶": "🔘",
  "🫙": "🍯", "🪺": "🐣", "🇮🇹": "🍕", "🇬🇧": "💂",
  ...SLIDE_REPLACE_W06_10,
  ...SLIDE_REPLACE_W11_15,
  ...SLIDE_REPLACE_W16_20,
  ...SLIDE_REPLACE_W21_25,
  ...SLIDE_REPLACE_W26_30,
  ...SLIDE_REPLACE_W31_35,
  ...SLIDE_REPLACE_W36_40,
};

/** ja の なおし（漢字を ひらがなに した ときの かさなり） */
const JA_FIX: [number, string, string][] = [[91, "capital letter", "おおもじ"]];

const ROOT = join(__dirname, "..");
const CAT_JA: Record<Cat, string> = {
  WRONG: "ちがう 絵", AMBIGUOUS: "まぎらわしい", ABSTRACT: "絵に できない", NEW: "Unicode 14+", DUP: "おなじ 絵", TEXT: "ただの 文字", FLAG: "国旗", CONSIST: "そろえた",
};

interface VocabLike { en: string; ja: string; emoji: string; core?: boolean; abstract?: boolean }
interface LessonLike { lessonNo: number; title: string; vocab: VocabLike[]; tpr: { en: string; emoji: string }[]; teacher?: { segments: { slide?: { emoji?: string } }[] } }

/** みなおした さいごの ワールド */
const LAST_WORLD = 40;

function main() {
  const check = process.argv.includes("--check");
  let pending = 0;
  mkdirSync(join(ROOT, "docs/run19/emoji"), { recursive: true });
  for (let w = 1; w <= LAST_WORLD; w++) {
    const file = join(ROOT, `content/curriculum/worlds/world-${String(w).padStart(2, "0")}.json`);
    const data = JSON.parse(readFileSync(file, "utf8")) as { lessons: LessonLike[] };
    const rows: string[] = [];
    let pairs = 0;
    let fixPending = 0;
    const counts: Partial<Record<Cat, number>> = {};
    for (const l of data.lessons) {
      pairs += l.vocab.length + l.tpr.length;
      for (const f of FIXES.filter((x) => x[0] === l.lessonNo)) {
        const [, kind, en, emoji, abs, cats, note] = f;
        const target = kind === "V" ? l.vocab.find((v) => v.en === en) : l.tpr.find((t) => t.en === en);
        if (!target) throw new Error(`L${l.lessonNo} ${kind} 「${en}」が ない`);
        const before = target.emoji;
        const after = emoji ?? before;
        const changed = after !== before || (kind === "V" && abs && !(target as VocabLike).abstract);
        if (changed) { pending++; fixPending++; }
        target.emoji = after;
        if (kind === "V" && abs) (target as VocabLike).abstract = true;
        for (const c of cats) counts[c] = (counts[c] ?? 0) + 1;
        rows.push(`| L${l.lessonNo} | ${kind === "V" ? "ことば" : "うごき"} | ${en} | ${before} | ${after}${abs ? "（絵で えらばない）" : ""} | ${cats.map((c) => CAT_JA[c]).join("・")} | ${note} |`);
      }
      for (const [n, en, ja] of JA_FIX) if (n === l.lessonNo) {
        const v = l.vocab.find((x) => x.en === en);
        if (v && v.ja !== ja) { pending++; v.ja = ja; }
      }
      for (const s of l.teacher?.segments ?? []) {
        const e = s.slide?.emoji;
        if (e && SLIDE_REPLACE[e]) { pending++; s.slide!.emoji = SLIDE_REPLACE[e]; }
      }
    }
    if (!check) writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
    // 変更の 一覧（まえ → あと）は はじめて 入れた ときだけ 書く（2かいめ からは まえ ＝ あと に なる ため）
    if (!check && fixPending > 0) {
      const first = data.lessons[0].lessonNo, last = data.lessons[data.lessons.length - 1].lessonNo;
      const abstractCount = data.lessons.reduce((a, l) => a + l.vocab.filter((v) => v.abstract).length, 0);
      const md = [
        `# ワールド ${w}（L${first}〜L${last}）の 絵文字の みなおし（run19 P3・P4）`,
        "",
        `- みた 数: ことばと うごき ${pairs} こ（ぜんぶ 1つずつ）。なおした／しるしを つけた もの: ${rows.length} こ。のこりは そのままで よい（絵と ことばが あう）。`,
        `- 絵に できない ことば（abstract: true・絵を えらぶ 問題に 出さず、音を きいて いみを えらぶ）: ${abstractCount} こ`,
        `- 分類: ${Object.entries(counts).map(([c, n]) => `${CAT_JA[c as Cat]} ${n}`).join("・")}`,
        "- 「絵で えらばない」= abstract。絵文字は カード（フラッシュカード）の ヒントと して のこす。絵に できる ものが ない 道具は 🔊（音で おぼえる）。",
        "",
        "| レッスン | しゅるい | 英語 | まえ | あと | 分類 | メモ |",
        "|---|---|---|---|---|---|---|",
        ...rows,
        "",
      ].join("\n");
      writeFileSync(join(ROOT, `docs/run19/emoji/world-${String(w).padStart(2, "0")}.md`), md);
    }
  }
  if (check) {
    console.log(pending ? `まだ 入って いない なおし: ${pending}` : `ワールド 1〜${LAST_WORLD} の 絵文字の なおしは ぜんぶ 入って いる`);
    process.exit(pending ? 1 : 0);
  }
  console.log(`なおした: ${pending}`);
}

if (require.main === module) main();
