// ループ 184: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop184-content.mjs [--dry]
// つくりかた: node .tmp/build184.mjs（.tmp/qa184a・qa184b・qa184c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [

];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 183 の のこり: L605・L660・L514 と 4年の こたえの 黒板 11 */
export const OPS_LEFTOVER = [
  [605,"teacher.segments.19.say",null,"It's A! Hi, it's Kiko. That sounds friendly. This is Kiko speaking. That sounds polite. Both are good. So smart!"],
  [605,"teacher.segments.19.subtitleEn",null,"It's A! Hi, it's Kiko. That sounds friendly. This is Kiko speaking. That sounds polite. Both are good. So smart!"],
  [605,"teacher.segments.19.subtitleJa",null,"こたえは A！ Hi, it's Kiko は したしい いいかた。This is Kiko speaking は ていねい。どちらも いいね。かしこい！"],
  [605,"teacher.segments.19.slide.items",null,["Hi, it's Kiko."]],
  [660,"teacher.segments.19.say","But wait. Riko found a green leaf on the last page. And a map! It says Green Laboratory.","But wait. Riko says, Look! The last page of the open book has a picture of a green leaf. And a map! It says Green Laboratory. That's our next stop."],
  [660,"teacher.segments.19.subtitleEn","But wait. Riko found a green leaf on the last page. And a map! It says Green Laboratory.","But wait. Riko says, Look! The last page of the open book has a picture of a green leaf. And a map! It says Green Laboratory. That's our next stop."],
  [660,"teacher.segments.19.subtitleJa","でも まって。リコちゃんが さいごの ページに みどりの はっぱを みつけたの。それに ちずも！ みどりの研究所って かいて ある。","でも まって。リコちゃん「見て！ ひらいた 本の さいごの ページに みどりの はっぱの 絵が ある。それに ちずも！ みどりの研究所って かいて ある。つぎは そこに 行こう。」"],
  [514,"teacher.segments.19.say","You can say heavier and lighter.","You can say, A blue whale is heavier than an elephant. You can say lighter than, too."],
  [514,"teacher.segments.19.subtitleEn","You can say heavier and lighter.","You can say, A blue whale is heavier than an elephant. You can say lighter than, too."],
  [514,"teacher.segments.19.subtitleJa","heavier と lighter が いえるし、","「シロナガスクジラは ぞうより おもい。」と いえるね。lighter than（〜より かるい）も いえるし、"],
  [614,"teacher.segments.19.slide.items",null,["The bus leaves at nine."]],
  [615,"teacher.segments.19.slide.items",null,["She said the meeting was at four."]],
  [626,"teacher.segments.19.slide.items",null,["Something is very funny."]],
  [638,"teacher.segments.19.slide.items",null,["Rusty the fox helped her."]],
  [656,"teacher.segments.19.slide.items",null,["courage","Friendship! Courage! Imagination!"]],
  [686,"teacher.segments.19.slide.items",null,["They change only the music."]],
  [747,"teacher.segments.19.slide.items",null,["In the bottom left corner, the girl has two left shoes!"]],
  [748,"teacher.segments.19.slide.items",null,["One night starts the story.","In the end finishes it."]],
  [750,"teacher.segments.19.slide.items",null,["Footsteps!","Great detective work!"]],
  [777,"teacher.segments.18.slide.items",null,["The narrator tells the story."]],
  [778,"teacher.segments.18.slide.items",null,["Just one word."]],
];

