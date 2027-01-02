// ループ 183: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop183-content.mjs [--dry]
// つくりかた: node .tmp/build183.mjs（.tmp/qa183a・qa183b・qa183c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]（L97 シールやさんは ビリモ・L1073 ハルが ルミに ならない） */
export const RP_OPS = [
  [4,97,"L(97, \"haru\", [","L(97, \"birimo\", ["],
  [4,97,"[\"Thanks, Haru!\", \"ありがとう、ハル！\",","[\"Thanks, Birimo!\", \"ありがとう、ビリモ！\","],
  [36,1073,"\"Let's pretend I'm Lumi. That's the end of my talk about giant squid.","\"That's the end of my talk about giant squid."],
  [36,1073,"\"ぼくは ルミって ことに しよう。ダイオウイカの","\"ダイオウイカの"],
  [36,1073,"You're Lumi, and I'll ask.","You give the talk, and I'll ask."],
  [36,1073,"きみが ルミで、ぼくが しつもん するね。","きみが はっぴょうして、ぼくが しつもん するね。"],
];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** 3年の こたえ（L511〜599）: 先生が こたえの 文を いう・黒板は その 文だけ */
export const OPS_GRADE3 = [
  [514,"teacher.segments.18.say",null,"It's B! The blue whale is heavier than an elephant. It's heavier than twenty elephants! Amazing!"],
  [514,"teacher.segments.18.subtitleEn",null,"It's B! The blue whale is heavier than an elephant. It's heavier than twenty elephants! Amazing!"],
  [514,"teacher.segments.18.subtitleJa",null,"こたえは B！「シロナガスクジラは ぞうより おもい。」 ぞう 20とうより おもいんだよ！ すごいね！"],
  [514,"teacher.segments.18.slide.items",null,["The blue whale is heavier than an elephant."]],
  [522,"teacher.segments.19.say",null,"It's B! I'm not as fast as a horse. The horse wins, so not as fast as. But you never give up. Super job!"],
  [522,"teacher.segments.19.subtitleEn",null,"It's B! I'm not as fast as a horse. The horse wins, so not as fast as. But you never give up. Super job!"],
  [522,"teacher.segments.19.subtitleJa",null,"こたえは B！「わたしは うまほど はやくない。」 うまが かったから not as fast as。でも あなたは ぜったい あきらめない。すごく じょうず！"],
  [522,"teacher.segments.19.slide.items",null,["I'm not as fast as a horse."]],
  [531,"teacher.segments.18.say",null,"It's B! A kangaroo can jump higher than a car. Don't forget the E R. You've got super brains, too!"],
  [531,"teacher.segments.18.subtitleEn",null,"It's B! A kangaroo can jump higher than a car. Don't forget the E R. You've got super brains, too!"],
  [531,"teacher.segments.18.subtitleJa",null,"こたえは B！「カンガルーは くるまより たかく とべる。」 er を わすれずに。あたまの スーパーパワーも ばっちり！"],
  [531,"teacher.segments.18.slide.items",null,["A kangaroo can jump higher than a car."]],
  [541,"teacher.segments.19.say",null,"It's B! This machine makes toys. One machine, so makes with an S. Tick, tock, perfect!"],
  [541,"teacher.segments.19.subtitleEn",null,"It's B! This machine makes toys. One machine, so makes with an S. Tick, tock, perfect!"],
  [541,"teacher.segments.19.subtitleJa",null,"こたえは B！「この きかいは おもちゃを つくる。」 きかいが 1だい だから s の ついた makes。チク、タク、かんぺき！"],
  [541,"teacher.segments.19.slide.items",null,["This machine makes toys."]],
  [542,"teacher.segments.19.say",null,"It's A! It's used for hitting nails. Tap, tap, tap. You're a tool expert!"],
  [542,"teacher.segments.19.subtitleEn",null,"It's A! It's used for hitting nails. Tap, tap, tap. You're a tool expert!"],
  [542,"teacher.segments.19.subtitleJa",null,"こたえは A！「くぎを たたく ために つかう。」 トン、トン、トン。どうぐの はかせ だね！"],
  [542,"teacher.segments.19.slide.items",null,["It's used for hitting nails."]],
  [543,"teacher.segments.19.say",null,"It's A! Push this button. Then, turn it. Two steps, one by one. Boop, boop, bingo!"],
  [543,"teacher.segments.19.subtitleEn",null,"It's A! Push this button. Then, turn it. Two steps, one by one. Boop, boop, bingo!"],
  [543,"teacher.segments.19.subtitleJa",null,"こたえは A！「この ボタンを おして。それから まわして。」 ひとつずつ じゅんばんに。ポチッ、ポチッ、だいせいかい！"],
  [543,"teacher.segments.19.slide.items",null,["Push this button. Then, turn it."]],
  [544,"teacher.segments.19.say",null,"It's B! Not quite. Turn it the other way. Not quite is a kind way to help. Did you get it?"],
  [544,"teacher.segments.19.subtitleEn",null,"It's B! Not quite. Turn it the other way. Not quite is a kind way to help. Did you get it?"],
  [544,"teacher.segments.19.subtitleJa",null,"こたえは B！「ちょっと ちがう。はんたいに まわして。」 Not quite は やさしく たすける いいかた。あたったかな？"],
  [544,"teacher.segments.19.slide.items",null,["Not quite. Turn it the other way."]],
  [547,"teacher.segments.19.say",null,"It's A! Next, cut along the line. Draw, then cut. Snip, snip, super!"],
  [547,"teacher.segments.19.subtitleEn",null,"It's A! Next, cut along the line. Draw, then cut. Snip, snip, super!"],
  [547,"teacher.segments.19.subtitleJa",null,"こたえは A！「つぎに、せんに そって きる。」 ひいてから きる。チョキ、チョキ、さいこう！"],
  [547,"teacher.segments.19.slide.items",null,["Next, cut along the line."]],
  [555,"teacher.segments.19.say",null,"It's B! We should help each other. Should is good advice. Must is a strong rule. You're a rules expert!"],
  [555,"teacher.segments.19.subtitleEn",null,"It's B! We should help each other. Should is good advice. Must is a strong rule. You're a rules expert!"],
  [555,"teacher.segments.19.subtitleJa",null,"こたえは B！「おたがいに たすけあった ほうが いい。」 should は いい アドバイス。must は つよい きまり。きまりの はかせ だね！"],
  [555,"teacher.segments.19.slide.items",null,["We should help each other."]],
  [563,"teacher.segments.19.say",null,"It's A! You can stop it by pulling this lever. Pull it and phew, it stops. Great thinking!"],
  [563,"teacher.segments.19.subtitleEn",null,"It's A! You can stop it by pulling this lever. Pull it and phew, it stops. Great thinking!"],
  [563,"teacher.segments.19.subtitleJa",null,"こたえは A！「この レバーを ひく ことで 止められるよ。」 ひけば、ふう、止まる。よく かんがえたね！"],
  [563,"teacher.segments.19.slide.items",null,["You can stop it by pulling this lever."]],
  [564,"teacher.segments.19.say",null,"It's B! Don't throw it away. We can reuse it. Trash can be treasure. The Earth says thank you!"],
  [564,"teacher.segments.19.subtitleEn",null,"It's B! Don't throw it away. We can reuse it. Trash can be treasure. The Earth says thank you!"],
  [564,"teacher.segments.19.subtitleJa",null,"こたえは B！「すてないで。もう いちど つかえるよ。」 ごみも たからものに なる。ちきゅうが ありがとうって いってるよ！"],
  [564,"teacher.segments.19.slide.items",null,["Don't throw it away. We can reuse it."]],
  [566,"teacher.segments.19.say",null,"It's A! What should we do next? Ask your team, then read the hint again. Smart detectives!"],
  [566,"teacher.segments.19.subtitleEn",null,"It's A! What should we do next? Ask your team, then read the hint again. Smart detectives!"],
  [566,"teacher.segments.19.subtitleJa",null,"こたえは A！「つぎは どう したら いい？」 チームに きいて、ヒントを もう いちど よもう。かしこい たんてい！"],
  [566,"teacher.segments.19.slide.items",null,["What should we do next?"]],
  [567,"teacher.segments.19.say",null,"It's B! We have to find a new spring. Have to means we really need it. No spring, no machine. Great job, engineers!"],
  [567,"teacher.segments.19.subtitleEn",null,"It's B! We have to find a new spring. Have to means we really need it. No spring, no machine. Great job, engineers!"],
  [567,"teacher.segments.19.subtitleJa",null,"こたえは B！「あたらしい ばねを 見つけなきゃ。」 have to は ほんとうに ひつよう ってこと。ばねが ないと、きかいは うごかない。よく できたね、エンジニアさん！"],
  [567,"teacher.segments.19.slide.items",null,["We have to find a new spring."]],
  [569,"teacher.segments.19.say",null,"It's A! You don't have to carry it alone. Then say, I'll help you. What a kind friend!"],
  [569,"teacher.segments.19.subtitleEn",null,"It's A! You don't have to carry it alone. Then say, I'll help you. What a kind friend!"],
  [569,"teacher.segments.19.subtitleJa",null,"こたえは A！「ひとりで はこばなくて いいよ。」 それから「てつだうよ」と いおう。なんて やさしい ともだち！"],
  [569,"teacher.segments.19.slide.items",null,["You don't have to carry it alone."]],
  [570,"teacher.segments.19.say",null,"It's A! You can start it by turning this handle. Making people smile is what it's used for. Super inventors!"],
  [570,"teacher.segments.19.subtitleEn",null,"It's A! You can start it by turning this handle. Making people smile is what it's used for. Super inventors!"],
  [570,"teacher.segments.19.subtitleJa",null,"こたえは A！「この ハンドルを まわす ことで うごかせるよ。」 えがおに するのは つかいみち。スーパー はつめいか！"],
  [570,"teacher.segments.19.slide.items",null,["You can start it by turning this handle."]],
  [580,"teacher.segments.19.say",null,"It's A! My favorite festival is the color festival because it looks fun. Because tells the reason. You're wonderful presenters!"],
  [580,"teacher.segments.19.subtitleEn",null,"It's A! My favorite festival is the color festival because it looks fun. Because tells the reason. You're wonderful presenters!"],
  [580,"teacher.segments.19.subtitleJa",null,"こたえは A！「たのしそうだから、いちばん すきな おまつりは いろの おまつりです。」 because の あとが りゆう。すばらしい はっぴょうしゃ だね！"],
  [580,"teacher.segments.19.slide.items",null,["My favorite festival is the color festival because it looks fun."]],
  [586,"teacher.segments.19.say",null,"It's B! If it rains, the food stands will move to the hall's kitchen. Yummy and dry. Did you get it?"],
  [586,"teacher.segments.19.subtitleEn",null,"It's B! If it rains, the food stands will move to the hall's kitchen. Yummy and dry. Did you get it?"],
  [586,"teacher.segments.19.subtitleJa",null,"こたえは B！「あめが ふったら、やたいは こうみんかんの キッチンに うつります。」 おいしくて ぬれない。あたったかな？"],
  [586,"teacher.segments.19.slide.items",null,["If it rains, the food stands will move to the hall's kitchen."]],
  [587,"teacher.segments.19.say",null,"It's A! They can reuse old shirts. So they don't have to buy new cloth. Good for the Earth, too. Fantastic!"],
  [587,"teacher.segments.19.subtitleEn",null,"It's A! They can reuse old shirts. So they don't have to buy new cloth. Good for the Earth, too. Fantastic!"],
  [587,"teacher.segments.19.subtitleJa",null,"こたえは A！「ふるい シャツを つかえるから。」 だから あたらしい ぬのを かわなくて いい。ちきゅうにも やさしい。すばらしい！"],
  [587,"teacher.segments.19.slide.items",null,["They can reuse old shirts."]],
  [593,"teacher.segments.19.say",null,"It's A! Next year, I'm going to learn the drums. Don't forget I'm and to. Fantastic!"],
  [593,"teacher.segments.19.subtitleEn",null,"It's A! Next year, I'm going to learn the drums. Don't forget I'm and to. Fantastic!"],
  [593,"teacher.segments.19.subtitleJa",null,"こたえは A！「らいねん、たいこを ならう つもりです。」 I'm と to を わすれずに。すばらしい！"], /* ループ 241 */
  [593,"teacher.segments.19.slide.items",null,["Next year, I'm going to learn the drums."]],
  [595,"teacher.segments.19.say",null,"It's B! Stay in one place and ask a helper. Don't walk around alone. You're safe and smart!"],
  [595,"teacher.segments.19.subtitleEn",null,"It's B! Stay in one place and ask a helper. Don't walk around alone. You're safe and smart!"],
  [595,"teacher.segments.19.subtitleJa",null,"こたえは B！「その ばしょで まって、スタッフに きこう。」 ひとりで あるきまわらないでね。あんぜんで かしこいね！"],
  [595,"teacher.segments.19.slide.items",null,["Stay in one place and ask a helper."]],
];

