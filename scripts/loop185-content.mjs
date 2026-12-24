// ループ 185: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop185-content.mjs [--dry]
// つくりかた: node .tmp/build185.mjs（.tmp/qa185a・qa185b・qa185c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [10,300,"\"ウミガメは あぶないんだ。\"","\"ウミガメが あぶない めに あっているよ。\""],
  [10,300,"\"Yes! Strong words!\", \"そう！ つよい ことば！\"","\"Yes! Good thinking!\", \"そう！ よく かんがえたね！\""],
  [12,343,"\"Oh! One less!\", \"そう！ 1つ すくないね！\"","\"Oh! One less!\", \"へえ！ 1つ すくないね！\""],
  [11,314,"\"I want to be a teacher! Like our teacher!\", \"わたしは せんせいに なりたい！ わたしたちの せんせい みたいに！\"","\"I want to be a teacher! Like Ms. Emma!\", \"わたしは せんせいに なりたい！ エマせんせい みたいに！\""],
];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 184 の のこり（L450・L942・2〜3年の せつめいの 黒板・L777／L778）と 5・6年の こたえ（scan 801〜1200） */
export const OPS_LEFTOVER = [
  [450,"teacher.segments.8.say",null,"Here's the point. A live report has three steps. Look! Haru is flying a kite. Riko and Kiko are dancing. First, say Look! Then say who is doing what. ひとりは is、ふたりは are。 Then cheer. Keep going, everyone! Great!"],
  [450,"teacher.segments.8.subtitleEn",null,"Here's the point. A live report has three steps. Look! Haru is flying a kite. Riko and Kiko are dancing. First, say Look! Then say who is doing what. Then cheer. Keep going, everyone! Great!"],
  [450,"teacher.segments.8.subtitleJa",null,"ポイント。じっきょうは 3つの ステップ。「みて！ ハルくんが たこを あげている。リコちゃんと キコちゃんが おどっている。」 まず Look!、それから だれが なにを しているか。ひとりなら is、ふたりなら are。さいごに おうえん。Keep going, everyone! いいね！"],
  [942,"teacher.segments.7.slide.items",null,["Where is the river?","I'm playing Fen! It's located in the eastern part of the country."]],
  [942,"teacher.segments.8.say","Here's the point. Located in the north. For a big area, say, in the eastern part of the country.","Here's the point. The mountains are located in the north. For a big area, say, It's located in the eastern part of the country."],
  [942,"teacher.segments.8.subtitleEn","Here's the point. Located in the north. For a big area, say, in the eastern part of the country.","Here's the point. The mountains are located in the north. For a big area, say, It's located in the eastern part of the country."],
  [942,"teacher.segments.8.subtitleJa","ポイント。「きたに ある」。ひろい ところなら「～の ひがしの ほうに」と いうよ。","ポイント。「山なみは きたに ある」。ひろい ところなら「くにの ひがしの ほうに ある」と いうよ。"],
  [942,"teacher.segments.8.slide.items",null,["The mountains are located in the north.","Where is the river? ― It's located in the eastern part of the country."]],
  [216,"teacher.segments.8.say","In a restaurant, say \"I'd like.\" It's polite. And add \"please\" at the end.","In a restaurant, you hear, What would you like? Say, I'd like a hamburger, please. It's polite. Add \"please\" at the end."],
  [216,"teacher.segments.8.subtitleEn","In a restaurant, say \"I'd like.\" It's polite. And add \"please\" at the end.","In a restaurant, you hear, What would you like? Say, I'd like a hamburger, please. It's polite. Add \"please\" at the end."],
  [216,"teacher.segments.8.subtitleJa","レストランでは I'd like と いおう。ていねいだよ。さいごに please も つけてね。","レストランでは What would you like?（なにに しますか？）と きかれるよ。I'd like a hamburger, please. と いおう。ていねいだよ。さいごに please を つけてね。"],
  [241,"teacher.segments.8.say","Drawing, running, flying. I'm good at running, too.","I'm good at drawing. I'm good at running, too."],
  [241,"teacher.segments.8.subtitleEn","Drawing, running, flying. I'm good at running, too.","I'm good at drawing. I'm good at running, too."],
  [241,"teacher.segments.8.subtitleJa","drawing、running、flying。「はしるのも とくい。」","「えを かくのが とくい。」「はしるのも とくい。」"],
  [325,"teacher.segments.8.say","And a reason with because.","And a reason with because. We did our best because you helped us."],
  [325,"teacher.segments.8.subtitleEn","And a reason with because.","And a reason with because. We did our best because you helped us."],
  [325,"teacher.segments.8.subtitleJa","そして because で りゆう。","そして because で りゆう。「たすけて くれたから、がんばれました。」 "],
  [351,"teacher.segments.8.say","Asking about a person? Use who. Asking about a thing? Use what.","Asking about a person? Use who. Who is your hero? Asking about a thing? Use what. What is your favorite food?"],
  [351,"teacher.segments.8.subtitleEn","Asking about a person? Use who. Asking about a thing? Use what.","Asking about a person? Use who. Who is your hero? Asking about a thing? Use what. What is your favorite food?"],
  [351,"teacher.segments.8.subtitleJa","それなら who。ものの ことを きく？ それなら what。こたえは My hero is… や It's… で。","それなら who。Who is your hero?（ヒーローは だれ？） ものの ことを きく？ それなら what。What is your favorite food?（すきな たべものは なに？） こたえは My hero is my coach.（ヒーローは コーチ。）や It's pizza. で。"],
  [351,"teacher.segments.8.slide.items",null,["Who is your hero?","What is your favorite food?","My hero is my coach."]],
  [387,"teacher.segments.8.say","She always has a notebook.","She always has a notebook in her bag."],
  [387,"teacher.segments.8.subtitleEn","She always has a notebook.","She always has a notebook in her bag."],
  [387,"teacher.segments.8.subtitleJa","She always has a notebook.","She always has a notebook in her bag."],
  [398,"teacher.segments.8.say",null,"Here's the point. Too means more than you want. That's too expensive! Cheaper means it costs less. Ask nicely, Do you have a cheaper one? And smile. cheaper は もっと やすい だよ。"],
  [398,"teacher.segments.8.subtitleEn",null,"Here's the point. Too means more than you want. That's too expensive! Cheaper means it costs less. Ask nicely, Do you have a cheaper one? And smile."],
  [398,"teacher.segments.8.subtitleJa",null,"ポイント。too は「〜すぎる」。That's too expensive. は「たかすぎる」！ cheaper は ねだんが ひくい ほう。やさしく Do you have a cheaper one?（もっと やすいのは ありますか？）と きいて、にっこりね。cheaper は「もっと やすい」だよ。"],
  [401,"teacher.segments.8.say","We can count them, so we say there are. Cheese? We don't count it, so we say there is some.","We can count them, so we say, There are carrots and onions. Cheese? We don't count it, so we say, There is some cheese, too."],
  [401,"teacher.segments.8.subtitleEn","We can count them, so we say there are. Cheese? We don't count it, so we say there is some.","We can count them, so we say, There are carrots and onions. Cheese? We don't count it, so we say, There is some cheese, too."],
  [401,"teacher.segments.8.subtitleJa","かぞえられるから there are。チーズは？ かぞえないから there is some。","かぞえられるから There are carrots and onions.（にんじんと たまねぎが ある。） チーズは？ かぞえないから There is some cheese, too.（チーズも ある。） "],
  [777,"teacher.segments.19.slide.items",null,["Narrator: One day, a fox found a magic hat.","Fox: \"Look at my new hat!\""]],
  [778,"teacher.segments.19.slide.items",null,["You can make a story one word at a time.","It's your turn!"]],
  [724,"teacher.segments.8.slide.items",null,["Is the box big or small?","It's small.","Look at Birimo's picture! It's almost the same!"]],
  [821,"teacher.segments.18.say","It's A! Why asks","It's A! Because I love snow. Why asks"],
  [821,"teacher.segments.18.subtitleEn","It's A! Why asks","It's A! Because I love snow. Why asks"],
  [821,"teacher.segments.18.subtitleJa","こたえは A！ why","こたえは A！「Because I love snow.」 why"],
  [827,"teacher.segments.19.say","It's A! Made of","It's A! It's made of paper. Made of"],
  [827,"teacher.segments.19.subtitleEn","It's A! Made of","It's A! It's made of paper. Made of"],
  [827,"teacher.segments.19.subtitleJa","こたえは A！ made of","こたえは A！「It's made of paper.」 made of"],
  [828,"teacher.segments.19.say","It's A! Scarves","It's A! It must be a bird! Scarves"],
  [828,"teacher.segments.19.subtitleEn","It's A! Scarves","It's A! It must be a bird! Scarves"],
  [828,"teacher.segments.19.subtitleJa","こたえは A！ マフラー","こたえは A！「とりに ちがいない！」 マフラー"],
  [843,"teacher.segments.19.say","It's A! For example shows","It's A! For example, they wash their faces every day. For example shows"],
  [843,"teacher.segments.19.subtitleEn","It's A! For example shows","It's A! For example, they wash their faces every day. For example shows"],
  [843,"teacher.segments.19.subtitleJa","こたえは A！ For example","こたえは A！「たとえば、まいにち かおを あらうの。」 For example"],
  [867,"teacher.segments.18.say","It's A! Asking","It's A! What do you mean by hard? Asking"],
  [867,"teacher.segments.18.subtitleEn","It's A! Asking","It's A! What do you mean by hard? Asking"],
  [867,"teacher.segments.18.subtitleJa","こたえは A！ いみを","こたえは A！「たいへんって どういう いみ？」 いみを"],
  [882,"teacher.segments.20.say","It's B! Now we know","It's B! My idea is a bag that follows you. Now we know"],
  [882,"teacher.segments.20.subtitleEn","It's B! Now we know","It's B! My idea is a bag that follows you. Now we know"],
  [882,"teacher.segments.20.subtitleJa","こたえは B！ かばんが","こたえは B！「わたしの アイデアは、ついて くる かばん。」 かばんが"],
  [889,"teacher.segments.20.say","It's B! Spiders","It's B! Let's check it in a book. Spiders"],
  [889,"teacher.segments.20.subtitleEn","It's B! Spiders","It's B! Let's check it in a book. Spiders"],
  [889,"teacher.segments.20.subtitleJa","こたえは B！ クモ","こたえは B！ 本で たしかめよう。クモ"],
  [894,"teacher.segments.19.say","It's B! Smoke","It's B! The sun, the wind, and water. Smoke"],
  [894,"teacher.segments.19.subtitleEn","It's B! Smoke","It's B! The sun, the wind, and water. Smoke"],
  [894,"teacher.segments.19.subtitleJa","こたえは B！ けむり","こたえは B！ たいよう、かぜ、そして みず。けむり"],
  [925,"teacher.segments.19.say","It's B! Start with I'd like to talk about, and end","It's B! I'd like to talk about my hero. Start like this, and end"],
  [925,"teacher.segments.19.subtitleEn","It's B! Start with I'd like to talk about, and end","It's B! I'd like to talk about my hero. Start like this, and end"],
  [925,"teacher.segments.19.subtitleJa","こたえは B！「～に ついて おはなし します」で はじめて","こたえは B！「わたしの ヒーローに ついて おはなし します。」 こう はじめて"],
  [934,"teacher.segments.19.say","It's A! Freezing","It's A! It's hot and rainy all year. Freezing"],
  [934,"teacher.segments.19.subtitleEn","It's A! Freezing","It's A! It's hot and rainy all year. Freezing"],
  [934,"teacher.segments.19.subtitleJa","こたえは A！ 1ねんじゅう さむい","こたえは A！ 1ねんじゅう あつくて あめが おおい。1ねんじゅう さむい"],
  [948,"teacher.segments.20.say","It's B! Forty is twice twenty","It's B! There are twice as many camels as horses. Forty is twice twenty"],
  [948,"teacher.segments.20.subtitleEn","It's B! Forty is twice twenty","It's B! There are twice as many camels as horses. Forty is twice twenty"],
  [948,"teacher.segments.20.subtitleJa","こたえは B！ 40は","こたえは B！「ラクダは ウマの 2ばい いる。」 40は"],
  [948,"teacher.segments.20.slide.items",null,["There are twice as many camels as horses."]],
  [949,"teacher.segments.20.say","It's A! Our planet","It's A! Water. About seventy percent of Earth's surface is water. Our planet"],
  [949,"teacher.segments.20.subtitleEn","It's A! Our planet","It's A! Water. About seventy percent of Earth's surface is water. Our planet"],
  [949,"teacher.segments.20.subtitleJa","こたえは A！ わたしたち","こたえは A！ 水。ちきゅうの ひょうめんの やく 70パーセントは 水だよ。わたしたち"],
  [956,"teacher.segments.19.say","It's B! Plants","It's B! She saw green plants and birds. Plants"],
  [956,"teacher.segments.19.subtitleEn","It's B! Plants","It's B! She saw green plants and birds. Plants"],
  [956,"teacher.segments.19.subtitleJa","こたえは B！ しょくぶつ","こたえは B！ みどりの しょくぶつと 鳥を 見たから。しょくぶつ"],
  [958,"teacher.segments.20.say","It's B! The words","It's B! I think planting trees is a great idea. The words"],
  [958,"teacher.segments.20.subtitleEn","It's B! The words","It's B! I think planting trees is a great idea. The words"],
  [958,"teacher.segments.20.subtitleJa","こたえは B！ I think","こたえは B！「木を うえるのは いい かんがえだと おもう。」 I think"],
  [965,"teacher.segments.19.say","It's B! Very, very slowly.","It's B! As fast as your fingernails grow. Very, very slowly."],
  [965,"teacher.segments.19.subtitleEn","It's B! Very, very slowly.","It's B! As fast as your fingernails grow. Very, very slowly."],
  [965,"teacher.segments.19.subtitleJa","こたえは B！ とっても","こたえは B！ つめが のびる くらいの はやさ。とっても"],
  [973,"teacher.segments.19.say","It's B! It's the exact spot","It's B! By the big camphor tree at the gate. It's the exact spot"],
  [973,"teacher.segments.19.subtitleEn","It's B! It's the exact spot","It's B! By the big camphor tree at the gate. It's the exact spot"],
  [973,"teacher.segments.19.subtitleJa","こたえは B！ ぴったり","こたえは B！ もんの そばの 大きな クスノキの ところ。ぴったり"],
  [973,"teacher.segments.19.slide.items",null,["By the big camphor tree at the gate."]],
  [1008,"teacher.segments.18.say","It's A! Instead means","It's A! Could I have a different soup instead? Instead means"],
  [1008,"teacher.segments.18.subtitleEn","It's A! Instead means","It's A! Could I have a different soup instead? Instead means"],
  [1008,"teacher.segments.18.subtitleJa","こたえは A！ instead","こたえは A！「かわりに ちがう スープを もらえますか？」 instead"],
  [1038,"teacher.segments.19.say","It's B! Both sides","It's B! A garden and a small playground. Both sides"],
  [1038,"teacher.segments.19.subtitleEn","It's B! Both sides","It's B! A garden and a small playground. Both sides"],
  [1038,"teacher.segments.19.subtitleJa","こたえは B！ どちらも","こたえは B！ 花だんと 小さな あそびば。どちらも"],
  [1054,"teacher.segments.19.say","It's A! Big eyes","It's A! To catch tiny bits of light. Big eyes"],
  [1054,"teacher.segments.19.subtitleEn","It's A! Big eyes","It's A! To catch tiny bits of light. Big eyes"],
  [1054,"teacher.segments.19.subtitleJa","こたえは A！ 大きな","こたえは A！ 小さな ひかりを とらえる ため。大きな"],
  [1054,"teacher.segments.19.slide.items",null,["To catch tiny bits of light."]],
  [1059,"teacher.segments.18.say","It's B! No author","It's B! I don't think so. No author"],
  [1059,"teacher.segments.18.subtitleEn","It's B! No author","It's B! I don't think so. No author"],
  [1059,"teacher.segments.18.subtitleJa","こたえは B！ かいた","こたえは B！「そうは おもわない。」 かいた"],
  [1103,"teacher.segments.19.say","It's B! Kind words first","It's B! I loved the part where the cat turned pink. Kind words first"],
  [1103,"teacher.segments.19.subtitleEn","It's B! Kind words first","It's B! I loved the part where the cat turned pink. Kind words first"],
  [1103,"teacher.segments.19.subtitleJa","こたえは B！ さきに","こたえは B！「ねこが ピンクに なる ところが 大すき。」 さきに"],
  [1122,"teacher.segments.18.say","It's A! Say sorry, and, I didn't mean to. Then ask","It's A! I'm sorry. I didn't mean to. Then ask"],
  [1122,"teacher.segments.18.subtitleEn","It's A! Say sorry, and, I didn't mean to. Then ask","It's A! I'm sorry. I didn't mean to. Then ask"],
  [1122,"teacher.segments.18.subtitleJa","こたえは A！ あやまって「わざとじゃ なかった」と いおう。","こたえは A！「ごめんね。わざとじゃ なかったの。」"],
  [837,"teacher.segments.19.slide.items",null,["What do you put in your tacos?"]],
  [870,"teacher.segments.19.slide.items",null,["Most people chose the painting."]],
  [883,"teacher.segments.19.slide.items",null,["The band on your wrist!"]],
  [921,"teacher.segments.19.slide.items",null,["Anne Sullivan, her teacher."]],
  [926,"teacher.segments.19.slide.items",null,["A fact in the story!"]],
  [927,"teacher.segments.19.slide.items",null,["The telephone!","It's a tie! Everyone wins!"]],
  [976,"teacher.segments.20.slide.items",null,["Cover your head with your bag, and stay where you are."]],
  [1052,"teacher.segments.18.slide.items",null,["The light pulls small fish closer."]],
  [1076,"teacher.segments.19.slide.items",null,["Check more sources, and write down where each fact came from."]],
  [1090,"teacher.segments.18.slide.items",null,["Paint pictures with your words."]],
  [1107,"teacher.segments.19.slide.items",null,["She was scared of his big teeth. It was a misunderstanding."]],
  [1108,"teacher.segments.19.slide.items",null,["Friendship and listening."]],
  [1109,"teacher.segments.19.slide.items",null,["Granny Willa, in the warm Hearth Room."]],
  [1119,"teacher.segments.20.slide.items",null,["A duet!"]],
  [1144,"teacher.segments.19.slide.items",null,["Every Saturday!","Books open doors."]],
  [1145,"teacher.segments.19.slide.items",null,["Blue is water, green is food, and yellow is learning."]],
  [1147,"teacher.segments.18.slide.items",null,["Every Friday!"]],
  [1169,"teacher.segments.18.slide.items",null,["Amina's new well!"]],
  [1170,"teacher.segments.18.slide.items",null,["Up to one bright star!"]],
  [1172,"teacher.segments.18.slide.items",null,["Sleepy!","Yes! I'm happy now!"]],
  [1175,"teacher.segments.19.slide.items",null,["The Ray of Memories!"]],
  [1180,"teacher.segments.19.slide.items",null,["The Ray of Growth!","Now two rays are shining."]],
  [1197,"teacher.segments.19.slide.items",null,["A problem, and then the friends help each other."]],
];