/** ランダム 25 レッスン: 黒板に あるのに 先生が いわない・L1087 Oren は おとこのこ ほか */
export const OPS_RANDOM = [
  [1087,"teacher.segments.6.say","I say, Oren was scared.","I say, The girl was scared."],
  [1087,"teacher.segments.6.subtitleEn","I say, Oren was scared.","I say, The girl was scared."],
  [1087,"teacher.segments.6.subtitleJa","わたし「オレンは こわかった。」","わたし「その 女の子は こわかった。」"],
  [429,"teacher.segments.6.say","Haru says, It's digging.","Haru says, It's digging. Look at the dirt!"],
  [429,"teacher.segments.6.subtitleEn","Haru says, It's digging.","Haru says, It's digging. Look at the dirt!"],
  [429,"teacher.segments.6.subtitleJa","ハルくん「あなを ほってる。」","ハルくん「あなを ほってる。つちを 見て！」"],
  [429,"teacher.segments.7.say","Kiko says, Now it's","Kiko says, Oh, now it's"],
  [429,"teacher.segments.7.subtitleEn","Kiko says, Now it's","Kiko says, Oh, now it's"],
  [429,"teacher.segments.7.say","Riko says, Yes, it is! Can I","Riko says, Yes, it is! It wants to play. Can I"],
  [429,"teacher.segments.7.subtitleEn","Riko says, Yes, it is! Can I","Riko says, Yes, it is! It wants to play. Can I"],
  [429,"teacher.segments.7.subtitleJa","キコちゃん「こんどは","キコちゃん「あっ、こんどは"],
  [429,"teacher.segments.7.subtitleJa","「うん、ふってる！ いぬを","「うん、ふってる！ あそびたいんだね。いぬを"],
  [806,"teacher.segments.6.say","What are you going to do next week?","What are you going to do next week? Let's make a plan."],
  [806,"teacher.segments.6.subtitleEn","What are you going to do next week?","What are you going to do next week? Let's make a plan."],
  [806,"teacher.segments.6.subtitleJa","「らいしゅうは なにを する つもり？」","「らいしゅうは なにを する つもり？ けいかくを たてよう。」"],
  [806,"teacher.segments.7.say","Haru laughs. Can I have some?","Haru laughs. Can I have some, Birimo? I'm going to walk to your house!"],
  [806,"teacher.segments.7.subtitleEn","Haru laughs. Can I have some?","Haru laughs. Can I have some, Birimo? I'm going to walk to your house!"],
  [806,"teacher.segments.7.subtitleJa","「ぼくにも くれる？」","「ビリモ、ぼくにも くれる？ きみの いえまで あるいて いくよ！」"],
  [1188,"teacher.segments.6.say","into another language. Haru","into another language. That's so cool. Haru"],
  [1188,"teacher.segments.6.subtitleEn","into another language. Haru","into another language. That's so cool. Haru"],
  [1188,"teacher.segments.6.subtitleJa","べつの ことばに かえてる。」","べつの ことばに かえてる。すごく かっこいい。」"],
  [1188,"teacher.segments.7.say","from other countries. Kiko says,","from other countries. What about you, Kiko? Kiko says,"],
  [1188,"teacher.segments.7.subtitleEn","from other countries. Kiko says,","from other countries. What about you, Kiko? Kiko says,"],
  [1188,"teacher.segments.7.subtitleJa","読みたいの。」","読みたいの。キコちゃんは？」"],
  [1188,"teacher.segments.8.say","I laugh. That's a real skill, too.","I laugh. Ha ha! That's a real skill, too. English can open so many doors."],
  [1188,"teacher.segments.8.subtitleEn","I laugh. That's a real skill, too.","I laugh. Ha ha! That's a real skill, too. English can open so many doors."],
  [1188,"teacher.segments.8.subtitleJa","「それも ほんとうに だいじな ちからだね。」","「あはは！ それも ほんとうに だいじな ちからだね。英語は たくさんの とびらを ひらいて くれるよ。」"],
  [1097,"teacher.segments.6.say","Kiko reads her first try. Once there was a girl named Aria. She was nice.","Kiko reads her first try. My first line was, Once there was a girl named Aria. She was nice. Is that OK?"],
  [1097,"teacher.segments.6.subtitleEn","Kiko reads her first try. Once there was a girl named Aria. She was nice.","Kiko reads her first try. My first line was, Once there was a girl named Aria. She was nice. Is that OK?"],
  [1097,"teacher.segments.6.subtitleJa","「むかし、アリアと いう 女の子が いました。その子は いい子でした。」","「わたしの さいしょの 文は、『むかし、アリアと いう 女の子が いました。その子は いい子でした。』 これで いい？」"],
  [1097,"teacher.segments.7.say","goosebumps! Which beginning","goosebumps! Birimo, which beginning"],
  [1097,"teacher.segments.7.subtitleEn","goosebumps! Which beginning","goosebumps! Birimo, which beginning"],
  [1097,"teacher.segments.7.subtitleJa","どっちの 書き出しが","ビリモ、どっちの 書き出しが"],
  [1043,"teacher.segments.6.say","Birimo is playing a boy","Birimo says, I'm playing a boy"],
  [1043,"teacher.segments.6.subtitleEn","Birimo is playing a boy","Birimo says, I'm playing a boy"],
  [1043,"teacher.segments.6.subtitleJa","ビリモは サルを かいたい 男の子の やく！「ぼくの","ビリモ「ぼく、サルを かいたい 男の子の やく！ ぼくの"],
  [971,"teacher.segments.20.say","No batteries, no light.","No batteries, no light. Don't forget the batteries for the flashlight."],
  [971,"teacher.segments.20.subtitleEn","No batteries, no light.","No batteries, no light. Don't forget the batteries for the flashlight."],
  [971,"teacher.segments.20.subtitleJa","あかりは つかない。","あかりは つかない。かいちゅうでんとうの でんちを わすれないでね。"],
  [978,"teacher.segments.6.say","Riko reads a card. Get under your desk.","Riko reads a card. This card says, “Get under your desk.”"],
  [978,"teacher.segments.6.subtitleEn","Riko reads a card. Get under your desk.","Riko reads a card. This card says, “Get under your desk.”"],
  [978,"teacher.segments.6.subtitleJa","「つくえの 下に もぐる。さいしょの","「この カードには『つくえの 下に もぐる』と 書いて ある。さいしょの"],
  [724,"teacher.segments.8.say","Big or small?","Is the box big or small? It's small."],
  [724,"teacher.segments.8.subtitleEn","Big or small?","Is the box big or small? It's small."],
  [724,"teacher.segments.8.say","Look, Haru says, It's","Haru says, Look at Birimo's picture! It's"],
  [724,"teacher.segments.8.subtitleEn","Look, Haru says, It's","Haru says, Look at Birimo's picture! It's"],
  [724,"teacher.segments.8.subtitleJa","おおきい？ ちいさい？","「はこは おおきい？ ちいさい？」「ちいさいよ。」"],
  [724,"teacher.segments.8.subtitleJa","ほら、ハルくん「ほとんど","ハルくん「ビリモの えを 見て！ ほとんど"],
];