/** 4年の こたえ（L601〜800 の 30）: 先生が こたえの 文を いう・黒板は その 文だけ */
export const OPS_GRADE4 = [
  [602,"teacher.segments.19.say",null,"It's B! Hello, this is Haru. On the phone, we say, This is. Did you get it?"],
  [602,"teacher.segments.19.subtitleEn",null,"It's B! Hello, this is Haru. On the phone, we say, This is. Did you get it?"],
  [602,"teacher.segments.19.subtitleJa",null,"こたえは B！「もしもし、ハルです。」 でんわでは This is と いうよ。あたったかな？"],
  [602,"teacher.segments.19.slide.items",null,["Hello, this is Haru."]],
  [604,"teacher.segments.19.say",null,"It's B! I'm sorry. I think you have the wrong number. I'm sorry and I think make it soft. So polite, like Birimo!"],
  [604,"teacher.segments.19.subtitleEn",null,"It's B! I'm sorry. I think you have the wrong number. I'm sorry and I think make it soft. So polite, like Birimo!"],
  [604,"teacher.segments.19.subtitleJa",null,"こたえは B！「すみません、ばんごうを おまちがえだと おもいます。」 I'm sorry と I think で やわらかく なるね。ビリモみたいに とても ていねい！"],
  [604,"teacher.segments.19.slide.items",null,["I'm sorry. I think you have the wrong number."]],
  [612,"teacher.segments.19.say",null,"It's A! Could you tell her to call me back? You ask with Could you. B is the helper's answer. You're a star!"],
  [612,"teacher.segments.19.subtitleEn",null,"It's A! Could you tell her to call me back? You ask with Could you. B is the helper's answer. You're a star!"],
  [612,"teacher.segments.19.subtitleJa",null,"こたえは A！「おりかえし でんわするように かのじょに つたえて もらえますか？」 Could you で たのむ。B は たのまれた 人の こたえ。すばらしい！"],
  [612,"teacher.segments.19.slide.items",null,["Could you tell her to call me back?"]],
  [624,"teacher.segments.19.say",null,"It's B! Keep it secret and tell an adult. Never share your password. You're a safety star!"],
  [624,"teacher.segments.19.subtitleEn",null,"It's B! Keep it secret and tell an adult. Never share your password. You're a safety star!"],
  [624,"teacher.segments.19.subtitleJa",null,"こたえは B！「ひみつに して、おとなに 話す。」 パスワードは だれにも おしえないでね。あんぜんの スターだね！"],
  [624,"teacher.segments.19.slide.items",null,["Keep it secret and tell an adult."]],
  [627,"teacher.segments.19.say",null,"It's B! I like video calls because I can see my friend's face. A reason! Great thinking!"],
  [627,"teacher.segments.19.subtitleEn",null,"It's B! I like video calls because I can see my friend's face. A reason! Great thinking!"],
  [627,"teacher.segments.19.subtitleJa",null,"こたえは B！「ともだちの 顔が 見えるから、ビデオ通話が すき。」 because で りゆうを いって いるね。よく かんがえたね！"],
  [627,"teacher.segments.19.slide.items",null,["I like video calls because I can see my friend's face."]],
  [628,"teacher.segments.19.say",null,"It's B! Could you take this letter to my family? Could you is kind. Pip loves it! Coo, coo!"],
  [628,"teacher.segments.19.subtitleEn",null,"It's B! Could you take this letter to my family? Could you is kind. Pip loves it! Coo, coo!"],
  [628,"teacher.segments.19.subtitleJa",null,"こたえは B！「この てがみを かぞくに とどけて くれる？」 Could you は やさしくて ていねい。ピップも にっこり！ クルック、クルック！"],
  [628,"teacher.segments.19.slide.items",null,["Could you take this letter to my family?"]],
  [631,"teacher.segments.19.say",null,"It's B! Where can I find picture books? Professor Quill flaps a wing. Hoo! Over there! Great question!"],
  [631,"teacher.segments.19.subtitleEn",null,"It's B! Where can I find picture books? Professor Quill flaps a wing. Hoo! Over there! Great question!"],
  [631,"teacher.segments.19.subtitleJa",null,"こたえは B！「えほんは どこに ありますか？」 クイルはかせが つばさを パタパタ。「ホー！ あっちだよ！」 いい しつもんだね！"],
  [631,"teacher.segments.19.slide.items",null,["Where can I find picture books?"]],
  [651,"teacher.segments.18.say",null,"It's B! Thank you, whispered the boy. Whispered is quiet. Shouted is loud. Say them that way. Did you get it?"],
  [651,"teacher.segments.18.subtitleEn",null,"It's B! Thank you, whispered the boy. Whispered is quiet. Shouted is loud. Say them that way. Did you get it?"],
  [651,"teacher.segments.18.subtitleJa",null,"こたえは B！「『ありがとう』と 男の子は ささやいた。」 whispered は しずか。shouted は 大きな 声。そう いおうね。わかったかな？"],
  [651,"teacher.segments.18.slide.items",null,["Thank you, whispered the boy."]],
  [657,"teacher.segments.19.say",null,"It's A! A friendly giant carries him home. That's Birimo's ending. The other one is Kiko's idea. So many great endings!"],
  [657,"teacher.segments.19.subtitleEn",null,"It's A! A friendly giant carries him home. That's Birimo's ending. The other one is Kiko's idea. So many great endings!"],
  [657,"teacher.segments.19.subtitleJa",null,"こたえは A！「やさしい きょじんが いえまで はこんで くれる。」 それが ビリモの おわりかた。もう 1つは キコちゃんの アイデア。すてきな おわりかたが いっぱい！"],
  [657,"teacher.segments.19.slide.items",null,["A friendly giant carries him home."]],
  [658,"teacher.segments.19.say",null,"It's A! You should read it because it's exciting. Because gives the reason. Now your friend wants to read it, too! Great job!"],
  [658,"teacher.segments.19.subtitleEn",null,"It's A! You should read it because it's exciting. Because gives the reason. Now your friend wants to read it, too! Great job!"],
  [658,"teacher.segments.19.subtitleJa",null,"こたえは A！「わくわくするから 読んで みてね。」 because で りゆうを いうね。これで ともだちも 読みたく なるね！ よく できました！"],
  [658,"teacher.segments.19.slide.items",null,["You should read it because it's exciting."]],
  [668,"teacher.segments.19.say",null,"It's A! At first, the egg sank to the bottom. After the salt, it floated. Great job keeping the order!"],
  [668,"teacher.segments.19.subtitleEn",null,"It's A! At first, the egg sank to the bottom. After the salt, it floated. Great job keeping the order!"],
  [668,"teacher.segments.19.subtitleJa",null,"こたえは A！「さいしょ、たまごは そこまで しずんだ。」 しおを 入れた あとで ういた。じゅんばん ばっちり！"],
  [668,"teacher.segments.19.slide.items",null,["At first, the egg sank to the bottom."]],
  [697,"teacher.segments.19.say",null,"It's B! It was really cold, but fun. And she made a big snowman! Did you hear it?"],
  [697,"teacher.segments.19.subtitleEn",null,"It's B! It was really cold, but fun. And she made a big snowman! Did you hear it?"],
  [697,"teacher.segments.19.subtitleJa",null,"こたえは B！「すごく さむかったけど、楽しかった。」 大きな ゆきだるまも つくったね！ よく きけたかな？"],
  [697,"teacher.segments.19.slide.items",null,["It was really cold, but fun."]],
  [716,"teacher.segments.19.say",null,"It's A! A photo of the stars. Stars are safe. No faces, and ask your family first. Smart and safe!"],
  [716,"teacher.segments.19.subtitleEn",null,"It's A! A photo of the stars. Stars are safe. No faces, and ask your family first. Smart and safe!"],
  [716,"teacher.segments.19.subtitleJa",null,"こたえは A！「星の しゃしん。」 星なら あんしん。顔は のせない、まず おうちの 人に きこうね。かしこくて あんぜん！"],
  [716,"teacher.segments.19.slide.items",null,["A photo of the stars."]],
  [718,"teacher.segments.19.say",null,"It's A! Yes, I have. I've been to Canada. Answer Have you with I have. No, I haven't is fine, too. Excellent!"],
  [718,"teacher.segments.19.subtitleEn",null,"It's A! Yes, I have. I've been to Canada. Answer Have you with I have. No, I haven't is fine, too. Excellent!"],
  [718,"teacher.segments.19.subtitleJa",null,"こたえは A！「うん、あるよ。カナダに 行った ことが ある。」 Have you で きかれたら I have で こたえるよ。No, I haven't も いい こたえだよ。すばらしい！"],
  [718,"teacher.segments.19.slide.items",null,["Yes, I have. I've been to Canada."]],
  [721,"teacher.segments.19.say",null,"It's A! It's dark in here. Turn on your flashlight. Click! Now we can see. Fantastic!"],
  [721,"teacher.segments.19.subtitleEn",null,"It's A! It's dark in here. Turn on your flashlight. Click! Now we can see. Fantastic!"],
  [721,"teacher.segments.19.subtitleJa",null,"こたえは A！「ここは くらいね。かいちゅうでんとうを つけて。」 カチッ！ これで 見えるね。すばらしい！"],
  [721,"teacher.segments.19.slide.items",null,["It's dark in here. Turn on your flashlight."]],
  [729,"teacher.segments.19.say",null,"It's B! It's definitely Mr. Mole's boot! Totally sure, so definitely. Hand up high! Great clue checking!"],
  [729,"teacher.segments.19.subtitleEn",null,"It's B! It's definitely Mr. Mole's boot! Totally sure, so definitely. Hand up high! Great clue checking!"],
  [729,"teacher.segments.19.subtitleJa",null,"こたえは B！「ぜったい モグラさんの ながぐつだ！」 ぜったい たしか だから definitely。手を たかく！ てがかりの しらべかた、ばっちり！"],
  [729,"teacher.segments.19.slide.items",null,["It's definitely Mr. Mole's boot!"]],
  [754,"teacher.segments.19.say",null,"It's A! I'm good at roaring. Can I try? Good at, then ing. You're so good at quizzes!"],
  [754,"teacher.segments.19.subtitleEn",null,"It's A! I'm good at roaring. Can I try? Good at, then ing. You're so good at quizzes!"],
  [754,"teacher.segments.19.subtitleJa",null,"こたえは A！「ほえるのが とくいです。やって みても いいですか？」 good at の あとは ing。クイズが とっても とくいだね！"],
  [754,"teacher.segments.19.slide.items",null,["I'm good at roaring. Can I try?"]],
  [774,"teacher.segments.18.say",null,"It's B! The princess opened the gate. Add E D for the past. What a storyteller!"],
  [774,"teacher.segments.18.subtitleEn",null,"It's B! The princess opened the gate. Add E D for the past. What a storyteller!"],
  [774,"teacher.segments.18.subtitleJa",null,"こたえは B！「おひめさまは もんを あけた。」 すぎた ことは ed を つけるよ。すごい かたりて！"],
  [774,"teacher.segments.18.slide.items",null,["The princess opened the gate."]],
  [775,"teacher.segments.18.say",null,"It's A! Thank you! You were great, too. Say thanks, then praise them back. You're a star!"],
  [775,"teacher.segments.18.subtitleEn",null,"It's A! Thank you! You were great, too. Say thanks, then praise them back. You're a star!"],
  [775,"teacher.segments.18.subtitleJa",null,"こたえは A！「ありがとう！ きみも すてき だったよ。」 ありがとうと いって、あいても ほめかえそう。あなたは スター！"],
  [775,"teacher.segments.18.slide.items",null,["Thank you! You were great, too."]],
  [776,"teacher.segments.18.say",null,"It's A! Next time, we should speak more slowly. Like a turtle. Smart thinking!"],
  [776,"teacher.segments.18.subtitleEn",null,"It's A! Next time, we should speak more slowly. Like a turtle. Smart thinking!"],
  [776,"teacher.segments.18.subtitleJa",null,"こたえは A！「つぎは もっと ゆっくり はなした ほうが いいね。」 カメ みたいに。かしこいね！"],
  [776,"teacher.segments.18.slide.items",null,["Next time, we should speak more slowly."]],
  [780,"teacher.segments.18.say",null,"It's A! Thank you for watching our play! Break a leg is before the show. After it, say thank you. Bravo!"],
  [780,"teacher.segments.18.subtitleEn",null,"It's A! Thank you for watching our play! Break a leg is before the show. After it, say thank you. Bravo!"],
  [780,"teacher.segments.18.subtitleJa",null,"こたえは A！「げきを 見て くれて ありがとう！」 Break a leg は ショーの まえ。ショーの あとは ありがとうと いおう。ブラボー！"],
  [780,"teacher.segments.18.slide.items",null,["Thank you for watching our play!"]],
  [781,"teacher.segments.19.say",null,"It's A! Can we put our hands in the water? Ask first, then try it. Great job!"],
  [781,"teacher.segments.19.subtitleEn",null,"It's A! Can we put our hands in the water? Ask first, then try it. Great job!"],
  [781,"teacher.segments.19.subtitleJa",null,"こたえは A！「みずに てを いれても いい？」 まず きいてから やって みる。よく できました！"],
  [781,"teacher.segments.19.slide.items",null,["Can we put our hands in the water?"]],
  [788,"teacher.segments.19.say",null,"It's A! Washing your hands is important. Washing, with ing. Did you hear it, class?"],
  [788,"teacher.segments.19.subtitleEn",null,"It's A! Washing your hands is important. Washing, with ing. Did you hear it, class?"],
  [788,"teacher.segments.19.subtitleJa",null,"こたえは A！「てを あらうのは だいじだよ。」 ing の ついた washing。よく きけたかな、みんな？"],
  [788,"teacher.segments.19.slide.items",null,["Washing your hands is important."]],
  [789,"teacher.segments.19.say",null,"It's A! Rest your eyes. Look far away. Take a break, too. Smart choice!"],
  [789,"teacher.segments.19.subtitleEn",null,"It's A! Rest your eyes. Look far away. Take a break, too. Smart choice!"],
  [789,"teacher.segments.19.subtitleJa",null,"こたえは A！「目を 休めて、遠くを 見よう。」 きゅうけいも しよう。かしこい えらびかた！"],
  [789,"teacher.segments.19.slide.items",null,["Rest your eyes. Look far away."]],
  [792,"teacher.segments.19.say",null,"It's A! I've done karate since I was seven. Since tells the start. Hi-yah! Super!"],
  [792,"teacher.segments.19.subtitleEn",null,"It's A! I've done karate since I was seven. Since tells the start. Hi-yah! Super!"],
  [792,"teacher.segments.19.subtitleJa",null,"こたえは A！「7さいから ずっと からてを して いる。」 since は はじまりを いうね。ハイヤー！ すごい！"],
  [792,"teacher.segments.19.slide.items",null,["I've done karate since I was seven."]],
  [793,"teacher.segments.19.say",null,"It's A! We've been friends for five years. Five years is how long, so for. Wonderful!"],
  [793,"teacher.segments.19.subtitleEn",null,"It's A! We've been friends for five years. Five years is how long, so for. Wonderful!"],
  [793,"teacher.segments.19.subtitleJa",null,"こたえは A！「5ねん ともだちなの。」 5ねんは ながさ だから for を つかうよ。すばらしい！"],
  [793,"teacher.segments.19.slide.items",null,["We've been friends for five years."]],
  [796,"teacher.segments.19.say",null,"It's A! You should drink more water. Small sips are best. You're a great helper!"],
  [796,"teacher.segments.19.subtitleEn",null,"It's A! You should drink more water. Small sips are best. You're a great helper!"],
  [796,"teacher.segments.19.subtitleJa",null,"こたえは A！「もっと みずを のんだ ほうが いいよ。」 すこしずつ のむのが いちばん。すてきな おてつだいさんだね！"],
  [796,"teacher.segments.19.slide.items",null,["You should drink more water."]],
  [798,"teacher.segments.19.say",null,"It's B! Why don't we go for a walk? Why don't we means together. Fantastic!"],
  [798,"teacher.segments.19.subtitleEn",null,"It's B! Why don't we go for a walk? Why don't we means together. Fantastic!"],
  [798,"teacher.segments.19.subtitleJa",null,"こたえは B！「いっしょに さんぽに 行かない？」 why don't we は「いっしょに」だね。すばらしい！"],
  [798,"teacher.segments.19.slide.items",null,["Why don't we go for a walk?"]],
  [799,"teacher.segments.19.say",null,"It's A! You should read a book before bed. A calm book helps you sleep. Great thinking!"],
  [799,"teacher.segments.19.subtitleEn",null,"It's A! You should read a book before bed. A calm book helps you sleep. Great thinking!"],
  [799,"teacher.segments.19.subtitleJa",null,"こたえは A！「ねる まえに 本を 読むと いいよ。」 しずかな 本は ねむりを たすけて くれるね。よく かんがえたね！"],
  [799,"teacher.segments.19.slide.items",null,["You should read a book before bed."]],
  [800,"teacher.segments.19.say",null,"It's A! Rest and tell Dr. Fern. Drink some water, too. That's good advice. Thank you!"],
  [800,"teacher.segments.19.subtitleEn",null,"It's A! Rest and tell Dr. Fern. Drink some water, too. That's good advice. Thank you!"],
  [800,"teacher.segments.19.subtitleJa",null,"こたえは A！「休んで、ファーン先生に つたえる。」 お水も のもうね。いい アドバイスだね。ありがとう！"],
  [800,"teacher.segments.19.slide.items",null,["Rest and tell Dr. Fern."]],
];

