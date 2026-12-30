// ループ 206: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop206-content.mjs [--dry]
// つくりかた: node .tmp/build206.mjs（.tmp/qa206a・qa206b・qa206c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 205 の のこり（L1118 字幕）・だれが こたえたか（ぜんぶの レッスンを スキャン・46 だん） */
export const OPS_LEFTOVER = [
  [1118,"teacher.segments.7.subtitleJa","ほしい？」ビリモ「","ほしい？」 ビリモ「"],
  [81,"teacher.segments.6.say","What sport do you like, Riko? I like basketball.","What sport do you like, Riko? Riko says, I like basketball."],
  [81,"teacher.segments.6.subtitleJa",null,"ハルくん「リコは なんの スポーツが すき？」 リコちゃん「バスケットボールが すき。シュート！」"],
  [88,"teacher.segments.6.say","What food do you like? I like pizza!","What food do you like? I say, I like pizza!"],
  [119,"teacher.segments.7.say","Do you like snakes? No, I don't.","Do you like snakes? Riko says, No, I don't."],
  [119,"teacher.segments.7.say","What color do you like? I like green.","What color do you like? Riko says, I like green."],
  [119,"teacher.segments.7.subtitleJa",null,"キコちゃん「へびは すき？」 リコちゃん「ううん、すきじゃない。」 ビリモ「なにいろが すき？」 リコちゃん「みどりが すき。かえるは みどり！」"],
  [184,"teacher.segments.6.say","Why? Because they are cute!","Why? Haru says, Because they are cute!"],
  [184,"teacher.segments.6.subtitleEn","Why? Because they are cute!","Why? Haru says, Because they are cute!"],
  [184,"teacher.segments.6.subtitleJa","「どうして？」「かわいいから！」","「どうして？」 ハルくん「かわいいから！」"],
  [185,"teacher.segments.6.say","How do you spell it? K-I-K-O.","How do you spell it? Kiko says, K-I-K-O."],
  [185,"teacher.segments.6.subtitleEn","How do you spell it? K-I-K-O.","How do you spell it? Kiko says, K-I-K-O."],
  [185,"teacher.segments.6.subtitleJa","つづるの？」「ケイ・アイ","つづるの？」 キコちゃん「ケイ・アイ"],
  [190,"teacher.segments.6.say","Haru? My birthday is May 5th.","Haru? Haru says, My birthday is May 5th."],
  [190,"teacher.segments.6.subtitleEn","Haru? My birthday is May 5th.","Haru? Haru says, My birthday is May 5th."],
  [190,"teacher.segments.6.subtitleJa","いつ？」「5がつ","いつ？」 ハルくん「5がつ"],
  [352,"teacher.segments.6.say","Where is it? It's in the gym.","Where is it? Kiko says, It's in the gym."],
  [352,"teacher.segments.6.subtitleEn","Where is it? It's in the gym.","Where is it? Kiko says, It's in the gym."],
  [352,"teacher.segments.6.subtitleJa","どこで？」「たいいくかん。","どこで？」 キコちゃん「たいいくかん。"],
  [386,"teacher.segments.6.say","Does he fix boats? No, he doesn't.","Does he fix boats? I say, No, he doesn't."],
  [386,"teacher.segments.6.subtitleEn","Does he fix boats? No, he doesn't.","Does he fix boats? I say, No, he doesn't."],
  [386,"teacher.segments.6.subtitleJa","ひと？」「いいえ。とても","ひと？」 わたし「いいえ。とても"],
  [424,"teacher.segments.7.say","Do you want some? Yes, please!","Do you want some? Birimo says, Yes, please!"],
  [424,"teacher.segments.7.subtitleEn","Do you want some? Yes, please!","Do you want some? Birimo says, Yes, please!"],
  [424,"teacher.segments.7.subtitleJa","たべる？」「うん、ちょうだい！","たべる？」 ビリモ「うん、ちょうだい！"],
  [454,"teacher.segments.6.say","Birimo? No, I didn't.","Birimo? Birimo says, No, I didn't."],
  [454,"teacher.segments.6.subtitleEn","Birimo? No, I didn't.","Birimo? Birimo says, No, I didn't."],
  [456,"teacher.segments.7.say","Birimo? Yes, I did!","Birimo? Birimo says, Yes, I did!"],
  [456,"teacher.segments.7.subtitleEn","Birimo? Yes, I did!","Birimo? Birimo says, Yes, I did!"],
  [459,"teacher.segments.6.say","last weekend? I went to the beach","last weekend? I say, I went to the beach"],
  [459,"teacher.segments.6.subtitleEn","last weekend? I went to the beach","last weekend? I say, I went to the beach"],
  [460,"teacher.segments.7.say","Was the fish big? Yes, it was!","Was the fish big? Haru says, Yes, it was!"],
  [460,"teacher.segments.7.subtitleEn","Was the fish big? Yes, it was!","Was the fish big? Haru says, Yes, it was!"],
  [465,"teacher.segments.6.say","we laughed! Where was the key? Under a stone at the top!","we laughed! Riko asks, Where was the key? Kiko says, Under a stone at the top!"],
  [465,"teacher.segments.6.subtitleEn","we laughed! Where was the key? Under a stone at the top!","we laughed! Riko asks, Where was the key? Kiko says, Under a stone at the top!"],
  [465,"teacher.segments.6.subtitleJa","わらった！」 かぎは どこに あった？ てっぺんの いしの した！","わらった！」 リコちゃん「かぎは どこに あった？」 キコちゃん「てっぺんの いしの した！」"],
  [485,"teacher.segments.7.say","What time? At ten o'clock!","What time? I say, At ten o'clock!"],
  [485,"teacher.segments.7.subtitleEn","What time? At ten o'clock!","What time? I say, At ten o'clock!"],
  [485,"teacher.segments.7.subtitleJa","なんじに？」「10じよ！」","なんじに？」 わたし「10じよ！」"],
  [491,"teacher.segments.6.say","How long does it take? It takes about one month.","How long does it take? I say, It takes about one month."],
  [491,"teacher.segments.6.subtitleEn","How long does it take? It takes about one month.","How long does it take? I say, It takes about one month."],
  [491,"teacher.segments.6.subtitleJa","かかるの？」「だいたい","かかるの？」 わたし「だいたい"],
  [636,"teacher.segments.6.say","Where does he live? He lives","Where does he live? Riko says, He lives"],
  [636,"teacher.segments.6.subtitleEn","Where does he live? He lives","Where does he live? Riko says, He lives"],
  [636,"teacher.segments.6.subtitleJa","すんで いるの？」「やまに","すんで いるの？」 リコちゃん「やまに"],
  [640,"teacher.segments.6.say","What does she like? She likes","What does she like? Riko says, She likes"],
  [640,"teacher.segments.6.subtitleEn","What does she like? She likes","What does she like? Riko says, She likes"],
  [640,"teacher.segments.6.subtitleJa","すきなの？」「きかいを","すきなの？」 リコちゃん「きかいを"],
  [640,"teacher.segments.7.say","What's he like? He's clever","What's he like? Birimo says, He's clever"],
  [640,"teacher.segments.7.subtitleEn","What's he like? He's clever","What's he like? Birimo says, He's clever"],
  [640,"teacher.segments.7.subtitleJa","どんな ひと？」「かしこいけど","どんな ひと？」 ビリモ「かしこいけど"],
  [644,"teacher.segments.7.say","And then? He opened","And then? I say, He opened"],
  [644,"teacher.segments.7.subtitleEn","And then? He opened","And then? I say, He opened"],
  [644,"teacher.segments.7.subtitleJa","それで？」「とても","それで？」 わたし「とても"],
  [665,"teacher.segments.6.say","What did you use? I used","What did you use? Haru says, I used"],
  [665,"teacher.segments.6.subtitleEn","What did you use? I used","What did you use? Haru says, I used"],
  [665,"teacher.segments.6.subtitleJa","つかったの？」「けんびきょうと","つかったの？」 ハルくん「けんびきょうと"],
  [670,"teacher.segments.7.say","did you use? Twelve spoons!","did you use? Riko says, Twelve spoons!"],
  [670,"teacher.segments.7.subtitleEn","did you use? Twelve spoons!","did you use? Riko says, Twelve spoons!"],
  [670,"teacher.segments.7.subtitleJa","つかったの？」「12 はい！」","つかったの？」 リコちゃん「12 はい！」"],
  [783,"teacher.segments.7.say","How much did you eat? Five rice balls","How much did you eat? Birimo says, Five rice balls"],
  [783,"teacher.segments.7.subtitleEn","How much did you eat? Five rice balls","How much did you eat? Birimo says, Five rice balls"],
  [783,"teacher.segments.7.subtitleJa","たべたの？」「おにぎり","たべたの？」 ビリモ「おにぎり"],
  [982,"teacher.segments.7.say","carry that? Thank you.","carry that? The man says, Thank you."],
  [982,"teacher.segments.7.subtitleEn","carry that? Thank you.","carry that? The man says, Thank you."],
  [982,"teacher.segments.7.subtitleJa","てつだいましょうか？」「ありがとう。","てつだいましょうか？」 おじいさん「ありがとう。"],
  [984,"teacher.segments.7.say","typhoon? People from","typhoon? Grandma Tomo says, People from"],
  [984,"teacher.segments.7.subtitleEn","typhoon? People from","typhoon? Grandma Tomo says, People from"],
  [984,"teacher.segments.7.subtitleJa","どう なったの？」「日本じゅうから","どう なったの？」 トモおばあちゃん「日本じゅうから"],
  [993,"teacher.segments.6.say","clouds! Sure. Your seat","clouds! Birimo says, Sure. Your seat"],
  [993,"teacher.segments.6.subtitleEn","clouds! Sure. Your seat","clouds! Birimo says, Sure. Your seat"],
  [993,"teacher.segments.6.subtitleJa","見たいんだ！」「はい。おせきは","見たいんだ！」 ビリモ「はい。おせきは"],
  [993,"teacher.segments.7.say","sit together? Of course.","sit together? Birimo says, Of course."],
  [993,"teacher.segments.7.subtitleEn","sit together? Of course.","sit together? Birimo says, Of course."],
  [993,"teacher.segments.7.subtitleJa","すわれますか？」「もちろん。","すわれますか？」 ビリモ「もちろん。"],
  [995,"teacher.segments.7.say","B is? Go up the stairs and turn left. Thank you so much!","B is? Birimo says, Go up the stairs and turn left. Riko says, Thank you so much!"],
  [995,"teacher.segments.7.subtitleEn","B is? Go up the stairs and turn left. Thank you so much!","B is? Birimo says, Go up the stairs and turn left. Riko says, Thank you so much!"],
  [995,"teacher.segments.7.subtitleJa","ごぞんじですか？」「かいだんを あがって ひだりに まがってね。」「どうも","ごぞんじですか？」 ビリモ「かいだんを あがって ひだりに まがってね。」 リコちゃん「どうも"],
  [996,"teacher.segments.6.say","water, please? Of course.","water, please? Birimo says, Of course."],
  [996,"teacher.segments.6.subtitleEn","water, please? Of course.","water, please? Birimo says, Of course."],
  [996,"teacher.segments.6.subtitleJa","いただけますか？」「もちろんです。","いただけますか？」 ビリモ「もちろんです。"],
  [999,"teacher.segments.6.say","For the bus! Certainly.","For the bus! Birimo says, Certainly."],
  [999,"teacher.segments.6.subtitleEn","For the bus! Certainly.","For the bus! Birimo says, Certainly."],
  [999,"teacher.segments.6.subtitleJa","ために！」「かしこまりました。","ために！」 ビリモ「かしこまりました。"],
  [1003,"teacher.segments.6.say","station is? Yes!","station is? Mr. Lee says, Yes!"],
  [1003,"teacher.segments.6.subtitleEn","station is? Yes!","station is? Mr. Lee says, Yes!"],
  [1003,"teacher.segments.6.subtitleJa","いますか？」「はい！","いますか？」 リーさん「はい！"],
  [1003,"teacher.segments.7.say","get there? Sure.","get there? Mr. Lee says, Sure."],
  [1003,"teacher.segments.7.subtitleEn","get there? Sure.","get there? Mr. Lee says, Sure."],
  [1003,"teacher.segments.7.subtitleJa","もらえますか？」「もちろん。","もらえますか？」 リーさん「もちろん。"],
  [1004,"teacher.segments.7.say","How about the fish","Mr. Lee says, How about the fish"],
  [1004,"teacher.segments.7.subtitleEn","How about the fish","Mr. Lee says, How about the fish"],
  [1004,"teacher.segments.7.subtitleJa","「川べりの","リーさん「川べりの"],
  [1004,"teacher.segments.7.say","menu? Yes! Fish and chips. That sounds perfect!","menu? Mr. Lee says, Yes! Fish and chips. I say, That sounds perfect!"],
  [1004,"teacher.segments.7.subtitleEn","menu? Yes! Fish and chips. That sounds perfect!","menu? Mr. Lee says, Yes! Fish and chips. I say, That sounds perfect!"],
  [1004,"teacher.segments.7.subtitleJa","ありますか？」「はい！ フィッシュ・アンド・チップス。」「ぴったりね！」","ありますか？」 リーさん「はい！ フィッシュ・アンド・チップス。」 わたし「ぴったりね！」"],
  [1014,"teacher.segments.7.say","too? Yes! Birimo counts","too? I say, Yes! Birimo counts"],
  [1014,"teacher.segments.7.subtitleEn","too? Yes! Birimo counts","too? I say, Yes! Birimo counts"],
  [1014,"teacher.segments.7.subtitleJa","いるの？」 うん！ ビリモは こども 1人に かぞえるのよ。","いるの？」 わたし「うん！ ビリモは こども 1人に かぞえるのよ。」"],
  [1024,"teacher.segments.6.say","longer breaks? Twelve out of twenty.","longer breaks? Priya says, Twelve out of twenty."],
  [1024,"teacher.segments.6.subtitleEn","longer breaks? Twelve out of twenty.","longer breaks? Priya says, Twelve out of twenty."],
  [1024,"teacher.segments.6.subtitleJa","何人？」「二十人ちゅう","何人？」 プリヤ「二十人ちゅう"],
  [1083,"teacher.segments.7.say","How long does it take? About a month.","How long does it take? Riko says, About a month."],
  [1083,"teacher.segments.7.subtitleEn","How long does it take? About a month.","How long does it take? Riko says, About a month."],
  [1083,"teacher.segments.7.subtitleJa","かかるの？」 およそ 1か月。","かかるの？」 リコちゃん「およそ 1か月。」"],
  [1117,"teacher.segments.8.say","What did you do? I practiced","What did you do? Haru says, I practiced"],
  [1117,"teacher.segments.8.subtitleEn","What did you do? I practiced","What did you do? Haru says, I practiced"],
  [1117,"teacher.segments.8.subtitleJa","どう したの？」「ゆっくり","どう したの？」 ハルくん「ゆっくり"],
  [1120,"teacher.segments.7.say","what happened? My painting","what happened? Riko says, My painting"],
  [1120,"teacher.segments.7.subtitleEn","what happened? My painting","what happened? Riko says, My painting"],
  [1120,"teacher.segments.7.subtitleJa","どう なったの？」「絵が","どう なったの？」 リコちゃん「絵が"],
  [1124,"teacher.segments.6.say","Friends? Friends!","Friends? Riko says, Friends!"],
  [1124,"teacher.segments.6.subtitleEn","Friends? Friends!","Friends? Riko says, Friends!"],
  [1124,"teacher.segments.6.subtitleJa","友だち？」「友だち！」","友だち？」 リコちゃん「友だち！」"],
  [1124,"teacher.segments.7.say","Did it hurt? Just a little.","Did it hurt? Birimo says, Just a little."],
  [1124,"teacher.segments.7.subtitleEn","Did it hurt? Just a little.","Did it hurt? Birimo says, Just a little."],
  [1124,"teacher.segments.7.subtitleJa","いたかった？」「ちょっとだけ。","いたかった？」 ビリモ「ちょっとだけ。"],
  [1144,"teacher.segments.6.say","school? Some live too far away.","school? I say, Some live too far away."],
  [1144,"teacher.segments.6.subtitleEn","school? Some live too far away.","school? I say, Some live too far away."],
  [1144,"teacher.segments.6.subtitleJa","いるの？ ― とおくに すんで いる 子も いるんだ。」","いるの？」 わたし「とおくに すんで いる 子も いるのよ。」"],
  [1146,"teacher.segments.7.say","sell? Some shops","sell? I say, Some shops"],
  [1146,"teacher.segments.7.subtitleEn","sell? Some shops","sell? I say, Some shops"],
  [1146,"teacher.segments.7.subtitleJa","売りにくいの？」 まっすぐな にんじんしか ほしがらない お店も あるの。","いうんだ。どうして？」 わたし「まっすぐな にんじんしか ほしがらない お店も あるの。」"], // ループ 251 で ハルくんの ことばを ふやした
  [1146,"teacher.segments.8.say","carrot? About three months. Do funny-shaped carrots taste different? No, they","carrot? His uncle says, About three months. Tiago asks, Do funny-shaped carrots taste different? His uncle says, No, they"],
  [1146,"teacher.segments.8.subtitleEn","carrot? About three months. Do funny-shaped carrots taste different? No, they","carrot? His uncle says, About three months. Tiago asks, Do funny-shaped carrots taste different? His uncle says, No, they"],
  [1146,"teacher.segments.8.subtitleJa",null,"ティアゴが おじさんに きくよ。「にんじんを そだてるのに どれくらい かかるの？」 おじさん「やく 3 か月だよ。」 ティアゴ「かたちの おもしろい にんじんは 味が ちがうの？」 おじさん「ううん、おなじ くらい あまいよ。」 かたちは かんけい ないね！"],
  [1149,"teacher.segments.6.say","said yes? Thirty people said yes.","said yes? Haru says, Thirty people said yes."],
  [1149,"teacher.segments.6.subtitleEn","said yes? Thirty people said yes.","said yes? Haru says, Thirty people said yes."],
  [1149,"teacher.segments.6.subtitleJa","こたえたの？ ― 30 人が はいと こたえたよ。」","こたえたの？」 ハルくん「30 人が はいと こたえたよ。」"],
  [1159,"teacher.segments.7.say","my robot? It can be","my robot? I say, It can be"],
  [1159,"teacher.segments.7.subtitleEn","my robot? It can be","my robot? I say, It can be"],
  [1159,"teacher.segments.7.subtitleJa","ロボットは？」「ポスターに","ロボットは？」 わたし「ポスターに"],
  [1173,"teacher.segments.7.say","right? Totally!","right? Riko says, Totally!"],
  [1173,"teacher.segments.7.subtitleEn","right? Totally!","right? Riko says, Totally!"],
  [1173,"teacher.segments.7.subtitleJa","力でしょ？」 たしかに！","力でしょ？」 リコちゃん「たしかに！」"],
];

