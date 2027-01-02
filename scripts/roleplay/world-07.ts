/**
 * run20 A: ワールド7（L181〜210・ひかりのしま）の ロールプレイ台本。
 * L181〜200 は 小1（3〜4 ターン）、L201〜210 は 小2（4〜6 ターン）。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（L1〜400）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_07: LessonRolePlay[] = [
  L(181, "haru", [
    T("Hello! I'm Haru. What's your name?", "こんにちは！ ぼくは ハル。きみの なまえは？", [
      ["Hello! My name is 〇〇.", "こんにちは！ なまえは 〇〇 です。", "What a nice name!", "すてきな なまえだね！"],
      ["My name is 〇〇.", "なまえは 〇〇 です。", "Great name!", "いい なまえ！"],
    ]),
    T("Nice to meet you!", "はじめまして！", [
      ["Nice to meet you, too.", "こちらこそ、はじめまして。", "Let's be friends!", "ともだちに なろうね！"],
      ["Hi, Haru! Nice to meet you, too.", "ハル、こちらこそ はじめまして。", "Yay! A new friend!", "やった！ あたらしい ともだち！"],
    ]),
    T("This is the Island of Light! Do you like it?", "ここは ひかりのしま！ すき？", [
      ["Yes, I do! It's so pretty!", "うん、すき！ とっても きれい！", "I love the sparkly sea!", "きらきらの うみが だいすき！"],
      ["Yes! I like the sea.", "うん！ うみが すき。", "Me too! Let's swim later!", "ぼくも！ あとで およごう！"],
    ]),
    T("Let's sit together! Is that OK?", "いっしょに すわろう！ いい？", [
      ["Yes! Let's sit together.", "うん！ いっしょに すわろう。", "Yay! Here's your seat.", "やった！ ここが きみの せきだよ。"],
      ["Yes! Thank you, Haru!", "うん！ ありがとう、ハル！", "You're welcome! Sit here!", "どういたしまして！ ここに すわって！"],
    ]),
  ], ["Welcome to our class!", "ぼくたちの クラスへ ようこそ！"]),

  L(182, "riko", [
    T("Let's make name cards! What's your name?", "なまえカードを つくろう！ きみの なまえは？", [
      ["Hi! My name is 〇〇.", "やあ！ なまえは 〇〇 です。", "Hi! Great name!", "やあ！ いい なまえ！"],
      ["My name is 〇〇.", "なまえは 〇〇 です。", "Nice name!", "すてきな なまえ！"],
    ]),
    T("How do you spell it?", "どう つづるの？", [
      ["Like this! 〇〇.", "こうだよ！ 〇〇（1もじずつ）。", "Thanks! I'm writing it now.", "ありがとう！ いま かいてるよ。"],
      ["It's easy! 〇〇.", "かんたんだよ！ 〇〇（1もじずつ）。", "Got it! Thank you!", "わかった！ ありがとう！"],
    ]),
    T("My card is next. Now you ask me!", "つぎは わたしの カード。こんどは きみが きいてみて！", [
      ["How do you spell it?", "どう つづるの？", "R-I-K-O!", "R-I-K-O！"],
      ["How do you spell your name?", "なまえは どう つづるの？", "Like this. R-I-K-O!", "こうだよ。R-I-K-O！"],
    ]),
    T("Here's your name card!", "はい、きみの なまえカード！", [
      ["Thank you! I like it!", "ありがとう！ すき！", "You're welcome!", "どういたしまして！"],
      ["Thank you, Riko! It's cool!", "ありがとう、リコ！ かっこいい！", "You're welcome! I drew stars on it!", "どういたしまして！ ほしを かいたよ！"],
    ]),
  ], ["Let's put our cards on the desks!", "カードを つくえに おこう！"]),

  L(183, "kiko", [
    T("I like soccer. Your turn!", "わたしは サッカーが すき。きみの ばん！", [
      ["I like soccer, too!", "サッカー、すき！ おなじだね！", "Yay! Let's play later!", "やった！ あとで あそぼう！"],
      ["I like music.", "おんがくが すき。", "Music is fun!", "おんがく たのしいね！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, nice!", "いいね！"],
    ]),
    T("I don't like spiders. Your turn!", "わたしは クモが すきじゃない。きみの ばん！", [
      ["I don't like snakes.", "ヘビは すきじゃない。", "Oh! Snakes are scary!", "そうか！ ヘビ こわいよね！"],
      ["I don't like bugs.", "むしは すきじゃない。", "Really? I like ladybugs!", "そうなの？ わたしは てんとうむしが すき！"],
      ["I don't like 〇〇.", "〇〇 は すきじゃない。", "Oh, I see!", "そうなんだ！"],
    ]),
    T("Do you like carrots?", "にんじんは すき？", [
      ["Yes, I do. I like carrots!", "うん、すき。にんじん すき！", "Wow! Crunch, crunch!", "わあ！ ポリ ポリ！"],
      ["No, I don't. I don't like carrots.", "ううん。にんじんは すきじゃない。", "That's OK! I love them!", "いいよ！ わたしは だいすき！"],
    ]),
    T("Let's play soccer on the terrace! Ready?", "テラスで サッカーしよう！ いい？", [
      ["Ready! Let's play!", "いいよ！ あそぼう！", "Here's the ball! Kick!", "ボールだよ！ けって！"],
      ["Yes! I like soccer!", "うん！ サッカー すき！", "Me too! Go, go!", "わたしも！ いけ いけ！"],
    ]),
  ], ["I like playing with you!", "きみと あそぶの、すき！"]),

  L(184, "kiko", [
    T("Survey time! What animal do you like?", "アンケートの じかん！ どんな どうぶつが すき？", [
      ["I like penguins.", "ペンギンが すき。", "Penguins are so cute!", "ペンギン、かわいいね！"],
      ["I like dogs.", "いぬが すき。", "Dogs are fun! Woof!", "いぬ、たのしいよね！ ワン！"],
      ["I like 〇〇.", "〇〇 が すき。", "Nice! I'll write it down.", "いいね！ かいて おくね。"],
    ]),
    T("What color do you like?", "なにいろが すき？", [
      ["I like blue.", "あおが すき。", "Blue like the sea!", "うみみたいな あお！"],
      ["I like pink.", "ピンクが すき。", "Pink is pretty!", "ピンク、かわいい！"],
      ["I like 〇〇.", "〇〇 が すき。", "Nice color!", "いい いろだね！"],
    ]),
    T("Thanks! Now you ask me!", "ありがとう！ こんどは きみが きいてみて！", [
      ["What animal do you like?", "どんな どうぶつが すき？", "I like cats! Meow!", "ねこが すき！ ニャー！"],
      ["What color do you like?", "なにいろが すき？", "I like green!", "みどりが すき！"],
    ]),
    T("Ask me one more!", "もう ひとつ きいて！", [
      ["What fruit do you like?", "どんな くだものが すき？", "I like strawberries!", "いちごが すき！"],
      ["What food do you like?", "どんな たべものが すき？", "I like pizza! Yum!", "ピザが すき！ おいしい！"],
    ]),
  ], ["Great survey! Thank you!", "すてきな アンケート！ ありがとう！"]),

  L(185, "riko", [
    T("Hello! I'm Riko. What's your name?", "こんにちは！ わたしは リコ。きみの なまえは？", [
      ["Hi! My name is 〇〇.", "やあ！ なまえは 〇〇 です。", "Hi! Nice to meet you!", "やあ！ はじめまして！"],
      ["My name is 〇〇.", "なまえは 〇〇 です。", "Nice to meet you!", "はじめまして！"],
    ]),
    T("How do you spell it?", "どう つづるの？", [
      ["Sure! 〇〇.", "いいよ！ 〇〇（1もじずつ）。", "Thanks! I can write it now.", "ありがとう！ これで かけるよ。"],
      ["OK! 〇〇.", "うん！ 〇〇（1もじずつ）。", "Got it! Thank you!", "わかった！ ありがとう！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["How do you spell it?", "どう つづるの？", "R-I-K-O!", "R-I-K-O！"],
      ["How do you spell your name?", "なまえは どう つづるの？", "It's easy! R-I-K-O!", "かんたん！ R-I-K-O！"],
    ]),
    T("Here's my card! I like swimming. Your turn!", "わたしの カードだよ！ すいえいが すき。きみの ばん！", [
      ["Here's my card! I like cats.", "カードだよ！ ねこが すき。", "Thank you! Cats are cute!", "ありがとう！ ねこ、かわいいね！"],
      ["Thank you! I like swimming, too!", "ありがとう！ すいえいが すき！ おなじだね！", "Let's swim together!", "いっしょに およごう！"],
      ["I like 〇〇. Here's my card!", "〇〇 が すき。カードを どうぞ！", "Thank you! Nice card!", "ありがとう！ すてきな カード！"],
    ]),
  ], ["Swapping cards on the beach is fun!", "すなはまで カードこうかん、たのしいね！"]),

  L(186, "riko", [
    T("Look at the calendar tree! What month is it?", "カレンダーの きを みて！ なんがつ？", [
      ["It's April.", "4がつだよ。", "Yes! Spring is here!", "そう！ はるが きたね！"],
      ["It's April! I see flowers!", "4がつ！ おはなが みえる！", "Yes! Pink flowers!", "そう！ ピンクの おはな！"],
    ]),
    T("Let's sing the month song! Ready?", "つきの うたを うたおう！ いい？", [
      ["Ready! January, February, March!", "いいよ！ 1がつ、2がつ、3がつ！", "April, May, June! Nice singing!", "4がつ、5がつ、6がつ！ じょうず！"],
      ["Yes! Let's sing!", "うん！ うたおう！", "January, February, March, April!", "1がつ、2がつ、3がつ、4がつ！"],
    ]),
    T("I like July. I like summer! Your turn!", "わたしは 7がつが すき。なつが すき！ きみの ばん！", [
      ["I like January. I like snow!", "1がつが すき。ゆきが すき！", "Snow is so fun!", "ゆき、たのしいよね！"],
      ["I like April. I like flowers.", "4がつが すき。おはなが すき。", "Flowers are pretty!", "おはな、きれいだよね！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, nice!", "いいね！"],
    ]),
    T("Quiz! It's hot. We go to the beach. What month is it?", "クイズ！ あつい。うみに いく。なんがつ？", [
      ["It's August!", "8がつ！", "Yes! Summer vacation!", "そう！ なつやすみ！"],
      ["It's July!", "7がつ！", "Yes! My favorite month!", "そう！ わたしの すきな つき！"],
    ]),
  ], ["I like all twelve months!", "12の つき、ぜんぶ すき！"]),

  L(187, "kiko", [
    T("Birthday interview! When is your birthday?", "たんじょうび インタビュー！ きみの たんじょうびは いつ？", [
      ["My birthday is July 7th.", "たんじょうびは 7がつ なのか。", "July 7th! Star Festival day!", "7がつ なのか！ たなばたの ひだね！"],
      ["My birthday is 〇〇.", "たんじょうびは 〇〇。", "Thanks! I'll write it down.", "ありがとう！ かいて おくね。"],
    ]),
    T("Cool! Do you like birthday cake?", "いいね！ たんじょうびケーキは すき？", [
      ["Yes, I do! I like chocolate cake.", "うん、すき！ チョコレートケーキが すき。", "Yum! Me too!", "おいしいよね！ わたしも！"],
      ["Yes! I like strawberry cake.", "うん！ いちごの ケーキが すき。", "Strawberries! So sweet!", "いちご！ あまいね！"],
      ["No, I don't. I like ice cream.", "ううん。アイスクリームが すき。", "Ice cream is yummy, too!", "アイスも おいしいね！"],
    ]),
    T("Thanks! Now you ask me!", "ありがとう！ こんどは きみが きいてみて！", [
      ["When is your birthday?", "たんじょうびは いつ？", "My birthday is December 8th!", "たんじょうびは 12がつ ようか！"],
      ["When is your birthday, Kiko?", "キコ、たんじょうびは いつ？", "It's December 8th! It's in winter!", "12がつ ようか！ ふゆだよ！"],
    ]),
    T("Let's write it on your card. Say it one more time!", "カードに かこう。もう いちど いって！", [
      ["OK! My birthday is 〇〇.", "うん！ たんじょうびは 〇〇。", "Done! Here's your card!", "できた！ きみの カードだよ！"],
      ["My birthday is July 7th!", "たんじょうびは 7がつ なのか！", "Done! I drew a star on it!", "できた！ ほしを かいたよ！"],
    ]),
  ], ["Birthdays are so special!", "たんじょうびって とくべつだね！"]),

  L(188, "riko", [
    T("Let's line up by birthday! Ask me first!", "たんじょうびの じゅんに ならぼう！ さきに わたしに きいて！", [
      ["When is your birthday?", "たんじょうびは いつ？", "My birthday is June 2nd!", "たんじょうびは 6がつ ふつか！"],
      ["When is your birthday, Riko?", "リコ、たんじょうびは いつ？", "It's June 2nd!", "6がつ ふつかだよ！"],
    ]),
    T("Now you! When is your birthday?", "こんどは きみ！ たんじょうびは いつ？", [
      ["My birthday is May 1st.", "たんじょうびは 5がつ ついたち。", "May 1st! You're before me!", "5がつ ついたち！ わたしより まえだね！"],
      ["My birthday is March 3rd.", "たんじょうびは 3がつ みっか。", "March 3rd! You go before me!", "3がつ みっか！ わたしより まえだよ！"],
      ["My birthday is 〇〇.", "たんじょうびは 〇〇。", "OK! Let's find your spot!", "わかった！ きみの ばしょを さがそう！"],
    ]),
    T("Count with me! First, second... What comes next?", "いっしょに かぞえて！ 1ばんめ、2ばんめ… つぎは なに？", [
      ["The third!", "3ばんめ！", "Yes! First, second, third!", "そう！ 1ばんめ、2ばんめ、3ばんめ！"],
      ["Third! Then the fourth!", "3ばんめ！ つぎは 4ばんめ！", "Great counting!", "じょうずに かぞえたね！"],
    ]),
    T("Line up! Is your birthday before June 2nd?", "ならんで！ きみの たんじょうびは 6がつ ふつかより まえ？", [
      ["Yes! My birthday is in May.", "うん！ たんじょうびは 5がつ。", "Then stand in front of me!", "じゃあ、わたしの まえに ならんでね！"],
      ["No! My birthday is in July.", "ううん！ たんじょうびは 7がつ。", "Then stand behind me!", "じゃあ、わたしの うしろに ならんでね！"],
    ]),
  ], ["We're all in a line! Hooray!", "みんな ならべたね！ ばんざい！"]),

  L(189, "haru", [
    T("Let's talk about birthdays! What do you want for your birthday?", "たんじょうびの はなしを しよう！ たんじょうびに なにが ほしい？", [
      ["I want a new bike.", "あたらしい じてんしゃが ほしい。", "A bike! Cool!", "じてんしゃ！ かっこいい！"],
      ["I want a puppy.", "こいぬが ほしい。", "A puppy! So cute!", "こいぬ！ かわいい！"],
      ["I want 〇〇.", "〇〇 が ほしい。", "Oh, nice!", "いいね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What do you want for your birthday?", "たんじょうびに なにが ほしい？", "I want a big cake! Yum!", "おおきな ケーキが ほしい！ おいしそう！"],
      ["What do you want for your birthday, Haru?", "ハル、たんじょうびに なにが ほしい？", "Hmm... I want a soccer ball!", "うーん… サッカーボールが ほしい！"],
    ]),
    T("Let's make a cake for Kiko! What kind of cake do you want?", "キコに ケーキを つくろう！ どんな ケーキが いい？", [
      ["I want a strawberry cake.", "いちごの ケーキが いい。", "Good idea! Kiko loves strawberries!", "いいね！ キコは いちごが だいすき！"],
      ["I want a chocolate cake.", "チョコレートケーキが いい。", "Yum! Good choice!", "おいしそう！ いいね！"],
      ["I want a 〇〇 cake.", "〇〇 の ケーキが いい。", "Great idea!", "いい かんがえ！"],
    ]),
    T("The cake is ready! What do we say to Kiko?", "ケーキが できた！ キコに なんて いう？", [
      ["Happy birthday!", "おたんじょうび おめでとう！", "Yes! Look, she's so happy!", "そう！ みて、すごく うれしそう！"],
      ["This is for you. Happy birthday!", "これ、どうぞ。おたんじょうび おめでとう！", "Yes! Look, she's smiling!", "うん！ みて、にこにこ してる！"],
    ]),
  ], ["What a fun birthday party!", "たのしい たんじょうびパーティーだね！"]),

  L(190, "riko", [
    T("Let's make a birthday calendar! When is your birthday?", "たんじょうびカレンダーを つくろう！ きみの たんじょうびは いつ？", [
      ["My birthday is January 1st.", "たんじょうびは 1がつ ついたち。", "New Year's Day! Wow!", "おしょうがつ！ すごい！"],
      ["My birthday is 〇〇.", "たんじょうびは 〇〇。", "I'll put a star on it!", "ほしの シールを はるね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["When is your birthday?", "たんじょうびは いつ？", "My birthday is June 2nd!", "たんじょうびは 6がつ ふつか！"],
      ["When is your birthday, Riko?", "リコ、たんじょうびは いつ？", "June 2nd! I'll put a heart on it!", "6がつ ふつか！ ハートを はるね！"],
    ]),
    T("Look at the calendar! When is Haru's birthday?", "カレンダーを みて！ ハルの たんじょうびは いつ？", [
      ["It's May 5th!", "5がつ いつか！", "That's right! Children's Day!", "そのとおり！ こどもの ひ！"],
      ["May 5th. It's Children's Day!", "5がつ いつか。こどもの ひ だね！", "Yes! Haru is lucky!", "うん！ ハル、いいなあ！"],
    ]),
    T("Our calendar is done! Do you like it?", "カレンダーが できた！ すき？", [
      ["Yes, I do! It's so colorful!", "うん、すき！ とっても カラフル！", "Thank you! You helped a lot!", "ありがとう！ たくさん てつだって くれたね！"],
      ["Yes! I like the stars!", "うん！ ほしが すき！", "Me too! They're shiny!", "わたしも！ ぴかぴかだね！"],
    ]),
  ], ["Time to put it on the wall!", "かべに はる じかんだよ！"]),

  L(191, "kiko", [
    T("Look at the schedule! What subject do you like?", "じかんわりを みて！ なんの きょうかが すき？", [
      ["I like math.", "さんすうが すき。", "Math is fun!", "さんすう、たのしいね！"],
      ["I like P.E.", "たいいくが すき。", "P.E.! Let's run!", "たいいく！ はしろう！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, nice!", "いいね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What subject do you like?", "なんの きょうかが すき？", "I like math and English!", "さんすうと えいごが すき！"],
      ["What subject do you like, Kiko?", "キコ、なんの きょうかが すき？", "I like math and English! Two subjects!", "さんすうと えいごが すき！ ふたつ！"],
    ]),
    T("Do you like music?", "おんがくは すき？", [
      ["Yes, I do! I like singing.", "うん、すき！ うたうのが すき。", "Me too! La, la, la!", "わたしも！ ラ ラ ラ！"],
      ["No, I don't. I like art.", "ううん。ずこうが すき。", "Art is fun, too!", "ずこうも たのしいね！"],
    ]),
    T("Quiz! Numbers, plus and minus! What subject is it?", "クイズ！ かず、たしざんと ひきざん！ なんの きょうか？", [
      ["It's math!", "さんすう！", "That's right!", "あたり！"],
      ["Math! I like math!", "さんすう！ さんすう すき！", "Yes! One plus one is two!", "そう！ 1たす 1は 2！"],
    ]),
  ], ["School subjects are fun!", "きょうかって たのしいね！"]),

  L(192, "kiko", [
    T("Let's check the schedule! What do you have on Monday?", "じかんわりを みよう！ げつようびは なにが ある？", [
      ["I have math and music.", "さんすうと おんがく。", "Fun! I have math, too!", "たのしいね！ わたしも さんすうが ある！"],
      ["I have English and P.E.", "えいごと たいいく。", "English and P.E.! Cool!", "えいごと たいいく！ いいね！"],
      ["I have 〇〇.", "〇〇 が あるよ。", "OK! Let's write it!", "わかった！ かこう！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What do you have on Tuesday?", "かようびは なにが ある？", "I have P.E. and science!", "たいいくと りか！"],
      ["What do you have on Friday?", "きんようびは なにが ある？", "I have art! Yay!", "ずこう！ やった！"],
    ]),
    T("I have P.E. on Tuesday. Do you?", "わたしは かようびに たいいくが ある。きみは？", [
      ["Yes, I do!", "うん、あるよ！", "Let's run together!", "いっしょに はしろう！"],
      ["No, I don't. I have music.", "ううん、ない。おんがくが ある。", "Music is fun, too!", "おんがくも たのしいね！"],
    ]),
    T("One more! What do you have on Wednesday?", "もう ひとつ！ すいようびは なにが ある？", [
      ["I have art and math.", "ずこうと さんすう。", "Art and math! Busy day!", "ずこうと さんすう！ いそがしいね！"],
      ["I have music and science.", "おんがくと りか。", "Nice! Science is fun!", "いいね！ りか、たのしいよ！"],
      ["I have 〇〇.", "〇〇 が あるよ。", "Got it!", "わかった！"],
    ]),
  ], ["Our week looks fun!", "たのしい 1しゅうかんに なりそう！"]),

  L(193, "haru", [
    T("Hi! Let's check our schedules! I have math and art on Wednesday. Your turn!", "やあ！ じかんわりを くらべよう！ ぼくは すいようびに さんすうと ずこう。きみの ばん！", [
      ["I have music and P.E. on Wednesday.", "すいようびは おんがくと たいいく。", "Music and P.E.! Cool!", "おんがくと たいいく！ いいね！"],
      ["I have math and art on Wednesday, too!", "すいようびは さんすうと ずこう！ おなじだね！", "Same! High five!", "おなじ！ ハイタッチ！"],
      ["I have 〇〇 on Wednesday.", "すいようびは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("Do you have music on Thursday?", "もくようびに おんがくは ある？", [
      ["Yes, I do.", "うん、あるよ。", "Me too! Let's sing!", "ぼくも！ うたおう！"],
      ["No, I don't.", "ううん、ないよ。", "Oh! I have music on Thursday.", "そうか！ ぼくは もくようびに おんがくが あるよ。"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["Do you have P.E. on Thursday?", "もくようびに たいいくは ある？", "No, I don't. I have P.E. on Friday.", "ううん、ない。たいいくは きんようび。"],
      ["Do you have art on Friday?", "きんようびに ずこうは ある？", "Yes, I do! I like art!", "うん、ある！ ずこう すき！"],
    ]),
    T("Two questions! Do you have math on Monday? Do you have art on Monday?", "しつもん 2つ！ げつようびに さんすうは ある？ げつようびに ずこうは ある？", [
      ["Yes, I do. No, I don't.", "うん、ある。ううん、ない。", "Math, yes! Art, no! Got it!", "さんすうは ある！ ずこうは ない！ わかった！"],
      ["Yes! I have math and art on Monday.", "うん！ げつようびは さんすうと ずこうが ある。", "Both! Lucky you!", "りょうほう！ いいなあ！"],
    ]),
  ], ["Let's talk again soon!", "また はなそうね！"]),

  L(194, "riko", [
    T("Lunchtime! What's your favorite subject?", "おひるの じかん！ いちばん すきな きょうかは？", [
      ["My favorite subject is art.", "いちばん すきな きょうかは ずこう。", "Art is so colorful!", "ずこうって カラフルだよね！"],
      ["My favorite subject is P.E.", "いちばん すきな きょうかは たいいく。", "P.E.! Let's play tag!", "たいいく！ おにごっこ しよう！"],
      ["My favorite subject is 〇〇.", "いちばん すきな きょうかは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("Why do you like it?", "どうして すきなの？", [
      ["It's fun.", "たのしいから。", "That's a good reason!", "いい りゆうだね！"],
      ["It's fun. I like drawing.", "たのしいし、えを かくのが すき。", "Drawing is fun!", "えを かくの、たのしいね！"],
      ["It's fun! I like running.", "たのしいし、はしるのが すき！", "Running is fun! Zoom!", "はしるの、たのしいね！ ビューン！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What's your favorite subject?", "いちばん すきな きょうかは？", "My favorite subject is music! It's fun!", "いちばん すきな きょうかは おんがく！ たのしいよ！"],
      ["What's your favorite subject, Riko?", "リコ、いちばん すきな きょうかは？", "Music! I can play the piano!", "おんがく！ ピアノが ひけるよ！"],
    ]),
    T("Look! Here comes lunch! Is lunch a subject?", "みて！ きゅうしょくが きたよ！ きゅうしょくは きょうか？", [
      ["No! Ha ha!", "ちがうよ！ あはは！", "Ha ha! Let's eat!", "あはは！ たべよう！"],
      ["No! But lunch is fun!", "ちがう！ でも きゅうしょくは たのしい！", "Yes! I love lunch, too!", "うん！ わたしも きゅうしょく だいすき！"],
    ]),
  ], ["Let's eat together!", "いっしょに たべよう！"]),

  L(195, "kiko", [
    T("This is my dream schedule. I have P.E. every day! Your turn!", "これは わたしの ゆめの じかんわり。まいにち たいいく！ きみの ばん！", [
      ["I have games on Monday!", "げつようびは ゲーム！", "Games at school? Fun!", "がっこうで ゲーム？ たのしい！"],
      ["I have cooking on Friday!", "きんようびは りょうり！", "Yum! Let's make pizza!", "おいしそう！ ピザを つくろう！"],
      ["I have 〇〇 on Monday.", "げつようびは 〇〇。", "Wow! Great idea!", "わあ！ いい アイデア！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What do you have on Tuesday?", "かようびは なにが ある？", "I have swimming on Tuesday!", "かようびは すいえい！"],
      ["What do you have on Thursday?", "もくようびは なにが ある？", "I have soccer on Thursday!", "もくようびは サッカー！"],
    ]),
    T("What do you have on Wednesday?", "すいようびは なにが ある？", [
      ["I have dance on Wednesday!", "すいようびは ダンス！", "Let's dance! Fun!", "おどろう！ たのしい！"],
      ["I have art on Wednesday!", "すいようびは ずこう！", "Art! Let's paint!", "ずこう！ えを かこう！"],
      ["I have 〇〇 on Wednesday.", "すいようびは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("I like your dream schedule! Do you like mine?", "きみの ゆめの じかんわり、すき！ わたしのは すき？", [
      ["Yes, I do! P.E. every day!", "うん、すき！ まいにち たいいく！", "Yes! Run, run, run!", "そう！ はしって はしって！"],
      ["Yes! It's so fun!", "うん！ とっても たのしそう！", "Thank you!", "ありがとう！"],
    ]),
  ], ["Dream schedules are fun!", "ゆめの じかんわりって たのしいね！"]),

  L(196, "birimo", [
    T("Boat day! Can you swim?", "ボートの ひ！ きみは およげる？", [
      ["Yes, I can.", "うん、できるよ。", "Great! Splash, splash!", "すごい！ パシャ パシャ！"],
      ["No, I can't.", "ううん、できない。", "That's OK! Wear a life jacket!", "だいじょうぶ！ ライフジャケットを きてね！"],
    ]),
    T("Can you row a boat?", "ボートを こげる？", [
      ["Yes, I can! Look!", "うん、できる！ みて！", "Wow! Row, row!", "わあ！ こいで こいで！"],
      ["No, I can't. It's hard!", "ううん、できない。むずかしい！", "Let's try together!", "いっしょに やってみよう！"],
    ]),
    T("Thanks! Now you ask me!", "ありがとう！ こんどは きみが きいてみて！", [
      ["Can you swim?", "およげる？", "No, I can't. But I can float! Look!", "ううん、できない。でも ぷかぷか うかぶ ことは できるよ！ みて！"],
      ["Can you row a boat?", "ボートを こげる？", "Yes, I can! Hop in!", "うん、できる！ のって！"],
    ]),
    T("Let's ride the boat! Can you see the fish?", "ボートに のろう！ さかなが みえる？", [
      ["Yes, I can! So many fish!", "うん、みえる！ さかなが いっぱい！", "Look! A big one!", "みて！ おおきいのが いる！"],
      ["No, I can't. Where?", "ううん、みえない。どこ？", "Look! Under the boat!", "みて！ ボートの したに いるよ！"],
    ]),
  ], ["What a fun boat day!", "たのしい ボートの ひだね！"]),

  L(197, "riko", [
    T("Show me a picture of your friend! Who is this?", "ともだちの しゃしんを みせて！ これは だれ？", [
      ["This is 〇〇.", "こちらは 〇〇。", "Oh! He looks nice!", "わあ！ やさしそう！"],
      ["This is my best friend!", "こちらは しんゆうだよ！", "Cool! He looks fun!", "いいね！ たのしそう！"],
      ["This is my little brother.", "こちらは おとうと。", "He's so cute!", "かわいいね！"],
    ]),
    T("What can he do?", "かれは なにが できる？", [
      ["He can run fast.", "はやく はしれるよ。", "Wow! Zoom!", "わあ！ ビューン！"],
      ["He can swim.", "およげるよ。", "Cool! Like a fish!", "すごい！ さかなみたい！"],
      ["He can 〇〇.", "〇〇 が できるよ。", "Wow! Cool!", "わあ！ すごい！"],
    ]),
    T("Can he jump high?", "たかく とべる？", [
      ["Yes, he can!", "うん、できるよ！", "Wow! Up, up, up!", "わあ！ たかい たかい！"],
      ["No, he can't. But he can dance.", "ううん、とべない。でも ダンスが できる。", "Dancing is cool, too!", "ダンスも かっこいいね！"],
    ]),
    T("Look! Here's my picture! Ask me!", "みて！ わたしの しゃしんだよ！ きいてみて！", [
      ["Who is this?", "これは だれ？", "This is Haru. He can jump high!", "これは ハル。たかく とべるよ！"],
      ["Can he run fast?", "かれは はやく はしれる？", "Yes, he can! He's super fast!", "うん、できる！ すごく はやいよ！"],
    ]),
  ], ["Our friends are great!", "ともだちって すてきだね！"]),

  L(198, "riko", [
    T("Show me your photo! Who is this?", "しゃしんを みせて！ これは だれ？", [
      ["This is my mom.", "こちらは ママ。", "She looks so kind!", "やさしそう！"],
      ["This is my big sister.", "こちらは おねえちゃん。", "She has a nice smile!", "えがおが すてき！"],
      ["This is 〇〇.", "こちらは 〇〇。", "Nice! Tell me about her!", "いいね！ おしえて！"],
    ]),
    T("What can she do?", "かのじょは なにが できる？", [
      ["She can play the piano.", "ピアノが ひけるよ。", "Wow! Me too!", "わあ！ わたしも！"],
      ["She can cook.", "りょうりが できるよ。", "Yum! Lucky you!", "おいしそう！ いいなあ！"],
      ["She can 〇〇.", "〇〇 が できるよ。", "Wow! Cool!", "わあ！ すごい！"],
    ]),
    T("This is Kiko. She can dance. Now you ask me!", "こちらは キコ。ダンスが できるよ。こんどは きみが きいてみて！", [
      ["Can she sing?", "かのじょは うたえる？", "Yes, she can! She sings well!", "うん、できる！ うたが じょうず！"],
      ["Can she swim?", "かのじょは およげる？", "No, she can't. But she can draw!", "ううん、できない。でも えが かけるよ！"],
    ]),
    T("Back to your photo! Can she sing?", "きみの しゃしんに もどろう！ その ひとは うたえる？", [
      ["Yes, she can!", "うん、できるよ！", "Let's sing together someday!", "いつか いっしょに うたおう！"],
      ["No, she can't. She can draw.", "ううん、うたえない。えが かけるよ。", "Drawing is cool!", "えが かけるって すごい！"],
    ]),
  ], ["Thank you for telling me!", "おしえて くれて ありがとう！"]),

  L(199, "haru", [
    T("Ms. Emma is good at cooking! What are you good at?", "エマせんせいは りょうりが とくい！ きみは なにが とくい？", [
      ["I'm good at singing.", "うたが とくい。", "Cool! Sing for me later!", "すごい！ あとで うたってね！"],
      ["I'm good at drawing.", "えを かくのが とくい。", "Wow! Draw a cake!", "わあ！ ケーキを かいて！"],
      ["I'm good at 〇〇.", "〇〇 が とくい。", "Wow, great!", "わあ、すごい！"],
    ]),
    T("Look at Kiko's picture! What do you think?", "キコの えを みて！ どう おもう？", [
      ["She is good at drawing.", "えを かくのが とくいだね。", "Yes! It's a cake picture!", "うん！ ケーキの えだよ！"],
      ["Wow! It's so pretty!", "わあ！ とっても きれい！", "Yes! So pretty!", "うん！ すごく きれい！"],
    ]),
    T("Look at Birimo! He's eating ten cookies!", "ビリモを みて！ クッキーを 10まい たべてる！", [
      ["He is good at eating!", "たべるのが とくいだね！", "Ha ha! That's true!", "あはは！ ほんとだね！"],
      ["Ha ha! He likes cookies!", "あはは！ クッキーが すきなんだね！", "Yes! Crunch, crunch!", "そう！ サク サク！"],
    ]),
    T("Tell me about your friend!", "きみの ともだちの こと、おしえて！", [
      ["He is good at soccer.", "サッカーが とくいだよ。", "Cool! Let's play with him!", "かっこいい！ いっしょに あそぼう！"],
      ["She is good at swimming.", "すいえいが とくいだよ。", "Wow! Like a fish!", "わあ！ さかなみたい！"],
    ]),
  ], ["Everyone is good at something!", "みんな とくいな ことが あるね！"]),

  L(200, "birimo", [
    T("Welcome to the friend show! Who is your friend?", "ともだち しょうかいショーへ ようこそ！ きみの ともだちは だれ？", [
      ["This is my best friend, 〇〇.", "こちらは しんゆうの 〇〇。", "Best friends! Yay!", "しんゆう！ やった！"],
      ["This is 〇〇.", "こちらは 〇〇。", "Nice! Tell me more!", "いいね！ もっと おしえて！"],
    ]),
    T("What can your friend do?", "きみの ともだちは なにが できる？", [
      ["He can run fast.", "はやく はしれるよ。", "Zoom! So fast!", "ビューン！ はやい！"],
      ["She can dance well.", "ダンスが じょうずだよ。", "Wow! Let's dance, too!", "わあ！ ぼくたちも おどろう！"],
      ["My friend can 〇〇.", "ともだちは 〇〇 が できるよ。", "Wow! Cool!", "わあ！ すごい！"],
    ]),
    T("What is your friend good at?", "きみの ともだちは なにが とくい？", [
      ["She is good at drawing.", "えを かくのが とくいだよ。", "Wow! An artist!", "わあ！ がかさんだね！"],
      ["He is good at soccer.", "サッカーが とくいだよ。", "Goal! Cool!", "ゴール！ かっこいい！"],
      ["My friend is good at 〇〇.", "ともだちは 〇〇 が とくいだよ。", "Great friend!", "すてきな ともだち！"],
    ]),
    T("My turn! She is good at drawing. She can dance, too. Who is it?", "ぼくの ばん！ えが とくいで、ダンスも できるよ。だれでしょう？", [
      ["It's Kiko!", "キコだ！", "That's right!", "あたり！"],
      ["It's Riko!", "リコだ！", "Good try! It's Kiko!", "おしい！ キコだよ！"],
    ]),
  ], ["What a great friend show!", "すてきな ともだち しょうかいショーだね！"]),

  L(201, "haru", [
    T("Let's walk around town! Look at that man with the red truck. What's his job?", "まちを あるこう！ あかい くるまの あの ひとを みて。なんの しごと？", [
      ["He is a firefighter.", "しょうぼうしさんだよ。", "Yes! It's a fire truck!", "そう！ しょうぼうしゃだね！"],
      ["He is a bus driver.", "バスの うんてんしゅさんだよ。", "Good try! It's a fire truck. He's a firefighter!", "おしい！ しょうぼうしゃだよ。しょうぼうしさん！"],
    ]),
    T("Look at that man in the white coat! Now you ask me!", "しろい コートの あの ひとを みて！ こんどは きみが きいてみて！", [
      ["Who is he?", "あの ひとは だれ？", "He is a doctor! He's kind.", "おいしゃさんだよ！ やさしいんだ。"],
      ["Who is he? Is he a doctor?", "あの ひとは だれ？ おいしゃさん？", "Yes! He is a doctor!", "そう！ おいしゃさんだよ！"],
    ]),
    T("Look at the woman with the bread! What's her job?", "パンを もった あの ひとを みて！ なんの しごと？", [
      ["She is a baker.", "パンやさんだよ。", "Yes! The bread smells good!", "そう！ パンの いい におい！"],
      ["She is a cook.", "コックさんだよ。", "Almost! She is a baker!", "おしい！ パンやさんだよ！"],
    ]),
    T("Look! Here comes Ms. Emma! What's her job?", "みて！ エマせんせいが きたよ！ なんの しごと？", [
      ["She is a teacher!", "せんせいだよ！", "That's right!", "そのとおり！"],
      ["She is our teacher!", "わたしたちの せんせいだよ！", "Yes! She's the best!", "そう！ さいこうの せんせい！"],
    ]),
    T("Which job do you like?", "どの しごとが すき？", [
      ["I like firefighters! They're brave.", "しょうぼうしさんが すき！ ゆうきが あるから。", "Me too! They're so cool!", "ぼくも！ かっこいいよね！"],
      ["I like bakers! I love bread.", "パンやさんが すき！ パンが だいすき。", "Yum! Me too!", "おいしいよね！ ぼくも！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, nice!", "いいね！"],
    ]),
  ], ["Our town has great people!", "ぼくたちの まちには すてきな ひとが いっぱい！"]),

  L(202, "riko", [
    T("Welcome to the bakery! Look at her. What's her job?", "パンやさんへ ようこそ！ あの ひとを みて。なんの しごと？", [
      ["She is a baker.", "パンやさんだよ。", "Yes! She has a big hat!", "そう！ おおきな ぼうしを かぶってる！"],
      ["She is a baker! I smell bread!", "パンやさんだ！ パンの におい！", "Me too! Yum!", "わたしも！ おいしそう！"],
    ]),
    T("What can she do well?", "かのじょは なにが じょうず？", [
      ["She can make bread well.", "パンを じょうずに つくれるよ。", "Yes! Her bread is soft!", "そう！ パンが ふわふわ！"],
      ["She can make cakes well.", "ケーキを じょうずに つくれるよ。", "Yes! Look at that cake!", "そう！ あの ケーキを みて！"],
    ]),
    T("Try this bread! Is it good?", "この パンを たべてみて！ おいしい？", [
      ["Yes! It's warm and soft!", "うん！ あたたかくて ふわふわ！", "I know! It's fresh!", "そうでしょ！ やきたてだよ！"],
      ["It's so yummy!", "とっても おいしい！", "I love this bakery!", "この パンやさん、だいすき！"],
    ]),
    T("Look at the woman on the tractor! What's her job?", "トラクターに のった あの ひとを みて！ なんの しごと？", [
      ["She is a farmer.", "のうかの ひとだよ。", "Yes! She grows rice!", "そう！ おこめを そだてるよ！"],
      ["She is a farmer. She can drive well!", "のうかの ひとだよ。うんてんが じょうず！", "Yes! Look, she's so fast!", "そう！ みて、はやいね！"],
    ]),
    T("What can you do well?", "きみは なにが じょうず？", [
      ["I can sing well.", "じょうずに うたえるよ。", "Sing for me!", "うたって！"],
      ["I can draw well.", "えが じょうずに かけるよ。", "Draw some bread!", "パンの えを かいて！"],
      ["I can 〇〇 well.", "〇〇 が じょうずに できるよ。", "Wow, great!", "わあ、すごい！"],
    ]),
  ], ["Thank you, town helpers!", "まちの みなさん、ありがとう！"]),

  L(203, "kiko", [
    T("Let's make a town map! She is a nurse. Where does she work?", "まちの ちずを つくろう！ かのじょは かんごしさん。どこで はたらいてる？", [
      ["She works at a hospital.", "びょういんで はたらいているよ。", "Yes! I'll put her on the map!", "そう！ ちずに のせるね！"],
      ["At a hospital!", "びょういん！", "That's right!", "そのとおり！"],
    ]),
    T("He is a firefighter. Where does he work?", "かれは しょうぼうしさん。どこで はたらいてる？", [
      ["He works at a fire station.", "しょうぼうしょで はたらいているよ。", "Yes! Here's the fire station!", "そう！ ここが しょうぼうしょ！"],
      ["He works at a fire station. It's red!", "しょうぼうしょで はたらいているよ。あかいよ！", "Yes! A big red building!", "そう！ おおきな あかい たてもの！"],
    ]),
    T("Look at the police officer. Now you ask me!", "けいさつかんを みて。こんどは きみが きいてみて！", [
      ["Where does he work?", "どこで はたらいてる？", "He works at the police station!", "けいさつしょで はたらいているよ！"],
      ["Who is he?", "あの ひとは だれ？", "He is a police officer. He works at the police station!", "けいさつかんだよ。けいさつしょで はたらいているよ！"],
    ]),
    T("Ms. Emma is a teacher. Where does she work?", "エマせんせいは せんせい。どこで はたらいてる？", [
      ["She works at a school.", "がっこうで はたらいているよ。", "Yes! I'll draw the school!", "そう！ がっこうを かくね！"],
      ["At our school!", "わたしたちの がっこう！", "That's right! Our school!", "そのとおり！ わたしたちの がっこう！"],
    ]),
    T("Our map is almost done! Where is the zoo?", "ちずが もうすぐ できる！ どうぶつえんは どこ？", [
      ["It's here! Next to the park.", "ここ！ こうえんの となり。", "Great! Draw it here!", "いいね！ ここに かいて！"],
      ["It's by the sea!", "うみの そばだよ！", "Yes! Draw a lion, too!", "そう！ ライオンも かいて！"],
    ]),
  ], ["What a great town map!", "すてきな まちの ちずだね！"]),

  L(204, "birimo", [
    T("Welcome to the job quiz! I have a picture. Ask me!", "おしごとクイズへ ようこそ！ しゃしんが あるよ。きいてみて！", [
      ["Who is this?", "これは だれ？", "Guess! It's a mystery!", "あててね！ ひみつだよ！"],
      ["Who is this? Show me!", "これは だれ？ みせて！", "Not yet! Guess!", "まだ だめ！ あててね！"],
    ]),
    T("It's a person in our town. Guess!", "まちに いる ひとだよ。あててね！", [
      ["Hint, please.", "ヒント ちょうだい。", "She works at a zoo!", "どうぶつえんで はたらいているよ！"],
      ["Is it a teacher?", "せんせい かな？", "Not a teacher! Here's a hint. She works at a zoo!", "せんせいじゃ ないよ！ ヒント。どうぶつえんで はたらいているよ！"],
    ]),
    T("She can feed the animals. What's her job?", "どうぶつに えさを あげるよ。なんの しごと？", [
      ["She is a zookeeper!", "しいくいんさんだ！", "That's right! One point!", "あたり！ 1てん！"],
      ["Hint, please.", "ヒント ちょうだい。", "She takes care of pandas! She's a zookeeper!", "パンダの おせわを するよ！ しいくいんさんだよ！"],
    ]),
    T("Next one! He works at a police station. What's his job?", "つぎ！ けいさつしょで はたらいているよ。なんの しごと？", [
      ["He is a police officer!", "けいさつかんだ！", "That's right! Two points!", "あたり！ 2てん！"],
      ["Hint, please.", "ヒント ちょうだい。", "His car goes woo, woo! He's a police officer!", "かれの くるまは ウー ウー！ けいさつかんだよ！"],
    ]),
    T("Your turn! Give me a quiz!", "きみの ばん！ クイズを だして！", [
      ["Who is this? She works at a school.", "これは だれ？ がっこうで はたらいているよ。", "I know! She is a teacher!", "わかった！ せんせいだ！"],
      ["Who is this? He works at a hospital.", "これは だれ？ びょういんで はたらいているよ。", "I know! He is a doctor!", "わかった！ おいしゃさんだ！"],
    ]),
  ], ["You're a quiz star!", "クイズの スターだね！"]),

  L(205, "haru", [
    T("Let's play interview! I'm a vet today. Ask me!", "インタビューごっこを しよう！ きょう ぼくは じゅういさん。きいてみて！", [
      ["What do you do?", "なんの おしごとを してるの？", "I'm a vet. I help sick animals.", "じゅういだよ。びょうきの どうぶつを たすけるんだ。"],
      ["Hello! What do you do?", "こんにちは！ なんの おしごとを してるの？", "Hello! I'm a vet!", "こんにちは！ じゅういだよ！"],
    ]),
    T("Ask me one more!", "もう ひとつ きいて！", [
      ["Where do you work?", "どこで はたらいてるの？", "I work at an animal hospital!", "どうぶつびょういんで はたらいているよ！"],
      ["Do you like animals?", "どうぶつは すき？", "Yes, I do! I love dogs and cats!", "うん、すき！ いぬも ねこも だいすき！"],
    ]),
    T("Next, let's write about Ms. Emma! What's her job?", "つぎは エマせんせいの ことを かこう！ なんの しごと？", [
      ["She is a teacher.", "せんせいだよ。", "Yes! I'll write it down.", "そう！ かいて おくね。"],
      ["She is our teacher!", "わたしたちの せんせいだよ！", "Yes! Our kind teacher!", "そう！ やさしい せんせい！"],
    ]),
    T("Where does she work?", "どこで はたらいてる？", [
      ["She works at a school.", "がっこうで はたらいているよ。", "Right! Our school!", "そのとおり！ ぼくたちの がっこう！"],
      ["At our school by the sea!", "うみの そばの わたしたちの がっこう！", "Yes! I'll write that down!", "そう！ かいて おくね！"],
    ]),
    T("My turn to ask! What do you do?", "こんどは ぼくが きくね！ なんの おしごとを してるの？", [
      ["I'm a student.", "しょうがくせいだよ。", "Me too! Ha ha!", "ぼくも！ あはは！"],
      ["I'm a student. I love my school!", "しょうがくせいだよ。がっこうが だいすき！", "Me too! Great answer!", "ぼくも！ いい こたえ！"],
    ]),
  ], ["Our newspaper is going to be great!", "すてきな しんぶんに なりそう！"]),

  L(206, "riko", [
    T("Let's make our speeches! First, say your name!", "スピーチを つくろう！ まず なまえを いって！", [
      ["Hello! My name is 〇〇.", "こんにちは！ なまえは 〇〇 です。", "Great start!", "いい はじまり！"],
      ["My name is 〇〇.", "なまえは 〇〇 です。", "Nice and loud!", "おおきな こえ！ いいね！"],
    ]),
    T("Next, your birthday!", "つぎは たんじょうび！", [
      ["My birthday is April 1st.", "たんじょうびは 4がつ ついたち。", "April 1st! A spring birthday!", "4がつ ついたち！ はるの たんじょうびだね！"],
      ["My birthday is 〇〇.", "たんじょうびは 〇〇 です。", "Good! Put it in your speech!", "いいね！ スピーチに いれよう！"],
    ]),
    T("What can you do?", "なにが できる？", [
      ["I can swim.", "およげるよ。", "Cool! Put that in!", "すごい！ それを いれよう！"],
      ["I can play the piano.", "ピアノが ひけるよ。", "Me too! Nice!", "わたしも！ いいね！"],
      ["I can 〇〇.", "〇〇 が できるよ。", "Wow, great!", "わあ、すごい！"],
    ]),
    T("What do you like?", "なにが すき？", [
      ["I like soccer.", "サッカーが すき。", "Soccer is fun!", "サッカー、たのしいね！"],
      ["I like cats.", "ねこが すき。", "Cats are cute!", "ねこ、かわいいね！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, nice!", "いいね！"],
    ]),
    T("How do we end the speech?", "スピーチの おわりは なんて いう？", [
      ["Thank you for listening!", "きいてくれて ありがとう！", "Perfect! Great speech!", "かんぺき！ すてきな スピーチ！"],
      ["Thank you, everyone!", "みんな、ありがとう！", "Nice! Clap, clap!", "いいね！ パチ パチ！"],
    ]),
  ], ["Your speech is ready!", "スピーチの じゅんび、できたね！"]),

  L(207, "kiko", [
    T("Look at the sea! Let's talk about school. What's your favorite subject?", "うみを みて！ がっこうの はなしを しよう。いちばん すきな きょうかは？", [
      ["My favorite subject is math.", "いちばん すきな きょうかは さんすう。", "Math! Numbers are fun!", "さんすう！ かずって たのしいね！"],
      ["My favorite subject is music.", "いちばん すきな きょうかは おんがく。", "Music! La, la, la!", "おんがく！ ラ ラ ラ！"],
      ["My favorite subject is 〇〇.", "いちばん すきな きょうかは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("When do you have it?", "それは なんようびに ある？", [
      ["I have it on Monday.", "げつようびに あるよ。", "Monday! Nice!", "げつようび！ いいね！"],
      ["I have it on Tuesday and Thursday.", "かようびと もくようびに あるよ。", "Two days! Lucky you!", "2かいも！ いいなあ！"],
      ["I have it on 〇〇.", "〇〇 に あるよ。", "Oh, I see!", "そうなんだ！"],
    ]),
    T("What are you good at?", "きみは なにが とくい？", [
      ["I'm good at reading.", "よむのが とくい。", "Cool! Books are fun!", "すごい！ ほんって たのしいよね！"],
      ["I'm good at running.", "はしるのが とくい。", "Wow! Zoom, zoom!", "わあ！ ビューン ビューン！"],
      ["I'm good at 〇〇.", "〇〇 が とくい。", "Wow, great!", "わあ、すごい！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What's your favorite subject?", "いちばん すきな きょうかは？", "My favorite subject is art! I have art on Tuesday.", "いちばん すきなのは ずこう！ かようびに あるよ。"],
      ["What are you good at?", "なにが とくい？", "I'm good at drawing!", "えを かくのが とくい！"],
    ]),
    T("Look! Dolphins! Can you see them?", "みて！ イルカ！ みえる？", [
      ["Yes, I can! So cute!", "うん、みえる！ かわいい！", "They're jumping! Splash!", "ジャンプしてる！ ザブーン！"],
      ["Yes! They're jumping!", "うん！ ジャンプしてる！", "Wow! One, two, three dolphins!", "わあ！ 1、2、3びき！"],
    ]),
  ], ["What a fun ferry ride!", "たのしい フェリーだったね！"]),

  L(208, "birimo", [
    T("Quiz time! Look at my picture. Ask me!", "クイズの じかん！ ぼくの しゃしんを みて。きいてみて！", [
      ["Who is this?", "これは だれ？", "She is a teacher. She is good at cooking!", "せんせいだよ。りょうりが とくい！"],
      ["Who is this? Hint, please!", "これは だれ？ ヒントを ちょうだい！", "OK! She is a teacher!", "いいよ！ せんせいだよ！"],
    ]),
    T("Her birthday is October 10th. Guess!", "かのじょの たんじょうびは 10がつ とおか。あててね！", [
      ["It's Ms. Emma!", "エマせんせいだ！", "That's right!", "あたり！"],
      ["Is it Ms. Emma?", "エマせんせい かな？", "Yes! It's Ms. Emma!", "そう！ エマせんせいだよ！"],
    ]),
    T("Your turn! Give me a quiz!", "きみの ばん！ クイズを だして！", [
      ["Who is this? He can run fast.", "これは だれ？ はやく はしれるよ。", "I know! It's Haru!", "わかった！ ハルだ！"],
      ["Who is this? She can play the piano.", "これは だれ？ ピアノが ひけるよ。", "Easy! It's Riko!", "かんたん！ リコだ！"],
    ]),
    T("My turn! He is big and gray. He has a long nose. Who is this?", "ぼくの ばん！ おおきくて はいいろ。はなが ながいよ。これは だれ？", [
      ["It's an elephant!", "ぞうだ！", "That's right!", "あたり！"],
      ["It's a rhino!", "サイだ！", "Good try! Look at the long nose!", "おしい！ ながい はなを みて！"],
    ]),
    T("One more from you!", "もう ひとつ だして！", [
      ["Who is this? She is small. She can hop.", "これは だれ？ ちいさくて、ぴょんと とぶよ。", "A rabbit! Hop, hop!", "うさぎ！ ぴょん ぴょん！"],
      ["Who is this? He is green. He can jump.", "これは だれ？ みどりで、ジャンプ できるよ。", "A frog! Ribbit!", "カエル！ ケロケロ！"],
    ]),
  ], ["What a fun quiz show!", "たのしい クイズショーだったね！"]),

  L(209, "haru", [
    T("The show is soon! I'm so nervous!", "もうすぐ はっぴょうかい！ すごく どきどきする！", [
      ["You can do it!", "きみなら できる！", "Thank you! I feel better!", "ありがとう！ げんきが でた！"],
      ["Let's practice together!", "いっしょに れんしゅうしよう！", "Good idea!", "いい かんがえ！"],
    ]),
    T("OK! You go first. Say your name!", "よし！ きみから どうぞ。なまえを いって！", [
      ["Hello, everyone! My name is 〇〇.", "みなさん、こんにちは！ なまえは 〇〇 です。", "Great voice!", "いい こえ！"],
      ["My name is 〇〇.", "なまえは 〇〇 です。", "Nice and loud!", "おおきな こえ！ いいね！"],
    ]),
    T("What can you do? Say it big!", "なにが できる？ おおきな こえで！", [
      ["I can swim!", "およげるよ！", "Super!", "すごい！"],
      ["I can dance!", "ダンスが できるよ！", "Cool! Show us later!", "かっこいい！ あとで みせてね！"],
      ["I can 〇〇!", "〇〇 が できるよ！", "Wow, great!", "わあ、すごい！"],
    ]),
    T("Now my turn. Hello, everyone! I'm... Oh no! I forgot!", "こんどは ぼくの ばん。みなさん、こんにちは！ ぼくは… あっ！ わすれちゃった！", [
      ["You can do it, Haru!", "ハル、きみなら できる！", "Thanks! I'm Haru! I can run fast!", "ありがとう！ ぼくは ハル！ はやく はしれるよ！"],
      ["Let's practice one more time.", "もう いっかい れんしゅうしよう。", "OK! Hello! I'm Haru!", "うん！ こんにちは！ ぼくは ハル！"],
    ]),
    T("We did it! Are you ready for the show?", "できたね！ はっぴょうかいの じゅんび、いい？", [
      ["Yes, I am! Let's go!", "うん！ いこう！", "Here we go!", "しゅっぱつ！"],
      ["Yes! I'm ready!", "うん！ じゅんび OK！", "Me too!", "ぼくも！"],
      ["I'm a little nervous.", "ちょっと どきどきする。", "That's OK! You can do it!", "だいじょうぶ！ きみなら できる！"],
    ]),
  ], ["We can do it together!", "いっしょなら できるね！"]),

  L(210, "riko", [
    T("It's showtime! Tell us your name!", "はっぴょうの じかん！ なまえを おしえて！", [
      ["Hello! My name is 〇〇.", "こんにちは！ なまえは 〇〇 です。", "Welcome to the stage!", "ステージへ ようこそ！"],
      ["My name is 〇〇.", "なまえは 〇〇 です。", "Great voice!", "いい こえ！"],
    ]),
    T("How do you spell it?", "どう つづるの？", [
      ["Sure! 〇〇.", "いいよ！ 〇〇（1もじずつ）。", "Thank you! Nice and clear!", "ありがとう！ はっきり いえたね！"],
      ["OK! 〇〇.", "うん！ 〇〇（1もじずつ）。", "Got it!", "わかった！"],
    ]),
    T("When is your birthday?", "たんじょうびは いつ？", [
      ["My birthday is July 3rd.", "たんじょうびは 7がつ みっか。", "A summer birthday! Nice!", "なつの たんじょうび！ いいね！"],
      ["My birthday is 〇〇.", "たんじょうびは 〇〇。", "Thank you!", "ありがとう！"],
    ]),
    T("What's your favorite subject?", "いちばん すきな きょうかは？", [
      ["My favorite subject is science.", "いちばん すきな きょうかは りか。", "Science is so cool!", "りか、かっこいいね！"],
      ["My favorite subject is music.", "いちばん すきな きょうかは おんがく。", "Me too! I love music!", "わたしも！ おんがく だいすき！"],
      ["My favorite subject is 〇〇.", "いちばん すきな きょうかは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("Now introduce someone!", "こんどは だれかを しょうかいして！", [
      ["This is my brother. He can swim fast.", "こちらは おとうと。はやく およげるよ。", "Wow! Like a fish!", "わあ！ さかなみたい！"],
      ["This is my sister. She can sing well.", "こちらは おねえちゃん。うたが じょうずだよ。", "Wow! Clap, clap!", "わあ！ パチ パチ！"],
    ]),
  ], ["What a wonderful show! Thank you!", "すばらしい はっぴょう！ ありがとう！"]),
];
