/**
 * run20 A: ワールド20（L571〜600・まつりの しま）の ロールプレイ台本。
 * 小3（4〜6 ターン）。ほとんど 5 ターン、はっぴょう・ふりかえり・ワールドの おわりの L575・L580・L585・L590・L595・L599・L600 は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド1〜19 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_20: LessonRolePlay[] = [
  L(571, "kiko", [
    T("We're almost at the island! Listen. Boom, boom! What can you hear?", "もうすぐ しまに つくよ！ きいて。ドン、ドン！ なにが きこえる？", [
      ["I can hear drums!", "たいこの おとが きこえる！", "Drums! They're so loud!", "たいこ！ すごく おおきな おと！"],
      ["I can hear music!", "おんがくが きこえる！", "Yes! It sounds like a party!", "うん！ パーティー みたい！"],
      ["I can hear 〇〇.", "〇〇 が きこえる。", "Oh! Let's get closer!", "わあ！ もっと ちかくに いこう！"],
    ]),
    T("Why is it so noisy? What do you think?", "どうして こんなに にぎやか なのかな？ どう おもう？", [
      ["There's a festival on the island!", "しまで おまつりが あるんだ！", "A festival! How exciting!", "おまつり！ わくわくする！"],
      ["I think there's a big party!", "おおきな パーティーが あると おもう！", "A party! Maybe it's a festival!", "パーティー！ おまつり かもね！"],
    ]),
    T("The boat is at the beach now. What do you see?", "ふねが はまべに ついたよ。なにが みえる？", [
      ["There's a big flag!", "おおきな はたが ある！", "Yes! It's red and yellow!", "うん！ あかと きいろ だね！"],
      ["There's a poster on the wall!", "かべに ポスターが ある！", "Yes! It has lanterns on it!", "うん！ ランタンの えが ある！"],
      ["There's a 〇〇.", "〇〇 が ある。", "Oh, I see it, too!", "あっ、わたしも みえた！"],
    ]),
    T("This island is so much fun. Now you ask me!", "この しま、すごく たのしいね。こんどは きみが きいてみて！", [
      ["What can you hear?", "なにが きこえる？", "I can hear birds! And the drums, too!", "とりの こえが きこえる！ たいこの おとも！"],
      ["Kiko, what can you see?", "キコ、なにが みえる？", "I can see lots of lanterns!", "ランタンが たくさん みえる！"],
    ]),
    T("Let's walk to the festival! What can you hear now?", "おまつりまで あるこう！ いまは なにが きこえる？", [
      ["I can hear people singing!", "ひとが うたってるのが きこえる！", "Yes! What a happy song!", "うん！ たのしい うた！"],
      ["I can hear the waves!", "なみの おとが きこえる！", "The sea is so close!", "うみが すごく ちかいね！"],
    ]),
  ], ["This island is full of music! Let's go!", "この しまは おんがくで いっぱい！ いこう！"]),

  L(572, "birimo", [
    T("A boy gave me this flyer! There's a festival on Saturday. Would you like to come?", "おとこのこが この チラシを くれたよ！ どようびに おまつりが あるんだ。いっしょに こない？", [
      ["Yes, I'd love to!", "うん、ぜひ いきたい！", "Yay! Let's go together!", "やった！ いっしょに いこう！"],
      ["Sure! It sounds fun!", "いいよ！ たのしそう！", "Great! Let's go together!", "よし！ いっしょに いこう！"],
    ]),
    T("The flyer says, “Dance contest!” Would you like to dance with me?", "チラシに ダンスたいかいって かいて あるよ！ ぼくと おどらない？", [
      ["Sure!", "いいよ！", "Yay! We can practice together!", "やった！ いっしょに れんしゅう できるね！"],
      ["Yes, I'd love to! Let's dance!", "うん、ぜひ！ おどろう！", "Hooray! I love dancing!", "わーい！ ぼく、おどるの だいすき！"],
    ]),
    T("There will be fireworks, too! Now you invite me. Ask me!", "はなびも あるんだ！ こんどは きみが ぼくを さそって。きいてみて！", [
      ["Would you like to watch the fireworks?", "はなびを みに いかない？", "Yes, I'd love to! I love fireworks!", "うん、ぜひ！ はなび だいすき！"],
      ["Would you like to eat festival food?", "おまつりの たべものを たべない？", "Yes, I'd love to! I want a banana!", "うん、ぜひ！ バナナが たべたい！"],
    ]),
    T("Let's write a note for our friends. What can we write?", "ともだちに メモを かこう。なんて かこうか？", [
      ["Would you like to come to the festival?", "おまつりに こない？", "Perfect! I'll write it big!", "ばっちり！ おおきく かくね！"],
      ["Would you like to come with us?", "いっしょに こない？", "Nice! Short and friendly!", "いいね！ みじかくて やさしい！"],
    ]),
    T("The festival starts at five o'clock. Would you like to meet at the beach?", "おまつりは 5じに はじまるよ。はまべで まちあわせ しない？", [
      ["Sure! Let's meet at the beach!", "いいよ！ はまべで あおう！", "OK! I'll bring the flyer!", "わかった！ チラシを もって いくね！"],
      ["Yes! I'll be there!", "うん！ いくよ！", "Great! Don't be late!", "よし！ おくれないでね！"],
    ]),
  ], ["I can't wait for Saturday!", "どようびが まちきれない！"]),

  L(573, "haru", [
    T("Let's practice saying no kindly. Do you want to go fishing this afternoon?", "やさしく ことわる れんしゅうを しよう。きょうの ごご、つりに いかない？", [
      ["I'd love to, but I have to help my mom.", "いきたいけど、おかあさんの てつだいを しなきゃ いけないの。", "That's OK. Maybe next time!", "だいじょうぶ。また こんどね！"],
      ["I'd love to, but I have homework.", "いきたいけど、しゅくだいが あるの。", "That's OK! Homework first!", "だいじょうぶ！ しゅくだいが さき だね！"],
      ["I'd love to, but I have 〇〇.", "いきたいけど、〇〇 が あるの。", "That's OK! Thanks for telling me.", "だいじょうぶ！ おしえて くれて ありがとう。"],
    ]),
    T("How about tomorrow? Let's play soccer!", "あしたは どう？ サッカーを しよう！", [
      ["Sorry, I can't.", "ごめんね、できないの。", "Oh, OK. Maybe another day.", "そっか、わかった。また べつの ひにね。"],
      ["I'm busy tomorrow. Sorry!", "あしたは いそがしいの。ごめんね！", "That's OK. I'll ask again!", "だいじょうぶ。また さそうね！"],
    ]),
    T("Now you invite me! Ask me!", "こんどは きみが ぼくを さそって！ きいてみて！", [
      ["Would you like to play tag?", "おにごっこ しない？", "I'd love to, but my leg hurts. Sorry!", "したいけど、あしが いたいんだ。ごめんね！"],
      ["Do you want to read a book with me?", "いっしょに ほんを よまない？", "I'd love to, but I'm going to the store. Sorry!", "よみたいけど、おみせに いくんだ。ごめんね！"],
    ]),
    T("I said no. Now, what do you say to me?", "ぼくは ことわったよ。さあ、ぼくに なんて いう？", [
      ["That's OK. Maybe next time!", "だいじょうぶ。また こんどね！", "Thanks! You're so kind!", "ありがとう！ やさしいね！"],
      ["That's OK! Let's play another day.", "だいじょうぶ！ また べつの ひに あそぼう。", "Yes! Let's play on Sunday!", "うん！ にちようびに あそぼう！"],
    ]),
    T("One more! Do you want to eat ten bananas with me?", "もう 1つ！ ぼくと バナナを 10ぽん たべない？", [
      ["I'd love to, but I'm full!", "たべたいけど、おなかが いっぱい！", "Ha ha! OK, maybe next time!", "あはは！ わかった、また こんどね！"],
      ["No, thank you! Ten is too many!", "ううん、いらない！ 10ぽんは おおすぎるよ！", "Ha ha! You're right!", "あはは！ そうだね！"],
      ["No, sorry, I can't. Maybe next time!", "ううん、ごめんね、たべられないの。また こんどね！", "Ha ha! That's OK!", "あはは！ だいじょうぶ！"],
    ]),
  ], ["You can say no so kindly now!", "これで やさしく ことわれるね！"]),

  L(574, "riko", [
    T("Look! Everyone is dancing in a big circle. Their steps are so cool!", "みて！ みんなが おおきな わに なって おどってる。ステップが かっこいい！", [
      ["Shall we dance?", "いっしょに おどろうか？", "Oh... I'm a little shy.", "えっと… ちょっと はずかしいな。"],
      ["Riko, shall we dance?", "リコ、いっしょに おどろうか？", "Oh... I'm a little shy.", "えっと… ちょっと はずかしいな。"],
    ]),
    T("I don't know the steps. What should I do?", "ステップを しらないの。どう したら いい？", [
      ["Watch first! It's easy!", "まず みてて！ かんたんだよ！", "OK! I'll watch.", "わかった！ みてるね。"],
      ["Let's try together!", "いっしょに やって みよう！", "OK! Together is better.", "うん！ いっしょの ほうが いいね。"],
    ]),
    T("Look! They step to the right, clap two times, and turn around. Shall we try?", "みて！ みんな みぎに 1ぽ、てを 2かい たたいて、くるっと まわってる。やって みようか？", [
      ["Yes, let's!", "うん、やろう！", "Step, clap, clap, turn! I did it!", "1ぽ、パン、パン、くるっ！ できた！"],
      ["Sure! Let's go!", "いいよ！ やろう！", "Step, clap, clap, turn! Yay!", "1ぽ、パン、パン、くるっ！ やった！"],
    ]),
    T("That was fun! Look, a girl is dancing on the stage. Shall we watch her?", "たのしかった！ みて、おんなのこが ステージで おどってる。みようか？", [
      ["Yes, let's!", "うん、みよう！", "She's so good at dancing!", "あの こ、おどるの すごく じょうず！"],
      ["Sure! Let's sit here.", "いいよ！ ここに すわろう。", "Good spot! We can see everything!", "いい ばしょ！ ぜんぶ みえるね！"],
    ]),
    T("The music is starting again. What do you say to me?", "また おんがくが はじまったよ。わたしに なんて いう？", [
      ["Shall we dance again?", "また いっしょに おどろうか？", "Yes, let's! I'm not shy anymore!", "うん、おどろう！ もう はずかしく ない！"],
      ["Shall we join the big circle?", "おおきな わに はいろうか？", "Sure! Let's hold hands!", "いいよ！ てを つなごう！"],
    ]),
  ], ["Dancing with you is so much fun!", "きみと おどるの、すごく たのしい！"]),

  L(575, "kiko", [
    T("Let's make invitation cards for the festival! How should we start?", "おまつりの しょうたいじょうを つくろう！ どう はじめようか？", [
      ["Dear friends!", "みなさんへ！", "Nice! That's a friendly start!", "いいね！ やさしい はじまり！"],
      ["Hello, everyone!", "みなさん、こんにちは！", "Good! That's a happy start!", "いいね！ たのしい はじまり！"],
    ]),
    T("Next, we need the place and the day. What do we write?", "つぎは ばしょと ひにち だね。なんて かく？", [
      ["Please come to our festival on Saturday.", "どようびの わたしたちの おまつりに きてください。", "Great! I'll write it big!", "いいね！ おおきく かくね！"],
      ["Please come to the beach on Saturday.", "どようびに はまべに きてください。", "Good! The beach is the place!", "いいね！ ばしょは はまべ！"],
    ]),
    T("What time does it start?", "なんじに はじまるの？", [
      ["It starts at five o'clock.", "5じに はじまるよ。", "Five o'clock! I'll write that.", "5じ！ かいて おくね。"],
      ["At five o'clock in the evening!", "ゆうがたの 5じ！", "Evening! The lanterns will be pretty!", "ゆうがた！ ランタンが きれい だね！"],
    ]),
    T("Where is it exactly? People need to know!", "ばしょは どこ？ みんな しりたいよね！", [
      ["It's at the beach, by the big rock.", "はまべの、おおきな いわの そばだよ。", "Good! Everyone knows that rock!", "いいね！ みんな あの いわを しってる！"],
      ["On the beach, next to the boats!", "はまべの、ふねの となり！", "OK! Easy to find!", "わかった！ みつけやすいね！"],
    ]),
    T("How should we end the card?", "カードの さいごは どう する？", [
      ["We hope to see you there!", "あえるのを たのしみに しています！", "Perfect! That's so nice!", "ばっちり！ すごく すてき！"],
      ["Please come and dance with us!", "いっしょに おどりに きてね！", "Fun! Everyone loves dancing!", "たのしそう！ みんな おどるの だいすき！"],
    ]),
    T("I drew lanterns and the moon. Let's give this card to the fisherman! What do we say?", "ちょうちんと つきを かいたよ。この カードを りょうしさんに わたそう！ なんて いう？", [
      ["Please come to our festival on Saturday!", "どようびの おまつりに きてね！", "He's smiling! He said yes!", "にこにこ してる！ いくって！"],
      ["This is for you! We hope to see you there!", "これ、どうぞ！ あえるのを たのしみに してるね！", "He's so happy! He'll come!", "すごく よろこんでる！ きて くれるって！"],
    ]),
  ], ["Our card worked! The fisherman is coming!", "カード、だいせいこう！ りょうしさんが きて くれるね！"]),

  L(576, "birimo", [
    T("Wow! The river is full of lights! What are people doing?", "わあ！ かわが ひかりで いっぱい！ みんな なにを してるの？", [
      ["People float lanterns on the river.", "かわに ランタンを うかべてるんだよ。", "So pretty! They look like stars!", "すごく きれい！ ほし みたい！"],
      ["They're floating lanterns!", "ランタンを うかべてるよ！", "Yes! Hundreds of lanterns!", "うん！ ランタンが なんびゃくも！"],
    ]),
    T("Why do they do that? Do you know?", "どうして そう するのかな？ しってる？", [
      ["Yes! Each lantern has a wish.", "うん！ ランタン ひとつ ひとつに ねがいが あるの。", "A wish! How nice!", "ねがいごと！ すてき！"],
      ["I think each lantern has a wish.", "ランタン ひとつ ひとつに ねがいが あるんだと おもう。", "Oh! So every light is a wish!", "そっか！ ひかり ぜんぶが ねがいごと なんだ！"],
    ]),
    T("Can I light the candle? I want to try!", "ろうそくに ひを つけて いい？ やって みたい！", [
      ["No! Fire is hot. An adult lights it.", "だめ！ ひは あついよ。おとなが つけるの。", "Oh, OK. I'll be careful.", "そっか、わかった。きを つけるね。"],
      ["No. But you can hold the lantern gently.", "だめ。でも ランタンを そっと もつのは いいよ。", "OK! I'll hold it gently.", "わかった！ そっと もつね。"],
    ]),
    T("Now let's make a wish. What's your wish?", "さあ、ねがいごとを しよう。きみの ねがいは？", [
      ["My wish is to see my family soon.", "わたしの ねがいは、はやく かぞくに あうこと。", "That's a sweet wish!", "やさしい ねがいごと だね！"],
      ["My wish is to swim with dolphins.", "わたしの ねがいは、イルカと およぐこと。", "Dolphins! What a fun wish!", "イルカ！ たのしい ねがいごと！"],
      ["My wish is 〇〇.", "わたしの ねがいは 〇〇。", "What a nice wish!", "すてきな ねがいごと！"],
    ]),
    T("Look! My lantern is floating away! Ask me something!", "みて！ ぼくの ランタンが ながれて いくよ！ なにか きいて！", [
      ["What's your wish, Birimo?", "ビリモ、ねがいごとは なに？", "My wish is a giant banana! Ha ha!", "ぼくの ねがいは おおきな バナナ！ あはは！"],
      ["Where is your lantern going?", "ランタンは どこへ いくの？", "Down the river! Bye, little lantern!", "かわを くだって いくよ！ バイバイ、ちいさな ランタン！"],
    ]),
  ], ["Look at all our wishes on the river!", "かわの うえの ねがいごとを みて！"]),

  L(577, "haru", [
    T("Look at this photo! Everyone is pink and green! What are they doing?", "この しゃしんを みて！ みんな ピンクと みどり！ なにを してるの？", [
      ["People throw colored powder and laugh.", "いろの こなを なげて わらってるんだよ。", "Wow! It looks so fun!", "わあ！ すごく たのしそう！"],
      ["They throw powder and laugh!", "こなを なげて わらってる！", "Yes! Everyone is smiling!", "うん！ みんな にこにこ してる！"],
    ]),
    T("It's a color festival in India. It's in spring. What else do people do?", "インドの いろの おまつり だよ。はるに あるんだ。ほかに なにを するの？", [
      ["People sing and dance.", "うたって おどるよ。", "Yes! Look at them dance!", "うん！ みんな おどってるね！"],
      ["People run and play.", "はしって あそぶよ。", "Like a big game!", "おおきな ゲーム みたい！"],
    ]),
    T("What color powder do you want to throw?", "なにいろの こなを なげたい？", [
      ["I want to throw pink powder!", "ピンクの こなを なげたい！", "Pink! Like cherry blossoms!", "ピンク！ さくら みたい！"],
      ["I want to throw blue powder!", "あおい こなを なげたい！", "Blue! Like the sky!", "あお！ そら みたい！"],
    ]),
    T("Would you like to try it someday?", "いつか やって みたい？", [
      ["Yes! It looks so fun!", "うん！ すごく たのしそう！", "Me too! But my clothes will get messy!", "ぼくも！ でも ふくが よごれちゃうね！"],
      ["Yes! I want to throw it at my friends!", "うん！ ともだちに なげたい！", "Ha ha! Everyone will be colorful!", "あはは！ みんな カラフルに なるね！"],
    ]),
    T("Let's tell our families about it! What can we say?", "おうちの ひとに おしえよう！ なんて いう？", [
      ["People throw powder and laugh. It's a spring festival!", "こなを なげて わらうの。はるの おまつり だよ！", "Great! They'll love that!", "いいね！ きっと よろこぶよ！"],
      ["People dance and sing in the street!", "みちで おどって うたうの！", "Nice! You explained it well!", "いいね！ じょうずに せつめい できたね！"],
    ]),
  ], ["Colors make everyone happy!", "いろって みんなを しあわせに するね！"]),

  L(578, "riko", [
    T("Look at all the baskets! What's in them?", "かごが いっぱい！ なにが はいってる？", [
      ["Pumpkins and rice!", "かぼちゃと おこめ！", "And sweet potatoes, too!", "それに さつまいもも！"],
      ["Lots of vegetables!", "やさいが いっぱい！", "Yes! So many colors!", "うん！ いろが たくさん！"],
    ]),
    T("Who grows all this food?", "だれが この たべものを そだてて いるの？", [
      ["Farmers grow rice and vegetables.", "のうかの ひとが おこめや やさいを そだてるの。", "That's right! They work hard!", "そのとおり！ いっしょうけんめい はたらいてるね！"],
      ["Farmers grow it here on the island.", "この しまの のうかの ひとが そだててるの。", "Yes! The island farms are big!", "うん！ しまの はたけは ひろいね！"],
    ]),
    T("Why is there so much food on the big table?", "どうして おおきな テーブルに たべものが いっぱい あるの？", [
      ["Because we say thank you for the food.", "たべものに ありがとうを いうからだよ。", "Yes! It's a thank-you festival!", "そう！ ありがとうの おまつり だね！"],
      ["It's a harvest festival!", "しゅうかくさい だから！", "Right! We celebrate the food!", "そのとおり！ たべものを おいわい するんだね！"],
    ]),
    T("Let's say thank you, too! What do you want to say?", "わたしたちも ありがとうを いおう！ なんて いいたい？", [
      ["Thank you for the rain!", "あめを ありがとう！", "And thank you, sun!", "それに おひさまも ありがとう！"],
      ["Thank you for the delicious food, farmers!", "のうかの みなさん、おいしい たべものを ありがとう！", "The farmers are smiling!", "のうかの ひとたちが にこにこ してる！"],
      ["Thank you for 〇〇!", "〇〇 を ありがとう！", "That's a nice thank-you!", "すてきな ありがとう だね！"],
    ]),
    T("Look! A deer is eating a pumpkin! What do you say?", "みて！ シカが かぼちゃを たべてる！ なんて いう？", [
      ["Ha ha! It's hungry, too!", "あはは！ シカも おなかが すいてるんだ！", "Ha ha! The deer loves it!", "あはは！ シカ、よろこんでるね！"],
      ["Hey! That's our food!", "ちょっと！ それは わたしたちの たべもの！", "Ha ha! It's the deer's harvest, too!", "あはは！ シカの しゅうかくでも あるね！"],
    ]),
  ], ["Let's eat together! Thank you for the food!", "いっしょに たべよう！ たべものに ありがとう！"]),

  L(579, "kiko", [
    T("Look at this photo. It's all white and shiny! What is it?", "この しゃしんを みて。まっしろで キラキラ してる！ なに かな？", [
      ["It's a winter light festival!", "ふゆの ひかりの おまつり だよ！", "Yes! In a snowy town!", "うん！ ゆきの まちの おまつり！"],
      ["It's a snowy town!", "ゆきの まち だよ！", "Yes! It has a light festival!", "うん！ ひかりの おまつりが あるの！"],
    ]),
    T("This year, the festival will be bigger. What will there be?", "ことしは おまつりが もっと おおきく なるの。なにが あるかな？", [
      ["There will be lights all over the town.", "まちじゅうに あかりが ともるよ。", "Wow! The whole town will shine!", "わあ！ まちじゅうが ひかるね！"],
      ["There will be a big tree in the square.", "ひろばに おおきな きが あるよ。", "A big tree! With lights on it!", "おおきな き！ あかりが ついてるね！"],
    ]),
    T("Will there be snow, too?", "ゆきも あるかな？", [
      ["Yes! There will be snow bears!", "うん！ ゆきの くまが あるよ！", "Snow bears? So cute!", "ゆきの くま？ かわいい！"],
      ["Yes! There will be snow sculptures!", "うん！ ゆきの ちょうこくが あるよ！", "I want to see them!", "みて みたい！"],
    ]),
    T("What will the weather be like?", "てんきは どう なるかな？", [
      ["It will be very cold.", "すごく さむく なるよ。", "Oh no! I don't like the cold!", "えー！ さむいのは にがて！"],
      ["It will be snowy.", "ゆきが ふるよ。", "Snowy! I love snow!", "ゆき！ ゆき だいすき！"],
    ]),
    T("What should I wear?", "なにを きたら いい？", [
      ["You should wear a warm coat.", "あたたかい コートを きた ほうが いいよ。", "OK! And a hat, too!", "わかった！ ぼうしもね！"],
      ["Wear a coat and gloves. It will be cold!", "コートを きて、てぶくろを して。さむく なるよ！", "OK! I'll bring my gloves!", "わかった！ てぶくろを もって いくね！"],
    ]),
  ], ["It will be so beautiful! I can't wait!", "すごく きれい だろうな！ まちきれない！"]),

  L(580, "birimo", [
    T("Welcome to the Festivals Around the World Show! Who's first?", "せかいの おまつり しょうかいショーへ ようこそ！ だれから？", [
      ["Me! I'll go first!", "わたし！ さいしょに やるね！", "Great! Go ahead!", "いいね！ どうぞ！"],
      ["I want to go first!", "わたしが さいしょに やりたい！", "OK! Everyone, listen!", "よし！ みんな、きいてね！"],
    ]),
    T("Tell us about a festival!", "おまつりの ことを おしえて！", [
      ["In some countries, people float lanterns at the festival.", "いくつかの くにでは、おまつりで ランタンを うかべます。", "Lanterns! Each one has a wish!", "ランタン！ ひとつ ひとつに ねがいが あるね！"],
      ["In some countries, people throw powder at the festival.", "いくつかの くにでは、おまつりで こなを なげます。", "Colored powder! So fun!", "いろの こな！ たのしい！"],
    ]),
    T("What else do people do?", "ほかに どんな ことを するの？", [
      ["In some countries, people dance at the festival.", "いくつかの くにでは、おまつりで おどります。", "I love dancing!", "ぼく、おどるの だいすき！"],
      ["People eat lots of food and say thank you.", "たくさん たべて、ありがとうを いいます。", "Yum! Like the harvest festival!", "おいしそう！ しゅうかくさい みたい！"],
    ]),
    T("What's your favorite festival? Why?", "いちばん すきな おまつりは？ どうして？", [
      ["My favorite festival is the lantern festival because it's pretty.", "いちばん すきな おまつりは ランタンまつり。きれい だから。", "The river looked like stars!", "かわが ほし みたい だったね！"],
      ["My favorite festival is the color festival because it's fun.", "いちばん すきな おまつりは いろの おまつり。たのしい から。", "Pink and green everywhere!", "どこもかしこも ピンクと みどり！"],
    ]),
    T("And the winter light festival? What will there be?", "ふゆの ひかりの おまつりは？ なにが あるの？", [
      ["There will be lights all over the town.", "まちじゅうに あかりが ともるよ。", "So bright!", "すごく あかるい！"],
      ["There will be snow sculptures!", "ゆきの ちょうこくが あるよ！", "Snow sculptures! So cool!", "ゆきの ちょうこく！ かっこいい！"],
    ]),
    T("That was a great show! What do you say to everyone?", "すてきな ショー だったね！ みんなに なんて いう？", [
      ["Thank you for listening!", "きいて くれて ありがとう！", "Everyone is clapping!", "みんな はくしゅ してるよ！"],
      ["Thank you! Let's have a festival together!", "ありがとう！ みんなで おまつりを しよう！", "Yes! Let's plan one!", "うん！ けいかくを たてよう！"],
    ]),
  ], ["The world has so many fun festivals!", "せかいには たのしい おまつりが いっぱい！"]),

  L(581, "haru", [
    T("Let's play house! You're the host. Knock, knock! Hello! Can I come in?", "おうちごっこを しよう！ きみが おうちの ひと。トントン！ こんにちは！ はいって いい？", [
      ["Hello! Come on in.", "こんにちは！ どうぞ はいって。", "Thank you! What a lovely house!", "ありがとう！ なんて すてきな いえ！"],
      ["Hi! Please come in!", "やあ！ どうぞ はいって！", "Thanks! Wow, so many drums!", "ありがとう！ わあ、たいこが いっぱい！"],
    ]),
    T("Should I take off my shoes?", "くつは ぬいだ ほうが いい？", [
      ["Yes, please. Take them off here.", "うん、おねがい。ここで ぬいでね。", "OK! Shoes off!", "わかった！ くつ ぬいだよ！"],
      ["Yes! Put them here.", "うん！ ここに おいてね。", "OK! Thank you!", "わかった！ ありがとう！"],
    ]),
    T("Wow! Your house is so nice!", "わあ！ きみの いえ、すごく すてき！", [
      ["Thanks! Make yourself at home.", "ありがとう！ くつろいでね。", "Thank you! I feel so relaxed.", "ありがとう！ すごく ほっと する。"],
      ["Thank you! Relax and have fun!", "ありがとう！ ゆっくり たのしんでね！", "Thanks! I like it here!", "ありがとう！ ここ、すきだな！"],
    ]),
    T("Where can I sit?", "どこに すわれば いい？", [
      ["Please sit down here.", "ここに すわってね。", "Thanks! This cushion is so soft!", "ありがとう！ この クッション、ふわふわ！"],
      ["Please sit on this cushion.", "この クッションに すわってね。", "Thank you! It's so soft!", "ありがとう！ ふわふわ だね！"],
    ]),
    T("I brought a present for you. Here you are!", "きみに プレゼントを もって きたよ。はい、どうぞ！", [
      ["Thank you! What is it?", "ありがとう！ なに かな？", "It's a little drum! Try it!", "ちいさな たいこ だよ！ たたいて みて！"],
      ["Thank you so much!", "ほんとうに ありがとう！", "You're welcome! It's a little drum!", "どういたしまして！ ちいさな たいこ だよ！"],
    ]),
  ], ["You're a great host! Thank you!", "きみは すてきな おうちの ひと だね！ ありがとう！"]),

  L(582, "riko", [
    T("Snack time! Would you like some tea?", "おやつの じかん！ おちゃは いかが？", [
      ["Yes, please.", "はい、おねがいします。", "Here you go! It's lemon tea.", "どうぞ！ レモンティー だよ。"],
      ["No, thank you.", "いいえ、けっこうです。", "OK! Maybe some juice later.", "わかった！ あとで ジュースに しようね。"],
    ]),
    T("Ms. Emma's aunt made this banana cake. Would you like some?", "エマせんせいの おばさんが この バナナケーキを つくったの。いかが？", [
      ["Yes, please! It looks delicious!", "はい、おねがいします！ おいしそう！", "Here's a big piece!", "はい、おおきい ひときれ！"],
      ["Yes, please. Just a little.", "はい、おねがいします。すこし だけ。", "OK! A small piece for you.", "わかった！ ちいさい ひときれね。"],
    ]),
    T("Now you're the host. Offer me something!", "こんどは きみが おうちの ひと。わたしに なにか すすめて！", [
      ["Would you like some cookies?", "クッキーは いかが？", "Yes, please! Thank you!", "はい、おねがいします！ ありがとう！"],
      ["Would you like some juice?", "ジュースは いかが？", "Yes, please! I'm thirsty!", "はい、おねがいします！ のどが かわいてたの！"],
      ["Would you like some 〇〇?", "〇〇 は いかが？", "Yes, please! Yum!", "はい、おねがいします！ おいしそう！"],
    ]),
    T("This cake is so good! Would you like some more?", "この ケーキ、すごく おいしい！ もっと いかが？", [
      ["No, thank you. I'm full.", "いいえ、けっこうです。おなかが いっぱい。", "OK! Me too!", "わかった！ わたしも！"],
      ["Yes, please! Just one more piece.", "はい、おねがいします！ あと ひときれ だけ。", "Here's one more!", "はい、もう ひときれ！"],
    ]),
    T("We have melons from the garden, too. Would you like some?", "にわの メロンも あるよ。いかが？", [
      ["Yes, please! I love melons!", "はい、おねがいします！ メロン だいすき！", "Here's a big slice!", "はい、おおきい ひときれ！"],
      ["No, thank you. I'm full now.", "いいえ、けっこうです。もう おなかが いっぱい。", "OK! Maybe later!", "わかった！ また あとでね！"],
    ]),
  ], ["Snack time with you is so much fun!", "きみとの おやつの じかん、すごく たのしい！"]),

  L(583, "kiko", [
    T("It's getting dark. It's time to go back. What do we say to the family?", "くらく なって きたね。もどる じかんだよ。おうちの ひとに なんて いう？", [
      ["Thank you for having me.", "まねいて くれて ありがとう。", "Perfect! They're smiling!", "ばっちり！ にこにこ してるよ！"],
      ["Thank you for the lemon tea!", "レモンティーを ありがとう！", "Yes! The tea was so good!", "うん！ おちゃ、すごく おいしかったね！"],
    ]),
    T("Did you have fun today?", "きょうは たのしかった？", [
      ["Yes! I had a great time.", "うん！ すごく たのしかった。", "Me too! It was so much fun!", "わたしも！ すごく たのしかった！"],
      ["Yes! The garden was so fun!", "うん！ にわが すごく たのしかった！", "The melons were so big!", "メロンが すごく おおきかったね！"],
    ]),
    T("What else can we thank them for?", "ほかに なにに ありがとうを いえるかな？", [
      ["Thank you for showing us your garden.", "にわを みせて くれて ありがとう。", "Good one! The garden was beautiful!", "いいね！ にわ、きれい だったね！"],
      ["Thank you for the banana cake.", "バナナケーキを ありがとう。", "Yes! It was delicious!", "うん！ おいしかった！"],
      ["Thank you for 〇〇.", "〇〇 を ありがとう。", "Nice! They'll be happy!", "いいね！ きっと よろこぶよ！"],
    ]),
    T("The family says, please come again! What do you say?", "おうちの ひとが「また きてね！」って。なんて いう？", [
      ["Thank you! I'd love to!", "ありがとう！ ぜひ！", "They'll see us at the festival!", "おまつりで また あえるね！"],
      ["Sure! I had a great time here.", "もちろん！ ここで すごく たのしかった。", "Look! They're waving to us!", "みて！ てを ふって くれてる！"],
    ]),
    T("It's dark now. Let's walk back to the inn together. Ready?", "もう くらいね。いっしょに やどまで あるいて かえろう。いい？", [
      ["Yes! Let's go!", "うん！ いこう！", "Look at the stars!", "ほしを みて！"],
      ["Ready! Thank you for today, Kiko!", "いいよ！ キコ、きょうは ありがとう！", "You're welcome! Today was fun!", "どういたしまして！ きょうは たのしかったね！"],
    ]),
  ], ["What a lovely day! Good night!", "すてきな いちにち だったね！ おやすみ！"]),

  L(584, "birimo", [
    T("Grandpa Toma plays the biggest drum. But when he was little, drums scared him! Were you scared of something?", "トマおじいさんは いちばん おおきな たいこを たたくの。でも ちいさい ころは たいこが こわかったんだって！ きみは なにか こわかった？", [
      ["Yes! When I was little, I was scared of dogs.", "うん！ ちいさい ころ、いぬが こわかった。", "Dogs! Big dogs can be scary.", "いぬ！ おおきな いぬは こわいよね。"],
      ["Yes. When I was little, I was scared of the dark.", "うん。ちいさい ころ、くらいのが こわかった。", "The dark! Me too!", "くらいの！ ぼくも！"],
      ["Yes. When I was little, I was scared of 〇〇.", "うん。ちいさい ころ、〇〇 が こわかった。", "I see! Lots of kids are.", "そうなんだ！ そういう こ、おおいよね。"],
    ]),
    T("How about now? Are you still scared?", "いまは どう？ まだ こわい？", [
      ["No! Now I'm not scared.", "ううん！ いまは こわくないよ。", "Wow! You're brave now!", "わあ！ いまは ゆうかん だね！"],
      ["Not really. Now I'm brave!", "あんまり こわくない。いまは ゆうかん だよ！", "Great! You grew up!", "すごい！ おおきく なったね！"],
    ]),
    T("When I was five, I couldn't swim. What about you?", "ぼくは 5さいの とき、およげなかったんだ。きみは？", [
      ["When I was five, I couldn't ride a bike.", "5さいの とき、じてんしゃに のれなかった。", "A bike! That's hard at five!", "じてんしゃ！ 5さいには むずかしいね！"],
      ["When I was five, I couldn't tie my shoes.", "5さいの とき、くつの ひもが むすべなかった。", "Shoes are tricky at first!", "くつの ひもって さいしょは むずかしいよね！"],
      ["When I was five, I couldn't 〇〇.", "5さいの とき、〇〇 できなかった。", "I see! Five is so little!", "そうなんだ！ 5さいは まだ ちいさいもんね！"],
    ]),
    T("And what can you do now?", "じゃあ、いまは なにが できる？", [
      ["Now I can ride a bike!", "いまは じてんしゃに のれるよ！", "Wow! That's great!", "わあ！ すごいね！"],
      ["Now I can swim!", "いまは およげるよ！", "Swimming is so much fun!", "およぐのって すごく たのしいよね！"],
      ["Now I can 〇〇!", "いまは 〇〇 できるよ！", "You're so cool!", "かっこいい！"],
    ]),
    T("When I was little, I was scared of bananas! Ha ha! Do you believe me?", "ぼく、ちいさい ころ バナナが こわかったんだ！ あはは！ しんじる？", [
      ["No! You love bananas!", "しんじない！ バナナ だいすき でしょ！", "Ha ha! You're right!", "あはは！ そのとおり！"],
      ["Maybe! Why were you scared?", "そうかも！ どうして こわかったの？", "They were too big and yellow! Ha ha!", "おおきくて きいろすぎたの！ あはは！"],
    ]),
  ], ["We all grow up and get brave!", "みんな おおきく なって ゆうかんに なるんだね！"]),

  L(585, "haru", [
    T("Today is Host Family Day! Here's the schedule. What are we going to do first?", "きょうは ホストファミリーの ひ！ これが よていひょう。さいしょに なにを するの？", [
      ["First, we're going to buy fish at the market.", "まず、いちばで さかなを かうよ。", "The market! Let's go early!", "いちば！ はやく いこう！"],
      ["We're going to go to the market.", "いちばに いくよ。", "Yes! To buy fish!", "うん！ さかなを かいに！"],
    ]),
    T("What are we going to do then?", "それから なにを するの？", [
      ["Then, we're going to cook together.", "それから、いっしょに りょうりを するよ。", "Cooking together! Great!", "いっしょに りょうり！ いいね！"],
      ["We're going to make fish soup.", "さかなの スープを つくるよ。", "Fish soup with lemon! Yum!", "レモンいりの さかなスープ！ おいしそう！"],
    ]),
    T("I've never cooked with a host family. What do you think?", "ホストファミリーと りょうり するのは はじめて なんだ。どう おもう？", [
      ["It will be fun!", "たのしく なるよ！", "Yes! I can't wait!", "うん！ まちきれない！"],
      ["It will be delicious!", "おいしく なるよ！", "Yes! I'm hungry already!", "うん！ もう おなかが すいた！"],
    ]),
    T("After we make lanterns, what are we going to do?", "ランタンを つくった あとは なにを するの？", [
      ["We're going to make lanterns.", "ランタンを つくるよ。", "Lanterns! For the festival!", "ランタン！ おまつりに つかうんだね！"],
      ["We're going to make lanterns for the festival.", "おまつりの ランタンを つくるよ。", "Yes! It will be fun!", "うん！ たのしく なるね！"],
    ]),
    T("Can you tell me our plan? Use first and then!", "ぼくたちの よていを おしえて くれる？ まず と それから を つかってね！", [
      ["Sure! First, we buy fish. Then, we cook.", "いいよ！ まず、さかなを かう。それから、りょうりする。", "Perfect! That's easy to understand!", "ばっちり！ わかりやすいね！"],
      ["OK! First, we cook. Then, we make lanterns.", "いいよ！ まず、りょうりする。それから、ランタンを つくる。", "Great! What a busy day!", "いいね！ いそがしい いちにち だね！"],
    ]),
    T("That sounds like a great day. Are you ready?", "すてきな いちにちに なりそう。じゅんびは いい？", [
      ["Yes! It will be fun!", "うん！ たのしく なるよ！", "Let's go to the market!", "いちばへ いこう！"],
      ["Yes! I'm so excited!", "うん！ すごく わくわく する！", "Me too! Let's go!", "ぼくも！ いこう！"],
    ]),
  ], ["Let's have a great Host Family Day!", "すてきな ホストファミリーの ひに しよう！"]),

  L(586, "riko", [
    T("The dance is on Saturday. But will it rain? What should we do?", "おどりは どようびだよ。でも あめが ふるかな？ どう したら いい？", [
      ["Let's check the weather.", "てんきを たしかめよう。", "Good idea! Oh no, it says rain.", "いい かんがえ！ あっ、あめ だって。"],
      ["Let's look at the weather report!", "てんきよほうを みよう！", "OK! Oh no, it says rain.", "うん！ あっ、あめ だって。"],
    ]),
    T("But the dance is on the beach! What can we do?", "でも おどりは はまべ なのに！ どう する？", [
      ["If it rains, we will dance inside.", "あめが ふったら、なかで おどるよ。", "Inside the town hall! Good plan!", "こうみんかんの なかで！ いい けいかく！"],
      ["If it rains, we will dance in the town hall.", "あめが ふったら、こうみんかんで おどるよ。", "Good! It's big inside!", "いいね！ なかは ひろいよ！"],
    ]),
    T("And if it's sunny?", "それで、はれたら？", [
      ["If it's sunny, we will dance on the beach.", "はれたら、はまべで おどるよ。", "Yay! On the sand!", "やった！ すなの うえで！"],
      ["If it's sunny, we will dance by the sea!", "はれたら、うみの そばで おどるよ！", "The waves can be our music!", "なみの おとが おんがくに なるね！"],
    ]),
    T("If it rains, will there be food?", "あめが ふったら、たべものは ある？", [
      ["Yes! There will be food inside, too.", "うん！ なかにも たべものが あるよ。", "Good! Birimo will be happy!", "よかった！ ビリモが よろこぶね！"],
      ["Yes! If it rains, we will eat inside.", "うん！ あめが ふったら、なかで たべるよ。", "Great! No wet food!", "いいね！ たべものが ぬれないね！"],
    ]),
    T("What will you bring on Saturday?", "どようびは なにを もって いく？", [
      ["I'll bring an umbrella!", "かさを もって いくよ！", "Smart! Just in case!", "かしこい！ ねんの ために ね！"],
      ["If it rains, I'll bring my raincoat.", "あめが ふったら、レインコートを もって いくよ。", "Good thinking!", "よく かんがえたね！"],
      ["I'll bring 〇〇.", "〇〇 を もって いくよ。", "Good idea!", "いい かんがえ！"],
    ]),
  ], ["Rain or sun, we will dance!", "あめでも はれでも、おどろうね！"]),

  L(587, "kiko", [
    T("Good news! We can join the island show! But what do we need?", "いい しらせ！ しまの はっぴょうかいに でられるの！ でも なにが いるかな？", [
      ["We have to make costumes.", "いしょうを つくらなきゃ いけないね。", "Costumes! Let's start!", "いしょう！ はじめよう！"],
      ["We have to practice a lot.", "たくさん れんしゅう しなきゃ いけないね。", "Yes! And we need costumes, too!", "うん！ それに いしょうも いるね！"],
    ]),
    T("Do we have to buy new cloth?", "あたらしい ぬのを かわなきゃ いけない？", [
      ["No. We don't have to buy new cloth.", "ううん。あたらしい ぬのは かわなくて いいよ。", "Right! We can use old shirts!", "そうだね！ ふるい シャツが つかえる！"],
      ["No! We can use old shirts.", "ううん！ ふるい シャツが つかえるよ。", "Good idea! Old shirts are perfect!", "いい かんがえ！ ふるい シャツ、ぴったり！"],
    ]),
    T("The hats are my job! Now you ask me!", "ぼうしは わたしの しごと！ こんどは きみが きいてみて！", [
      ["Who's going to make the badges?", "バッジは だれが つくるの？", "Birimo is! Star badges for everyone!", "ビリモ だよ！ みんなに ほしの バッジ！"],
      ["Who's going to make the flags?", "はたは だれが つくるの？", "Haru is! He's good at drawing!", "ハル だよ！ えを かくのが じょうず なの！"],
    ]),
    T("What do you want to make?", "きみは なにを つくりたい？", [
      ["I'm going to make the capes!", "わたしは マントを つくる！", "Capes! So cool!", "マント！ かっこいい！"],
      ["I want to make the lanterns!", "ランタンを つくりたい！", "Lanterns! They'll be so pretty!", "ランタン！ きっと きれいに なるね！"],
    ]),
    T("Do we have to finish it all today?", "きょう ぜんぶ おわらせなきゃ いけない？", [
      ["No. We don't have to hurry.", "ううん。いそがなくて いいよ。", "Good! We have two more days.", "よかった！ あと ふつか あるもんね。"],
      ["Yes, we have to! The show is soon!", "うん、おわらせなきゃ！ はっぴょうかいは もうすぐ だよ！", "OK! Let's work fast!", "わかった！ はやく やろう！"],
    ]),
  ], ["Let's make the best costumes!", "さいこうの いしょうを つくろう！"]),

  L(588, "birimo", [
    T("Practice time! What are you practicing?", "れんしゅうの じかん！ なにを れんしゅう してる？", [
      ["I'm practicing the drums.", "たいこを れんしゅう してるよ。", "Boom, boom! Great!", "ドン、ドン！ いいね！"],
      ["I'm singing a song.", "うたを うたってるよ。", "La, la, la! Nice!", "ラ、ラ、ラ！ いいね！"],
      ["I'm practicing 〇〇.", "〇〇 を れんしゅう してるよ。", "Wow! Keep going!", "わあ！ その ちょうし！"],
    ]),
    T("I'm dancing, but I always step on my feet! Oops!", "ぼく おどってるけど、いつも じぶんの あしを ふんじゃう！ おっと！", [
      ["Let's try it one more time!", "もう いちど やって みよう！", "OK! Step, step... I did it!", "よし！ ステップ、ステップ… できた！"],
      ["Don't worry! Go slowly.", "しんぱい ないよ！ ゆっくりね。", "OK! Slowly... Better!", "わかった！ ゆっくり… よく なった！"],
    ]),
    T("Are we getting better?", "ぼくたち、じょうずに なってる？", [
      ["Yes! We're practicing every day.", "うん！ まいにち れんしゅう してるもん。", "That's why we're getting better!", "だから じょうずに なってるんだね！"],
      ["Yes! Much better than last week!", "うん！ せんしゅうより ずっと じょうず！", "Hooray! I'm so happy!", "やったー！ すごく うれしい！"],
    ]),
    T("Riko always forgets the second line of the song. What can she do?", "リコは いつも うたの 2ぎょうめを わすれちゃうの。どう したら いい？", [
      ["Let's sing it together!", "いっしょに うたおう！", "Good idea! Then she won't forget!", "いい かんがえ！ それなら わすれないね！"],
      ["She can practice every day.", "まいにち れんしゅう すれば いいよ。", "Yes! Practice helps!", "うん！ れんしゅうは だいじ！"],
    ]),
    T("The show is soon. What are you doing now?", "はっぴょうかいは もうすぐ。いまは なにを してる？", [
      ["I'm practicing my lines.", "セリフを れんしゅう してるよ。", "Great! You sound good!", "いいね！ じょうず だよ！"],
      ["I'm making my costume.", "いしょうを つくってるよ。", "Cool! Show me later!", "かっこいい！ あとで みせてね！"],
    ]),
  ], ["We're working hard. The show will be great!", "みんな がんばってる。はっぴょうかいは きっと うまく いくよ！"]),

  L(589, "haru", [
    T("We have ten minutes on stage. What should we do?", "ステージの じかんは 10ぷん。なにを しようか？", [
      ["Why don't we sing together?", "いっしょに うたわない？", "Good! Everyone can join!", "いいね！ みんなで できる！"],
      ["How about a drum show?", "たいこの ショーは どう？", "Drums! Boom, boom!", "たいこ！ ドン、ドン！"],
    ]),
    T("Let's dance at the end, too! What do you think?", "さいごに おどるのも いいな！ どう おもう？", [
      ["That's a great idea!", "いい かんがえ だね！", "Thanks! The audience can dance, too!", "ありがとう！ おきゃくさんも おどれるね！"],
      ["Good idea! Let's invite everyone!", "いいね！ みんなを さそおう！", "Yes! A big dance circle!", "うん！ おおきな おどりの わ！"],
    ]),
    T("Now you give me an idea!", "こんどは きみが アイデアを だして！", [
      ["Why don't we play the drums first?", "さいしょに たいこを たたかない？", "That's a great idea! Boom, boom!", "いい かんがえ！ ドン、ドン！"],
      ["How about a quiz for the audience?", "おきゃくさんに クイズは どう？", "Fun! Everyone loves quizzes!", "たのしい！ みんな クイズ だいすき！"],
    ]),
    T("Birimo wants a banana-eating contest! What do you think?", "ビリモは バナナの たべくらべ たいかいが したいって！ どう おもう？", [
      ["Ha ha! How about a banana song?", "あはは！ バナナの うたは どう？", "Ha ha! He'll love that!", "あはは！ ビリモ、よろこぶよ！"],
      ["That's funny! But how about a dance?", "おもしろい！ でも おどりは どう？", "OK! A dance is better!", "わかった！ おどりの ほうが いいね！"],
    ]),
    T("So, what's our plan?", "じゃあ、ぼくたちの けいかくは？", [
      ["First, drums. Then, a song. Last, a dance!", "まず、たいこ。それから、うた。さいごに、おどり！", "That's a great plan!", "すてきな けいかく！"],
      ["Let's sing and dance together!", "いっしょに うたって おどろう！", "OK! Let's tell everyone!", "よし！ みんなに つたえよう！"],
    ]),
  ], ["What a fun show! Let's practice!", "たのしい ショーに なるね！ れんしゅう しよう！"]),

  L(590, "riko", [
    T("Let's hear your festival plan! What's it called?", "きみの おまつりの けいかくを きかせて！ なんて いう なまえ？", [
      ["It's called the Rainbow Festival!", "にじまつり って いうの！", "Rainbow! What a pretty name!", "にじ！ きれいな なまえ！"],
      ["It's called the Star Festival!", "ほしまつり って いうの！", "Stars! I love it!", "ほし！ すてき！"],
      ["It's called the 〇〇 Festival.", "〇〇 まつり って いうの。", "What a fun name!", "たのしい なまえ！"],
    ]),
    T("What will there be?", "なにが あるの？", [
      ["There will be food stands and a dance show.", "やたいと ダンスショーが あるよ。", "Yum! And dancing!", "おいしそう！ それに おどりも！"],
      ["There will be a lantern walk at night.", "よるに ランタン ウォークが あるよ。", "So pretty!", "すごく きれい！"],
    ]),
    T("When is it going to start?", "いつ はじまるの？", [
      ["It's going to start at four o'clock.", "4じに はじまるよ。", "Four o'clock! Got it!", "4じ！ わかった！"],
      ["It's going to start at six in the evening.", "ゆうがたの 6じに はじまるよ。", "Evening! Perfect!", "ゆうがた！ ぴったり！"],
    ]),
    T("Where is it going to be?", "どこで やるの？", [
      ["On the beach!", "はまべで！", "Nice! By the sea!", "いいね！ うみの そば！"],
      ["It's going to be in the park.", "こうえんで やるよ。", "The park! Lots of space!", "こうえん！ ひろいね！"],
    ]),
    T("What if it rains?", "もし あめが ふったら？", [
      ["If it rains, we will go to the town hall.", "あめが ふったら、こうみんかんに いくよ。", "Good plan!", "いい けいかく！"],
      ["If it rains, we will dance inside.", "あめが ふったら、なかで おどるよ。", "Smart!", "かしこい！"],
    ]),
    T("Will there be fireworks?", "はなびは ある？", [
      ["Yes! There will be fireworks at the end!", "うん！ さいごに はなびが あるよ！", "Boom! So exciting!", "ドーン！ わくわくする！"],
      ["No, but there will be a big drum show!", "ううん、でも おおきな たいこの ショーが あるよ！", "Drums! Even better!", "たいこ！ もっと いいね！"],
    ]),
  ], ["What a great plan! I want to go!", "すてきな けいかく！ いって みたい！"]),

  L(591, "kiko", [
    T("We met so many people on our trip! Tell me about a friend!", "たびで たくさんの ひとに あったね！ ともだちの ことを おしえて！", [
      ["My friend lives by the sea.", "わたしの ともだちは うみの そばに すんでるよ。", "By the sea! Lucky!", "うみの そば！ いいなあ！"],
      ["My friend lives in a big city.", "わたしの ともだちは おおきな まちに すんでるよ。", "A big city! Cool!", "おおきな まち！ すごい！"],
    ]),
    T("What does your friend like to do?", "その ともだちは なにを するのが すき？", [
      ["She plays the drums.", "たいこを たたくよ。", "Like the island girl!", "しまの おんなのこ みたい！"],
      ["She plays soccer.", "サッカーを するよ。", "Soccer! So fun!", "サッカー！ たのしいね！"],
      ["She plays 〇〇.", "〇〇 を するよ。", "Cool!", "かっこいい！"],
    ]),
    T("Now tell me about someone in your family!", "こんどは きみの かぞくの ことを おしえて！", [
      ["My brother likes trains. He doesn't like bugs.", "おにいちゃんは でんしゃが すき。むしは すきじゃ ないの。", "Ha ha! Bugs are scary for him!", "あはは！ むしが こわいんだね！"],
      ["My dad cooks dinner. He doesn't eat fish.", "パパは ばんごはんを つくるの。さかなは たべないの。", "No fish? OK!", "さかなは なし？ わかった！"],
    ]),
    T("Look, there's Grandpa Toma! What does he play?", "みて、トマおじいさん だよ！ なにを たたくの？", [
      ["He plays the big drum!", "おおきな たいこを たたくよ！", "Yes! Boom, boom!", "そう！ ドン、ドン！"],
      ["He plays the biggest drum on the island!", "しまで いちばん おおきな たいこを たたくよ！", "Yes! It's so loud!", "そう！ すごく おおきな おと！"],
    ]),
    T("Does he dance, too?", "おじいさんは おどりも する？", [
      ["No, he doesn't dance.", "ううん、おどらないよ。", "Ha ha! He just plays!", "あはは！ たたく だけ なんだね！"],
      ["No. He doesn't dance, but he sings!", "ううん。おどらないけど、うたうよ！", "Oh! He has a nice voice!", "へえ！ いい こえ なんだね！"],
    ]),
  ], ["We met so many nice people!", "すてきな ひとに たくさん あったね！"]),

  L(592, "birimo", [
    T("Hello! What are you doing now?", "やあ！ いま なにを してるの？", [
      ["I'm dancing now.", "いまは おどってるよ。", "Nice steps!", "いい ステップ！"],
      ["I'm making a drumstick now.", "いまは ばちを つくってるよ。", "Great! It looks strong!", "いいね！ じょうぶ そう！"],
    ]),
    T("What did you do yesterday?", "きのうは なにを したの？", [
      ["Yesterday, I swam in the sea.", "きのうは うみで およいだよ。", "The sea is so blue here!", "ここの うみは すごく あおいよね！"],
      ["Yesterday, I carried fish at the market.", "きのうは いちばで さかなを はこんだよ。", "Wow! Fish are heavy!", "わあ！ さかなって おもいよね！"],
      ["Yesterday, I 〇〇.", "きのうは 〇〇。", "That sounds fun!", "たのしそう！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What did you do yesterday?", "きのうは なにを したの？", "Yesterday, I ate five banana pancakes!", "きのうは バナナパンケーキを 5まい たべたよ！"],
      ["Birimo, what did you do yesterday?", "ビリモ、きのうは なにを したの？", "I ate five banana pancakes! Yum!", "バナナパンケーキを 5まい たべた！ おいしかった！"],
    ]),
    T("And now I'm so sleepy! What should I do?", "それで いまは すごく ねむいの！ どう したら いい？", [
      ["Wake up! We're practicing now!", "おきて！ いまは れんしゅう ちゅう だよ！", "Oops! OK, I'm up!", "おっと！ よし、おきたよ！"],
      ["Don't sleep now! Let's dance!", "いま ねちゃ だめ！ おどろう！", "OK! I'm dancing now!", "わかった！ いま おどってるよ！"],
    ]),
    T("Look at the stage! What is the island girl doing now?", "ステージを みて！ しまの おんなのこは いま なにを してる？", [
      ["She's singing now.", "いま うたってるよ。", "Yes! Her song is beautiful!", "うん！ きれいな うた！"],
      ["She's playing the drums now.", "いま たいこを たたいてるよ。", "Yes! She's so good!", "うん！ すごく じょうず！"],
    ]),
  ], ["Yesterday was fun. Today is fun, too!", "きのうは たのしかった。きょうも たのしい！"]),

  L(593, "haru", [
    T("Let's talk about next year! What are you going to do?", "らいねんの ことを はなそう！ きみは なにを する つもり？", [
      ["Next year, I'm going to learn the piano.", "らいねん、ピアノを ならう つもり。", "The piano! Cool!", "ピアノ！ かっこいい！"],
      ["Next year, I'm going to join a soccer team.", "らいねん、サッカーチームに はいる つもり。", "Soccer! Let's play together!", "サッカー！ いっしょに やろう！"],
      ["Next year, I'm going to 〇〇.", "らいねん、〇〇 する つもり。", "That sounds great!", "いいね！"],
    ]),
    T("Do you think you will be taller?", "せが たかく なると おもう？", [
      ["Yes! I think I will be taller.", "うん！ せが たかく なると おもう。", "Me too! We'll grow a lot!", "ぼくも！ すごく のびるよね！"],
      ["I think I will be much taller!", "ずっと せが たかく なると おもう！", "Ha ha! Like a giraffe!", "あはは！ キリン みたいに！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What are you going to do?", "なにを する つもり？", "I'm going to learn the drums!", "たいこを ならう つもり！"],
      ["Haru, what are you going to do next year?", "ハル、らいねんは なにを する つもり？", "Next year, I'm going to learn the drums!", "らいねん、たいこを ならう つもり！"],
    ]),
    T("I want to play like Grandpa Toma. Do you think I can?", "トマおじいさん みたいに たたきたいんだ。できると おもう？", [
      ["Yes! I think you will be great!", "うん！ きっと じょうずに なるよ！", "Thanks! I'll practice hard!", "ありがとう！ いっぱい れんしゅう する！"],
      ["Yes! Practice every day!", "うん！ まいにち れんしゅう してね！", "OK! Every day!", "わかった！ まいにち！"],
    ]),
    T("What do you think you will do someday?", "いつか なにを すると おもう？", [
      ["I think I will travel the world.", "せかいを りょこう すると おもう。", "Wow! Let's go together!", "わあ！ いっしょに いこう！"],
      ["I think I will be a teacher.", "せんせいに なると おもう。", "You'll be a great teacher!", "すてきな せんせいに なるね！"],
      ["I think I will 〇〇.", "〇〇 すると おもう。", "What a cool dream!", "かっこいい ゆめ！"],
    ]),
  ], ["Next year is going to be so exciting!", "らいねんは すごく たのしみ だね！"]),

  L(594, "riko", [
    T("We visited so many places! Which is more exciting, the island or the market?", "いろいろな ばしょに いったね！ しまと いちば、どっちが わくわくする？", [
      ["The island is more exciting than the market.", "しまの ほうが いちばより わくわくする。", "Yes! There's music everywhere!", "うん！ どこでも おんがくが ある！"],
      ["I like the market better! It has lots of food.", "いちばの ほうが すき！ たべものが いっぱい。", "Yes! Fresh fruit everywhere!", "うん！ くだものが いっぱい！"],
    ]),
    T("Which place was the quietest?", "どこが いちばん しずか だった？", [
      ["The valley was the quietest place.", "たにが いちばん しずかな ばしょ だった。", "Yes! Only echoes!", "うん！ こだま だけ！"],
      ["The observatory was the quietest place.", "てんもんだいが いちばん しずかな ばしょ だった。", "Yes! We just looked at stars!", "うん！ ほしを みてた だけ だね！"],
    ]),
    T("Which place was the coolest for you?", "きみに とって いちばん かっこいい ばしょは どこ だった？", [
      ["The workshop was the coolest place!", "こうぼうが いちばん かっこいい ばしょ だった！", "The machines were amazing!", "きかいが すごかったね！"],
      ["The island was the coolest place!", "しまが いちばん かっこいい ばしょ だった！", "Yes! Drums and dancing!", "うん！ たいこと おどり！"],
      ["The 〇〇 was the coolest place.", "〇〇 が いちばん かっこいい ばしょ だった。", "Good choice!", "いい えらびかた！"],
    ]),
    T("Was the workshop as fun as the observatory?", "こうぼうは てんもんだいと おなじくらい たのしかった？", [
      ["Yes! The workshop was as fun as the observatory.", "うん！ こうぼうは てんもんだいと おなじくらい たのしかった。", "Machines and stars! Both are great!", "きかいと ほし！ どっちも いいね！"],
      ["No. The observatory was more fun.", "ううん。てんもんだいの ほうが たのしかった。", "The stars were so pretty!", "ほしが すごく きれい だったね！"],
    ]),
    T("Which is more exciting, the trip or school?", "たびと がっこう、どっちが わくわくする？", [
      ["The trip is more exciting than school!", "たびの ほうが がっこうより わくわくする！", "Ha ha! But school is fun, too!", "あはは！ でも がっこうも たのしいよ！"],
      ["School is as exciting as the trip!", "がっこうは たびと おなじくらい わくわくする！", "Wow! You love school!", "わあ！ がっこうが だいすき なんだね！"],
    ]),
  ], ["Every place was special!", "どの ばしょも とくべつ だったね！"]),

  L(595, "kiko", [
    T("Tomorrow, the festival will be very crowded. What's rule number one?", "あしたの おまつりは すごく こむよ。きまり その1は？", [
      ["You have to stay with your group.", "グループと いっしょに いなきゃ いけないよ。", "Yes! Then we won't get lost!", "うん！ そうすれば まいごに ならないね！"],
      ["You have to hold hands with a friend.", "ともだちと てを つながなきゃ いけないよ。", "Good! Friends help each other!", "いいね！ ともだちは たすけあうもんね！"],
    ]),
    T("Can I touch the fireworks?", "はなびに さわっても いい？", [
      ["No! You must not touch the fireworks.", "だめ！ はなびに さわっては いけないよ。", "OK! Only adults can light them.", "わかった！ ひを つけるのは おとな だけ だね。"],
      ["No. You must not touch them. They're dangerous!", "だめ。さわっては いけないよ。あぶないから！", "OK! I won't touch them!", "わかった！ さわらないよ！"],
    ]),
    T("It's hot on the beach. What should I do?", "はまべは あついね。どう したら いい？", [
      ["You should drink water.", "みずを のんだ ほうが いいよ。", "Good idea! I'll bring a bottle.", "いい かんがえ！ すいとうを もって いくね。"],
      ["You should wear a hat.", "ぼうしを かぶった ほうが いいよ。", "OK! My big hat!", "わかった！ おおきい ぼうし！"],
    ]),
    T("What if I get lost?", "もし まいごに なったら？", [
      ["You should stay in one place.", "うごかないで、その ばしょで まって いた ほうが いいよ。", "OK! And wait for my friends.", "わかった！ ともだちを まつね。"],
      ["You have to find a festival helper.", "おまつりの スタッフを さがさなきゃ いけないよ。", "Good! Helpers are kind!", "いいね！ スタッフの ひとは やさしいもんね！"],
    ]),
    T("What about trash?", "ゴミは どう する？", [
      ["You must not leave trash on the beach.", "はまべに ゴミを おいて いっては いけないよ。", "Right! Keep the beach clean!", "そうだね！ はまべを きれいに しよう！"],
      ["You have to take your trash home.", "ゴミは もって かえらなきゃ いけないよ。", "Yes! Or use a trash can!", "うん！ ゴミばこを つかっても いいね！"],
    ]),
    T("Great rules! Now ask me one!", "いい きまり！ こんどは わたしに 1つ きいて！", [
      ["Do I have to stay with my group?", "グループと いっしょに いなきゃ いけない？", "Yes, you do! Always!", "うん、そうだよ！ いつもね！"],
      ["Can I run on the beach?", "はまべで はしっても いい？", "Yes, but you must not push people!", "いいよ、でも ひとを おしては いけないよ！"],
    ]),
  ], ["Let's follow the rules and have fun!", "きまりを まもって たのしもう！"]),

  L(596, "birimo", [
    T("Let's make a memory album! Choose your favorite photo!", "おもいでの アルバムを つくろう！ いちばん すきな しゃしんを えらんで！", [
      ["This photo makes me smile.", "この しゃしんを みると えがおに なる。", "Let me see! So cute!", "みせて！ かわいい！"],
      ["I like this one! It's the lantern festival.", "これが すき！ ランタンまつり だよ。", "So pretty! The river was full of lights!", "きれい！ かわが ひかりで いっぱい だったね！"],
    ]),
    T("What's your best memory of this trip?", "この たびの いちばんの おもいでは なに？", [
      ["My best memory of this trip is the lantern festival.", "この たびの いちばんの おもいでは ランタンまつり。", "The lanterns were so pretty!", "ランタン、すごく きれい だったね！"],
      ["My best memory of this trip is the drum show.", "この たびの いちばんの おもいでは たいこの ショー。", "Boom, boom! So loud!", "ドン、ドン！ すごい おと だったね！"],
      ["My best memory of this trip is 〇〇.", "この たびの いちばんの おもいでは 〇〇。", "That's a great memory!", "すてきな おもいで だね！"],
    ]),
    T("Why is it your best memory?", "どうして それが いちばんの おもいで なの？", [
      ["Because it was so beautiful.", "すごく きれい だったから。", "Yes! I loved it, too!", "うん！ ぼくも だいすき だった！"],
      ["Because I had fun with my friends.", "ともだちと たのしかった から。", "Friends make everything better!", "ともだちと いっしょだと なんでも たのしいね！"],
    ]),
    T("I'll never forget the bananas at the market! What will you never forget?", "ぼくは いちばの バナナを ぜったい わすれない！ きみは なにを ぜったい わすれない？", [
      ["I'll never forget the shooting star.", "ながれぼしを ぜったい わすれない。", "Me neither! We made a wish!", "ぼくも！ ねがいごとを したよね！"],
      ["I'll never forget the secret door.", "ひみつの ドアを ぜったい わすれない。", "So exciting!", "わくわく したね！"],
      ["I'll never forget 〇〇.", "〇〇 を ぜったい わすれない。", "What a nice memory!", "すてきな おもいで！"],
    ]),
    T("Look at this photo of me! What do you think?", "ぼくの しゃしんを みて！ どう おもう？", [
      ["Ha ha! This photo makes me smile!", "あはは！ この しゃしんを みると えがおに なる！", "Me too! There's banana on my face!", "ぼくも！ かおに バナナが ついてる！"],
      ["You look so happy!", "すごく たのしそう！", "I was! I ate so many bananas!", "たのしかったよ！ バナナを いっぱい たべたんだ！"],
    ]),
  ], ["Our album is full of happy memories!", "ぼくたちの アルバムは たのしい おもいでで いっぱい！"]),

  L(597, "haru", [
    T("Let's make five-sentence speeches! How do you start?", "5つの ぶんで スピーチを つくろう！ どう はじめる？", [
      ["Hello. I'm 〇〇.", "こんにちは。〇〇 です。", "Great start!", "いい はじまり！"],
      ["Hello, everyone. I'm 〇〇.", "みなさん、こんにちは。〇〇 です。", "Nice and friendly!", "やさしくて いいね！"],
    ]),
    T("Good! What's the next sentence? Tell me what you like.", "いいね！ つぎの ぶんは？ すきな ものを いってね。", [
      ["I like music.", "おんがくが すきです。", "Music! Me too!", "おんがく！ ぼくも！"],
      ["I like soccer.", "サッカーが すきです。", "Soccer! Let's play sometime!", "サッカー！ こんど やろう！"],
      ["I like 〇〇.", "〇〇 が すきです。", "Nice!", "いいね！"],
    ]),
    T("Now, the past! What happened last year?", "こんどは むかしの こと！ きょねんは なにが あった？", [
      ["Last year, I couldn't swim.", "きょねんは およげませんでした。", "Swimming is hard at first!", "およぐのって さいしょは むずかしいよね！"],
      ["Last year, I went to the sea.", "きょねんは うみに いきました。", "The sea! Nice!", "うみ！ いいね！"],
      ["Last year, I 〇〇.", "きょねんは 〇〇。", "Good sentence!", "いい ぶん だね！"],
    ]),
    T("And the future? What about next year?", "それから みらいは？ らいねんは？", [
      ["Next year, I'm going to learn the drums.", "らいねんは たいこを ならう つもりです。", "Like Grandpa Toma!", "トマおじいさん みたい！"],
      ["Next year, I'm going to climb a mountain.", "らいねんは やまに のぼる つもりです。", "Wow! So high!", "わあ！ たかいね！"],
      ["Next year, I'm going to 〇〇.", "らいねんは 〇〇 する つもりです。", "Great plan!", "いい けいかく！"],
    ]),
    T("Five sentences! Can you say the start of your speech?", "5つの ぶんが そろった！ スピーチの はじめを いえる？", [
      ["OK! Hello. I'm 〇〇. I like soccer. Last year, I went to the sea.", "いいよ！ こんにちは。〇〇 です。サッカーが すきです。きょねんは うみに いきました。", "Wonderful! Great speech!", "すばらしい！ すてきな スピーチ！"],
      ["Sure! Hello, everyone. I'm 〇〇. I like music.", "いいよ！ みなさん、こんにちは。〇〇 です。おんがくが すきです。", "Nice and clear! Keep going!", "はっきりして いいね！ その ちょうし！"],
    ]),
  ], ["Your speech is great! Let's practice it again later!", "きみの スピーチ、すてき！ あとで また れんしゅう しよう！"]),

  L(598, "riko", [
    T("Rehearsal time! Hello everyone welcome to our show! How was that?", "リハーサルの じかん！ みなさんこんにちはわたしたちのショーへようこそ！ どう だった？", [
      ["Too fast! Speak slowly.", "はやすぎるよ！ ゆっくり はなして。", "Oops! OK, slowly this time.", "おっと！ よし、こんどは ゆっくり。"],
      ["A little fast. Try again!", "ちょっと はやいよ。もう いちど！", "OK! One more time.", "わかった！ もう 1かい。"],
    ]),
    T("Hello, everyone. Welcome to our show. Is that better?", "みなさん、こんにちは。わたしたちの ショーへ ようこそ。これで いい？", [
      ["Yes! Smile, too.", "うん！ にっこりもね。", "OK! I'll smile.", "わかった！ にっこり するね。"],
      ["Yes! Much better!", "うん！ ずっと いいよ！", "Thanks! It feels better!", "ありがとう！ きもちよく いえた！"],
    ]),
    T("But my hands are shaking. I'm so nervous!", "でも てが ふるえてる。すごく きんちょう する！", [
      ["It's OK to be nervous.", "きんちょう しても だいじょうぶ だよ。", "Really? Thanks.", "ほんと？ ありがとう。"],
      ["Take a deep breath and smile!", "しんこきゅう して、にっこり して！", "OK... In, out. I feel better!", "うん… すって、はいて。らくに なった！"],
    ]),
    T("Where should I look?", "どこを みれば いい？", [
      ["Look at the audience.", "おきゃくさんを みてね。", "OK! I'll look at their faces.", "わかった！ みんなの かおを みるね。"],
      ["Look at me! I'm right here.", "わたしを みて！ ここに いるよ。", "OK! I can see you!", "わかった！ きみが みえるよ！"],
    ]),
    T("Let's try the whole thing again. Ready?", "もう いちど ぜんぶ やって みよう。いい？", [
      ["Ready! Speak slowly and smile!", "いいよ！ ゆっくり はなして、にっこりね！", "Hello, everyone. Welcome to our show!", "みなさん、こんにちは。わたしたちの ショーへ ようこそ！"],
      ["Yes! You can do it!", "うん！ きみなら できるよ！", "Thanks! Here I go!", "ありがとう！ いくよ！"],
    ]),
  ], ["Thank you! I'm ready for the show now!", "ありがとう！ これで はっぴょうかいの じゅんび ばっちり！"]),

  L(599, "kiko", [
    T("The costumes are ready. The lanterns are ready, too! How do you feel?", "いしょうは できた。ランタンも できた！ どんな きもち？", [
      ["I'm so excited! Tomorrow is the big day!", "すごく わくわく する！ あしたは だいじな ひ！", "Yes! I'm excited, too!", "うん！ わたしも わくわく！"],
      ["I'm a little nervous, but excited.", "ちょっと きんちょう するけど、わくわく する。", "Me too! That's OK!", "わたしも！ だいじょうぶ だよ！"],
    ]),
    T("What are you looking forward to?", "なにが たのしみ？", [
      ["I can't wait for the fireworks!", "はなびが まちきれない！", "Boom! So pretty!", "ドーン！ きれい だよね！"],
      ["I can't wait for the dance!", "おどりが まちきれない！", "Me too! Let's dance in the circle!", "わたしも！ わに なって おどろう！"],
      ["I can't wait for 〇〇!", "〇〇 が まちきれない！", "Me too!", "わたしも！"],
    ]),
    T("What are you going to do at the show?", "はっぴょうかいでは なにを する つもり？", [
      ["I'm going to play the drums.", "たいこを たたく つもり。", "Boom, boom! So cool!", "ドン、ドン！ かっこいい！"],
      ["I'm going to sing a song.", "うたを うたう つもり。", "I'll sing with you!", "わたしも いっしょに うたうね！"],
      ["I'm going to 〇〇.", "〇〇 する つもり。", "You'll be great!", "きっと うまく いくよ！"],
    ]),
    T("Hey! Birimo found something under his pillow! What is it?", "ねえ！ ビリモが まくらの したで なにか みつけた！ なに かな？", [
      ["It's a map!", "ちず だよ！", "A new map! There's a tall tower on it!", "あたらしい ちず！ たかい とうが かいて ある！"],
      ["A new map!", "あたらしい ちず！", "Yes! Look, a tall tower!", "うん！ みて、たかい とう！"],
    ]),
    T("Letters are flying around the tower! What do you think?", "とうの まわりを てがみが とんでる！ どう おもう？", [
      ["Maybe it's our next trip!", "つぎの たびかも！", "Exciting! But first, the festival!", "わくわく！ でも まずは おまつり！"],
      ["Let's look at it after the festival!", "おまつりの あとで みよう！", "Good idea! The festival comes first!", "いい かんがえ！ おまつりが さき だね！"],
    ]),
    T("It's late now. What should we do?", "もう おそいね。どう しようか？", [
      ["Let's go to bed! Tomorrow is the big day!", "もう ねよう！ あしたは だいじな ひ！", "Yes! We need lots of energy!", "うん！ げんきが いっぱい いるもんね！"],
      ["Let's sleep early!", "はやく ねよう！", "OK! Let's get some rest!", "うん！ ゆっくり やすもう！"],
    ]),
  ], ["I can't wait for tomorrow! Good night!", "あしたが まちきれない！ おやすみ！"]),

  L(600, "birimo", [
    T("Welcome to the Grand Festival! Look at all the people! Can you say hello?", "グランドフェスティバルへ ようこそ！ ひとが いっぱい！ あいさつ できる？", [
      ["Sure! Hello! Thank you for coming!", "いいよ！ こんにちは！ きて くれて ありがとう！", "Everyone is clapping!", "みんな はくしゅ してるよ！"],
      ["OK! Hello, everyone! Welcome!", "いいよ！ みなさん、こんにちは！ ようこそ！", "Everyone is waving!", "みんな てを ふってるよ！"],
    ]),
    T("What's first on the program?", "プログラムの さいしょは なに？", [
      ["First, the drums. Next, a song.", "まず、たいこ。つぎに、うた。", "Boom, boom! Then la, la, la!", "ドン、ドン！ それから ラ、ラ、ラ！"],
      ["First, a dance. Next, the drums.", "まず、おどり。つぎに、たいこ。", "Let's go!", "いこう！"],
    ]),
    T("That was great! Now let's invite the audience to dance. What do we say?", "すてき だった！ こんどは おきゃくさんを おどりに さそおう。なんて いう？", [
      ["Would you like to dance with us?", "いっしょに おどりませんか？", "Look! Everyone is joining the circle!", "みて！ みんな わに はいって くる！"],
      ["Would you like to join the circle?", "わに はいりませんか？", "Yes! The circle is so big now!", "うん！ わが すごく おおきく なった！"],
    ]),
    T("What will there be after the dance?", "おどりの あとは なにが あるの？", [
      ["There will be fireworks!", "はなびが あるよ！", "Boom! I can't wait!", "ドーン！ まちきれない！"],
      ["There will be a lantern walk.", "ランタン ウォークが あるよ。", "So pretty! And fireworks at the end!", "すごく きれい！ さいごは はなび だよ！"],
    ]),
    T("Look up! Fireworks! What do you think?", "うえを みて！ はなび！ どう おもう？", [
      ["They're bigger than the moon!", "つきより おおきい！", "Yes! So bright!", "うん！ すごく あかるい！"],
      ["So beautiful! I love fireworks!", "すごく きれい！ はなび だいすき！", "Me too! Look, a red one!", "ぼくも！ みて、あかいの！"],
    ]),
    T("The festival is almost over. What do we say to everyone?", "おまつりも もうすぐ おしまい。みんなに なんて いう？", [
      ["Thank you for coming to our festival!", "おまつりに きて くれて ありがとう！", "Everyone is cheering!", "みんな よろこんでる！"],
      ["Thank you! We had a great time!", "ありがとう！ すごく たのしかった！", "What a great festival!", "すてきな おまつり だったね！"],
    ]),
  ], ["We did it! Let's celebrate together!", "やったね！ みんなで おいわい しよう！"]),
];