/** ランダム 25 レッスン: だれの ことばか・黒板に あるのに いわない・L1091 なぞなぞ ほか */
export const OPS_RANDOM = [
  [667,"teacher.segments.6.say","What did you observe, Riko? I observed","What did you observe, Riko? Riko says, I observed"],
  [667,"teacher.segments.6.subtitleEn","What did you observe, Riko? I observed","What did you observe, Riko? Riko says, I observed"],
  [667,"teacher.segments.6.subtitleJa","」「レーズンに","」 リコちゃん「レーズンに"],
  [667,"teacher.segments.7.say","Riko shouts, Never taste anything in the lab! It's his own drink","Riko shouts, Birimo! Never taste anything in the lab! I say, It's his own drink"],
  [667,"teacher.segments.7.subtitleEn","Riko shouts, Never taste anything in the lab! It's his own drink","Riko shouts, Birimo! Never taste anything in the lab! I say, It's his own drink"],
  [667,"teacher.segments.7.subtitleJa","リコちゃん「けんきゅうじょでは なにも あじみしちゃ だめ！」 おひるの じぶんの のみものね。でも けんきゅうじょでは のみものは だめよ！","リコちゃん「ビリモ！ けんきゅうじょでは なにも あじみしちゃ だめ！」 わたし「おひるの じぶんの のみものね。でも けんきゅうじょでは のみものは だめよ！」"],
  [888,"teacher.segments.8.say","let's be kind, too. Good. And","let's be kind, too. I say, Good. And"],
  [888,"teacher.segments.8.subtitleEn","let's be kind, too. Good. And","let's be kind, too. I say, Good. And"],
  [888,"teacher.segments.8.subtitleJa","」 そうね。それから、なにか へんだと おもったら、おとなに つたえてね。","」 わたし「そうね。それから、なにか へんだと おもったら、おとなに つたえてね。」"],
  [888,"teacher.segments.8.slide.items.0",null,"The Kids Board is fun, but let's be kind, too."],
  [1091,"teacher.segments.7.say","Birimo says, Here's a riddle for you. Riko says,","Birimo says, Here's a riddle for you. I have many pages, and I'm full of stories. What am I? Riko says,"],
  [1091,"teacher.segments.7.subtitleEn","Birimo says, Here's a riddle for you. Riko says,","Birimo says, Here's a riddle for you. I have many pages, and I'm full of stories. What am I? Riko says,"],
  [1091,"teacher.segments.7.subtitleJa","ビリモ「なぞなぞを だすよ。」","ビリモ「なぞなぞを だすよ。ページが たくさん あって、お話で いっぱい。なーんだ？」"],
  [998,"teacher.segments.9.say","like me with you!","like I do with you!"],
  [998,"teacher.segments.9.subtitleEn","like me with you!","like I do with you!"],
  [565,"teacher.segments.12.say","Hand up, nice and loud.","Speak nice and loud."],
  [565,"teacher.segments.12.subtitleEn","Hand up, nice and loud.","Speak nice and loud."],
  [565,"teacher.segments.12.subtitleJa","てを あげて、げんきに。","おおきな こえで、げんきに。"],
  [958,"teacher.segments.11.say","E, A, S, E, like the end of geese.","E, A, S, E sounds like the end of geese."],
  [958,"teacher.segments.11.subtitleEn","E, A, S, E, like the end of geese.","E, A, S, E sounds like the end of geese."],
  [958,"teacher.segments.11.say","Your turn! Environmental.","Your turn! Geoscientist. Environmental."],
  [958,"teacher.segments.11.subtitleEn","Your turn! Environmental.","Your turn! Geoscientist. Environmental."],
  [958,"teacher.segments.11.subtitleJa","あなたの ばん！ environmental。","あなたの ばん！ geoscientist。environmental。"],
  [314,"teacher.segments.15.slide.items.0",null,"I want to be taller, too!"],
  [343,"teacher.segments.6.slide.items.2",null,"Six! Wow."],
  [343,"teacher.segments.8.slide.items.0",null,"After school, I go home."],
  [476,"teacher.segments.7.slide.items.1",null,"The box is open! We did it!"],
  [509,"teacher.segments.19.slide.items.0",null,"I think it will."],
  [565,"teacher.segments.7.slide.items.3",null,"Of course!"],
  [574,"teacher.segments.7.slide.items.1",null,"Oh, it's easy! Shall we join the circle?"],
  [888,"teacher.segments.17.slide.items.0",null,"I'll choose a different photo."],
  [958,"teacher.segments.6.slide.items.0",null,"What does the graph show, Kiko?"],
  [958,"teacher.segments.7.slide.items.0",null,"The graph shows the number of trees in the village. It increased from 100 to 900."],
  [1055,"teacher.segments.6.slide.items.0",null,"One amazing fact is that giant squid have eyes as big as plates."],
  [1055,"teacher.segments.6.slide.items.1",null,"Wait, really? Where did you find that?"],
  [1055,"teacher.segments.6.slide.items.2",null,"I read it on a sign in the aquarium hall."],
  [1055,"teacher.segments.7.slide.items.1",null,"Vampire squid eat marine snow, not blood!"],
  [1060,"teacher.segments.6.slide.items.0",null,"First, we'll read books. Then, we'll interview a scientist."],
  [1091,"teacher.segments.6.slide.items.0",null,"If you were a dragon, where would you fly?"],
  [1091,"teacher.segments.7.slide.items.0",null,"If I were a dragon, I would sleep on books all day!"],
  [1091,"teacher.segments.7.slide.items",null,["If I were a dragon, I would sleep on books all day!","I have many pages, and I'm full of stories. What am I?","Is it a book?"]],
  [1163,"teacher.segments.7.slide.items.0",null,"I'm playing a banana! Please take me!"],
  [635,"teacher.segments.20.subtitleJa","ばいばい！","またね！"],
  [690,"teacher.segments.21.subtitleJa","ばいばい！","またね！"],
  [261,"teacher.segments.9.subtitleJa","まるく してね。ar は「アー」、or は「オー」。くちの かたちを かえてね。","まるく してね。くちの かたちを かえてね。"],
  [261,"teacher.segments.17.subtitleJa","おはなしを つくっても OK！ つくった おはなしでも いいよ。","おはなしを つくっても OK！"],
  [261,"teacher.segments.19.subtitleJa","あなたは スーパースター！ きのうの ことだから saw。","あなたは スーパースター！"],
  [300,"teacher.segments.19.subtitleJa","ワールド10 チャンピオン！ チャンピオン！","ワールド10 チャンピオン！"],
  [314,"teacher.segments.12.subtitleJa","カメみたいに ゆっくり。カメさんみたいにね。","カメさんみたいに ゆっくり。"],
];

