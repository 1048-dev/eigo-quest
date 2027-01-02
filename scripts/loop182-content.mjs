// ループ 182: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop182-content.mjs [--dry]
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** こたえの セグメント まるごと（say ＝ subtitleEn） */
const A = (n, i, en, ja, items) => [
  [n, `teacher.segments.${i}.say`, null, en],
  [n, `teacher.segments.${i}.subtitleEn`, null, en],
  [n, `teacher.segments.${i}.subtitleJa`, null, ja],
  ...(items ? [[n, `teacher.segments.${i}.slide.items`, null, items]] : []),
];
const B = (n, i, items) => [n, `teacher.segments.${i}.slide.items`, null, items];
/** say と subtitleEn を おなじに かえる */
const E = (n, i, from, to) => [
  [n, `teacher.segments.${i}.say`, from, to],
  [n, `teacher.segments.${i}.subtitleEn`, from, to],
];
const J = (n, i, from, to) => [n, `teacher.segments.${i}.subtitleJa`, from, to];
const S = (n, i, from, to) => [n, `teacher.segments.${i}.say`, from, to];
const SE = (n, i, from, to) => [n, `teacher.segments.${i}.subtitleEn`, from, to];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 1. 3年の こたえ: 先生が こたえの 文を いう（L401〜507 の 31・声 あり。L474 は say に 日本語が まざって いた）
  ...A(401, 19, "It's B! There are carrots. Lots of carrots, so we say are. Did you get it, soup detective?", "こたえは B！「にんじんが はいっています。」 たくさん あるから are。あたったかな、スープ たんていさん？", ["There are carrots."]),
  ...A(402, 19, "It's A! First, cut the carrots. The action word comes right after First. You're a super chef!", "こたえは A！「さいしょに、にんじんを きります。」 First の すぐ あとに うごきの ことば。スーパー シェフだね！", ["First, cut the carrots."]),
  ...A(408, 19, "It's A! Does this cake have eggs in it? Asking is smart and safe. Great job!", "こたえは A！「この ケーキに たまごは 入って いますか？」 きくのは かしこくて あんぜん。よく できました！", ["Does this cake have eggs in it?"]),
  ...A(411, 18, "It's B! People in Italy eat a lot of pasta. People means many, so eat has no S. You're a world food expert!", "こたえは B！「イタリアの 人は パスタを たくさん たべます。」 people は おおぜい だから、eat に s は つかないよ。せかいの たべもの はかせ だね！", ["People in Italy eat a lot of pasta."]),
  ...A(414, 19, "It's B! Rice gives you energy. We don't count rice, so gives. A gold star and a big piece of broccoli for you!", "こたえは B！「ごはんは げんきの もとに なります。」 かぞえない ことば だから gives。きんの ほしと おおきな ブロッコリーを プレゼント！", ["Rice gives you energy."]),
  ...A(421, 19, "It's B! The wind is blowing. For right now, use is plus ing. Did you catch the answer, just like Kiko caught the hat?", "こたえは B！「かぜが ふいて います。」 いま の ことは is と ing。キコちゃんが ぼうしを つかまえたみたいに、こたえを つかまえたかな？", ["The wind is blowing."]),
  ...A(426, 19, "It's A! The sheep are napping. Three sheep, so are. One sheep, two sheep, the word doesn't change. Baa! Great job!", "こたえは A！「ひつじたちは ひるねして います。」 3びき だから are。ひつじは 1ぴきでも 2ひきでも sheep の まま。メェー！ よく できました！", ["The sheep are napping."]),
  ...A(427, 19, "It's B! It's behind the rock. Only the ears peek out. I found you, little rabbit. Did you see it?", "こたえは B！「いわの うしろに いるよ。」 みみだけ ひょっこり。みつけたよ、うさぎさん。よく みえたかな？", ["It's behind the rock."]),
  ...A(443, 19, "It's B! The sunflowers are growing tall. Many flowers, so are. You're growing, too, my friends. Did you get it?", "こたえは B！「ひまわりが おおきく そだっています。」 はなが たくさん だから are。みんなも ぐんぐん そだってるね。あたったかな？", ["The sunflowers are growing tall."]),
  ...A(445, 19, "It's B! Today, I'm writing my diary. I am plus ing. Your diary is going to be wonderful!", "こたえは B！「きょう、わたしは にっきを かいています。」 I am ＋ ing だね。あなたの にっき、きっと すてきに なるよ！", ["Today, I'm writing my diary."]),
  ...A(447, 19, "It's B! He's holding a balloon. In your hands, holding. On your body, wearing. Super detective!", "こたえは B！「ふうせんを もって います。」 てに もつのは holding。からだに つけるのは wearing。すごい たんてい！", ["He's holding a balloon."]),
  ...A(451, 19, "It's B! People lived here long ago. Long ago is the past, so we add D. You're a real ruins expert!", "こたえは B！「むかし ここに 人が すんでいました。」 long ago は すぎた ことだから d を つけるよ。ほんものの いせき はかせ！", ["People lived here long ago."]),
  ...A(454, 19, "It's B! Did you see that? After did, the action word stays plain. See, not saw. Did you get it?", "こたえは B！「いまの、見た？」 did の あとは うごきの ことばは そのまま。saw じゃ なくて see。あたったかな？", ["Did you see that?"]),
  ...A(458, 19, "It's B! I didn't know. After didn't, say know. Rumble, rumble. The door opens for you!", "こたえは B！「しらなかった。」 didn't の あとは know。ゴゴゴゴ。とびらが あいたよ！", ["I didn't know."]),
  ...A(460, 19, "It's A! What did you do there? He went last weekend, so we use did. Nice catch!", "こたえは A！「そこで なにを したの？」 せんしゅうまつの ことだから did を つかうよ。ナイス キャッチ！", ["What did you do there?"]),
  ...A(461, 19, "It's B! I bought a map. Yesterday is the past, so buy becomes bought. You're a shopping star!", "こたえは B！「ちずを かいました。」 きのうは すぎた こと。だから buy は bought。おかいもの スター だね！", ["I bought a map."]),
  ...A(462, 19, "It's A! Yes, I was. With I, we say was. You weren't fooled by the ghost or the quiz. Fantastic!", "こたえは A！「うん、こわかった。」 I の ときは was。おばけにも クイズにも だまされなかったね。すばらしい！", ["Yes, I was."]),
  ...A(468, 19, "It's A! He wasn't lonely anymore. Anymore goes with not. You're a story star!", "こたえは A！「王さまは もう さびしく ありませんでした。」 anymore は not と いっしょ。おはなしの スター だね！", ["He wasn't lonely anymore."]),
  ...A(469, 19, "It's B! How did he feel? After did, feel stays feel. I feel so proud of you!", "こたえは B！「かれは どんな きもち だった？」 did の あとは feel の まま。せんせい、とっても ほこらしい きもち！", ["How did he feel?"]),
  ...A(471, 18, "It's B! It was great! I went to the beach. Summer is over, so we say was. Fantastic!", "こたえは B！「さいこう だった！ うみに いったよ。」 なつは おわったから was。すばらしい！", ["It was great! I went to the beach."]),
  ...A(472, 18, "It's B! How long did you stay? How long asks about time. Who asks about people. Did you hear it?", "こたえは B！「どのくらい いたの？」 How long は じかんを きくよ。Who は 人を きくよ。よく きけたかな？", ["How long did you stay?"]),
  ...A(474, 19, "It's B! My best day was my birthday. That day is over, so we say was. Fantastic!", "こたえは B！「いちばんの 日は たんじょうびでした。」 その 日は もう おわったから was。おみごと！", ["My best day was my birthday."]),
  ...A(478, 18, "It's B! Last Sunday, I went to the library. Sunday is over, so go becomes went. Excellent diary writer!", "こたえは B！「このまえの 日ようび、としょかんに いきました。」 もう おわったから、go は went に なるよ。すばらしい にっきの かきて！", ["Last Sunday, I went to the library."]),
  ...A(482, 18, "It's A! I'm going to read a book. For a what question, answer with your plan. Perfect catch!", "こたえは A！「ほんを よむ よていだよ。」 what の しつもんには、yes や no じゃ なくて よていで こたえるよ。ナイスキャッチ！", ["I'm going to read a book."]),
  ...A(487, 19, "It's B! It will rain in the afternoon. After will, no S. You're ready for TV!", "こたえは B！「ごごは あめが ふるでしょう。」 will の あとは s なし。テレビに でられるね！", ["It will rain in the afternoon."]),
  ...A(489, 19, "It's A! I'll open the door. You decide right now, so say I'll. Next week is way too late! You're a hero!", "こたえは A！「ドアを あけるね。」 いま きめた ことだから I'll。らいしゅうじゃ おそすぎるね！ あなたは ヒーロー！", ["I'll open the door."]),
  ...A(490, 19, "It's B! That's all for today's weather. Action starts the show, and That's all ends it. What a pro!", "こたえは B！「きょうの てんきは いじょうです。」 action で はじまって、That's all で おわるよ。まるで プロ！", ["That's all for today's weather."]),
  ...A(491, 19, "It's B! The moon goes around the Earth. A fact is always true, so we say goes. You're a real space scientist!", "こたえは B！「月は ちきゅうの まわりを まわります。」 じじつは いつも ほんとう だから goes。ほんものの うちゅう はかせ だね！", ["The moon goes around the Earth."]),
  ...A(496, 19, "It's B! Someday I will go to space. After will, the plain word. You're ready for blast off!", "こたえは B！「いつか うちゅうへ いきます。」 will の あとは そのままの ことば。はっしゃ じゅんび OK だね！", ["Someday I will go to space."]),
  ...A(503, 19, "It's A! Please write back to us! Write back means send a message back. Space friends, we're waiting!", "こたえは A！「おへんじを ください！」 write back は「おへんじを かく」。うちゅうの ともだち、まってるよ！", ["Please write back to us!"]),
  ...A(507, 19, "It's A! Why don't we go together? Why don't we is an invitation. Great idea, and great answer!", "こたえは A！「いっしょに 行かない？」 Why don't we は さそう ことば。いい かんがえ、いい こたえ！", ["Why don't we go together?"]),
  [474, "teacher.segments.19.lang", null, "en"], // say が 英語だけに なった
  // 2. ループ 181 の のこり: 黒板と 先生の ことばを あわせる（声 あり）
  ...E(1185, 9, "Riko shouts, Look up! The Ray of Courage lit up! Celeste rings like a bell and says, Being brave", "Riko shouts, Wait, look up! The third point of the star is shining! The Ray of Courage lit up! Birimo says, Celeste is ringing like a bell! She says being brave"),
  J(1185, 9, "「上を 見て！ ゆうきの ひかりが ついた！」 セレストが すずのように ひびく 声で「ゆうかんって、きんちょう しない ことじゃ ない。つづける ことなんだ！」", "「まって、上を 見て！ 星の 3 つめの 先が かがやいてる！ ゆうきの ひかりが ついた！」 ビリモ「セレストが すずみたいに 鳴ってる！ ゆうかんって、きんちょう しない ことじゃ ない。つづける ことなんだって！」"),
  ...E(1185, 22, "What a day! You can do a whole interview, read a passage aloud, and keep going when you're nervous. Three rays are shining now! Next, go and talk", "What a day! Thank you. That's the end of the test. How do you feel now? I was nervous, but I kept going. That's courage! Three rays are shining now! Next, talk"),
  J(1185, 22, "めんせつを さいごまで やって、文章を こえに 出して 読んで、きんちょう しても つづけられるね。", "「ありがとう ございました。これで しけんは おわりです。」「いまの きもちは？」「きんちょう したけど、さいごまで がんばりました。」 それが ゆうき！ "),
  B(1185, 22, ["Thank you. That's the end of the test.", "How do you feel now? ― I was nervous, but I kept going.", "courage"]),
  ...E(1025, 7, "Haru says, Saving time", "Haru says, I think saving time"),
  ...E(1025, 7, "makes me happy. Both sides", "makes me happy. I think both sides"),
  J(1025, 7, "時間の せつやくの ほうが だいじ。", "時間の せつやくの ほうが だいじだと 思う。"),
  ...E(1025, 8, "Look! A golden leaf is growing! And when you don't understand, ask kindly. What do you mean by that?", "Look at the Tree of Voices! A golden leaf is growing! When you don't understand, ask, What do you mean by that? Then explain, I mean we don't have to choose clothes every morning."),
  J(1025, 8, "見て！ 金の はっぱが はえて きた！ それから、わからない ときは やさしく きこう。「それって どういう いみ？」", "声の木を 見て！ 金の はっぱが はえて きた！ わからない ときは きこう。「それって どういう いみ？」 そして せつめい。「まいあさ ふくを えらばなくて いいって いう いみだよ。」"),
  ...E(989, 7, "Birimo asks, So, what did you learn?", "Birimo says, I'm playing Ember! So, what did you learn on the island?"),
  J(989, 7, "ビリモが きくよ。「ねえ、なにを まなんだ？」", "ビリモ「ぼくが エンバーの やく！ ねえ、しまで なにを まなんだ？」"),
  ...E(214, 8, "Between the bank and the bookstore.", "It's between the bank and the bookstore."),
  J(214, 8, "Between the bank and the bookstore.「ぎんこうと ほんやの あいだ」。", "It's between the bank and the bookstore.「ぎんこうと ほんやの あいだ です。」"),
  B(214, 8, ["It's between the bank and the bookstore."]),
  ...E(929, 7, "Kiko points and says, This pot", "Kiko points and says, Look at this clay pot. This pot"),
  J(929, 7, "「この つぼは", "「この どきを 見て。この つぼは"),
  B(929, 7, ["Look at this clay pot. This pot was made about 5,000 years ago.", "Wow, it's so old! It's even older than Old Tock!"]),
  ...E(1137, 7, "At the end, she writes, Please write back soon!", "At the end, she writes, Please write back soon! Her friend will surely answer, I promise I will."),
  J(1137, 7, "さいごに「すぐに おへんじ ちょうだいね！」", "さいごに「すぐに おへんじ ちょうだいね！」 おともだちは きっと「かならず 書くよ。」"),
  ...E(1089, 12, "Crash! Phew, it was only the ice.", "Crash! The ice breaks!"),
  J(1089, 12, "ガシャーン！ ふう、こおりが われた だけ だったよ。", "ガシャーン！ こおりが われた！"),
  // 3. ランダム 25 レッスン: 黒板に 先生が いわない 行（黒板を いう ぶんだけに）
  B(1153, 6, ["Our first point is that gardens teach us about food.", "Can you give an example? ― Sure. At Tiago's school, children grow beans."]),
  B(1153, 7, ["Wait, really? Do they eat the beans even if they don't like beans?", "And our second point is that gardens are good for our bodies."]),
  ...E(1153, 7, "Birimo asks, Even if", "Birimo asks, Wait, really? Do they eat the beans even if"),
  J(1153, 7, "ビリモ「豆が", "ビリモ「えっ、ほんと？ 豆が"),
  B(1153, 14, ["Can you give an example? ― Sure."]),
  B(689, 17, ["I predict ～."]),
  B(97, 18, ["How many stars?", "Blue squares, please."]),
  // L593・L433: 黒板の 文を 先生が ぜんぶ いう（声 あり）
  ...E(593, 6, "learn the drums. Riko says,", "learn the drums. I want to play like Grandpa Toma. Riko says,"),
  ...E(593, 6, "a book about our trip.", "a book about our trip. I think it will be long!"),
  J(593, 6, "たいこを ならう つもり。」", "たいこを ならう つもり。トマおじいさんみたいに たたきたいんだ。」"),
  J(593, 6, "たびの ほんを かく つもり。」", "たびの ほんを かく つもり。ながく なると おもう！」"),
  ...E(593, 7, "Kiko says, I think", "Kiko says, I'm going to practice swimming every week. I think"),
  J(593, 7, "キコちゃん「もっと", "キコちゃん「まいしゅう およぐ れんしゅうを する つもり。もっと"),
  ...E(433, 7, "And Riko crosses it. She did it!", "And Riko crosses it. She did it! Riko, you did it! We're proud of you!"),
  J(433, 7, "リコちゃんが ゴール。やったね！", "リコちゃんが ゴール。やったね！「リコちゃん、やったね！ みんなの じまんだよ！」"),  // ループ 215: ほこらしい → じまん
  // 4. 先生の ことばを 黒板に あわせる（声 あり）
  ...E(745, 7, "So, the thief was the crow.", "So, the thief was the crow. Crow feathers look blue in the lamp light."),
  J(745, 7, "どろぼうは カラス でした。」", "どろぼうは カラス でした。カラスの はねは ランプの ひかりで あおく みえるんです。」"),
  B(745, 7, ["Pip has blue feathers, but it can't be Pip. He was singing by the waterfall.", "So, the thief was the crow. Crow feathers look blue in the lamp light."]),
  ...E(977, 7, "Because you need to hear", "Because we need to hear"),
  ...E(801, 7, "We're here! We hear you", "We're here! You can talk to us. We hear you"),
  J(801, 7, "ぼくたちが いるよ！ ちゃんと", "ぼくたちが いるよ！ ぼくたちに はなして。ちゃんと"),
  ...E(896, 7, "Haru says, Gonna sounds cool", "Haru says, I think gonna sounds cool"),
  J(896, 7, "gonna って かっこいいけど", "gonna って かっこいいと おもうけど"),
  S(97, 8, "Haru asks, How many", "Haru says, Blue squares, please. How many"),
  SE(97, 8, "How many stars do you have? /", "Blue squares, please. How many stars do you have? /"),
  J(97, 8, "ハル「ほしは", "ハル「あおい しかくを ください。ほしは"),
  ...E(428, 7, "Birimo says, Now", "Birimo says, Oh! Now"),
  ...E(428, 7, "now? It's in its nest.", "now? I say, It's in its nest."),
  J(428, 7, "ビリモ「はねを", "ビリモ「あっ！ はねを"),
  J(428, 7, "」 すの なかよ。みて、たまごが 3つ！", "」 わたし「すの なかよ。みて、たまごが 3つ！」"),
  // 5. 2年の 字幕に おなじ 日本語が 2かい（ひょうじ だけ）
  J(305, 0, "いっしょに しあげよう！ いっしょに かんせい させよう！", "いっしょに しあげよう！"),
  J(305, 11, "サッ！ アルバムを みせて、ページを めくって。", "サッ！"),
  J(305, 12, "パチ、パチ、パチ！ ともだちに はくしゅ！", "パチ、パチ、パチ！"),
  J(305, 19, "かんぺき！ すぎた ことは -ed だね。", "かんぺき！"),
  J(337, 8, "ちがうよ！ にがてが あっても だいじょうぶ。", "ちがうよ！"),
  J(337, 19, "はつおん！ えいごらしい ひびき！", "はつおん！"),
  J(219, 8, "なんでも！ わたす ときは いつでも Here you are.", "なんでも！"),
  J(337, 4, "やこう！", "やいて みよう！"),
];