/** ランダム 25 レッスン（L142／L60／L670／L107 だれが いったか・L615／L853 黒板と 声・L502／L60 こたえの 黒板） */
export const OPS_RANDOM = [
  [142,"teacher.segments.6.say","Do you have scissors? Yes, I do.","Do you have scissors? Riko says, Yes, I do."],
  [142,"teacher.segments.6.say","glue stick. I have a ruler.","glue stick. Haru says, I have a ruler."],
  [142,"teacher.segments.6.subtitleEn","Do you have scissors? Yes, I do.","Do you have scissors? Riko says, Yes, I do."],
  [142,"teacher.segments.6.subtitleEn","glue stick. I have a ruler.","glue stick. Haru says, I have a ruler."],
  [142,"teacher.segments.6.subtitleJa","」「うん。はさみと","」 リコちゃん「うん。はさみと"],
  [142,"teacher.segments.6.subtitleJa","」「じょうぎは","」 ハルくん「じょうぎは"],
  [142,"teacher.segments.7.say","かくよ。My puppet is a rabbit!","かくよ。Kiko says, My puppet is a rabbit!"],
  [142,"teacher.segments.7.subtitleEn","Let's draw a face. My puppet is a rabbit!","Let's draw a face. Kiko says, My puppet is a rabbit!"],
  [142,"teacher.segments.7.subtitleJa","「わたしの パペットは","キコちゃん「わたしの パペットは"],
  [60,"teacher.segments.5.say","What do you like? I like summer.","What do you like? Riko says, I like summer."],
  [60,"teacher.segments.5.say","ice cream! Where is my cap?","ice cream! Haru says, Where is my cap?"],
  [60,"teacher.segments.5.subtitleEn","/ I like summer.","/ Riko says, I like summer."],
  [60,"teacher.segments.5.subtitleEn","/ Where is my cap?","/ Haru says, Where is my cap?"],
  [60,"teacher.segments.5.subtitleJa","「ワールド2 ショーへ","ビリモ「ワールド2 ショーへ"],
  [60,"teacher.segments.5.subtitleJa","」「なつが すき。","」 リコちゃん「なつが すき。"],
  [60,"teacher.segments.5.subtitleJa","」「ぼくの ぼうしは","」 ハルくん「ぼくの ぼうしは"],
  [60,"teacher.segments.6.say","can you fly? Yes, I can!","can you fly? Birimo says, Yes, I can!"],
  [60,"teacher.segments.6.subtitleEn","/ Yes, I can!","/ Birimo says, Yes, I can!"],
  [60,"teacher.segments.6.subtitleJa","「ビリモ、とべる？」「うん、とべるよ！","キコちゃん「ビリモ、とべる？」 ビリモ「うん、とべるよ！"],
  [60,"teacher.segments.16.slide.items",null,["Where is my cap?","I want ice cream."]],
  [60,"teacher.segments.17.slide.items",null,["Where is my cap?"]],
  [615,"teacher.segments.7.say","And Birimo dropped some letters. Oops! Here they are.","Then Haru asks, Birimo, did you sort the letters? Birimo says, Yes! But I dropped some. Here they are."],
  [615,"teacher.segments.7.subtitleEn","And Birimo dropped some letters. Oops! Here they are.","Then Haru asks, Birimo, did you sort the letters? Birimo says, Yes! But I dropped some. Here they are."],
  [615,"teacher.segments.7.subtitleJa","それに ビリモは てがみを おとしちゃった。おっと！ はい、どうぞ。","それから ハルくん「ビリモ、てがみ わけた？」 ビリモ「うん！ でも いくつか おとしちゃった。はい、これ。」"],
  [615,"teacher.segments.7.slide.items",null,["Four? Oh no, it's almost four now!","Birimo, did you sort the letters?","Yes! But I dropped some. Here they are."]],
  [107,"teacher.segments.7.say","Squeak! Are you a mouse, Birimo?","Riko asks, Squeak! Are you a mouse, Birimo?"],
  [107,"teacher.segments.7.say","Are you a cat, Haru? Yes, I am. Meow!","Are you a cat, Haru? Haru says, Yes, I am. Meow!"],
  [107,"teacher.segments.7.subtitleEn","Squeak! Are you a mouse, Birimo?","Riko asks, Squeak! Are you a mouse, Birimo?"],
  [107,"teacher.segments.7.subtitleEn","/ Yes, I am. Meow!","/ Haru says, Yes, I am. Meow!"],
  [502,"teacher.segments.19.slide.items",null,["It looks like a guitar."]],
  [853,"teacher.segments.7.say","Haru says, I DO agree with you!","Haru says, I DO agree with you, Kiko! Flags and lanterns. Let's do both!"],
  [853,"teacher.segments.7.subtitleEn","Haru says, I DO agree with you!","Haru says, I DO agree with you, Kiko! Flags and lanterns. Let's do both!"],
  [853,"teacher.segments.7.subtitleJa","ハルくん「ほんとうに さんせい！」","ハルくん「キコ、ほんとうに さんせい！ はたと ちょうちん、りょうほう やろう！」"],
  [853,"teacher.segments.6.slide.items",null,["I think we should put flags on the lighthouse.","Can I say something?","Sure, go ahead."]],
  [615,"teacher.segments.8.slide.items",null,["Can I take a message?","～ called.","She said ～."]],
];

