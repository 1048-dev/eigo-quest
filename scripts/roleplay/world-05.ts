/**
 * run20 A: ワールド5（L121〜150・小1・ときの とう）の ロールプレイ台本。
 * 小1 は 3〜4 ターン・みじかく。相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（L1〜400）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_05: LessonRolePlay[] = [
  L(121, "haru", [
    T("Good morning! Wow, look at the big clock!", "おはよう！ わあ、おおきな とけいを みて！", [
      ["Good morning.", "おはよう。", "It's morning! The sun is up!", "あさだね！ おひさまが でてるよ！"],
      ["Good morning, Haru! It's big!", "おはよう、ハル！ おおきいね！", "Yes! It's a magic clock!", "うん！ まほうの とけいだよ！"],
    ]),
    T("Click! Now the sun is high. It's afternoon! What do we say?", "カチッ！ おひさまが たかいね。ごごだよ！ なんて いう？", [
      ["Good afternoon.", "こんにちは。", "Yes! Good afternoon!", "そう！ こんにちは！"],
      ["Good afternoon, Haru!", "こんにちは、ハル！", "Good afternoon! Let's have a snack!", "こんにちは！ おやつを たべよう！"],
    ]),
    T("Click! Now it's dark. Look at the moon! What do we say?", "カチッ！ くらく なったよ。つきを みて！ なんて いう？", [
      ["Good night.", "おやすみ。", "Right! Good night!", "そのとおり！ おやすみ！"],
      ["Good night, Haru!", "おやすみ、ハル！", "Good night! Sleep tight!", "おやすみ！ ぐっすり ねてね！"],
    ]),
    T("Click! The sun is up again! What do we say now?", "カチッ！ また おひさまが でたよ！ こんどは なんて いう？", [
      ["Good morning! It's a new day!", "おはよう！ あたらしい ひだ！", "Yes! Good morning, sun!", "そう！ おはよう、おひさま！"],
      ["Good morning! I'm sleepy.", "おはよう！ ねむい。", "Ha ha! Wake up!", "あはは！ おきて！"],
    ]),
  ], ["Morning, afternoon, night! You know them all!", "あさ、ごご、よる！ ぜんぶ わかったね！"]),

  L(122, "riko", [
    T("Hello! How are you?", "こんにちは！ げんき？", [
      ["Hello! I'm good.", "こんにちは！ げんきだよ。", "Great! Me too!", "よかった！ わたしも！"],
      ["Hello, Riko! I'm happy.", "こんにちは、リコ！ うれしいな。", "Yay! I'm happy, too!", "やった！ わたしも うれしい！"],
      ["I'm sleepy.", "ねむい。", "Oh! Let's wake up with a song!", "あっ！ うたって めを さまそう！"],
    ]),
    T("Now you ask me!", "こんどは わたしに きいてみて！", [
      ["How are you?", "げんき？", "I'm good, thank you!", "げんきだよ、ありがとう！"],
      ["How are you, Riko?", "リコ、げんき？", "I'm great, thank you!", "とっても げんき、ありがとう！"],
    ]),
    T("Let's spin the globe! Stop! It's Kenya. Say hello!", "ちきゅうぎを まわそう！ ストップ！ ケニアだ。こんにちはって いって！", [
      ["Hello.", "こんにちは。", "Hello! In Kenya, people say jambo!", "こんにちは！ ケニアでは ジャンボって いうよ！"],
      ["Hello, Kenya!", "こんにちは、ケニア！", "Jambo! That's hello in Kenya!", "ジャンボ！ ケニアの こんにちはだよ！"],
    ]),
    T("Spin again! Stop! Italy! People say ciao. Say hello to the world!", "もう いちど！ ストップ！ イタリア！ チャオって いうよ。せかいに こんにちはって いって！", [
      ["Hello, world!", "こんにちは、せかい！", "Ciao! Hello, world!", "チャオ！ こんにちは、せかい！"],
      ["Ciao! Hello, everyone!", "チャオ！ みんな、こんにちは！", "Ciao! So fun!", "チャオ！ たのしいね！"],
    ]),
  ], ["Hello, friends all over the world!", "せかいじゅうの ともだち、こんにちは！"]),

  L(123, "kiko", [
    T("Good morning! I'm hungry. What do you like for breakfast?", "おはよう！ おなか すいた。あさごはん、なにが すき？", [
      ["I like toast.", "トーストが すき。", "Me too! Toast is yummy!", "わたしも！ トースト おいしいよね！"],
      ["I like rice.", "ごはんが すき。", "Rice is good!", "ごはん、いいね！"],
      ["I like 〇〇.", "〇〇 が すき。", "Yum! Good choice!", "おいしいよね！ いいね！"],
    ]),
    T("Look! Toast, rice and eggs! What do you want?", "みて！ トーストと ごはんと たまご！ なにが ほしい？", [
      ["Toast, please.", "トーストを ください。", "Here you are! Hot toast!", "はい、どうぞ！ あつあつの トースト！"],
      ["Rice, please.", "ごはんを ください。", "Here you are! A bowl of rice!", "はい、どうぞ！ ごはん いっぱい！"],
      ["An egg, please.", "たまごを ください。", "Here you are! A big egg!", "はい、どうぞ！ おおきな たまご！"],
    ]),
    T("And tortillas from Mexico! Do you like tortillas?", "メキシコの トルティーヤも あるよ！ トルティーヤは すき？", [
      ["Yes! I like tortillas.", "うん！ トルティーヤ すき。", "Me too! Yummy!", "わたしも！ おいしいよね！"],
      ["No. I like toast.", "ううん。トーストが すき。", "OK! More toast for you!", "わかった！ トースト もっと どうぞ！"],
    ]),
    T("Here you are. Your breakfast!", "はい、どうぞ。きみの あさごはんだよ！", [
      ["Thank you!", "ありがとう！", "You're welcome! Let's eat!", "どういたしまして！ たべよう！"],
      ["Thank you, Kiko! Yummy!", "ありがとう、キコ！ おいしそう！", "You're welcome! Eat up!", "どういたしまして！ いっぱい たべてね！"],
    ]),
  ], ["What a yummy breakfast!", "おいしい あさごはんだね！"]),

  L(124, "birimo", [
    T("Let's play the goodbye game! I'm going home. Goodbye!", "さよならごっこを しよう！ ぼく、おうちに かえるね。さようなら！", [
      ["Goodbye.", "さようなら。", "Goodbye! Wave, wave!", "さようなら！ ふり ふり！"],
      ["Goodbye, Birimo!", "さようなら、ビリモ！", "Goodbye! See you soon!", "さようなら！ また すぐ あおうね！"],
    ]),
    T("Now I'm in Spain! People say adios. Adios! See you later!", "こんどは スペイン！ アディオスって いうよ。アディオス！ またあとでね！", [
      ["See you later.", "またあとでね。", "Adios! See you!", "アディオス！ またね！"],
      ["Adios! See you later!", "アディオス！ またあとでね！", "Ha ha! You speak Spanish!", "あはは！ スペインごが はなせるね！"],
    ]),
    T("Now I'm going to the park!", "こんどは こうえんに いくよ！", [
      ["Have a nice day!", "いい 1にちを！", "Thank you! You, too!", "ありがとう！ きみもね！"],
      ["Have fun! See you later!", "たのしんでね！ またあとでね！", "Thanks! See you later!", "ありがとう！ またあとでね！"],
    ]),
    T("Now you go home! What do you say?", "こんどは きみが かえる ばん！ なんて いう？", [
      ["Goodbye! Have a nice day!", "さようなら！ いい 1にちを！", "You, too! Bye!", "きみもね！ バイバイ！"],
      ["See you later, Birimo!", "またあとでね、ビリモ！", "See you later! Come back soon!", "またあとでね！ また きてね！"],
    ]),
  ], ["Goodbye, my friend! Come back soon!", "さようなら、ともだち！ また きてね！"]),

  L(125, "riko", [
    T("Good morning! Welcome to the breakfast party!", "おはよう！ あさごはん パーティーへ ようこそ！", [
      ["Good morning.", "おはよう。", "Good morning! Come in!", "おはよう！ どうぞ はいって！"],
      ["Good morning, Riko!", "おはよう、リコ！", "Good morning! Nice to see you!", "おはよう！ あえて うれしい！"],
    ]),
    T("I'm Riko. What's your name?", "わたしは リコ。あなたの なまえは？", [
      ["Hello! I'm 〇〇.", "こんにちは！ 〇〇 です。", "Hello! Nice to meet you!", "こんにちは！ はじめまして！"],
      ["Hi! I'm 〇〇.", "やあ！ 〇〇 です。", "Hi! Welcome to the party!", "やあ！ パーティーへ ようこそ！"],
    ]),
    T("I like toast and jam. What do you like?", "わたしは トーストと ジャムが すき。あなたは なにが すき？", [
      ["I like toast.", "トーストが すき。", "You too? Here's some jam!", "あなたも？ ジャムを どうぞ！"],
      ["I like eggs.", "たまごが すき。", "Here you are! A yummy egg!", "はい、どうぞ！ おいしい たまご！"],
      ["I like 〇〇.", "〇〇 が すき。", "Yum! Let's eat!", "おいしそう！ たべよう！"],
    ]),
    T("That was fun! Bye!", "たのしかった！ バイバイ！", [
      ["See you later.", "またあとでね。", "See you later! Have a nice day!", "またあとでね！ いい 1にちを！"],
      ["Goodbye, Riko! Thank you!", "さようなら、リコ！ ありがとう！", "You're welcome! See you!", "どういたしまして！ またね！"],
    ]),
  ], ["What a fun party!", "たのしい パーティーだったね！"]),

  L(126, "riko", [
    T("Good morning! Let's look outside. How's the weather?", "おはよう！ そとを みよう。てんきは どう？", [
      ["It's sunny.", "はれだよ。", "Yay! Let's play outside!", "やった！ そとで あそぼう！"],
      ["It's cloudy.", "くもりだよ。", "Hmm, gray clouds!", "うーん、はいいろの くもだね！"],
      ["It's rainy.", "あめだよ。", "Oh no! Get your umbrella!", "あらら！ かさを もってね！"],
    ]),
    T("Oh, look! Whoosh! How's the weather now?", "あっ、みて！ ビューッ！ こんどは どんな てんき？", [
      ["It's windy!", "かぜが つよい！", "Yes! Hold your hat!", "そう！ ぼうしを おさえて！"],
      ["It's windy! My hat!", "かぜが つよい！ ぼうしが！", "Catch it! Ha ha!", "つかまえて！ あはは！"],
    ]),
    T("Now you ask me!", "こんどは わたしに きいてみて！", [
      ["How's the weather?", "てんきは どう？", "It's rainy! Drip, drop!", "あめだよ！ ぽつ ぽつ！"],
      ["How's the weather, Riko?", "リコ、てんきは どう？", "It's rainy now! Open your umbrella!", "いまは あめ！ かさを ひらいて！"],
    ]),
    T("Look! Is it sunny now?", "みて！ いまは はれ？", [
      ["Yes, it is! It's sunny!", "うん、そうだよ！ はれだよ！", "Yay! Look, a rainbow!", "やった！ みて、にじ！"],
      ["No, it isn't. It's cloudy.", "ううん、ちがう。くもりだよ。", "Oh, well! Let's wait!", "そっか！ まとう！"],
    ]),
  ], ["Let's check the weather again tomorrow!", "あしたも てんきを みようね！"]),

  L(127, "kiko", [
    T("It's sunny! What do you want to play?", "はれだね！ なにを して あそびたい？", [
      ["Let's play tag.", "おにごっこ しよう。", "Yes, let's! You're it!", "うん、そうしよう！ きみが おにね！"],
      ["Let's play dodgeball.", "ドッジボール しよう。", "Yes, let's! Throw the ball!", "うん、そうしよう！ ボールを なげて！"],
      ["Let's play 〇〇.", "〇〇 しよう。", "Yes, let's! Ha ha!", "うん、そうしよう！ あはは！"],
    ]),
    T("Ha ha! This is fun! Are you tired?", "あはは！ たのしいね！ つかれた？", [
      ["No, I'm not! This is fun!", "ううん、つかれてない！ たのしい！", "Me too! Ha ha!", "わたしも！ あはは！"],
      ["Yes, I am. Whew!", "うん、つかれた。ふう！", "Let's rest a little!", "ちょっと やすもう！"],
    ]),
    T("Now let's play jump rope!", "こんどは なわとび しよう！", [
      ["Yes, let's!", "うん、そうしよう！", "One, two, three, jump!", "いち、に、さん、ジャンプ！"],
      ["Yes, let's! I like jump rope.", "うん、そうしよう！ なわとび すき。", "Me too! Jump, jump!", "わたしも！ ジャンプ、ジャンプ！"],
    ]),
    T("Your turn! Ask me to play!", "きみの ばん！ あそぼうって さそって！", [
      ["Let's play hide-and-seek!", "かくれんぼ しよう！", "Yes, let's! I'll hide!", "うん、そうしよう！ わたしが かくれるね！"],
      ["Let's play dodgeball!", "ドッジボール しよう！", "Yes, let's! Get the ball!", "うん、そうしよう！ ボールを もってきて！"],
    ]),
  ], ["Playing with you is fun!", "きみと あそぶの、たのしい！"]),

  L(128, "birimo", [
    T("Oh no, it's rainy. Let's play inside! What do you want to play?", "あらら、あめだ。なかで あそぼう！ なにを して あそびたい？", [
      ["Let's play cards.", "トランプを しよう。", "Yes, let's! I love cards!", "うん、そうしよう！ カード だいすき！"],
      ["Let's play with blocks.", "つみきで あそぼう。", "Yes, let's! And cards, too!", "うん、そうしよう！ カードもね！"],
      ["Let's play 〇〇.", "〇〇 で あそぼう。", "Good idea! And cards, too!", "いいね！ カードもね！"],
    ]),
    T("Card time! I go first. Here's a heart card! Your turn.", "カードの じかん！ ぼくから ね。ハートの カード！ きみの ばん。", [
      ["OK! Here's a star card.", "よし！ ほしの カード。", "Wow! A star!", "わあ！ ほしだ！"],
      ["OK! Here's a moon card.", "よし！ つきの カード。", "Oh! A pretty moon!", "わあ！ きれいな つき！"],
    ]),
    T("Hmm... Is it my turn?", "うーん… ぼくの ばん？", [
      ["Yes! Your turn.", "うん！ きみの ばん。", "OK! Here's my card!", "よし！ ぼくの カード！"],
      ["Yes, it is! Your turn, Birimo.", "うん、そう！ ビリモの ばん。", "Yay! A rainbow card!", "やった！ にじの カード！"],
    ]),
    T("I win! Ha ha! What do you want to play next?", "ぼくの かち！ あはは！ つぎは なにを して あそびたい？", [
      ["Let's play cards again!", "もう いちど トランプ しよう！", "Yes, let's! Shuffle, shuffle!", "うん、そうしよう！ シャッフル、シャッフル！"],
      ["Let's do a puzzle.", "パズルを しよう。", "Good idea! Find the corners!", "いいね！ かどを さがそう！"],
    ]),
  ], ["Rainy days are fun, too!", "あめの ひも たのしいね！"]),

  L(129, "haru", [
    T("Turn the weather clock! Click! Whoa, the sun! How's the weather?", "てんきどけいを まわして！ カチッ！ わあ、おひさま！ てんきは どう？", [
      ["It's hot.", "あつい。", "Yes! So hot!", "そう！ すごく あつい！"],
      ["It's sunny and hot!", "はれてて あつい！", "Phew! I need water!", "ふう！ みずが ほしい！"],
    ]),
    T("It's hot! What do you want to do?", "あついね！ なにを したい？", [
      ["Let's swim!", "およごう！", "Yes, let's! Splash!", "うん、そうしよう！ バシャッ！"],
      ["Let's eat ice cream!", "アイスを たべよう！", "Yum! Good idea!", "おいしそう！ いいね！"],
    ]),
    T("Click again! Whoa, snow! How's the weather now?", "もう いちど カチッ！ わあ、ゆき！ こんどは どんな てんき？", [
      ["It's cold.", "さむい。", "Yes! So cold!", "そう！ すごく さむい！"],
      ["It's snowy and cold!", "ゆきで さむい！", "Look! Everything is white!", "みて！ まっしろ！"],
    ]),
    T("It's cold! What do you want to do?", "さむいね！ なにを したい？", [
      ["Let's make a snowman!", "ゆきだるまを つくろう！", "Yes, let's! A big snowman!", "うん、そうしよう！ おおきな ゆきだるま！"],
      ["Let's play in the snow!", "ゆきで あそぼう！", "Yes, let's! Snowballs!", "うん、そうしよう！ ゆきがっせん！"],
    ]),
  ], ["Hot day, swim! Cold day, snowman!", "あつい ひは およぐ！ さむい ひは ゆきだるま！"]),

  L(130, "riko", [
    T("Let's make a plan for today! Ask me about the weather!", "きょうの よていを きめよう！ てんきを きいてみて！", [
      ["How's the weather?", "てんきは どう？", "It's sunny now!", "いまは はれだよ！"],
      ["How's the weather today?", "きょうの てんきは どう？", "It's sunny! Yay!", "はれだよ！ やった！"],
    ]),
    T("It's sunny! What do you want to play outside?", "はれだね！ そとで なにを して あそびたい？", [
      ["Let's play tag!", "おにごっこ しよう！", "Yes, let's! You're it!", "うん、そうしよう！ きみが おにね！"],
      ["Let's play soccer!", "サッカー しよう！", "Yes, let's! I have a ball!", "うん、そうしよう！ ボール あるよ！"],
      ["Let's play 〇〇!", "〇〇 しよう！", "Yes, let's! Let's go outside!", "うん、そうしよう！ そとへ いこう！"],
    ]),
    T("Oh, look! Clouds... drip, drop! How's the weather now?", "あっ、みて！ くも… ぽつ ぽつ！ こんどは どんな てんき？", [
      ["It's rainy.", "あめだよ。", "Yes! Let's go inside!", "そう！ なかに はいろう！"],
      ["It's cloudy and rainy.", "くもりで あめ。", "Oh no! We can't play outside.", "あらら！ そとで あそべないね。"],
    ]),
    T("It's rainy. What do you want to play inside?", "あめだね。なかで なにを して あそびたい？", [
      ["Let's play cards.", "トランプを しよう。", "Yes, let's! I'll get them!", "うん、そうしよう！ もってくるね！"],
      ["Let's play with blocks.", "つみきで あそぼう。", "Yes, let's! Let's build a house!", "うん、そうしよう！ おうちを つくろう！"],
    ]),
  ], ["Good plan! Sunny or rainy, we have fun!", "いい よてい！ はれでも あめでも たのしいね！"]),

  L(131, "kiko", [
    T("Look! Seven doors. One for each day! Ask me what day it is!", "みて！ ドアが 7つ。ようびごとに 1つずつ！ なんようびか きいてみて！", [
      ["What day is it?", "なんようび？", "It's Monday! Let's open the Monday door!", "げつようびだよ！ げつようびの ドアを あけよう！"],
      ["What day is it today?", "きょうは なんようび？", "It's Monday! Open the door!", "げつようびだよ！ ドアを あけて！"],
    ]),
    T("Wow, a soccer ball! Next door! What day is next?", "わあ、サッカーボール！ つぎの ドア！ つぎは なんようび？", [
      ["It's Tuesday.", "かようびだよ。", "Yes! The Tuesday door!", "そう！ かようびの ドア！"],
      ["Tuesday! Open it!", "かようび！ あけて！", "OK! Wow, a piano!", "よし！ わあ、ピアノ！"],
    ]),
    T("And after Tuesday? What day is next?", "かようびの つぎは？ なんようび？", [
      ["It's Wednesday.", "すいようびだよ。", "Yes! The Wednesday door!", "そう！ すいようびの ドア！"],
      ["Wednesday! Let's go!", "すいようび！ いこう！", "OK! Wow, paints!", "よし！ わあ、えのぐ！"],
    ]),
    T("One more door! What day is after Wednesday?", "もう 1つ ドアが あるよ！ すいようびの つぎは なんようび？", [
      ["It's Thursday!", "もくようびだよ！", "Yes! Wow, a big cake!", "そう！ わあ、おおきな ケーキ！"],
      ["Thursday! Open the door!", "もくようび！ ドアを あけて！", "OK! Look, a cake!", "よし！ みて、ケーキ！"],
    ]),
  ], ["Monday, Tuesday, Wednesday, Thursday! You know them!", "げつようび、かようび、すいようび、もくようび！ よく しってるね！"]),

  L(132, "birimo", [
    T("Let's sing the days song! Monday, Tuesday, Wednesday, Thursday... Your turn!", "ようびの うたを うたおう！ げつようび、かようび、すいようび、もくようび… きみの ばん！", [
      ["Friday, Saturday, Sunday!", "きんようび、どようび、にちようび！", "Yes! Hooray!", "そう！ ばんざい！"],
      ["Friday, Saturday, Sunday! Seven days!", "きんようび、どようび、にちようび！ なのか！", "Right! Seven days in a week!", "そのとおり！ 1しゅうかんは なのか！"],
    ]),
    T("Now you ask me!", "こんどは ぼくに きいてみて！", [
      ["What day is it?", "なんようび？", "It's Sunday! I can sleep in!", "にちようびだよ！ ねぼう できる！"],
      ["What day is it today?", "きょうは なんようび？", "It's Sunday! Let's sleep!", "にちようびだよ！ ねよう！"],
    ]),
    T("Wait! Look at the calendar. Is it Sunday?", "まって！ カレンダーを みて。にちようび？", [
      ["No! It's Saturday!", "ちがうよ！ どようびだよ！", "Oh! No school! Yay!", "わあ！ がっこう おやすみ！ やった！"],
      ["No, it isn't. It's Saturday.", "ううん、ちがう。どようびだよ。", "Saturday! No school! Let's play!", "どようび！ がっこう おやすみ！ あそぼう！"],
    ]),
    T("Ha ha! What day is after Saturday?", "あはは！ どようびの つぎは なんようび？", [
      ["It's Sunday!", "にちようびだよ！", "Yes! Then Monday again!", "そう！ それから また げつようび！"],
      ["Sunday! No school!", "にちようび！ がっこう おやすみ！", "Hooray! Let's play!", "ばんざい！ あそぼう！"],
    ]),
  ], ["Seven days in a week! You know them all!", "1しゅうかんは なのか！ ぜんぶ わかったね！"]),

  L(133, "haru", [
    T("I like Mondays. I play soccer on Mondays. Do you like Mondays?", "ぼくは げつようびが すき。げつようびに サッカーを するんだ。きみは げつようび すき？", [
      ["Yes, I do.", "うん、すき。", "Yay! Monday friends!", "やった！ げつようび なかま！"],
      ["No, I don't.", "ううん、すきじゃない。", "Oh! That's OK!", "そっか！ いいよ！"],
    ]),
    T("What day do you like?", "なんようびが すき？", [
      ["I like Fridays.", "きんようびが すき。", "Fridays are fun!", "きんようび、たのしいよね！"],
      ["I like Sundays.", "にちようびが すき。", "Me too! No school!", "ぼくも！ がっこう おやすみ！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, nice!", "いいね！"],
    ]),
    T("Do you like soccer?", "サッカーは すき？", [
      ["Yes, I do! I like soccer.", "うん、すき！ サッカー すき。", "Cool! Let's play on Monday!", "いいね！ げつようびに やろう！"],
      ["No, I don't. I like swimming.", "ううん、すきじゃない。すいえいが すき。", "Swimming is fun, too!", "すいえいも たのしいね！"],
    ]),
    T("Now you ask me! Ask about Sundays!", "こんどは きみが きいて！ にちようびの こと きいてみて！", [
      ["Do you like Sundays?", "にちようびは すき？", "Yes, I do! I sleep a lot!", "うん、すき！ いっぱい ねるんだ！"],
      ["Do you like Sundays, Haru?", "ハル、にちようびは すき？", "Yes, I do! I play in the park!", "うん、すき！ こうえんで あそぶんだ！"],
    ]),
  ], ["Every day is fun!", "まいにち たのしいね！"]),

  L(134, "riko", [
    T("Let's play on Saturday!", "どようびに あそぼう！", [
      ["Yes, let's!", "うん、あそぼう！", "Yay! Saturday!", "やった！ どようび！"],
      ["Sorry. I have swimming on Saturday.", "ごめんね。どようびは すいえいが あるんだ。", "Oh, OK. That's fine!", "そっか、わかった。いいよ！"],
    ]),
    T("Your turn! Ask me to play!", "きみの ばん！ あそぼうって さそって！", [
      ["Let's play on Monday!", "げつようびに あそぼう！", "Sorry. I have swimming on Monday. Sunday is good!", "ごめんね。げつようびは すいえいが あるの。にちようびなら いいよ！"],
      ["Let's play on Sunday!", "にちようびに あそぼう！", "Yes, let's! Sunday is good!", "うん、あそぼう！ にちようびなら いいよ！"],
    ]),
    T("Let's play at the park! OK?", "こうえんで あそぼう！ いい？", [
      ["Yes, let's!", "うん、そうしよう！", "Yay! I'll bring a ball!", "やった！ ボールを もっていくね！"],
      ["Yes, let's! I like the park!", "うん、そうしよう！ こうえん すき！", "Me too! The slide is fun!", "わたしも！ すべりだいが たのしいよね！"],
    ]),
    T("Let's write it on the calendar. I can't wait! See you!", "カレンダーに かこう。たのしみ！ またね！", [
      ["See you!", "またね！", "Bye! See you at the park!", "バイバイ！ こうえんで あおうね！"],
      ["See you, Riko!", "またね、リコ！", "Bye! Don't forget!", "バイバイ！ わすれないでね！"],
    ]),
  ], ["Play day is on the calendar!", "カレンダーに あそぶ ひを かいたよ！"]),

  L(135, "kiko", [
    T("Let's make our weekly schedule! What day is it today?", "1しゅうかんの よていひょうを つくろう！ きょうは なんようび？", [
      ["It's Monday.", "げつようびだよ。", "Monday! Soccer day!", "げつようび！ サッカーの ひ！"],
      ["It's Tuesday.", "かようびだよ。", "Tuesday! Music day!", "かようび！ おんがくの ひ！"],
    ]),
    T("What day do you like?", "なんようびが すき？", [
      ["I like Fridays.", "きんようびが すき。", "Fridays are fun!", "きんようび、たのしいよね！"],
      ["I like Saturdays.", "どようびが すき。", "Me too! No school!", "わたしも！ がっこう おやすみ！"],
      ["I like 〇〇.", "〇〇 が すき。", "Nice! Put a star on it!", "いいね！ ほしの シールを はろう！"],
    ]),
    T("Let's put a sticker on Sunday! What do we do?", "にちようびに シールを はろう！ なにを する？", [
      ["Let's play cards on Sunday!", "にちようびに トランプしよう！", "Yes, let's! A card sticker!", "うん、そうしよう！ カードの シール！"],
      ["Let's go to the park on Sunday!", "にちようびに こうえんに いこう！", "Yes, let's! A tree sticker!", "うん、そうしよう！ きの シール！"],
    ]),
    T("And Wednesday? Let's make a plan!", "すいようびは？ よていを きめよう！", [
      ["Let's play tag on Wednesday!", "すいようびに おにごっこ しよう！", "Yes, let's! Run, run!", "うん、そうしよう！ はしろう！"],
      ["Let's read books on Wednesday.", "すいようびに ほんを よもう。", "Good idea! A book sticker!", "いいね！ ほんの シール！"],
    ]),
  ], ["Our schedule is done!", "よていひょうが できたね！"]),

  L(136, "birimo", [
    T("Wow, a big clock! Now you ask me!", "わあ、おおきな とけい！ ぼくに きいてみて！", [
      ["What time is it?", "なんじ？", "It's seven o'clock!", "7じだよ！"],
      ["What time is it, Birimo?", "ビリモ、いま なんじ？", "Let's look! It's seven o'clock!", "みてみよう！ 7じだよ！"],
    ]),
    T("Ding-dong! Ten rings! What time is it now?", "ディンドン！ 10かい なったよ！ いま なんじ？", [
      ["It's ten o'clock.", "10じだよ。", "Yes! Ten o'clock!", "そう！ 10じ！"],
      ["Wow! Ten o'clock!", "わあ！ 10じ！", "Right! It's a magic clock!", "そのとおり！ まほうの とけいだよ！"],
    ]),
    T("Look! The clock is jumping! What time is it now?", "みて！ とけいが はねてる！ こんどは なんじ？", [
      ["It's three o'clock.", "3じだよ。", "Yes! Three o'clock!", "そう！ 3じ！"],
      ["It's three o'clock! Snack time!", "3じ！ おやつの じかん！", "Yay! Cookies!", "やった！ クッキー！"],
    ]),
    T("Your turn! Move the clock. What time is it?", "きみの ばん！ とけいを うごかして。なんじ？", [
      ["It's eight o'clock.", "8じだよ。", "Eight o'clock! Time for school!", "8じ！ がっこうの じかん！"],
      ["It's twelve o'clock.", "12じだよ。", "Twelve o'clock! Lunchtime!", "12じ！ おひるごはんの じかん！"],
      ["It's 〇〇 o'clock.", "〇〇 じだよ。", "OK! I see it!", "わかった！ みえたよ！"],
    ]),
  ], ["You can read the clock!", "とけいが よめるね！"]),

  L(137, "haru", [
    T("Ding! Look at the clock! What time is it?", "ディン！ とけいを みて！ なんじ？", [
      ["It's seven o'clock.", "7じだよ。", "Seven o'clock! I'm hungry!", "7じ！ おなか すいた！"],
      ["Seven o'clock! It's breakfast time!", "7じ！ あさごはんの じかん！", "Yes! Let's run to the table!", "うん！ テーブルへ はしろう！"],
    ]),
    T("Ding! It's twelve o'clock. Is it lunchtime or bath time?", "ディン！ 12じだよ。おひるごはんの じかん？ おふろの じかん？", [
      ["It's lunchtime!", "おひるごはんの じかん！", "Yes! Let's eat!", "そう！ たべよう！"],
      ["No bath! It's lunchtime!", "おふろじゃ ない！ おひるごはんの じかん！", "Ha ha! Right!", "あはは！ そのとおり！"],
    ]),
    T("Ding! The sun is going down. What time is it?", "ディン！ おひさまが しずんで いくよ。なんじ？", [
      ["It's six o'clock.", "6じだよ。", "Six o'clock! Dinner time!", "6じ！ ばんごはんの じかん！"],
      ["It's dinner time!", "ばんごはんの じかん！", "Yes! Curry and rice!", "そう！ カレーライス！"],
    ]),
    T("Ding! After dinner... splash! What time is it?", "ディン！ ばんごはんの あとは… バシャッ！ なんの じかん？", [
      ["It's bath time!", "おふろの じかん！", "Yes! Splash, splash!", "そう！ バシャ バシャ！"],
      ["It's eight o'clock. Bath time!", "8じ。おふろの じかん！", "Bubbles! Fun!", "あわ あわ！ たのしい！"],
    ]),
  ], ["Ding! You know all the times!", "ディン！ ぜんぶの じかんが わかったね！"]),

  L(138, "riko", [
    T("Ring, ring! Wake up! What time is it?", "リン リン！ おきて！ なんじ？", [
      ["It's seven o'clock.", "7じだよ。", "Yes! Time to get up!", "そう！ おきる じかん！"],
      ["It's seven o'clock! Good morning!", "7じだ！ おはよう！", "Good morning! Time for breakfast!", "おはよう！ あさごはんの じかん！"],
    ]),
    T("Good morning! Did you sleep well?", "おはよう！ よく ねた？", [
      ["Yes! Good morning, Riko!", "うん！ おはよう、リコ！", "Great! Let's eat breakfast!", "よかった！ あさごはんを たべよう！"],
      ["No, I'm sleepy.", "ううん、ねむい。", "Oh! Wash your face!", "あっ！ かおを あらって！"],
    ]),
    T("Now it's night. Look at the clock! What time is it?", "いまは よる。とけいを みて！ なんじ？", [
      ["It's nine o'clock.", "9じだよ。", "Yes! It's bedtime.", "そう！ ねる じかんだね。"],
      ["It's nine o'clock! Bedtime!", "9じ！ ねる じかん！", "Brush your teeth!", "はを みがいてね！"],
    ]),
    T("Time for bed! Good night!", "ねる じかん！ おやすみ！", [
      ["Good night.", "おやすみ。", "Good night! Sweet dreams!", "おやすみ！ いい ゆめを！"],
      ["Good night, Riko!", "おやすみ、リコ！", "Good night! Sleep tight!", "おやすみ！ ぐっすり ねてね！"],
    ]),
  ], ["See you in the morning!", "また あさに あおうね！"]),

  L(139, "kiko", [
    T("Look at the world clocks! It's eight o'clock in Tokyo. Now ask me about London!", "せかいの とけいを みて！ とうきょうは 8じ。ロンドンの こと きいてみて！", [
      ["What time is it in London?", "ロンドンは いま なんじ？", "It's eleven o'clock. It's night!", "11じ。よるだよ！"],
      ["What time is it in London, Kiko?", "キコ、ロンドンは いま なんじ？", "Let's look! Eleven o'clock at night!", "みてみよう！ よるの 11じ！"],
    ]),
    T("My turn to ask! Look at the Sydney clock. What time is it?", "こんどは わたしが きくね！ シドニーの とけいを みて。なんじ？", [
      ["It's ten o'clock.", "10じだよ。", "Yes! It's morning in Sydney!", "そう！ シドニーは あさだよ！"],
      ["It's ten o'clock! Good morning, Sydney!", "10じ！ おはよう、シドニー！", "Ha ha! Good morning!", "あはは！ おはよう！"],
    ]),
    T("In London, it's night. Is it dark?", "ロンドンは よる。くらい？", [
      ["Yes! It's night.", "うん！ よるだよ。", "Quiet! People are sleeping!", "しずかに！ みんな ねてるよ！"],
      ["Yes, it is! Good night, London!", "うん、くらい！ おやすみ、ロンドン！", "Ha ha! Good night!", "あはは！ おやすみ！"],
    ]),
    T("Now ask me about New York!", "こんどは ニューヨークの こと きいてみて！", [
      ["What time is it in New York?", "ニューヨークは いま なんじ？", "It's six o'clock. Dinner time!", "6じ。ばんごはんの じかん！"],
      ["What time is it in New York, Kiko?", "キコ、ニューヨークは いま なんじ？", "It's six o'clock! Yum, dinner!", "6じだよ！ ばんごはん、おいしそう！"],
    ]),
  ], ["The world is so big!", "せかいって ひろいね！"]),

  L(140, "birimo", [
    T("Quiz time! Look at the clock. What time is it?", "クイズの じかん！ とけいを みて。なんじ？", [
      ["It's three o'clock.", "3じだよ。", "Right! One point!", "あたり！ 1てん！"],
      ["It's three o'clock! I know!", "3じ！ わかった！", "Right! You're fast!", "あたり！ はやいね！"],
    ]),
    T("Next! Is three o'clock snack time or bath time?", "つぎ！ 3じは おやつの じかん？ おふろの じかん？", [
      ["It's snack time!", "おやつの じかん！", "Right! Cookies!", "あたり！ クッキー！"],
      ["Snack time! I'm hungry!", "おやつの じかん！ おなか すいた！", "Me too! Let's eat!", "ぼくも！ たべよう！"],
    ]),
    T("Next! Look at the clock. What time is it?", "つぎ！ とけいを みて。なんじ？", [
      ["It's twelve o'clock.", "12じだよ。", "Right! Lunchtime!", "あたり！ おひるごはんの じかん！"],
      ["It's twelve o'clock. It's lunchtime!", "12じ。おひるごはんの じかん！", "Right! Two points!", "あたり！ 2てん！"],
    ]),
    T("Last one! In London, it's nine at night. Is it lunchtime?", "さいごの もんだい！ ロンドンは よるの 9じ。おひるごはんの じかん？", [
      ["No! It's bedtime!", "ちがう！ ねる じかんだよ！", "Right! Good night, London!", "あたり！ おやすみ、ロンドン！"],
      ["No, it isn't. It's bath time!", "ううん、ちがう。おふろの じかん！", "Ha ha! Splash!", "あはは！ バシャッ！"],
    ]),
  ], ["You're a clock champion! Let's have a snack!", "とけいの チャンピオンだね！ おやつに しよう！"]),

  L(141, "haru", [
    T("I want to draw a rabbit. Do you have a pen?", "うさぎを かきたいな。ペン もってる？", [
      ["Yes, I do. Here you are.", "うん、もってる。はい、どうぞ。", "Thank you!", "ありがとう！"],
      ["No, I don't. Sorry.", "ううん、もってない。ごめんね。", "That's OK!", "だいじょうぶ！"],
    ]),
    T("Do you have an eraser?", "けしゴム もってる？", [
      ["Yes, I do! A pink eraser.", "うん、もってる！ ピンクの けしゴム。", "Cute! Thank you!", "かわいい！ ありがとう！"],
      ["No, I don't. I have a pencil.", "ううん、もってない。えんぴつは あるよ。", "OK! That's fine.", "わかった！ だいじょうぶ。"],
    ]),
    T("You need a ruler. Now you ask me!", "じょうぎが いるよね。こんどは きみが きいて！", [
      ["Do you have a ruler?", "じょうぎ もってる？", "Yes, I do. Here you are.", "うん、もってる。はい、どうぞ。"],
      ["Do you have a ruler, Haru?", "ハル、じょうぎ もってる？", "No, I don't. Sorry!", "ううん、もってない。ごめんね！"],
    ]),
    T("Look! My rabbit! Do you like it?", "みて！ ぼくの うさぎ！ すき？", [
      ["Yes, I do! It's cute!", "うん、すき！ かわいい！", "Thank you!", "ありがとう！"],
      ["Yes, I do! Big ears!", "うん、すき！ みみが おおきい！", "Ha ha! Hop, hop!", "あはは！ ぴょん ぴょん！"],
    ]),
  ], ["Thanks for helping me draw!", "えを かくのを てつだって くれて ありがとう！"]),

  L(142, "riko", [
    T("Let's make puppets! I have scissors and glue. What do you have?", "パペットを つくろう！ わたしは はさみと のりが あるよ。あなたは なにが ある？", [
      ["I have a marker.", "マーカーが あるよ。", "Great! Let's draw faces!", "いいね！ かおを かこう！"],
      ["I have a ruler.", "じょうぎが あるよ。", "Good! Let's draw lines!", "いいね！ せんを ひこう！"],
      ["I have 〇〇.", "〇〇 が あるよ。", "OK! Let's use it!", "わかった！ つかおう！"],
    ]),
    T("Do you have scissors?", "はさみは ある？", [
      ["No. I don't have scissors.", "ううん。はさみは ない。", "Let's share my scissors!", "わたしの はさみを いっしょに つかおう！"],
      ["Yes! I have scissors.", "うん！ はさみ あるよ。", "Great! Let's cut!", "いいね！ きろう！"],
    ]),
    T("Now tell me about your pencil case!", "こんどは ふでばこの こと おしえて！", [
      ["I have a pencil. I don't have crayons.", "えんぴつは ある。クレヨンは ない。", "Here, use my crayons!", "はい、わたしの クレヨンを つかって！"],
      ["I have crayons. I don't have a pen.", "クレヨンは ある。ペンは ない。", "OK! Crayons are fine!", "わかった！ クレヨンで いいよ！"],
    ]),
    T("Look! My puppet is a rabbit! What's your puppet?", "みて！ わたしの パペットは うさぎ！ あなたの パペットは？", [
      ["It's a cat. Meow!", "ねこだよ。ニャー！", "Meow! So cute!", "ニャー！ かわいい！"],
      ["It's a dog. Woof!", "いぬだよ。ワン！", "Woof, woof! Hello, puppy!", "ワン ワン！ こんにちは、わんちゃん！"],
    ]),
  ], ["Our puppets are so cute!", "パペット、かわいいね！"]),

  L(143, "kiko", [
    T("This is my pencil case. It's a cactus! Your turn!", "これが わたしの ふでばこ。サボテンだよ！ きみの ばん！", [
      ["This is my pencil case. It's blue.", "これが ふでばこ。あおいよ。", "Nice! Blue is cool!", "いいね！ あお、かっこいい！"],
      ["This is my pencil case. It's a car!", "これが ふでばこ。くるまだよ！", "A car! Vroom!", "くるま！ ブーン！"],
      ["This is my 〇〇.", "これが 〇〇 だよ。", "Wow! Cool!", "わあ！ かっこいい！"],
    ]),
    T("So cute! What's in your pencil case?", "かわいい！ ふでばこに なにが はいってる？", [
      ["I have a pencil and an eraser.", "えんぴつと けしゴムが あるよ。", "Me too!", "わたしも！"],
      ["I have crayons.", "クレヨンが あるよ。", "Wow! So many colors!", "わあ！ いろが いっぱい！"],
      ["I have 〇〇.", "〇〇 が あるよ。", "Nice!", "いいね！"],
    ]),
    T("Look! I have a stapler. Do you have a stapler?", "みて！ ホッチキスが あるよ。きみは ホッチキス もってる？", [
      ["Yes, I do. I have a stapler.", "うん。ホッチキス あるよ。", "Let's staple our pictures!", "えを ホッチキスで とめよう！"],
      ["No, I don't. I have a sharpener.", "ううん。えんぴつけずりが あるよ。", "Cool! Let's use it!", "いいね！ つかおう！"],
    ]),
    T("Now show me your favorite pencil!", "こんどは おきにいりの えんぴつを みせて！", [
      ["This is my pencil. It's green.", "これが えんぴつ。みどりだよ。", "Pretty! Green like a frog!", "きれい！ カエルみたいな みどり！"],
      ["This is my pencil. It's short.", "これが えんぴつ。みじかいよ。", "Ha ha! You use it a lot!", "あはは！ いっぱい つかってるんだね！"],
    ]),
  ], ["Showing pencil cases is fun!", "ふでばこ みせっこ、たのしいね！"]),

  L(144, "birimo", [
    T("Let's draw pumpkins! How many pencils do you have?", "かぼちゃを かこう！ えんぴつは なんぼん もってる？", [
      ["I have three pencils.", "えんぴつを 3ぼん もってるよ。", "Three! Great!", "3ぼん！ いいね！"],
      ["I have one pencil.", "えんぴつを 1ぽん もってるよ。", "Me too! Mine is in my pocket!", "ぼくも！ ポケットに あるよ！"],
    ]),
    T("Now you ask me about crayons!", "こんどは クレヨンの こと きいてみて！", [
      ["How many crayons?", "クレヨンは なんぼん？", "Twelve! Orange, yellow, green...", "12ほん！ オレンジ、きいろ、みどり…"],
      ["How many crayons do you have?", "クレヨンは なんぼん もってる？", "I have twelve crayons!", "クレヨンを 12ほん もってるよ！"],
    ]),
    T("Let's draw! How many pumpkins do you have?", "かこう！ かぼちゃは いくつ ある？", [
      ["I have two pumpkins.", "かぼちゃが 2こ。", "Two! Color them orange!", "2こ！ オレンジに ぬろう！"],
      ["I have five pumpkins!", "かぼちゃが 5こ！", "Five! So many!", "5こ！ いっぱい！"],
    ]),
    T("Now ask me about my pumpkins!", "こんどは ぼくの かぼちゃの こと きいてみて！", [
      ["How many pumpkins?", "かぼちゃは いくつ？", "I have one big pumpkin!", "おおきな かぼちゃが 1こ！"],
      ["How many pumpkins do you have?", "かぼちゃは いくつ ある？", "One! A big, big pumpkin!", "1こ！ おおきな おおきな かぼちゃ！"],
    ]),
  ], ["Our pumpkin pictures are great!", "かぼちゃの え、すてきだね！"]),

  L(145, "haru", [
    T("Let's make a picnic poster! Do you have a red pen?", "ピクニックの ポスターを つくろう！ あかい ペン もってる？", [
      ["Yes, I do. Here you are.", "うん、もってる。はい、どうぞ。", "Thank you!", "ありがとう！"],
      ["No, I don't. Sorry.", "ううん、もってない。ごめんね。", "That's OK!", "だいじょうぶ！"],
    ]),
    T("You need a blue pencil. Now you ask me!", "あおい えんぴつが いるよね。こんどは きみが きいて！", [
      ["Do you have a blue pencil?", "あおい えんぴつ もってる？", "Yes, I do. Here you are.", "うん、もってる。はい、どうぞ。"],
      ["Do you have a blue pencil, Haru?", "ハル、あおい えんぴつ もってる？", "Yes, I do! Here you are!", "うん、もってる！ はい、どうぞ！"],
    ]),
    T("Do you have a yellow marker?", "きいろの マーカー もってる？", [
      ["Yes, I do. Here's a yellow marker.", "うん、もってる。きいろの マーカー、どうぞ。", "Thank you! Let's draw the sun!", "ありがとう！ たいようを かこう！"],
      ["No, I don't. I have a magnet.", "ううん、もってない。じしゃくは あるよ。", "A magnet? Ha ha! It can hold our poster!", "じしゃく？ あはは！ ポスターを とめられるね！"],
    ]),
    T("Look! Our poster! Do you like it?", "みて！ ぼくたちの ポスター！ すき？", [
      ["Yes, I do!", "うん、すき！", "Yay! Let's put it on the wall!", "やった！ かべに はろう！"],
      ["Yes, I do! The sun is pretty!", "うん、すき！ たいようが きれい！", "Thank you!", "ありがとう！"],
    ]),
  ], ["Let's have a picnic soon!", "はやく ピクニック したいね！"]),

  L(146, "kiko", [
    T("Good morning! Let's make a morning video! What time is it?", "おはよう！ あさの ビデオを つくろう！ なんじ？", [
      ["It's seven o'clock.", "7じだよ。", "Seven o'clock! Time to get up!", "7じ！ おきる じかん！"],
      ["Good morning! It's seven o'clock.", "おはよう！ 7じだよ。", "Good morning! Let's start the video!", "おはよう！ ビデオを はじめよう！"],
    ]),
    T("Open the curtains! How's the weather?", "カーテンを あけて！ てんきは どう？", [
      ["It's sunny!", "はれ！", "Sunshine! Nice!", "おひさまだ！ いいね！"],
      ["It's cloudy.", "くもり。", "That's OK! Let's smile!", "だいじょうぶ！ にっこり しよう！"],
      ["It's rainy.", "あめ。", "Let's listen to the rain!", "あめの おとを きこう！"],
    ]),
    T("It's breakfast time! What do you like?", "あさごはんの じかん！ なにが すき？", [
      ["I like toast and juice.", "トーストと ジュースが すき。", "Yum! Me too!", "おいしいよね！ わたしも！"],
      ["I like rice and eggs.", "ごはんと たまごが すき。", "Yummy! Good breakfast!", "おいしそう！ いい あさごはん！"],
      ["I like 〇〇.", "〇〇 が すき。", "Yum!", "おいしそう！"],
    ]),
    T("Now say good morning to the camera!", "こんどは カメラに おはようって いって！", [
      ["Good morning!", "おはよう！", "Nice! Big smile!", "いいね！ にっこり！"],
      ["Good morning, everyone! It's a sunny day!", "みんな、おはよう！ いい てんきだよ！", "Great video!", "すてきな ビデオ！"],
    ]),
  ], ["What a nice morning video!", "すてきな あさの ビデオだね！"]),

  L(147, "kiko", [
    T("Good afternoon! Look at the clock. What time is it?", "こんにちは！ とけいを みて。なんじ？", [
      ["It's three o'clock.", "3じだよ。", "Snack time! Yummy cookies!", "おやつの じかん！ おいしい クッキー！"],
      ["Good afternoon! It's three o'clock.", "こんにちは！ 3じだよ。", "Good afternoon! Cookie time!", "こんにちは！ クッキーの じかん！"],
    ]),
    T("Yum! Now let's play! What do you want to play?", "おいしかった！ さあ あそぼう！ なにを して あそびたい？", [
      ["Let's play soccer.", "サッカー しよう。", "Yes, let's! I have a ball!", "うん、そうしよう！ ボール あるよ！"],
      ["Let's play tag.", "おにごっこ しよう。", "Yes, let's! You're it!", "うん、そうしよう！ きみが おにね！"],
      ["Let's play 〇〇.", "〇〇 しよう。", "Yes, let's!", "うん、そうしよう！"],
    ]),
    T("Look at the flowers in the park! What color are they?", "こうえんの おはなを みて！ なにいろ？", [
      ["They're yellow!", "きいろ！", "So pretty!", "きれい！"],
      ["Red and pink!", "あかと ピンク！", "Beautiful!", "すてき！"],
    ]),
    T("Whew! I'm tired. Let's drink water. Here you are.", "ふう！ つかれた。みずを のもう。はい、どうぞ。", [
      ["Thank you!", "ありがとう！", "You're welcome! Gulp, gulp!", "どういたしまして！ ごく ごく！"],
      ["Thanks, Kiko!", "ありがとう、キコ！", "You're welcome!", "どういたしまして！"],
    ]),
  ], ["What a fun afternoon!", "たのしい ごごだったね！"]),

  L(148, "birimo", [
    T("This is my week! I like Saturdays. What day do you like?", "ぼくの 1しゅうかんだよ！ ぼくは どようびが すき。きみは なんようびが すき？", [
      ["I like Saturdays, too!", "おなじ！ どようびが すき！", "Yay! Saturday friends!", "やった！ どようび なかま！"],
      ["I like Fridays.", "きんようびが すき。", "Fridays are fun!", "きんようび、たのしいよね！"],
      ["I like 〇〇.", "〇〇 が すき。", "Nice!", "いいね！"],
    ]),
    T("I play tennis on Saturdays. Your turn!", "ぼくは どようびに テニスを するよ。きみの ばん！", [
      ["I play soccer on Sundays.", "にちようびに サッカーを するよ。", "Cool! Kick, kick!", "かっこいい！ キック、キック！"],
      ["I play the piano on Mondays.", "げつようびに ピアノを ひくよ。", "Wow! Play for me!", "すごい！ きかせてね！"],
      ["I play 〇〇.", "〇〇 を するよ。", "Fun!", "たのしそう！"],
    ]),
    T("Do you like dance?", "ダンスは すき？", [
      ["Yes, I do! I like dance.", "うん、すき！ ダンス すき。", "Me too! Let's dance!", "ぼくも！ おどろう！"],
      ["No, I don't. I like art.", "ううん、すきじゃない。ずこうが すき。", "Art is fun, too!", "ずこうも たのしいね！"],
    ]),
    T("I like every day! Do you like Mondays?", "ぼくは まいにち すき！ きみは げつようび すき？", [
      ["Yes, I do! Mondays are fun!", "うん、すき！ げつようびは たのしい！", "Me too!", "ぼくも！"],
      ["No, I don't. I like Sundays.", "ううん、すきじゃない。にちようびが すき。", "Ha ha! Sleepy Sundays!", "あはは！ のんびり にちようび！"],
    ]),
  ], ["What a fun week!", "たのしい 1しゅうかんだね！"]),

  L(149, "haru", [
    T("Good morning! It's Monday. Do you have your homework?", "おはよう！ げつようびだよ。しゅくだい もってる？", [
      ["Yes, I do.", "うん、もってる。", "Great! Put it in your bag!", "よし！ かばんに いれてね！"],
      ["Yes, I do! It's in my bag.", "うん、もってる！ かばんに あるよ。", "Good!", "いいね！"],
      ["No, I don't! Oh no!", "ううん、もってない！ たいへん！", "Look! It's on the table!", "みて！ テーブルの うえに あるよ！"],
    ]),
    T("Do you have your textbook?", "きょうかしょ もってる？", [
      ["Yes, I do. I have my textbook.", "うん、もってる。きょうかしょ あるよ。", "Good!", "よし！"],
      ["Yes! I have my textbook and a notebook.", "うん！ きょうかしょと ノートが あるよ。", "Great! You're ready!", "いいね！ じゅんび ばっちり！"],
    ]),
    T("Now you ask me! Ask about my pencil case.", "こんどは きみが きいて！ ぼくの ふでばこの こと きいてみて。", [
      ["Do you have your pencil case?", "ふでばこ もってる？", "Yes, I do! Here it is!", "うん、もってる！ ほら！"],
      ["Do you have your pencil case, Haru?", "ハル、ふでばこ もってる？", "Hmm... Yes! It's in my bag!", "うーん… あった！ かばんの なか！"],
    ]),
    T("It's eight o'clock! Time for school! Are you ready?", "8じだ！ がっこうの じかん！ じゅんび できた？", [
      ["Yes! Let's go!", "うん！ いこう！", "Let's go!", "いこう！"],
      ["Yes! I have my bag and shoes!", "うん！ かばんと くつ、ある！", "Great! Let's go!", "よし！ いこう！"],
    ]),
  ], ["Let's go to school!", "がっこうへ いこう！"]),

  L(150, "riko", [
    T("Good morning! It's presentation day! Are you ready?", "おはよう！ きょうは はっぴょうの ひ！ じゅんび できた？", [
      ["Yes! Good morning!", "うん！ おはよう！", "Good morning! Let's start!", "おはよう！ はじめよう！"],
      ["Yes, I'm ready! Good morning, Riko!", "うん、できた！ おはよう、リコ！", "Good morning! You can do it!", "おはよう！ きみなら できる！"],
      ["I'm nervous!", "どきどきする！", "Don't worry! I'm here!", "だいじょうぶ！ わたしが いるよ！"],
    ]),
    T("I like Fridays. Your turn!", "わたしは きんようびが すき。きみの ばん！", [
      ["I like Saturdays.", "どようびが すき。", "Saturdays are fun!", "どようび、たのしいよね！"],
      ["I like Sundays.", "にちようびが すき。", "Sundays are fun, too! No school!", "にちようびも いいね！ がっこう おやすみ！"],
      ["I like 〇〇.", "〇〇 が すき。", "Nice!", "いいね！"],
    ]),
    T("Look outside! How's the weather?", "そとを みて！ てんきは どう？", [
      ["It's sunny.", "はれだよ。", "Let's play tag later!", "あとで おにごっこ しよう！"],
      ["It's rainy.", "あめだよ。", "Let's play cards inside!", "なかで トランプ しよう！"],
      ["It's cloudy.", "くもりだよ。", "That's OK! Let's play anyway!", "だいじょうぶ！ それでも あそぼう！"],
    ]),
    T("Last question! Look at the clock. What time is it?", "さいごの しつもん！ とけいを みて。なんじ？", [
      ["It's ten o'clock.", "10じだよ。", "Ten o'clock! Let's play!", "10じ！ あそぼう！"],
      ["It's three o'clock. It's snack time!", "3じ。おやつの じかん！", "Yum! Let's eat!", "おいしそう！ たべよう！"],
    ]),
  ], ["Great presentation! You did it!", "すばらしい はっぴょう！ よく できたね！"]),
];