function main() {
  let changed = 0;
  const raws = new Map();
  const readRaw = (f) => {
    if (!raws.has(f)) {
      const s = readFileSync(f, "utf8");
      raws.set(f, { s: s.replace(/\r\n/g, "\n"), crlf: s.includes("\r\n"), changed: false });
    }
    return raws.get(f);
  };
  for (const [w, n, from, to] of RP_OPS) {
    const r = readRaw(RP(w));
    const start = r.s.indexOf(`L(${n},`);
    if (start < 0) throw new Error(`L${n} が ${RP(w)} に ない`);
    let end = r.s.indexOf("\n  L(", start + 1);
    if (end < 0) end = r.s.length;
    const body = r.s.slice(start, end);
    if (!body.includes(from)) {
      if (body.includes(to)) continue;
      throw new Error(`L${n}: "${from.slice(0, 60)}" が ない`);
    }
    r.s = r.s.slice(0, start) + body.split(from).join(to) + r.s.slice(end);
    r.changed = true;
    changed++;
    console.log(`${RP(w)} L${n}`);
  }
  if (!DRY) for (const [f, r] of raws) if (r.changed) writeFileSync(f, r.crlf ? r.s.replace(/\n/g, "\r\n") : r.s);

  const files = new Map();
  function load(f) {
    if (!files.has(f)) {
      const raw = readFileSync(f, "utf8");
      files.set(f, { crlf: raw.includes("\r\n"), json: JSON.parse(raw), changed: false });
    }
    return files.get(f);
  }
  const lessonOf = (n) => {
    const file = load(W(Math.ceil(n / 30)));
    const lesson = file.json.lessons.find((l) => l.lessonNo === n);
    if (!lesson) throw new Error(`L${n} not found`);
    return { file, lesson };
  };
  for (const [n, from, to] of DEEP_OPS) {
    if (to.includes(from)) throw new Error(`L${n}: to に from が ある`);
    const { file, lesson } = lessonOf(n);
    let hits = 0;
    const walk = (o) => {
      for (const k of Object.keys(o)) {
        const v = o[k];
        if (typeof v === "string" && v.includes(from)) { o[k] = v.split(from).join(to); hits++; }
        else if (v && typeof v === "object") walk(v);
      }
    };
    walk(lesson);
    if (!hits) {
      if (JSON.stringify(lesson).includes(to)) continue;
      throw new Error(`L${n}: "${from}" が ない`);
    }
    file.changed = true;
    changed += hits;
    console.log(`L${n} ${from} ×${hits}`);
  }
  for (const [n, index, line] of LINE_INSERTS) {
    const { file, lesson } = lessonOf(n);
    const lines = lesson.conversation?.lines;
    if (!lines) throw new Error(`L${n}: conversation.lines が ない`);
    if (lines.some((l) => l.en === line.en)) continue;
    lines.splice(index, 0, { ...line });
    file.changed = true;
    changed++;
    console.log(`L${n} conversation.lines +${index}`);
  }
  for (const [n, path, from, to] of OPS) {
    const { file, lesson } = lessonOf(n);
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
      if (!cur.includes(from) || (to.includes(from) && cur.includes(to))) {
        if (cur.includes(to)) continue;
        throw new Error(`L${n} ${path}: "${from}" が ない: ${cur}`);
      }
      parent[last] = cur.replace(from, to);
    }
    file.changed = true;
    changed++;
    console.log(`L${n} ${path}`);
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