/** あたらしい みかた: きまった 声が 子どもの けっかを きめつける（You win!／You got it!）→ わるい 20 */
export const OPS_SUB = [
  [936,"teacher.segments.19.say","Lots of people get it wrong, but not you. Excellent!","Lots of people get it wrong. Did you get it?"],
  [936,"teacher.segments.19.subtitleEn","Lots of people get it wrong, but not you. Excellent!","Lots of people get it wrong. Did you get it?"],
  [936,"teacher.segments.19.subtitleJa","まちがえる ひとが おおいけど、あなたは ばっちり。すばらしい！","まちがえる ひとが おおいよ。あたったかな？"],
  [208,"teacher.segments.19.say","Ding, ding, ding! You win!","Did you get it? Ding, ding, ding!"],
  [208,"teacher.segments.19.subtitleEn","Ding, ding, ding! You win!","Did you get it? Ding, ding, ding!"],
  [208,"teacher.segments.19.subtitleJa","ピンポン ピンポン！ あなたの かち！","あたったかな？ ピンポン ピンポン！"],
  [297,"teacher.segments.19.say","Ten points for you!","If you got it, ten points for you!"],
  [297,"teacher.segments.19.subtitleEn","Ten points for you!","If you got it, ten points for you!"],
  [297,"teacher.segments.19.subtitleJa","あなたに 10てん！","あたったら 10てん！"],
  [327,"teacher.segments.19.say","You're the winner! Ten points!","If you got it, ten points!"],
  [327,"teacher.segments.19.subtitleEn","You're the winner! Ten points!","If you got it, ten points!"],
  [327,"teacher.segments.19.subtitleJa","あなたが チャンピオン！ 10てん！","あたったら 10てん！"],
  [178,"teacher.segments.19.say","One point! y は まるが ないね。You're the winner!","If you got it, one point! y は まるが ないね。Great job!"],
  [178,"teacher.segments.19.subtitleEn","One point! You're the winner!","If you got it, one point! Great job!"],
  [178,"teacher.segments.19.subtitleJa","1てん！ y には まるが ないね。あなたが ゆうしょう！","あたったら 1てん！ y には まるが ないね。よく がんばったね！"],
  [188,"teacher.segments.19.say","First place for you!","Did you get it? Great job!"],
  [188,"teacher.segments.19.subtitleEn","First place for you!","Did you get it? Great job!"],
  [188,"teacher.segments.19.subtitleJa","あなたが 1ばん！","あたったかな？ よく がんばったね！"],
  [183,"teacher.segments.19.say","Goal! You scored a point!","If you got it, goal! One point!"],
  [183,"teacher.segments.19.subtitleEn","Goal! You scored a point!","If you got it, goal! One point!"],
  [183,"teacher.segments.19.subtitleJa","ゴール！ 1てん ゲット！","あたったら ゴール！ 1てん ゲット！"],
  [228,"teacher.segments.19.say","Goal! You scored!","If you got it, goal!"],
  [228,"teacher.segments.19.subtitleEn","Goal! You scored!","If you got it, goal!"],
  [228,"teacher.segments.19.subtitleJa","ゴール！ とくてん！","あたったら ゴール！"],
  [495,"teacher.segments.19.say","One point for you!","If you got it, one point for you!"],
  [495,"teacher.segments.19.subtitleEn","One point for you!","If you got it, one point for you!"],
  [495,"teacher.segments.19.subtitleJa","あなたに 1てん！","あたったら 1てん！"],
  [446,"teacher.segments.19.say","One point for you! Fantastic!","If you got it, one point for you!"],
  [446,"teacher.segments.19.subtitleEn","One point for you! Fantastic!","If you got it, one point for you!"],
  [446,"teacher.segments.19.subtitleJa","あなたに 1てん！ すばらしい！","あたったら 1てん！"],
  [105,"teacher.segments.18.say","One point for you!","If you got it, one point for you!"],
  [105,"teacher.segments.18.subtitleEn","One point for you!","If you got it, one point for you!"],
  [105,"teacher.segments.18.subtitleJa","1てん ゲット！","あたったら 1てん ゲット！"],
  [400,"teacher.segments.19.say","Four hundred points for you!","If you got it, four hundred points for you!"],
  [400,"teacher.segments.19.subtitleEn","Four hundred points for you!","If you got it, four hundred points for you!"],
  [400,"teacher.segments.19.subtitleJa","あなたに 400てん！","あたったら 400てん！"],
  [238,"teacher.segments.19.say","Ding, ding! You win the quiz show! クイズショー ゆうしょう！","Ding, ding! If you got it, you win the quiz show! あたったら ゆうしょう！"],
  [238,"teacher.segments.19.subtitleEn","Ding, ding! You win the quiz show!","Ding, ding! If you got it, you win the quiz show!"],
  [238,"teacher.segments.19.subtitleJa","クイズショーの チャンピオン！ クイズショー ゆうしょう！","あたったら クイズショーの チャンピオン！"],
  [254,"teacher.segments.19.say","Ding, ding! You win the quiz show! ゆうしょう おめでとう！","Ding, ding! If you got it, you win the quiz show! あたったら ゆうしょう！"],
  [254,"teacher.segments.19.subtitleEn","Ding, ding! You win the quiz show!","Ding, ding! If you got it, you win the quiz show!"],
  [254,"teacher.segments.19.subtitleJa","クイズ ショーで ゆうしょう！ ゆうしょう おめでとう！","あたったら クイズ ショーで ゆうしょう！"],
  [944,"teacher.segments.19.say","You win the quiz show!","If you got it, you win the quiz show!"],
  [944,"teacher.segments.19.subtitleEn","You win the quiz show!","If you got it, you win the quiz show!"],
  [944,"teacher.segments.19.subtitleJa","クイズ ショーで ゆうしょうだ！","あたったら クイズ ショーで ゆうしょう！"],
  [386,"teacher.segments.18.say","You win the quiz!","If you got it, you win the quiz!"],
  [386,"teacher.segments.18.subtitleEn","You win the quiz!","If you got it, you win the quiz!"],
  [386,"teacher.segments.18.subtitleJa","クイズに ゆうしょう！","あたったら クイズに ゆうしょう！"],
  [545,"teacher.segments.19.say","Ding, ding, ding! You win!","Ding, ding, ding! Did you get it?"],
  [545,"teacher.segments.19.subtitleEn","Ding, ding, ding! You win!","Ding, ding, ding! Did you get it?"],
  [545,"teacher.segments.19.subtitleJa","あなたの かち！","あたったかな？"],
  [675,"teacher.segments.19.say","You win the golden buzzer!","If you got it, you win the golden buzzer!"],
  [675,"teacher.segments.19.subtitleEn","You win the golden buzzer!","If you got it, you win the golden buzzer!"],
  [675,"teacher.segments.19.subtitleJa","きんの ブザーを あげる！","あたったら きんの ブザーを あげる！"],
  [1065,"teacher.segments.19.say","You win the challenge!","If you got it, you win the challenge!"],
  [1065,"teacher.segments.19.subtitleEn","You win the challenge!","If you got it, you win the challenge!"],
  [1065,"teacher.segments.19.subtitleJa","チャレンジ せいこう！","あたったら チャレンジ せいこう！"],
  [689,"teacher.segments.19.say","You remember everything!","Did you remember?"],
  [689,"teacher.segments.19.subtitleEn","You remember everything!","Did you remember?"],
  [689,"teacher.segments.19.subtitleJa","ぜんぶ おぼえてるね！","おぼえて いたかな？"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_LEFTOVER, ...OPS_RANDOM, ...OPS_SUB];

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
  for (const [f, from, to] of FILE_OPS) {
    const r = readRaw(f);
    const n = r.s.split(from).length - 1;
    if (n === 0) {
      if (r.s.includes(to)) continue;
      throw new Error(`${f}: "${from.slice(0, 60)}" が ない`);
    }
    if (n > 1) throw new Error(`${f}: "${from.slice(0, 60)}" が ${n} か所`);
    r.s = r.s.replace(from, to);
    JSON.parse(r.s);
    r.changed = true;
    changed++;
    console.log(f);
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