/** ランダム 25 レッスン: 黒板に あるのに 先生が いわない・だれの ことばか わからない・字幕の くりかえし */
export const OPS_RANDOM = [
  [1001,"teacher.segments.7.say","Yes, five guests. How many nights are you staying? Four nights, please. Here's your room key.","Birimo says, Let me check. Yes, five guests. How many nights are you staying? I say, Four nights, please. Birimo says, Here's your room key."],
  [1001,"teacher.segments.7.subtitleEn","Yes, five guests. How many nights are you staying? Four nights, please. Here's your room key.","Birimo says, Let me check. Yes, five guests. How many nights are you staying? I say, Four nights, please. Birimo says, Here's your room key."],
  [1001,"teacher.segments.7.say","Kiko says, I'll be","Kiko says, Seven to ten. I'll be"],
  [1001,"teacher.segments.7.subtitleEn","Kiko says, I'll be","Kiko says, Seven to ten. I'll be"],
  [1001,"teacher.segments.7.subtitleJa","「はい、5めいさま。なんぱく されますか？」「4はくで おねがい します。」「こちらが","ビリモ「おしらべ しますね。はい、5めいさま。なんぱく されますか？」 わたし「4はくで おねがい します。」 ビリモ「こちらが"],
  [1001,"teacher.segments.7.subtitleJa","キコちゃん「わたし いちばんに いく！」","キコちゃん「7じから 10じまでね。わたし いちばんに いく！」"],
  [1169,"teacher.segments.7.say","Riko remembers the garden debate. Kiko smiles and says, Your reasons were strong, too. Birimo shouts, Ding!","Riko remembers the garden debate. Kiko, you really made me think. Kiko smiles and says, Thanks! I still think it's a good point, but your reasons were strong, too. Birimo shouts, I'm playing the timer again! Ding!"],
  [1169,"teacher.segments.7.subtitleEn","Riko remembers the garden debate. Kiko smiles and says, Your reasons were strong, too. Birimo shouts, Ding!","Riko remembers the garden debate. Kiko, you really made me think. Kiko smiles and says, Thanks! I still think it's a good point, but your reasons were strong, too. Birimo shouts, I'm playing the timer again! Ding!"],
  [1169,"teacher.segments.7.subtitleJa","リコちゃんは 畑の ディベートを 思い出すよ。キコちゃんが にっこり。「リコたちの りゆうも つよかったよ。」 ビリモ「チリン！","リコちゃんは 畑の ディベートを 思い出すよ。「キコ、ほんとうに 考えさせられたよ。」 キコちゃんが にっこり。「ありがとう！ いまでも いい 点だと 思う けど、リコたちの りゆうも つよかったよ。」 ビリモ「また ぼくが タイマーの やく！ チリン！"],
  [572,"teacher.segments.6.say","Birimo says, A boy on the beach gave me this flyer.","Birimo says, A boy on the beach gave me this flyer. He asked, Would you like to come to the festival?"],
  [572,"teacher.segments.6.subtitleEn","Birimo says, A boy on the beach gave me this flyer.","Birimo says, A boy on the beach gave me this flyer. He asked, Would you like to come to the festival?"],
  [572,"teacher.segments.6.subtitleJa","ビリモ「はまべの おとこのこが この チラシを くれたよ。」","ビリモ「はまべの おとこのこが この チラシを くれたよ。『おまつりに こない？』って。」"],
  [572,"teacher.segments.7.say","How about you, Ms. Emma?","How about you, Ms. Emma? I say, Sure!"],
  [572,"teacher.segments.7.subtitleEn","How about you, Ms. Emma?","How about you, Ms. Emma? I say, Sure!"],
  [572,"teacher.segments.7.subtitleJa","エマ先生は？」","エマ先生は？」 わたし「もちろん！」"],
  [1153,"teacher.segments.17.say","children grow beans and try new vegetables.","children grow beans."],
  [1153,"teacher.segments.17.subtitleEn","children grow beans and try new vegetables.","children grow beans."],
  [1153,"teacher.segments.17.slide.items",null,["Gardens are cool, trust me!","At Tiago's school, children grow beans."]],
  [1153,"teacher.segments.17.subtitleJa","子どもが 豆を そだてて、あたらしい 野菜を たべて みる。」","子どもが 豆を そだてて いる。」"],
  [1153,"teacher.segments.18.say","children grow beans and try new vegetables.","children grow beans."],
  [1153,"teacher.segments.18.subtitleEn","children grow beans and try new vegetables.","children grow beans."],
  [1153,"teacher.segments.18.slide.items",null,["At Tiago's school, children grow beans."]],
  [1153,"teacher.segments.18.subtitleJa","子どもが 豆を そだてて、あたらしい 野菜を たべて みる。」","子どもが 豆を そだてて いる。」"],
  [190,"teacher.segments.8.say","Here's a bonus. Riko's birthday is June 2nd.","Here's a bonus. Ask Riko, When is your birthday? My birthday is June 2nd."],
  [190,"teacher.segments.8.subtitleEn","Here's a bonus. Riko's birthday is June 2nd.","Here's a bonus. Ask Riko, When is your birthday? My birthday is June 2nd."],
  [190,"teacher.segments.8.subtitleJa","おまけの ポイント：リコちゃんの たんじょうびは 6がつ ふつか。","おまけの ポイント：リコちゃんに きこう。「たんじょうびは いつ？ ― たんじょうびは 6がつ ふつか。」"],
  [779,"teacher.segments.6.say","Haru says, I enjoyed acting with my friends.","Haru says, I enjoyed acting with my friends. Being the knight was fun."],
  [779,"teacher.segments.6.subtitleEn","Haru says, I enjoyed acting with my friends.","Haru says, I enjoyed acting with my friends. Being the knight was fun."],
  [779,"teacher.segments.6.subtitleJa","ハルくん「ともだちと えんじるのが たのしかった。」","ハルくん「ともだちと えんじるのが たのしかった。きしの やくは おもしろかったよ。」"],
  [779,"teacher.segments.7.say","Kiko whispers, There's a Village of Springs over the mountain!","Kiko whispers, Mr. Hoot says there's a Village of Springs over the mountain!"],
  [779,"teacher.segments.7.subtitleEn","Kiko whispers, There's a Village of Springs over the mountain!","Kiko whispers, Mr. Hoot says there's a Village of Springs over the mountain!"],
  [779,"teacher.segments.7.subtitleJa","キコちゃんが ひそひそ。「やまの むこうに いずみの さとが あるって！」","キコちゃんが ひそひそ。「フートさんが、やまの むこうに いずみの さとが あるって いってたよ！」"],
  [779,"teacher.segments.8.say","I N G is the thing that makes you feel it.","I N G words like amazing tell how something makes you feel."],
  [779,"teacher.segments.8.subtitleEn","I N G is the thing that makes you feel it.","I N G words like amazing tell how something makes you feel."],
  [779,"teacher.segments.8.subtitleJa","ing は ひとを その きもちに させる もの。","amazing のような ing の ことばは、それが どんな きもちに させるかを あらわすよ。"],
  [921,"teacher.segments.7.say","Haru sees two brothers with an airplane. He asks, What did they do?","Haru says, And these two brothers have an airplane. What did they do?"],
  [921,"teacher.segments.7.subtitleEn","Haru sees two brothers with an airplane. He asks, What did they do?","Haru says, And these two brothers have an airplane. What did they do?"],
  [921,"teacher.segments.7.subtitleJa","ハルくんが ひこうきと 2人の きょうだいを 見つけて きくよ。「なにを したの？」","ハルくん「それに この 2人の きょうだいは ひこうきの そばに いるね。なにを したの？」"],
  [858,"teacher.segments.6.say","Birimo plays Gus. Seagulls","Birimo says, I'm playing Gus! Seagulls"],
  [858,"teacher.segments.6.subtitleEn","Birimo plays Gus. Seagulls","Birimo says, I'm playing Gus! Seagulls"],
  [858,"teacher.segments.6.subtitleJa","ビリモが ガスの やく。「カモメが","ビリモ「ぼくが ガスの やく！ カモメが"],
  [858,"teacher.segments.7.say","But Anchor is a great helper too.","But I think Anchor is a great helper too."],
  [858,"teacher.segments.7.subtitleEn","But Anchor is a great helper too.","But I think Anchor is a great helper too."],
  [858,"teacher.segments.7.subtitleJa","でも アンカーも すごい おてつだいさんだよ。","でも アンカーも すごい おてつだいさんだと おもう。"],
  [648,"teacher.segments.6.say","Look! When the bell rang, the door opened!","Look! When the bell rang, the door opened! That wall has a door!"],
  [648,"teacher.segments.6.subtitleEn","Look! When the bell rang, the door opened!","Look! When the bell rang, the door opened! That wall has a door!"],
  [648,"teacher.segments.6.subtitleJa","「みて！ ベルが なった とき、ドアが ひらいた！」","「みて！ ベルが なった とき、ドアが ひらいた！ あの かべに ドアが ある！」"],
  [736,"teacher.segments.6.say","Kiko reads, It has four legs","Kiko says, There are words on it. It has four legs"],
  [736,"teacher.segments.6.subtitleEn","Kiko reads, It has four legs","Kiko says, There are words on it. It has four legs"],
  [736,"teacher.segments.6.subtitleJa","キコちゃんが よむよ。「あしが 4本 あるけど、あるけない。」","キコちゃん「ことばが かいて あるよ。あしが 4本 あるけど、あるけない。」"],
  [711,"teacher.segments.20.say","You can answer, It takes two hours.","You can answer, It takes two hours. We'll arrive at Moon Lake at six."],
  [711,"teacher.segments.20.subtitleEn","You can answer, It takes two hours.","You can answer, It takes two hours. We'll arrive at Moon Lake at six."],
  [711,"teacher.segments.20.subtitleJa","「2じかん かかるよ。」と こたえられるね。","「2じかん かかるよ。ムーン・レイクには 6じに つくよ。」と こたえられるね。"],
  [392,"teacher.segments.19.say","It's B! No cherries,","It's B! Sorry, we don't have any cherries today. No cherries,"],
  [392,"teacher.segments.19.subtitleEn","It's B! No cherries,","It's B! Sorry, we don't have any cherries today. No cherries,"],
  [392,"teacher.segments.19.subtitleJa","こたえは B！ さくらんぼが ないから","こたえは B！「ごめんなさい、きょうは さくらんぼが ありません。」 さくらんぼが ないから"],
  [268,"teacher.segments.9.subtitleJa","ar は「アー」、or は「オー」、のこりの 3つは「ア～」だよ。",""],
  [1169,"teacher.segments.9.subtitleJa","the other（「oth」・er） team said は other（「oth」・er） を つよく！","the other team said は other（「oth」・er）を つよく！"],
  [316,"teacher.segments.0.subtitleJa"," いつか ちゅうがくせいに なるんだね。",""],
  [134,"teacher.segments.7.say","さそう ときは Let's play on と ようび。","さそう ときは Let's play on と ようび。Let's play on Saturday. "],
  [134,"teacher.segments.7.say","いうと やさしいね。","いうと やさしいね。OK. Let's play on Sunday!"],
  [134,"teacher.segments.7.subtitleEn","Here's the point. Let's play on Saturday. Sorry.","Here's the point. Let's play on Saturday. Sorry. OK. Let's play on Sunday!"],
  [77,"teacher.segments.6.say","すきなら Yes, I do. すきじゃ ないなら No, I don't. そのあとに I like yellow. みたいに","すきなら Yes, I do. I like red. すきじゃ ないなら No, I don't. I like yellow. みたいに"],
  [1105,"teacher.segments.7.say","Riko sighs. I love","Riko sighs. Ooh, I love"],
  [1105,"teacher.segments.7.subtitleEn","Riko sighs. I love","Riko sighs. Ooh, I love"],
  [1105,"teacher.segments.7.subtitleJa","リコちゃんは うっとり。「その","リコちゃんは うっとり。「わあ、その"],
  [97,"conversation.aiTask.goalJa","ハルと、","ビリモと、"],
  [97,"teacher.segments.20.say","ハルくんと おはなし","ビリモと おはなし"],
  [97,"teacher.segments.20.subtitleJa","ハルくんと おはなし","ビリモと おはなし"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_GRADE3, ...OPS_GRADE4, ...OPS_RANDOM];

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