/** 1・2年の こたえ（L1〜400）: 先生が こたえを いう・黒板は いう ことば だけ */
export const OPS_GRADE12 = [
  [192,"teacher.segments.18.slide.items",null,["I have P.E. and science."]],
  [193,"teacher.segments.19.slide.items",null,["No, I don't."]],
  [211,"teacher.segments.19.slide.items",null,["Where is the zoo?"]],
  [214,"teacher.segments.19.slide.items",null,["Between the park and the bookstore."]],
  [217,"teacher.segments.19.slide.items",null,["No, thank you."]],
  [218,"teacher.segments.19.slide.items",null,["Three hundred yen."]],
  [224,"teacher.segments.19.slide.items",null,["Mochi is chewy."]],
  [229,"teacher.segments.19.slide.items",null,["She helps people."]],
  [243,"teacher.segments.19.slide.items",null,["Please call me Bibi."]],
  [246,"teacher.segments.19.slide.items",null,["I get up at five."]],
  [261,"teacher.segments.19.slide.items",null,["I saw a big fish."]],
  [263,"teacher.segments.19.slide.items",null,["I enjoyed the fireworks."]],
  [264,"teacher.segments.19.slide.items",null,["I watched a movie."]],
  [270,"teacher.segments.18.slide.items",null,["I went to the sea. It was fun."]],
  [287,"teacher.segments.19.slide.items",null,["It's spicy."]],
  [288,"teacher.segments.18.slide.items",null,["The museum. You can see dinosaurs!"]],
  [323,"teacher.segments.19.slide.items",null,["Because you were kind to me."]],
  [376,"teacher.segments.19.slide.items",null,["What is his job?"]],
  [194,"teacher.segments.19.say",null,"It's B! My favorite subject is art. Lunch is yummy, but it's not a subject! Good thinking! ビリモも にこにこ してるよ。"],
  [194,"teacher.segments.19.subtitleEn",null,"It's B! My favorite subject is art. Lunch is yummy, but it's not a subject! Good thinking!"],
  [194,"teacher.segments.19.subtitleJa",null,"こたえは B！「いちばんは ずこう。」 きゅうしょくは おいしいけど、きょうかじゃ ないね！ よく かんがえたね！ ビリモも にこにこ してるよ。"],
  [197,"teacher.segments.18.say",null,"It's A! He can run fast. Haru is a boy, so we say he. Well done! おとこの ひとは he だね。"],
  [197,"teacher.segments.18.subtitleEn",null,"It's A! He can run fast. Haru is a boy, so we say he. Well done!"],
  [197,"teacher.segments.18.subtitleJa",null,"こたえは A！「He can run fast.」 ハルくんは おとこのこ だから he。よく できたね！ おとこの ひとは he だね。"],
  [200,"teacher.segments.19.say",null,"It's A! She can dance well. Kiko is a girl, so we say she. For Haru and Birimo, we say he. Perfect! he と she、ばっちり だね。"],
  [200,"teacher.segments.19.subtitleEn",null,"It's A! She can dance well. Kiko is a girl, so we say she. For Haru and Birimo, we say he. Perfect!"],
  [200,"teacher.segments.19.subtitleJa",null,"こたえは A！「She can dance well.」 キコちゃんは おんなのこ だから she。ハルくんと ビリモは he。かんぺき！ he と she、ばっちり だね。"],
  [200,"teacher.segments.19.slide.items",null,["She can dance well."]],
  [223,"teacher.segments.19.say",null,"It's A! We have Tanabata in July. Months use in. Boom! Your answer sparkles! つきの まえは いつも in だね。"],
  [223,"teacher.segments.19.subtitleEn",null,"It's A! We have Tanabata in July. Months use in. Boom! Your answer sparkles!"],
  [223,"teacher.segments.19.subtitleJa",null,"こたえは A！「We have Tanabata in July.」 つきには in を つかうよ。ドーン！ キラキラの こたえ！ つきの まえは いつも in だね。"],
  [231,"teacher.segments.19.say",null,"It's A! We have a library in our town. Our means me and my friends. Fantastic! our は わたしたちの！"],
  [231,"teacher.segments.19.subtitleEn",null,"It's A! We have a library in our town. Our means me and my friends. Fantastic!"],
  [231,"teacher.segments.19.subtitleJa",null,"こたえは A！「We have a library in our town.」 our は「わたしと ともだちの」。すばらしい！ our は「わたしたちの」！"],
  [231,"teacher.segments.19.slide.items",null,["We have a library in our town."]],
  [233,"teacher.segments.19.say",null,"It's A! I like swimming. A pool for swimming. Super thinking! プールと およぐ、ぴったり！"],
  [233,"teacher.segments.19.subtitleEn",null,"It's A! I like swimming. A pool for swimming. Super thinking!"],
  [233,"teacher.segments.19.subtitleJa",null,"こたえは A！「I like swimming.」 プールは およぐ ところ。よく かんがえたね！ プールと およぐ、ぴったり！"],
  [236,"teacher.segments.19.say",null,"It's A! She can speak three languages. Can tells what someone can do. Super! できる ことは can だね。"],
  [236,"teacher.segments.19.subtitleEn",null,"It's A! She can speak three languages. Can tells what someone can do. Super!"],
  [236,"teacher.segments.19.subtitleJa",null,"こたえは A！「She can speak three languages.」 can は「できる こと」を つたえるよ。すごい！ できる ことは can だね。"],
  [237,"teacher.segments.19.say",null,"It's A! Turn right at the second corner. You're a great guide! 2ばんめの かど、せいかい！"],
  [237,"teacher.segments.19.subtitleEn",null,"It's A! Turn right at the second corner. You're a great guide!"],
  [237,"teacher.segments.19.subtitleJa",null,"こたえは A！「Turn right at the second corner.」 すばらしい ガイドだね！ 2ばんめの かど、せいかい！"],
  [247,"teacher.segments.19.say",null,"It's A! I usually walk to school. \"Usually\" comes right after \"I.\" You're a pro! I の すぐ あとだね。"],
  [247,"teacher.segments.19.subtitleEn",null,"It's A! I usually walk to school. \"Usually\" comes right after \"I.\" You're a pro!"],
  [247,"teacher.segments.19.subtitleJa",null,"こたえは A！「I usually walk to school.」 usually は I の すぐ あと。プロだね！ I の すぐ あとだね。"],
  [253,"teacher.segments.19.say",null,"It's A! You can see kangaroos in Australia. In Germany, you can visit old castles. Perfect! よく しってるね！"],
  [253,"teacher.segments.19.subtitleEn",null,"It's A! You can see kangaroos in Australia. In Germany, you can visit old castles. Perfect!"],
  [253,"teacher.segments.19.subtitleJa",null,"こたえは A！「オーストラリアでは カンガルーが みられる。」 ドイツでは ふるい おしろに いけるね。かんぺき！ よく しってるね！"],
  [253,"teacher.segments.19.slide.items",null,["You can see kangaroos in Australia."]],
  [296,"teacher.segments.19.say",null,"It's B! Sea turtles are in danger. The problem comes first. Then \"We can,\" then \"Let's.\" You're a speech star! せいかい！"],
  [296,"teacher.segments.19.subtitleEn",null,"It's B! Sea turtles are in danger. The problem comes first. Then \"We can,\" then \"Let's.\" You're a speech star!"],
  [296,"teacher.segments.19.subtitleJa",null,"こたえは B！「Sea turtles are in danger.」 もんだいが さいしょ。つぎに We can、そして Let's。あなたは スピーチの スター！ せいかい！"],
  [322,"teacher.segments.19.say",null,"It's B! I would like to say thank you. So polite! I'm smiling from ear to ear. ばっちり！"],
  [322,"teacher.segments.19.subtitleEn",null,"It's B! I would like to say thank you. So polite! I'm smiling from ear to ear."],
  [322,"teacher.segments.19.subtitleJa",null,"こたえは B！「I would like to say thank you.」 とても ていねい！ わたし にっこにこ。ばっちり！"],
  [326,"teacher.segments.19.say",null,"It's A! My best memory is the school trip. Memory first, then dream, then because. You're a speech pro! さすが！"],
  [326,"teacher.segments.19.subtitleEn",null,"It's A! My best memory is the school trip. Memory first, then dream, then because. You're a speech pro!"],
  [326,"teacher.segments.19.subtitleJa",null,"こたえは A！「My best memory is the school trip.」 まず おもいで、つぎに ゆめ、そして because。スピーチの プロだね！ さすが！"],
  [327,"teacher.segments.19.say",null,"It's B! She wants to be a singer. Wants, with an S. You're the winner! Ten points! だいせいかい！"],
  [327,"teacher.segments.19.subtitleEn",null,"It's B! She wants to be a singer. Wants, with an S. You're the winner! Ten points!"],
  [327,"teacher.segments.19.subtitleJa",null,"こたえは B！「She wants to be a singer.」 wants、S が つくよ。あなたが チャンピオン！ 10てん！ だいせいかい！"],
  [341,"teacher.segments.19.say",null,"It's A! I get up at seven. Seven is a time. The station is a place! Great listening! よく できたね！"],
  [341,"teacher.segments.19.subtitleEn",null,"It's A! I get up at seven. Seven is a time. The station is a place! Great listening!"],
  [341,"teacher.segments.19.subtitleJa",null,"こたえは A！「I get up at seven.」 7じは じかん。えきは ばしょだよ！ よく きけたね！ よく できたね！"],
  [341,"teacher.segments.19.slide.items",null,["I get up at seven."]],
  [343,"teacher.segments.19.say",null,"It's A! They have six classes a day. Six lunches is Birimo's dream! いい こたえ！"],
  [343,"teacher.segments.19.subtitleEn",null,"It's A! They have six classes a day. Six lunches is Birimo's dream!"],
  [343,"teacher.segments.19.subtitleJa",null,"こたえは A！「They have six classes a day.」 6かいの きゅうしょくは ビリモの ゆめだね！ いい こたえ！"],
  [346,"teacher.segments.19.say",null,"It's B! I went to the sea in summer. Did means the past, so we say went. Wonderful! すばらしい！"],
  [346,"teacher.segments.19.subtitleEn",null,"It's B! I went to the sea in summer. Did means the past, so we say went. Wonderful!"],
  [346,"teacher.segments.19.subtitleJa",null,"こたえは B！「I went to the sea in summer.」 did は すぎた ことだから went を つかうよ。すばらしい！"],
  [353,"teacher.segments.19.say",null,"It's B! Because I can ski. A why question gets a because answer. Fantastic! りゆうは because だね。"],
  [353,"teacher.segments.19.subtitleEn",null,"It's B! Because I can ski. A why question gets a because answer. Fantastic!"],
  [353,"teacher.segments.19.subtitleJa",null,"こたえは B！「Because I can ski.」 why の しつもんには because で こたえる。すばらしい！ りゆうは because だね。"],
  [362,"teacher.segments.19.say",null,"It's B! The ship leaves at seven. One ship, leaves. Toot, toot! You're ready to sail!"],
  [362,"teacher.segments.19.subtitleEn",null,"It's B! The ship leaves at seven. One ship, leaves. Toot, toot! You're ready to sail!"],
  [362,"teacher.segments.19.subtitleJa",null,"こたえは B！「The ship leaves at seven.」 ふね ひとつだから leaves。ポーポー！ しゅっこうの じゅんび ばっちり！"],
  [366,"teacher.segments.19.say",null,"It's B! My mom washes the car. S H, then E S. Sparkly clean! Great job!"],
  [366,"teacher.segments.19.subtitleEn",null,"It's B! My mom washes the car. S H, then E S. Sparkly clean! Great job!"],
  [366,"teacher.segments.19.subtitleJa",null,"こたえは B！「My mom washes the car.」 sh の あとは es。ピカピカ！ よく できました！"],
  [366,"teacher.segments.19.slide.items",null,["My mom washes the car."]],
  [367,"teacher.segments.19.say",null,"It's B! She teaches me their names. C H, then E S. Tweet, tweet! The birds are clapping for you!"],
  [367,"teacher.segments.19.subtitleEn",null,"It's B! She teaches me their names. C H, then E S. Tweet, tweet! The birds are clapping for you!"],
  [367,"teacher.segments.19.subtitleJa",null,"こたえは B！「She teaches me their names.」 ch の あとは es。ピヨピヨ！ とりたちも はくしゅ して いるよ！"],
  [368,"teacher.segments.19.say",null,"It's B! He doesn't like spiders. After doesn't, no S. You didn't fall into the spider trap. Amazing!"],
  [368,"teacher.segments.19.subtitleEn",null,"It's B! He doesn't like spiders. After doesn't, no S. You didn't fall into the spider trap. Amazing!"],
  [368,"teacher.segments.19.subtitleJa",null,"こたえは B！「He doesn't like spiders.」 doesn't の あとは s なし。クモの わなに ひっかからなかったね。すごい！"],
  [388,"teacher.segments.18.say",null,"It's B! Bridge. B, r, i, d, g, e. There's a d! Better than Birimo. Great job!"],
  [388,"teacher.segments.18.subtitleEn",null,"It's B! Bridge. B, r, i, d, g, e. There's a d! Better than Birimo. Great job!"],
  [388,"teacher.segments.18.subtitleJa",null,"こたえは B！ bridge。b、r、i、d、g、e。d が あるよ！ ビリモより じょうず。よく できました！"],
  [389,"teacher.segments.18.say",null,"It's B! The baker doesn't sleep late. With doesn't, no s on sleep. You're a harbor expert!"],
  [389,"teacher.segments.18.subtitleEn",null,"It's B! The baker doesn't sleep late. With doesn't, no s on sleep. You're a harbor expert!"],
  [389,"teacher.segments.18.subtitleJa",null,"こたえは B！「The baker doesn't sleep late.」 doesn't の ときは sleep に s は つかない。みなとの はかせ だね！"],
  [391,"teacher.segments.19.say",null,"It's B! There are many shops. Many shops, so we say are. You're a market expert already!"],
  [391,"teacher.segments.19.subtitleEn",null,"It's B! There are many shops. Many shops, so we say are. You're a market expert already!"],
  [391,"teacher.segments.19.subtitleJa",null,"こたえは B！「There are many shops.」 おみせが たくさん だから are。もう いちばの たつじんだね！"],
  [393,"teacher.segments.19.say",null,"It's B! Can I have some bread? We don't say a bread. You're a top baker's helper!"],
  [393,"teacher.segments.19.subtitleEn",null,"It's B! Can I have some bread? We don't say a bread. You're a top baker's helper!"],
  [393,"teacher.segments.19.subtitleJa",null,"こたえは B！「Can I have some bread?」 bread に a は つけない。パンやさんの すごい おてつだいさん！"],
  [394,"teacher.segments.19.say",null,"It's B! Two glasses of milk, please. Glasses, with E S at the end. Cheers to you, superstar!"],
  [394,"teacher.segments.19.subtitleEn",null,"It's B! Two glasses of milk, please. Glasses, with E S at the end. Cheers to you, superstar!"],
  [394,"teacher.segments.19.subtitleJa",null,"こたえは B！「Two glasses of milk, please.」 ふたつだから glasses、おわりに es。かんぱい、スーパースター！"],
  [396,"teacher.segments.19.say",null,"It's B! How much are these socks? Two socks, so we say are. You're a shopping star!"],
  [396,"teacher.segments.19.subtitleEn",null,"It's B! How much are these socks? Two socks, so we say are. You're a shopping star!"],
  [396,"teacher.segments.19.subtitleJa",null,"こたえは B！「How much are these socks?」 くつしたは ふたつ だから are。おかいものの スター！"],
  [398,"teacher.segments.19.say",null,"It's B! That's too expensive. Too much money! Smart shopper!"],
  [398,"teacher.segments.19.subtitleEn",null,"It's B! That's too expensive. Too much money! Smart shopper!"],
  [398,"teacher.segments.19.subtitleJa",null,"こたえは B！「That's too expensive.」 おかねが かかりすぎ。かしこい おかいもの！"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_LEFTOVER, ...OPS_RANDOM, ...OPS_GRADE12];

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