/** あたらしい みかた: だれが いったか（声と 字幕・クイズが たよる はなす ひと） */
export const OPS_SPEAKER = [
  [591,"teacher.segments.7.say","Haru says, No, she doesn't. Birimo says, Birimo doesn't like","Haru says, No, she doesn't. She plays the small one. Her grandpa plays the big one. Birimo says, And Birimo doesn't like"],
  [591,"teacher.segments.7.subtitleEn","Haru says, No, she doesn't. Birimo says, Birimo doesn't like","Haru says, No, she doesn't. She plays the small one. Her grandpa plays the big one. Birimo says, And Birimo doesn't like"],
  [591,"teacher.segments.7.subtitleJa","ハルくん「ううん、たたかないよ。」 ビリモ「ビリモは","ハルくん「ううん、たたかないよ。ちいさいのを たたくんだ。おおきいのは おじいさんが たたくよ。」 ビリモ「それから ビリモは"],
  [39,"teacher.segments.5.say","It's yummy! I want a strawberry, too!","It's yummy! キコちゃんも。I want a strawberry, too!"],
  [39,"teacher.segments.5.subtitleJa","「わたしも いちご ほしい！」","キコちゃん「わたしも いちご ほしい！」"],
  [56,"teacher.segments.5.say","I can swim. I like winter.","I can swim. キコちゃん。I like winter."],
  [56,"teacher.segments.5.subtitleJa","「わたしは ふゆが すき。」","キコちゃん「わたしは ふゆが すき。」"],
  [43,"teacher.segments.5.say","It's so small! I see an ant!","It's so small! キコちゃんも。I see an ant!"],
  [43,"teacher.segments.5.subtitleJa","「わたしは アリを みつけた！」","キコちゃん「わたしは アリを みつけた！」"],
  [38,"teacher.segments.5.say","リコちゃんが おみせに きたよ。","リコちゃんが おみせに きたよ。おみせの ひとは ビリモ。"],
  [38,"teacher.segments.5.subtitleJa","「いらっしゃい！ なにに する？」","ビリモ「いらっしゃい！ なにに する？」"],
  [41,"teacher.segments.5.say","Look! A butterfly! Can it fly?","Look! A butterfly! ハルくんが きくよ。Can it fly?"],
  [41,"teacher.segments.5.subtitleJa","「とべるの？」","ハルくん「とべるの？」"],
  [67,"teacher.segments.6.say","Whew! I'm tired. Me too. I'm sleepy. Let's take a break.","ハルくん。Whew! I'm tired. リコちゃん。Me too. I'm sleepy. キコちゃん。Let's take a break."],
  [50,"teacher.segments.4.say","Is it under the bed? Look! It's in the box!","Is it under the bed? さいごに ハルくん。Look! It's in the box!"],
  [50,"teacher.segments.4.subtitleJa","「みて！はこの なかだ！みつけた！」","ハルくん「みて！はこの なかだ！みつけた！」"],
  [82,"teacher.segments.6.say","きょうしつを のぞいて みよう。Yummy!","きょうしつを のぞいて みよう。キコちゃん。Yummy!"],
  [109,"teacher.segments.7.say","わあ、おおきな くまが でてきた！","わあ、くまの リコちゃんが でてきた！"],
  [596,"teacher.segments.7.say","Birimo says, I tried twenty kinds of bananas!","Birimo says, My best memory is the market. I tried twenty kinds of bananas!"],
  [596,"teacher.segments.7.subtitleEn","Birimo says, I tried twenty kinds of bananas!","Birimo says, My best memory is the market. I tried twenty kinds of bananas!"],
  [596,"teacher.segments.7.subtitleJa","ビリモ「バナナを","ビリモ「ぼくの いちばんの おもいでは いちば。バナナを"],
  [845,"teacher.segments.8.subtitleJa","」 わあ！ 1つめの レンズが ひかってる！","」 キコちゃん「わあ！ 1つめの レンズが ひかってる！」"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_LEFTOVER, ...OPS_RANDOM, ...OPS_SPEAKER];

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
