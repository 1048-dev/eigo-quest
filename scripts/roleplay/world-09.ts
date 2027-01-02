/**
 * run20 A: ワールド9（L241〜270・そらのたいりく）の ロールプレイ台本。
 * 小2（4〜6 ターン）。相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（L1〜400）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_09: LessonRolePlay[] = [
  L(241, "haru", [
    T("Hi! I'm Haru. Let's make our cards! What are you good at?", "やあ！ ぼくは ハル。カードを つくろう！ きみは なにが とくい？", [
      ["I'm good at drawing.", "えを かくのが とくいだよ。", "Cool! Draw a star on your card!", "すごい！ カードに ほしを かいて！"],
      ["I'm good at running.", "はしるのが とくいだよ。", "Me too! We can race later!", "ぼくも！ あとで きょうそうしよう！"],
      ["I'm good at 〇〇.", "〇〇 が とくいだよ。", "Wow, great! Write it on your card!", "わあ、すごい！ カードに かいてね！"],
    ]),
    T("Good! Now you ask me!", "いいね！ こんどは きみが きいてみて！", [
      ["What are you good at, Haru?", "ハルは なにが とくい？", "I'm good at running! I'm very fast!", "はしるのが とくい！ すごく はやいよ！"],
      ["What are you good at?", "なにが とくい？", "I'm good at running! Zoom, zoom!", "はしるのが とくい！ ビューン ビューン！"],
    ]),
    T("I'm good at soccer, too. Are you good at soccer?", "サッカーも とくいなんだ。きみは サッカー とくい？", [
      ["Yes! I'm good at soccer, too.", "うん！ わたしも サッカーが とくいだよ。", "Great! Let's play after school!", "やったね！ ほうかごに あそぼう！"],
      ["No, but I'm good at swimming.", "ううん。でも およぐのが とくいだよ。", "Swimming is cool! Splash!", "およぐの、かっこいい！ ザブーン！"],
    ]),
    T("Now draw on your card. What will you draw?", "カードに えを かいてね。なにを かく？", [
      ["A big star!", "おおきな ほし！", "Nice! Make it shiny!", "いいね！ キラキラに してね！"],
      ["I'm good at drawing. I'll draw a rainbow!", "えが とくいだよ。にじを かくね！", "A rainbow! So pretty!", "にじ！ きれい！"],
    ]),
    T("Your card looks great! What else are you good at?", "すてきな カード！ ほかに なにが とくい？", [
      ["I'm good at singing, too.", "うたも とくいだよ。", "Sing for me later!", "あとで うたってね！"],
      ["I'm good at cooking.", "りょうりが とくいだよ。", "Wow! You're a chef!", "わあ！ シェフだね！"],
      ["I'm good at 〇〇, too.", "〇〇 も とくいだよ。", "You're good at so many things!", "とくいな こと、いっぱいだね！"],
    ]),
  ], ["Your This Is Me card is awesome!", "きみの「これが わたし」カード、すごく いいね！"]),

  L(242, "riko", [
    T("Welcome to the sky garden! My favorite food is curry. What's your favorite food?", "そらの にわへ ようこそ！ わたしの いちばん すきな たべものは カレー。きみの いちばん すきな たべものは？", [
      ["My favorite food is sushi.", "いちばん すきな たべものは すし。", "Sushi! Yum!", "すし！ おいしいよね！"],
      ["My favorite food is curry, too!", "わたしも カレーが いちばん すき！", "Curry friends! High five!", "カレー なかま！ ハイタッチ！"],
      ["My favorite food is 〇〇.", "いちばん すきな たべものは 〇〇。", "Sounds yummy!", "おいしそう！"],
    ]),
    T("Look at the green grass! What's your favorite color?", "みどりの くさを みて！ いちばん すきな いろは？", [
      ["My favorite color is green.", "いちばん すきな いろは みどり。", "Like the grass!", "くさと おなじだね！"],
      ["My favorite color is blue. Like the sky!", "いちばん すきな いろは あお。そらみたいに！", "The sky is so blue here!", "ここの そらは とても あおいね！"],
      ["My favorite color is 〇〇.", "いちばん すきな いろは 〇〇。", "Nice color!", "いい いろ！"],
    ]),
    T("What's your favorite sport?", "いちばん すきな スポーツは？", [
      ["My favorite sport is soccer.", "いちばん すきな スポーツは サッカー。", "Soccer is fun! I like it, too!", "サッカー、たのしいよね！ わたしも すき！"],
      ["My favorite sport is swimming.", "いちばん すきな スポーツは すいえい。", "Swimming! Cool!", "すいえい！ かっこいい！"],
      ["My favorite sport is 〇〇.", "いちばん すきな スポーツは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("OK, now you ask me!", "じゃあ、こんどは きみが きいてみて！", [
      ["What's your favorite animal?", "いちばん すきな どうぶつは？", "My favorite animal is the panda! So cute!", "いちばん すきな どうぶつは パンダ！ かわいい！"],
      ["What's your favorite fruit?", "いちばん すきな くだものは？", "My favorite fruit is strawberries!", "いちばん すきな くだものは いちご！"],
    ]),
    T("Look, the stars are coming out! What's your favorite season?", "みて、ほしが でてきた！ いちばん すきな きせつは？", [
      ["My favorite season is summer.", "いちばん すきな きせつは なつ。", "Summer! Hot and fun!", "なつ！ あつくて たのしいね！"],
      ["My favorite season is winter. I like snow!", "いちばん すきな きせつは ふゆ。ゆきが すき！", "Snow is fun!", "ゆき、たのしいよね！"],
      ["My favorite season is 〇〇.", "いちばん すきな きせつは 〇〇。", "Great season!", "いい きせつだね！"],
    ]),
  ], ["I like your favorite things!", "きみの おきにいり、すてきだね！"]),

  L(243, "kiko", [
    T("Hi! I'm Kiko. Please call me Kiki. What can I call you?", "こんにちは！ わたしは キコ。キキって よんでね。きみは なんて よべば いい？", [
      ["Hi, Kiki! Please call me 〇〇.", "こんにちは、キキ！ 〇〇 って よんでね。", "OK! Nice to meet you!", "うん！ よろしくね！"],
      ["Please call me 〇〇.", "〇〇 って よんでね。", "Got it! Nice to meet you!", "わかった！ よろしくね！"],
    ]),
    T("My birthday is December 8th. When is your birthday?", "わたしの たんじょうびは 12がつ ようか。きみの たんじょうびは いつ？", [
      ["My birthday is May 5th.", "たんじょうびは 5がつ いつか。", "Children's Day! Nice!", "こどもの ひ！ いいね！"],
      ["My birthday is in winter.", "たんじょうびは ふゆだよ。", "A winter birthday! Cool!", "ふゆの たんじょうび！ すてき！"],
      ["It's a secret!", "ひみつ！", "OK! That's fine!", "うん！ だいじょうぶ！"],
    ]),
    T("I'm from Japan. Are you from Japan, too?", "わたしは にほん しゅっしん。きみも にほん？", [
      ["Yes! I'm from Japan, too.", "うん！ わたしも にほん しゅっしん。", "Same! Nice!", "おなじだね！ いいね！"],
      ["Yes! I live in Japan.", "うん！ にほんに すんでるよ。", "Me too!", "わたしも！"],
    ]),
    T("Oops! I wrote your nickname wrong! What can I call you again?", "あっ！ ニックネームを まちがえて かいちゃった！ もう いちど おしえて？", [
      ["That's OK! Please call me 〇〇.", "だいじょうぶ！ 〇〇 って よんでね。", "Thank you! I'll fix it!", "ありがとう！ なおすね！"],
      ["Please call me 〇〇.", "〇〇 って よんでね。", "Sorry! Here's your new name tag!", "ごめんね！ あたらしい なふだだよ！"],
    ]),
    T("Let's say our nicknames to everyone! You go first!", "みんなに ニックネームを いおう！ きみから どうぞ！", [
      ["Hello! Please call me 〇〇.", "こんにちは！ 〇〇 って よんでね。", "Great voice!", "いい こえ！"],
      ["Hi, everyone! Please call me 〇〇.", "みんな、こんにちは！ 〇〇 って よんでね。", "Nice and loud!", "おおきな こえ！ いいね！"],
    ]),
  ], ["Nice to meet you! Let's be friends!", "よろしくね！ ともだちに なろう！"]),

  L(244, "birimo", [
    T("Welcome to the sky market! My favorite season is spring. What's your favorite season?", "そらの いちばへ ようこそ！ ぼくの いちばん すきな きせつは はる。きみの いちばん すきな きせつは？", [
      ["My favorite season is spring, too!", "わたしも はるが いちばん すき！", "Yay! Spring friends!", "やった！ はる なかま！"],
      ["My favorite season is summer.", "いちばん すきな きせつは なつ。", "Summer! Hot and sunny!", "なつ！ あつくて はれてるね！"],
      ["My favorite season is 〇〇.", "いちばん すきな きせつは 〇〇。", "Great season!", "いい きせつだね！"],
    ]),
    T("Now you ask me! Ask about animals!", "こんどは きみが きいて！ どうぶつの ことを きいて！", [
      ["What's your favorite animal?", "いちばん すきな どうぶつは？", "My favorite animal is the panda! So cute!", "いちばん すきな どうぶつは パンダ！ かわいい！"],
      ["What's your favorite animal, Birimo?", "ビリモの いちばん すきな どうぶつは？", "The panda! Black and white!", "パンダ！ しろと くろ！"],
    ]),
    T("And what's your favorite animal?", "じゃあ、きみの いちばん すきな どうぶつは？", [
      ["My favorite animal is the panda, too!", "わたしも パンダが いちばん すき！", "Me too! Panda friends!", "ぼくも！ パンダ なかま！"],
      ["My favorite animal is the dog.", "いちばん すきな どうぶつは いぬ。", "Dogs are so friendly!", "いぬって やさしいよね！"],
      ["My favorite animal is 〇〇.", "いちばん すきな どうぶつは 〇〇。", "Great choice!", "いいね！"],
    ]),
    T("Next quiz! What's your favorite fruit?", "つぎの クイズ！ いちばん すきな くだものは？", [
      ["My favorite fruit is apples.", "いちばん すきな くだものは りんご。", "Apples! Crunch, crunch!", "りんご！ シャリ シャリ！"],
      ["My favorite fruit is bananas.", "いちばん すきな くだものは バナナ。", "Bananas! Yum!", "バナナ！ おいしいよね！"],
      ["My favorite fruit is 〇〇.", "いちばん すきな くだものは 〇〇。", "Sounds yummy!", "おいしそう！"],
    ]),
    T("Ask me one more!", "もう ひとつ きいて！", [
      ["What's your favorite color?", "いちばん すきな いろは？", "My favorite color is sky blue!", "いちばん すきな いろは そらいろ！"],
      ["What's your favorite food?", "いちばん すきな たべものは？", "My favorite food is bread! It's soft and warm!", "いちばん すきな たべものは パン！ ふわふわで あったかい！"],
    ]),
  ], ["That was a fun quiz!", "たのしい クイズだったね！"]),

  L(245, "haru", [
    T("Hi! I'm Haru. Let's trade cards! What can I call you?", "やあ！ ぼくは ハル。カードを こうかんしよう！ なんて よべば いい？", [
      ["Hi, Haru! Please call me 〇〇.", "こんにちは、ハル！ 〇〇 って よんでね。", "OK! Nice to meet you!", "うん！ よろしくね！"],
      ["Please call me 〇〇.", "〇〇 って よんでね。", "Got it! Nice to meet you!", "わかった！ よろしくね！"],
    ]),
    T("What are you good at?", "なにが とくい？", [
      ["I'm good at swimming.", "およぐのが とくいだよ。", "Cool! You're like a fish!", "すごい！ さかなみたい！"],
      ["I'm good at drawing.", "えを かくのが とくいだよ。", "Your card looks great!", "きみの カード、すてき！"],
      ["I'm good at 〇〇.", "〇〇 が とくいだよ。", "Wow, great!", "わあ、すごい！"],
    ]),
    T("Look! I drew a shoe on my card. Why? Guess!", "みて！ カードに くつを かいたよ。なんでだと おもう？ あててね！", [
      ["Because you're good at running!", "はしるのが とくいだから！", "That's right! I'm very fast!", "あたり！ ぼく、すごく はやいんだ！"],
      ["Because you like shoes?", "くつが すきだから？", "Ha ha! Good guess! I'm good at running!", "あはは！ おしい！ はしるのが とくいなんだ！"],
    ]),
    T("My favorite food is ramen. What's your favorite food?", "ぼくの すきな たべものは ラーメン。きみの いちばん すきな たべものは？", [
      ["My favorite food is pizza.", "いちばん すきな たべものは ピザ。", "Pizza! Yum!", "ピザ！ おいしいよね！"],
      ["My favorite food is ramen, too!", "わたしも ラーメンが いちばん すき！", "Ramen friends! Slurp!", "ラーメン なかま！ ズルズル！"],
      ["My favorite food is 〇〇.", "いちばん すきな たべものは 〇〇。", "Sounds yummy!", "おいしそう！"],
    ]),
    T("This is my card! Can I have yours?", "これが ぼくの カード！ きみのを もらっても いい？", [
      ["Sure! Here you are.", "いいよ！ はい、どうぞ。", "Thank you! I love it!", "ありがとう！ すてき！"],
      ["Here is my card.", "これが わたしの カードだよ。", "Thanks! Wow, nice drawing!", "ありがとう！ わあ、じょうずな え！"],
    ]),
    T("Read your card to me!", "きみの カードを よんで きかせて！", [
      ["Please call me 〇〇. I'm good at swimming.", "〇〇 って よんでね。およぐのが とくいだよ。", "What a great card!", "すてきな カードだね！"],
      ["I'm good at drawing. My favorite color is green.", "えを かくのが とくい。いちばん すきな いろは みどり。", "Green! Like the grass!", "みどり！ くさみたい！"],
    ]),
  ], ["Thanks for the card! Let's be friends!", "カード、ありがとう！ ともだちに なろう！"]),

  L(246, "birimo", [
    T("Good morning! I get up at five. I like the morning sky! What time do you get up?", "おはよう！ ぼくは 5じに おきるよ。あさの そらが すき！ きみは なんじに おきる？", [
      ["I get up at six thirty.", "6じ30ぷんに おきるよ。", "Nice and early!", "はやおきだね！"],
      ["I get up at seven.", "7じに おきるよ。", "Seven! Just right!", "7じ！ ちょうど いいね！"],
    ]),
    T("Five is very early! Are you sleepy in the morning?", "5じは すごく はやいよね！ きみは あさ ねむい？", [
      ["Yes! I'm always sleepy.", "うん！ いつも ねむい。", "Oh no! Let's stretch and wake up!", "あらら！ のびを して めを さまそう！"],
      ["No! I'm happy in the morning.", "ううん！ あさは げんき！", "Great! Morning is fun!", "いいね！ あさは たのしいよね！"],
    ]),
    T("What time do you get up on Sunday?", "にちようびは なんじに おきる？", [
      ["I get up at eight on Sunday.", "にちようびは 8じに おきるよ。", "Sleepy Sunday!", "のんびり にちようびだね！"],
      ["I get up at nine. I love Sunday!", "9じに おきるよ。にちようび だいすき！", "Nine! Lucky you!", "9じ！ いいなあ！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What time do you go to bed?", "なんじに ねるの？", "I go to bed at eight. I'm an early bird!", "8じに ねるよ。はやねなんだ！"],
      ["What time do you eat breakfast?", "なんじに あさごはんを たべるの？", "I eat breakfast at six! Yum!", "6じに あさごはんを たべるよ！ おいしい！"],
    ]),
    T("Kiko gets up at seven. Do you get up before seven?", "キコは 7じに おきるよ。きみは 7じより まえに おきる？", [
      ["Yes! I get up at six thirty.", "うん！ 6じ30ぷんに おきるよ。", "Wow! An early bird, too!", "わあ！ きみも はやおきだね！"],
      ["No. I get up at seven thirty.", "ううん。7じ30ぷんに おきるよ。", "Oh, I see! A little later!", "そうなんだ！ ちょっと おそいね！"],
    ]),
  ], ["See you in the morning sky!", "あさの そらで あおうね！"]),

  L(247, "kiko", [
    T("I usually walk to school. How do you go to school?", "わたしは たいてい あるいて がっこうへ いくよ。きみは どうやって いく？", [
      ["I usually walk to school, too.", "わたしも たいてい あるいて いくよ。", "Walking is fun!", "あるくの、たのしいよね！"],
      ["I usually go by bus.", "たいてい バスで いくよ。", "The bus is fast!", "バスは はやいね！"],
      ["I usually ride my bike.", "たいてい じてんしゃで いくよ。", "Cool! Be careful!", "かっこいい！ きを つけてね！"],
    ]),
    T("I go with my brother. Who do you go to school with?", "わたしは おにいちゃんと いくよ。きみは だれと いく？", [
      ["I usually go with my friends.", "たいてい ともだちと いくよ。", "That sounds fun!", "たのしそう！"],
      ["I usually go with my sister.", "たいてい おねえちゃんと いくよ。", "Just like me!", "わたしと にてるね！"],
      ["I usually go with 〇〇.", "たいてい 〇〇 と いくよ。", "Oh, nice!", "いいね！"],
    ]),
    T("What do you usually eat for breakfast?", "あさごはんは たいてい なにを たべる？", [
      ["I usually eat rice for breakfast.", "あさごはんは たいてい ごはん。", "Rice gives you power!", "ごはんで げんき もりもり！"],
      ["I usually eat bread and eggs.", "たいてい パンと たまご。", "Yum! Me too!", "おいしいよね！ わたしも！"],
      ["I usually eat 〇〇.", "たいてい 〇〇 を たべるよ。", "Sounds yummy!", "おいしそう！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["How do you go to school?", "どうやって がっこうへ いくの？", "I usually walk. On rainy days, I take the bus.", "たいてい あるくよ。あめの ひは バス。"],
      ["What do you usually eat for breakfast?", "あさごはんは たいてい なにを たべるの？", "I usually eat toast and milk!", "たいてい トーストと ぎゅうにゅう！"],
    ]),
    T("What time do you usually leave the house?", "たいてい なんじに いえを でる？", [
      ["I usually leave at seven thirty.", "たいてい 7じ30ぷんに でるよ。", "Same as me!", "わたしと おなじ！"],
      ["I usually leave at eight.", "たいてい 8じに でるよ。", "Don't be late!", "おくれないでね！"],
    ]),
  ], ["See you on the sky road!", "そらの みちで あおうね！"]),

  L(248, "birimo", [
    T("Let's make a school day video! I always eat lunch with my friends. What do you do at lunchtime?", "がっこうの 1にちの ビデオを つくろう！ ぼくは いつも ともだちと おひるを たべるよ。きみは おひるの じかんに なにを する？", [
      ["I always eat lunch with my friends, too.", "わたしも いつも ともだちと おひるを たべるよ。", "Lunch with friends is the best!", "ともだちと たべる おひるは さいこう！"],
      ["I always eat lunch in my classroom.", "いつも きょうしつで おひるを たべるよ。", "Nice! I'll record it!", "いいね！ とるね！"],
      ["I sometimes play outside after lunch.", "おひるの あと ときどき そとで あそぶよ。", "Outside is fun!", "そとは たのしいね！"],
    ]),
    T("Do you go to the library?", "としょしつへ いく？", [
      ["Yes! I sometimes read books there.", "うん！ ときどき そこで ほんを よむよ。", "Books are great!", "ほんって いいよね！"],
      ["Yes, I always go on Fridays.", "うん、きんようびは いつも いくよ。", "Every Friday! Cool!", "まいしゅう きんようび！ すごい！"],
    ]),
    T("Do you ever forget your homework?", "しゅくだいを わすれる ことは ある？", [
      ["No! I never forget my homework.", "ううん！ しゅくだいは ぜったい わすれないよ。", "Wow! You're great!", "わあ！ すごいね！"],
      ["I sometimes forget it. Oops!", "ときどき わすれちゃう。あっ！", "Ha ha! Me too! I sometimes forget it!", "あはは！ ぼくも！ ときどき わすれちゃう！"],
    ]),
    T("Now you ask me! Ask about my school day!", "こんどは きみが きいて！ ぼくの がっこうの 1にちの ことを きいて！", [
      ["What do you do after lunch?", "おひるの あとは なにを するの？", "I sometimes take a nap on a cloud!", "ときどき くもの うえで おひるねするよ！"],
      ["Do you always eat lunch with friends?", "いつも ともだちと おひるを たべるの？", "Yes, I always do! We share our snacks!", "うん、いつもだよ！ おやつを わけっこするんだ！"],
    ]),
    T("What do you always do in the morning?", "あさは いつも なにを する？", [
      ["I always say good morning to my teacher.", "いつも せんせいに おはようって いうよ。", "That's so nice!", "とっても すてき！"],
      ["I always brush my teeth.", "いつも はを みがくよ。", "Clean teeth! Shiny!", "きれいな は！ ピカピカ！"],
      ["I always 〇〇.", "いつも 〇〇。", "Oh, I see!", "そうなんだ！"],
    ]),
  ], ["Our school day video is done!", "がっこうの 1にちの ビデオ、できたね！"]),

  L(249, "haru", [
    T("School is over! I usually play soccer after school. What do you do after school?", "がっこう おわり！ ぼくは ほうかご たいてい サッカーを するよ。きみは ほうかご なにを する？", [
      ["I usually practice the piano.", "たいてい ピアノの れんしゅうを するよ。", "Cool! Play for me someday!", "すごい！ いつか ひいてね！"],
      ["I usually go to the park.", "たいてい こうえんに いくよ。", "The park is fun!", "こうえん、たのしいよね！"],
      ["I usually 〇〇.", "たいてい 〇〇。", "Sounds fun!", "たのしそう！"],
    ]),
    T("Do you have any lessons after school?", "ほうかごに ならいごとは ある？", [
      ["Yes! I have swimming lessons.", "うん！ すいえいを ならってるよ。", "Swimming! Cool!", "すいえい！ かっこいい！"],
      ["No. I usually play at home.", "ううん。たいてい いえで あそぶよ。", "Playing at home is fun, too!", "いえで あそぶのも たのしいね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What do you do after school?", "ほうかごは なにを するの？", "I usually play soccer. Then I do my homework.", "たいてい サッカー。そのあと しゅくだいを するよ。"],
      ["What do you do after school, Haru?", "ハルは ほうかご なにを するの？", "I usually play soccer with my friends!", "たいてい ともだちと サッカーを するよ！"],
    ]),
    T("What do you do on rainy days?", "あめの ひは なにを する？", [
      ["I usually read books.", "たいてい ほんを よむよ。", "Reading is nice!", "どくしょ、いいね！"],
      ["I usually play video games.", "たいてい ゲームを するよ。", "Fun! Me too!", "たのしいよね！ ぼくも！"],
      ["I usually watch TV.", "たいてい テレビを みるよ。", "Oh, nice!", "いいね！"],
    ]),
    T("When do you do your homework?", "しゅくだいは いつ する？", [
      ["I usually do it after dinner.", "たいてい ばんごはんの あとに するよ。", "Me too!", "ぼくも！"],
      ["I usually do it before dinner.", "たいてい ばんごはんの まえに するよ。", "Smart! Then you can relax!", "かしこい！ あとで ゆっくり できるね！"],
    ]),
  ], ["See you tomorrow at school!", "また あした がっこうでね！"]),

  L(250, "riko", [
    T("Look at the world map! In Australia, students wear hats at school. What do you do at your school?", "せかいちずを みて！ オーストラリアでは がっこうで ぼうしを かぶるよ。きみの がっこうでは なにを する？", [
      ["In Japan, we clean our classroom.", "にほんでは じぶんたちで きょうしつを そうじするよ。", "Yes! We clean every day!", "そう！ まいにち そうじするね！"],
      ["In Japan, we eat lunch in our classroom.", "にほんでは きょうしつで きゅうしょくを たべるよ。", "Right! Lunch at our desks!", "そう！ じぶんの つくえで たべるね！"],
      ["In Japan, we wear indoor shoes.", "にほんでは うわばきを はくよ。", "Yes! Indoor shoes are comfy!", "そう！ うわばきは らくだね！"],
    ]),
    T("In America, kids eat in a lunchroom. Where do you eat lunch?", "アメリカでは しょくどうで たべるよ。きみは どこで おひるを たべる？", [
      ["We eat lunch in our classroom.", "きょうしつで おひるを たべるよ。", "Fun! With all your friends!", "たのしいね！ みんなと いっしょ！"],
      ["I usually eat in my classroom.", "たいてい きょうしつで たべるよ。", "Me too!", "わたしも！"],
    ]),
    T("What time does school start?", "がっこうは なんじに はじまる？", [
      ["It starts at eight thirty.", "8じ30ぷんに はじまるよ。", "Eight thirty! OK!", "8じ30ぷん！ なるほど！"],
      ["It starts at eight.", "8じに はじまるよ。", "Nice and early!", "はやいね！"],
    ]),
    T("In Australia, school starts around nine. How do you go to school?", "オーストラリアでは 9じごろに はじまるよ。きみは どうやって がっこうへ いく？", [
      ["I usually walk to school.", "たいてい あるいて いくよ。", "Walking is good for you!", "あるくのは からだに いいね！"],
      ["I usually go by bus.", "たいてい バスで いくよ。", "The bus is fun!", "バス、たのしいね！"],
    ]),
    T("Now tell me one more thing about Japan!", "にほんの こと、もう ひとつ おしえて！", [
      ["In Japan, we take off our shoes at school.", "にほんでは がっこうで くつを ぬぐよ。", "That's so interesting!", "おもしろいね！"],
      ["In Japan, we walk to school in groups.", "にほんでは みんなで あつまって がっこうへ いくよ。", "In groups? How fun!", "みんなで？ たのしそう！"],
    ]),
  ], ["Schools are different and fun!", "がっこうって いろいろで おもしろいね！"]),

  L(251, "kiko", [
    T("Look at this big world map! Which country do you want to visit?", "この おおきな せかいちずを みて！ どの くにに いきたい？", [
      ["I want to go to Italy.", "イタリアに いきたい。", "Italy! Yummy pizza!", "イタリア！ おいしい ピザ！"],
      ["I want to go to Egypt.", "エジプトに いきたい。", "Egypt! The pyramids!", "エジプト！ ピラミッド！"],
      ["I want to go to 〇〇.", "〇〇 に いきたい。", "Sounds fun!", "たのしそう！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["Where do you want to go?", "どこへ いきたい？", "I want to go to Australia. I want to see koalas!", "オーストラリアに いきたい。コアラが みたい！"],
      ["Which country do you want to visit?", "どの くにに いきたい？", "Australia! I want to see koalas!", "オーストラリア！ コアラが みたいの！"],
    ]),
    T("Koalas are so cute! Do you like koalas?", "コアラって かわいいよね！ コアラは すき？", [
      ["Yes! I want to go to Australia, too!", "うん！ わたしも オーストラリアに いきたい！", "Let's go together someday!", "いつか いっしょに いこう！"],
      ["Yes, but I want to go to Egypt.", "うん、でも エジプトに いきたいな。", "Egypt is cool, too!", "エジプトも すてきだね！"],
    ]),
    T("Name one more country! Which one?", "もう ひとつ くにを いって！ どこ？", [
      ["I want to go to Canada, too.", "カナダにも いきたい。", "Canada! Big mountains!", "カナダ！ おおきな やま！"],
      ["I want to go to China. I like pandas.", "ちゅうごくに いきたい。パンダが すき。", "Pandas! So cute!", "パンダ！ かわいい！"],
      ["I want to go to 〇〇, too.", "〇〇 にも いきたい。", "Nice choice!", "いいね！"],
    ]),
    T("Let's play airport! I'm the clerk. Which country, please?", "くうこうごっこを しよう！ わたしは かかりの ひと。どの くにへ？", [
      ["One ticket to Italy, please!", "イタリアまで 1まい ください！", "Here's your ticket!", "はい、チケットです！"],
      ["Two tickets to Egypt, please!", "エジプトまで 2まい ください！", "Two tickets! Here you are!", "2まいね！ はい、どうぞ！"],
    ]),
  ], ["Have a nice trip!", "いい たびを！"]),

  L(252, "kiko", [
    T("Let's talk about dream trips! I want to see colorful birds in Australia. What do you want to see?", "ゆめの たびの はなしを しよう！ わたしは オーストラリアで カラフルな とりが みたい。きみは なにが みたい？", [
      ["I want to see the pyramids.", "ピラミッドが みたい。", "Wow! They're so big!", "わあ！ すごく おおきいよね！"],
      ["I want to see big castles.", "おおきな おしろが みたい。", "Castles! Like a story!", "おしろ！ おはなしみたい！"],
      ["I want to see 〇〇.", "〇〇 が みたい。", "Sounds fun!", "たのしそう！"],
    ]),
    T("Haru wants to go to Egypt. Why? Guess!", "ハルは エジプトに いきたいんだって。なんでだと おもう？ あててね！", [
      ["Because he wants to see the pyramids!", "ピラミッドが みたいから！", "That's right!", "あたり！"],
      ["I know! He wants to ride a camel!", "わかった！ ラクダに のりたいんだ！", "Good guess! He wants to see the pyramids, too!", "いい こたえ！ ピラミッドも みたいんだって！"],
    ]),
    T("What do you want to eat there?", "そこで なにを たべたい？", [
      ["I want to eat pizza in Italy.", "イタリアで ピザが たべたい。", "Pizza in Italy! Yum!", "イタリアで ピザ！ おいしそう！"],
      ["I want to eat pasta in Italy.", "イタリアで パスタが たべたい。", "Pasta! I love pasta!", "パスタ！ わたしも だいすき！"],
      ["I want to eat 〇〇.", "〇〇 が たべたい。", "Sounds yummy!", "おいしそう！"],
    ]),
    T("Now you ask me! Ask about food!", "こんどは きみが きいて！ たべものの ことを きいて！", [
      ["What do you want to eat?", "なにを たべたい？", "I want to eat meat pies in Australia!", "オーストラリアで ミートパイが たべたい！"],
      ["What do you want to eat in Australia?", "オーストラリアで なにを たべたい？", "Meat pies! They're hot and yummy!", "ミートパイ！ あつあつで おいしいよ！"],
    ]),
    T("Let's dream big! What else do you want to see?", "ゆめは おおきく！ ほかに なにが みたい？", [
      ["I want to see snow in Canada.", "カナダで ゆきが みたい。", "Snow! Let's make a snowman!", "ゆき！ ゆきだるまを つくろう！"],
      ["I want to see the sea in Okinawa.", "おきなわで うみが みたい。", "The sea is so blue there!", "あそこの うみは とても あおいよ！"],
      ["I want to see 〇〇, too.", "〇〇 も みたい。", "Nice dream!", "すてきな ゆめ！"],
    ]),
  ], ["Our dream trips are so fun!", "ゆめの たび、たのしいね！"]),

  L(253, "haru", [
    T("Let's make travel posters! You can visit old castles in Germany. What's fun in Italy?", "りょこうポスターを つくろう！ ドイツでは ふるい おしろに いけるよ。イタリアでは なにが たのしい？", [
      ["You can eat pizza in Italy.", "イタリアでは ピザが たべられるよ。", "Yes! Let's draw a big pizza!", "そう！ おおきな ピザを かこう！"],
      ["You can see old buildings in Italy.", "イタリアでは ふるい たてものが みられるよ。", "Cool! I'll write that!", "いいね！ それを かくね！"],
    ]),
    T("Now Australia! Tell me about Australia!", "つぎは オーストラリア！ オーストラリアの ことを おしえて！", [
      ["You can see kangaroos in Australia.", "オーストラリアでは カンガルーが みられるよ。", "Hop, hop! Kangaroos!", "ぴょん ぴょん！ カンガルー！"],
      ["You can see koalas in Australia.", "オーストラリアでは コアラが みられるよ。", "Koalas are so cute!", "コアラ、かわいいね！"],
      ["You can swim in the sea in Australia.", "オーストラリアでは うみで およげるよ。", "Splash! Fun!", "ザブーン！ たのしい！"],
    ]),
    T("Cool poster! What should we draw on it?", "いい ポスター！ なにを かこうか？", [
      ["A big kangaroo!", "おおきな カンガルー！", "Yes! I'll draw it!", "いいね！ かくよ！"],
      ["The sun and the sea!", "たいようと うみ！", "Nice! Blue and yellow!", "いいね！ あおと きいろ！"],
    ]),
    T("Now your own poster! Which country is it about?", "こんどは きみの ポスター！ どの くにの ポスター？", [
      ["Egypt! You can see the pyramids in Egypt.", "エジプト！ エジプトでは ピラミッドが みられるよ。", "Great poster!", "すてきな ポスター！"],
      ["Canada! You can see big mountains in Canada.", "カナダ！ カナダでは おおきな やまが みられるよ。", "Wow! I want to go!", "わあ！ いきたい！"],
      ["My poster is about 〇〇.", "わたしの ポスターは 〇〇。", "Sounds great!", "よさそう！"],
    ]),
    T("Ask me about my poster!", "ぼくの ポスターの ことを きいて！", [
      ["What can you do in Germany?", "ドイツでは なにが できるの？", "You can visit old castles in Germany! So cool!", "ドイツでは ふるい おしろに いけるよ！ かっこいい！"],
      ["What's on your poster?", "ポスターには なにが あるの？", "A big castle! It's in Germany!", "おおきな おしろ！ ドイツに あるんだ！"],
    ]),
  ], ["Our posters look awesome!", "ぼくたちの ポスター、すごく いいね！"]),

  L(254, "kiko", [
    T("Quiz time! This country is famous for maple syrup. What is it?", "クイズの じかん！ この くには メープルシロップで ゆうめい。どこでしょう？", [
      ["It's Canada!", "カナダ！", "That's right!", "あたり！"],
      ["It's Canada! It's a beautiful country.", "カナダ！ うつくしい くにだよ。", "Yes! Big mountains and lakes!", "そう！ おおきな やまと みずうみ！"],
      ["It's America!", "アメリカ！", "Good try! It's Canada!", "おしい！ カナダだよ！"],
    ]),
    T("Next! This country is famous for pizza. What is it?", "つぎ！ この くには ピザで ゆうめい。どこでしょう？", [
      ["It's Italy!", "イタリア！", "Correct!", "せいかい！"],
      ["It's Italy! I want to eat pizza there.", "イタリア！ そこで ピザが たべたい。", "Me too! Yum!", "わたしも！ おいしそう！"],
      ["It's France!", "フランス！", "Good try! It's Italy!", "おしい！ イタリアだよ！"],
    ]),
    T("Your turn! Give me a quiz!", "きみの ばん！ クイズを だして！", [
      ["This country is famous for the pyramids.", "この くには ピラミッドで ゆうめい。", "Egypt! Easy!", "エジプト！ かんたん！"],
      ["This country is famous for kangaroos.", "この くには カンガルーで ゆうめい。", "Australia!", "オーストラリア！"],
    ]),
    T("Which country do you want to visit?", "どの くにに いきたい？", [
      ["I want to go to Canada. It's a beautiful country.", "カナダに いきたい。うつくしい くにだよ。", "Yes! It's so pretty!", "そう！ とても きれい！"],
      ["I want to go to Italy. Italy is famous for pizza!", "イタリアに いきたい。イタリアは ピザで ゆうめい！", "Pizza! Yum!", "ピザ！ おいしそう！"],
    ]),
    T("Tell me about your favorite country!", "きみの すきな くにの ことを おしえて！", [
      ["Japan is famous for sushi. It's a beautiful country.", "にほんは すしで ゆうめい。うつくしい くにだよ。", "I love Japan, too!", "わたしも にほんが だいすき！"],
      ["France is famous for bread.", "フランスは パンで ゆうめい。", "Yum! Crunchy bread!", "おいしそう！ パリパリの パン！"],
      ["My favorite country is 〇〇.", "わたしの すきな くには 〇〇。", "Nice choice!", "いいね！"],
    ]),
  ], ["You're a travel quiz star!", "りょこう クイズの スターだね！"]),

  L(255, "kiko", [
    T("Hello! I want to go on a trip. Where can I go?", "こんにちは！ たびに いきたいんです。どこへ いけますか？", [
      ["Let's go to Italy! You can eat pizza there.", "イタリアに いきましょう！ そこでは ピザが たべられます。", "Pizza sounds yummy!", "ピザ、おいしそう！"],
      ["Let's go to Canada! You can see mountains there.", "カナダに いきましょう！ そこでは やまが みられます。", "Mountains! Nice!", "やま！ いいね！"],
      ["How about Egypt? You can see the pyramids there.", "エジプトは どうですか？ そこでは ピラミッドが みられます。", "The pyramids! Wow!", "ピラミッド！ わあ！"],
    ]),
    T("I love animals! Where can I see animals?", "どうぶつが だいすきなの！ どこで どうぶつが みられる？", [
      ["You can see kangaroos in Australia.", "オーストラリアで カンガルーが みられますよ。", "Kangaroos! So fun!", "カンガルー！ たのしそう！"],
      ["Let's go to Kenya! You can see lions there.", "ケニアに いきましょう！ そこでは ライオンが みられます。", "Lions! Big and strong!", "ライオン！ おおきくて つよい！"],
    ]),
    T("I want to see big mountains, too. Any ideas?", "おおきな やまも みたいな。いい ところ ある？", [
      ["How about Canada? You can see beautiful mountains.", "カナダは どうですか？ きれいな やまが みられますよ。", "That sounds fun!", "たのしそう！"],
      ["Let's go to Switzerland! You can ski there.", "スイスに いきましょう！ そこで スキーが できます。", "Skiing! Wow!", "スキー！ わあ！"],
    ]),
    T("Great! How do I get there?", "いいね！ どうやって いくの？", [
      ["You can go by plane.", "ひこうきで いけますよ。", "A plane! Exciting!", "ひこうき！ わくわく！"],
      ["You can take a big ship!", "おおきな ふねで いけますよ！", "A ship! I love the sea!", "ふね！ うみ、だいすき！"],
    ]),
    T("Great! One ticket, please!", "いいね！ チケットを 1まい ください！", [
      ["Here you are. Have a nice trip!", "はい、どうぞ。いい たびを！", "Thank you! I'm so excited!", "ありがとう！ すごく わくわくする！"],
      ["Here's your ticket! Have fun!", "チケットです！ たのしんで きてね！", "Thanks! I can't wait!", "ありがとう！ まちきれない！"],
    ]),
  ], ["Thank you! You're a great travel agent!", "ありがとう！ すてきな りょこうがいしゃの ひとだね！"]),

  L(256, "birimo", [
    T("Welcome back! I went to a summer fair. What did you do in summer?", "おかえり！ ぼくは なつまつりに いったよ。きみは なつに なにを した？", [
      ["I went to the sea.", "うみへ いったよ。", "The sea! So nice!", "うみ！ いいね！"],
      ["I went to my grandma's house.", "おばあちゃんの いえに いったよ。", "Grandma's house! Nice!", "おばあちゃんの いえ！ いいね！"],
      ["I went to 〇〇.", "〇〇 に いったよ。", "Sounds fun!", "たのしそう！"],
    ]),
    T("What did you do there?", "そこで なにを したの？", [
      ["I went swimming.", "およぎに いったよ。", "Splash, splash!", "ザブーン、ザブーン！"],
      ["I ate watermelon.", "すいかを たべたよ。", "Yum! Summer fruit!", "おいしそう！ なつの くだもの！"],
      ["I played with my cousins.", "いとこと あそんだよ。", "How fun!", "たのしそう！"],
    ]),
    T("Next question! Did you go to a summer fair?", "つぎの しつもん！ なつまつりに いった？", [
      ["Yes! I went to a summer fair, too.", "うん！ わたしも なつまつりに いったよ。", "Yay! Fair friends!", "やった！ おまつり なかま！"],
      ["No. I went to the pool.", "ううん。プールに いったよ。", "The pool! Cool!", "プール！ いいね！"],
      ["No, but I went to a fireworks show.", "ううん、でも はなびたいかいに いったよ。", "Boom! Fireworks!", "ドーン！ はなび！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What did you do in summer?", "なつに なにを したの？", "I went to a summer fair! I ate cotton candy!", "なつまつりに いったよ！ わたあめを たべた！"],
      ["What did you eat at the fair?", "おまつりで なにを たべたの？", "Cotton candy! It was so fluffy!", "わたあめ！ ふわふわだった！"],
    ]),
    T("One more! Did you go to the mountains?", "もう ひとつ！ やまに いった？", [
      ["Yes! I went to the mountains with my dad.", "うん！ おとうさんと やまに いったよ。", "The mountains! Fresh air!", "やま！ くうきが おいしいね！"],
      ["No, I didn't. I went to the park.", "ううん、いってない。こうえんに いったよ。", "The park is fun, too!", "こうえんも たのしいね！"],
      ["I went camping in the mountains!", "やまで キャンプしたよ！", "Camping! So fun!", "キャンプ！ たのしそう！"],
    ]),
  ], ["What a fun summer!", "たのしい なつだったね！"]),

  L(257, "haru", [
    T("Look at my photo! I went to the sea. It was fun! What did you do in summer?", "ぼくの しゃしんを みて！ うみへ いったよ。たのしかった！ きみは なつに なにを した？", [
      ["I went to a festival. It was fun!", "おまつりに いったよ。たのしかった！", "Festivals are the best!", "おまつりって さいこう！"],
      ["I went to the mountains. It was hot!", "やまに いったよ。あつかった！", "Hot? Oh no!", "あつかった？ たいへん！"],
      ["I went to 〇〇. It was fun!", "〇〇 に いったよ。たのしかった！", "Sounds fun!", "たのしそう！"],
    ]),
    T("How was the weather?", "てんきは どうだった？", [
      ["It was sunny and hot.", "はれて あつかったよ。", "Summer sun!", "なつの たいよう！"],
      ["It was rainy. But it was fun!", "あめだった。でも たのしかった！", "Rain can be fun, too!", "あめも たのしいよね！"],
    ]),
    T("Did you see fireworks?", "はなびを みた？", [
      ["Yes! The fireworks were beautiful.", "うん！ はなびが きれいだった。", "I love fireworks!", "はなび、だいすき！"],
      ["Yes! It was exciting!", "うん！ わくわくした！", "Boom, boom!", "ドーン、ドーン！"],
      ["No, but I saw a rainbow.", "ううん、でも にじを みたよ。", "A rainbow! Lucky you!", "にじ！ いいなあ！"],
    ]),
    T("Now you ask me about my summer!", "こんどは ぼくの なつやすみの ことを きいて！", [
      ["How was your summer?", "なつやすみは どうだった？", "It was great! I swam in the sea!", "さいこうだった！ うみで およいだよ！"],
      ["What did you do in summer?", "なつに なにを したの？", "I went to the sea! It was fun!", "うみへ いったよ！ たのしかった！"],
    ]),
    T("Look at this photo! A big watermelon! What did you eat in summer?", "この しゃしんを みて！ おおきな すいか！ きみは なつに なにを たべた？", [
      ["I ate shaved ice. It was cold!", "かきごおりを たべたよ。つめたかった！", "Ooh, cold! And yummy!", "わあ、つめたい！ それに おいしいね！"],
      ["I ate watermelon. It was sweet!", "すいかを たべたよ。あまかった！", "Sweet and juicy!", "あまくて みずみずしいね！"],
    ]),
  ], ["You had a great summer!", "すてきな なつやすみだったね！"]),

  L(258, "riko", [
    T("Welcome back! How was your summer?", "おかえり！ なつやすみは どうだった？", [
      ["It was great!", "さいこうだった！", "Great! I'm happy to hear that!", "よかった！ うれしいな！"],
      ["It was fun! I went to the sea.", "たのしかった！ うみへ いったよ。", "The sea! Nice!", "うみ！ いいね！"],
      ["It was hot!", "あつかった！", "So hot! I know!", "すごく あつかったよね！"],
    ]),
    T("Did you go anywhere?", "どこかへ いった？", [
      ["Yes! I went to the zoo.", "うん！ どうぶつえんに いったよ。", "The zoo! Fun!", "どうぶつえん！ たのしいね！"],
      ["No. I stayed home. It was fun!", "ううん。いえに いたよ。たのしかった！", "Home is nice, too!", "おうちも いいよね！"],
      ["Yes! I went to my grandpa's house.", "うん！ おじいちゃんの いえに いったよ。", "Grandpa's house! Nice!", "おじいちゃんの いえ！ いいね！"],
    ]),
    T("How was it?", "どうだった？", [
      ["It was exciting!", "わくわくした！", "Wow!", "わあ！"],
      ["It was so much fun!", "とっても たのしかった！", "I'm glad!", "よかった！"],
      ["It was a little hot.", "ちょっと あつかった。", "Summer is hot!", "なつは あついよね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["How was your summer?", "なつやすみは どうだった？", "It was great! I went to the mountains.", "さいこうだった！ やまに いったよ。"],
      ["Did you go anywhere?", "どこかへ いった？", "Yes! I went to the mountains!", "うん！ やまに いったよ！"],
    ]),
    T("I saw a deer in the mountains! What did you see in summer?", "やまで しかを みたよ！ きみは なつに なにを みた？", [
      ["I saw fireworks. They were beautiful!", "はなびを みたよ。きれいだった！", "Fireworks! So pretty!", "はなび！ きれいだね！"],
      ["I saw a big fish. It was cool!", "おおきな さかなを みたよ。かっこよかった！", "A big fish! Wow!", "おおきな さかな！ わあ！"],
      ["I saw a rainbow!", "にじを みたよ！", "Lucky you!", "いいなあ！"],
    ]),
  ], ["I'm so happy to see you again!", "また あえて すごく うれしい！"]),

  L(259, "kiko", [
    T("I went camping with my family. Where did you go in summer? Who did you go with?", "わたしは かぞくと キャンプに いったよ。きみは なつに どこへ いった？ だれと いった？", [
      ["I went to Okinawa with my family.", "かぞくと おきなわに いったよ。", "Okinawa! Lucky you!", "おきなわ！ いいなあ！"],
      ["I went to the sea with my dad.", "おとうさんと うみへ いったよ。", "The sea with your dad! Nice!", "おとうさんと うみ！ いいね！"],
      ["I went to 〇〇 with my family.", "かぞくと 〇〇 に いったよ。", "Sounds fun!", "たのしそう！"],
    ]),
    T("How did you get there?", "どうやって いったの？", [
      ["I went there by plane.", "ひこうきで いったよ。", "A plane! Exciting!", "ひこうき！ わくわくするね！"],
      ["We went there by car.", "くるまで いったよ。", "A long drive!", "ながい ドライブだね！"],
      ["We went by train!", "でんしゃで いったよ！", "Trains are fun!", "でんしゃ、たのしいよね！"],
    ]),
    T("Did you go anywhere else?", "ほかにも どこかへ いった？", [
      ["Yes! I went to the zoo with my friends.", "うん！ ともだちと どうぶつえんに いったよ。", "The zoo! Fun!", "どうぶつえん！ たのしいね！"],
      ["Yes! I went to the river with my grandpa.", "うん！ おじいちゃんと かわに いったよ。", "The river! So cool!", "かわ！ すずしいね！"],
      ["No, that's all!", "ううん、それだけ！", "That's OK!", "だいじょうぶ！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["Where did you go in summer?", "なつに どこへ いったの？", "I went camping with my family! We saw many stars.", "かぞくと キャンプに いったよ！ ほしが いっぱい みえた。"],
      ["Who did you go with?", "だれと いったの？", "My family! We went camping in the mountains.", "かぞくと！ やまで キャンプしたよ。"],
    ]),
    T("What was your favorite part?", "いちばん よかった ところは？", [
      ["The sea was clear and blue!", "うみが すきとおって あおかった！", "So beautiful!", "とても きれい！"],
      ["I went to the beach with my cousins. It was the best!", "いとこと ビーチに いったよ。さいこうだった！", "Cousins are fun!", "いとこって たのしいよね！"],
    ]),
  ], ["Thanks for the summer stories!", "なつの はなし、ありがとう！"]),

  L(260, "birimo", [
    T("Welcome to the summer talk show! How was your summer vacation?", "なつやすみ トークショーへ ようこそ！ なつやすみは どうだった？", [
      ["It was fun! I went to the sea.", "たのしかった！ うみへ いったよ。", "That's nice!", "いいね！"],
      ["It was great! I went to a summer fair.", "さいこうだった！ なつまつりに いったよ。", "A summer fair! Me too!", "なつまつり！ ぼくも！"],
      ["I went to 〇〇. It was fun!", "〇〇 に いったよ。たのしかった！", "Sounds fun!", "たのしそう！"],
    ]),
    T("Wow! What did you do there?", "わあ！ そこで なにを したの？", [
      ["I went swimming with my brother.", "おにいちゃんと およぎに いったよ。", "Swimming! Splash!", "すいえい！ ザブーン！"],
      ["I ate shaved ice. It was cold!", "かきごおりを たべたよ。つめたかった！", "Cold and sweet!", "つめたくて あまいね！"],
      ["I watched fireworks. They were beautiful!", "はなびを みたよ。きれいだった！", "Boom! So pretty!", "ドーン！ きれい！"],
    ]),
    T("Did you take any photos?", "しゃしんは とった？", [
      ["Yes! Look! This is the sea.", "うん！ みて！ これが うみだよ。", "Wow! So blue!", "わあ！ とても あおい！"],
      ["Yes! This is my family at the fair.", "うん！ これは おまつりで とった かぞくの しゃしんだよ。", "Great photo!", "いい しゃしん！"],
      ["No, but I drew a picture!", "ううん、でも えを かいたよ！", "Show me later!", "あとで みせてね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["How was your summer vacation?", "なつやすみは どうだった？", "It was exciting! I went to a summer fair!", "わくわくした！ なつまつりに いったよ！"],
      ["What did you do in summer?", "なつに なにを したの？", "I went to a summer fair! I ate three hot dogs!", "なつまつりに いったよ！ ホットドッグを 3ぼん たべた！"],
    ]),
    T("What was your best memory?", "いちばんの おもいでは なに？", [
      ["I went to the beach. It was the best!", "ビーチに いったこと。さいこうだった！", "The beach! Lucky you!", "ビーチ！ いいなあ！"],
      ["I saw fireworks. It was exciting!", "はなびを みたこと。わくわくした！", "Fireworks are the best!", "はなびって さいこう！"],
    ]),
    T("Last question! Was your summer fun?", "さいごの しつもん！ なつやすみ、たのしかった？", [
      ["Yes! It was the best summer!", "うん！ さいこうの なつだった！", "Yay! Give it up for our guest!", "やった！ ゲストに はくしゅ！"],
      ["It was a little hot, but fun!", "ちょっと あつかったけど、たのしかった！", "Ha ha! Summer is hot!", "あはは！ なつは あついよね！"],
    ]),
  ], ["Thanks for coming to the talk show!", "トークショーに きてくれて ありがとう！"]),

  L(261, "haru", [
    T("Let's write our picture diaries! I saw a big fish at the aquarium. What did you see?", "えにっきを かこう！ ぼくは すいぞくかんで おおきな さかなを みたよ。きみは なにを みた？", [
      ["I saw a rainbow.", "にじを みたよ。", "A rainbow! Lucky you!", "にじ！ いいなあ！"],
      ["I saw fireworks.", "はなびを みたよ。", "Fireworks! So pretty!", "はなび！ きれいだね！"],
      ["I saw 〇〇.", "〇〇 を みたよ。", "Cool! Draw it!", "いいね！ かいてみて！"],
    ]),
    T("Nice! Where did you see it?", "いいね！ どこで みたの？", [
      ["I saw it at the park.", "こうえんで みたよ。", "The park! Nice!", "こうえん！ いいね！"],
      ["I saw it near my house.", "いえの ちかくで みたよ。", "So close! Lucky!", "ちかいね！ いいなあ！"],
    ]),
    T("I want to draw it! What color was it?", "かいてみたい！ なにいろだった？", [
      ["It was red and yellow.", "あかと きいろだったよ。", "Red and yellow! Got it!", "あかと きいろ！ わかった！"],
      ["It was blue and green.", "あおと みどりだったよ。", "Blue and green! Pretty!", "あおと みどり！ きれい！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What did you see?", "なにを みたの？", "I saw a big fish at the aquarium! It was huge!", "すいぞくかんで おおきな さかなを みたよ！ すごく おおきかった！"],
      ["What did you see at the aquarium?", "すいぞくかんで なにを みたの？", "I saw a shark! It was scary!", "サメを みたよ！ こわかった！"],
    ]),
    T("Did you see any animals in summer?", "なつに どうぶつを みた？", [
      ["Yes! I saw a deer in the mountains.", "うん！ やまで しかを みたよ。", "A deer! So cute!", "しか！ かわいい！"],
      ["Yes! I saw a turtle at the beach.", "うん！ ビーチで カメを みたよ。", "A turtle! Wow!", "カメ！ わあ！"],
      ["No, but I saw a big bug!", "ううん、でも おおきな むしを みたよ！", "A big bug? Oh no!", "おおきな むし？ わあ、たいへん！"],
    ]),
  ], ["Our picture diaries look great!", "ぼくたちの えにっき、すてきだね！"]),

  L(262, "riko", [
    T("Look at the food stands! What did you eat in summer?", "やたいを みて！ なつに なにを たべた？", [
      ["I ate shaved ice.", "かきごおりを たべたよ。", "Shaved ice! I love it!", "かきごおり！ だいすき！"],
      ["I ate watermelon.", "すいかを たべたよ。", "Watermelon! Juicy!", "すいか！ みずみずしい！"],
      ["I ate 〇〇.", "〇〇 を たべたよ。", "Sounds yummy!", "おいしそう！"],
    ]),
    T("How did it taste?", "どんな あじだった？", [
      ["It was cold and sweet.", "つめたくて あまかったよ。", "Perfect for summer!", "なつに ぴったり！"],
      ["It was so juicy!", "とても みずみずしかった！", "Yum!", "おいしそう！"],
      ["It was yummy!", "おいしかった！", "I'm hungry now!", "おなかが すいてきた！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What did you eat in summer?", "なつに なにを たべたの？", "I ate corn at a festival. It was hot and sweet!", "おまつりで とうもろこしを たべたよ。あつくて あまかった！"],
      ["What did you eat at the festival?", "おまつりで なにを たべたの？", "I ate fried noodles! Yum!", "やきそばを たべたよ！ おいしかった！"],
    ]),
    T("Did you eat ice cream?", "アイスクリームを たべた？", [
      ["Yes! I ate chocolate ice cream.", "うん！ チョコの アイスクリームを たべたよ。", "Chocolate! My favorite!", "チョコ！ わたしの いちばん すきな あじ！"],
      ["No, but I ate an ice pop.", "ううん、でも アイスキャンディーを たべたよ。", "Ice pops are cool!", "アイスキャンディー、つめたいよね！"],
    ]),
    T("One more! What did you eat for lunch today?", "もう ひとつ！ きょうの おひるは なにを たべた？", [
      ["I ate curry and rice.", "カレーライスを たべたよ。", "Curry! Yum!", "カレー！ おいしそう！"],
      ["I ate sandwiches.", "サンドイッチを たべたよ。", "Sandwiches are nice!", "サンドイッチ、いいね！"],
      ["I ate 〇〇.", "〇〇 を たべたよ。", "Sounds good!", "おいしそう！"],
    ]),
  ], ["Summer food is the best!", "なつの たべものって さいこう！"]),

  L(263, "kiko", [
    T("Let's practice our picture diaries! I enjoyed the fireworks at the festival. What did you enjoy?", "えにっきの れんしゅうを しよう！ わたしは おまつりで はなびを たのしんだよ。きみは なにを たのしんだ？", [
      ["I enjoyed swimming.", "およぐのを たのしんだよ。", "Swimming is fun!", "すいえい、たのしいね！"],
      ["I enjoyed the fireworks, too.", "わたしも はなびを たのしんだよ。", "They were big and loud!", "おおきくて おとが すごかったね！"],
      ["I enjoyed 〇〇.", "〇〇 を たのしんだよ。", "Sounds fun!", "たのしそう！"],
    ]),
    T("Who did you go with?", "だれと いったの？", [
      ["I went with my family.", "かぞくと いったよ。", "Family time! Nice!", "かぞくの じかん！ いいね！"],
      ["I went with my friends.", "ともだちと いったよ。", "How fun!", "たのしそう！"],
    ]),
    T("What else did you enjoy?", "ほかに なにを たのしんだ？", [
      ["We enjoyed a barbecue.", "わたしたちは バーベキューを たのしんだよ。", "Barbecue! Yum!", "バーベキュー！ おいしそう！"],
      ["I enjoyed reading books.", "ほんを よむのを たのしんだよ。", "Books are great!", "ほんって いいよね！"],
      ["I enjoyed camping.", "キャンプを たのしんだよ。", "Camping under the stars!", "ほしの したで キャンプ！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What did you enjoy?", "なにを たのしんだの？", "I enjoyed the fireworks! They were big and loud!", "はなびを たのしんだよ！ おおきくて おとが すごかった！"],
      ["What did you enjoy in summer?", "なつに なにを たのしんだの？", "I enjoyed the summer festival!", "なつまつりを たのしんだよ！"],
    ]),
    T("Now draw a picture! What will you draw?", "えを かこう！ なにを かく？", [
      ["I'll draw the sea. I enjoyed swimming there.", "うみを かくよ。そこで およぐのを たのしんだんだ。", "Blue, blue sea!", "あおい あおい うみ！"],
      ["I'll draw fireworks!", "はなびを かくよ！", "Use lots of colors!", "いろを いっぱい つかってね！"],
    ]),
  ], ["Our diaries are going to be great!", "すてきな えにっきに なりそう！"]),

  L(264, "birimo", [
    T("Good morning! It's Monday. What did you do on Sunday?", "おはよう！ きょうは げつようび。にちようびは なにを した？", [
      ["I played soccer in the park.", "こうえんで サッカーを したよ。", "Soccer! Kick!", "サッカー！ キック！"],
      ["I watched a movie at home.", "いえで えいがを みたよ。", "A movie! Fun!", "えいが！ たのしいね！"],
      ["I played 〇〇.", "〇〇 を したよ。", "Sounds fun!", "たのしそう！"],
    ]),
    T("Was it fun?", "たのしかった？", [
      ["Yes! It was so fun!", "うん！ とても たのしかった！", "Yay!", "やった！"],
      ["Yes! I was very happy!", "うん！ すごく うれしかった！", "I'm happy, too!", "ぼくも うれしい！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What did you do on Sunday?", "にちようびは なにを したの？", "I played with the cows on the farm!", "のうじょうで うしと あそんだよ！"],
      ["What did you do on Sunday, Birimo?", "ビリモは にちようび なにを したの？", "I played tag with the cows! Moo!", "うしと おにごっこを したよ！ モー！"],
    ]),
    T("Did you play any games?", "なにか ゲームを した？", [
      ["Yes! I played cards with my sister.", "うん！ おねえちゃんと トランプを したよ。", "Cards! Fun!", "トランプ！ たのしいね！"],
      ["Yes! I played video games.", "うん！ テレビゲームを したよ。", "Cool!", "いいね！"],
      ["No. I read a book.", "ううん。ほんを よんだよ。", "Reading is nice, too!", "どくしょも いいね！"],
    ]),
    T("What do you want to do next Sunday?", "つぎの にちようびは なにを したい？", [
      ["I want to play baseball.", "やきゅうを したいな。", "Baseball! Batter up!", "やきゅう！ よし、うつぞ！"],
      ["I want to go to the zoo.", "どうぶつえんに いきたいな。", "The zoo! Say hi to the lions!", "どうぶつえん！ ライオンに よろしくね！"],
    ]),
  ], ["Have a great week!", "すてきな 1しゅうかんを！"]),

  L(265, "haru", [
    T("It's diary time! Tell me about your day!", "えにっきの じかん！ きみの 1にちを おしえて！", [
      ["I went to the zoo.", "どうぶつえんに いったよ。", "The zoo! Fun!", "どうぶつえん！ たのしいね！"],
      ["I went to the park.", "こうえんに いったよ。", "The park! Me too!", "こうえん！ ぼくも！"],
      ["I went to 〇〇.", "〇〇 に いったよ。", "Sounds fun!", "たのしそう！"],
    ]),
    T("What did you see?", "なにを みたの？", [
      ["I saw a baby panda.", "パンダの あかちゃんを みたよ。", "So cute!", "かわいい！"],
      ["I saw a big elephant.", "おおきな ぞうを みたよ。", "Wow! So big!", "わあ！ おおきい！"],
      ["I saw 〇〇.", "〇〇 を みたよ。", "Cool!", "すごい！"],
    ]),
    T("What did you eat?", "なにを たべたの？", [
      ["I ate ice cream.", "アイスクリームを たべたよ。", "Yum! Me too!", "おいしいよね！ ぼくも！"],
      ["I ate a hot dog.", "ホットドッグを たべたよ。", "A hot dog! Yum!", "ホットドッグ！ おいしそう！"],
      ["I ate 〇〇.", "〇〇 を たべたよ。", "Sounds yummy!", "おいしそう！"],
    ]),
    T("How was it?", "どうだった？", [
      ["It was delicious!", "とても おいしかった！", "Great!", "よかったね！"],
      ["It was so yummy!", "すごく おいしかった！", "Perfect!", "ばっちり！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What did you see?", "なにを みたの？", "I saw a big dog at the park!", "こうえんで おおきな いぬを みたよ！"],
      ["What did you eat?", "なにを たべたの？", "I ate ice cream. It was delicious!", "アイスクリームを たべたよ。おいしかった！"],
    ]),
    T("Great diary! How do you finish it?", "いい えにっき！ さいごは なんて かく？", [
      ["I enjoyed the day.", "たのしい 1にちだった。", "Perfect ending!", "かんぺきな おわり！"],
      ["It was a fun day!", "たのしい ひだった！", "Nice!", "いいね！"],
    ]),
  ], ["What great diaries!", "すてきな えにっきだね！"]),

  L(266, "riko", [
    T("Let's make memory speeches! How do we start?", "おもいで スピーチを つくろう！ はじめは なんて いう？", [
      ["Let me tell you about my summer.", "わたしの なつやすみの ことを はなします。", "Perfect start!", "かんぺきな はじまり！"],
      ["Hello, everyone! Let me tell you about my summer.", "みなさん、こんにちは！ わたしの なつやすみの ことを はなします。", "Great! Nice and friendly!", "いいね！ やさしい かんじ！"],
    ]),
    T("Good! What comes next?", "いいね！ つぎは？", [
      ["First, I went to the sea.", "まず、うみへ いきました。", "The sea! Nice!", "うみ！ いいね！"],
      ["First, I went to my grandma's house.", "まず、おばあちゃんの いえに いきました。", "Grandma's house! Nice!", "おばあちゃんの いえ！ いいね！"],
      ["First, I went to 〇〇.", "まず、〇〇 に いきました。", "Sounds fun!", "たのしそう！"],
    ]),
    T("Nice! What did you do then?", "いいね！ それから なにを した？", [
      ["Then, I saw a starfish.", "それから、ヒトデを みました。", "A starfish! Cute!", "ヒトデ！ かわいい！"],
      ["Then, I ate watermelon.", "それから、すいかを たべました。", "Yum!", "おいしそう！"],
      ["Then, I played on the beach.", "それから、すなはまで あそびました。", "Fun!", "たのしそう！"],
    ]),
    T("How do you end it?", "おわりは なんて いう？", [
      ["It was a wonderful summer.", "すばらしい なつでした。", "Beautiful ending!", "すてきな おわり！"],
      ["It was a wonderful summer. Thank you!", "すばらしい なつでした。ありがとう！", "Perfect! Clap, clap!", "かんぺき！ パチ パチ！"],
    ]),
    T("Now say the start again! Nice and loud!", "はじめを もう いちど いって！ おおきな こえで！", [
      ["Let me tell you about my summer. First, I went camping.", "わたしの なつやすみの ことを はなします。まず、キャンプに いきました。", "Great voice!", "いい こえ！"],
      ["Let me tell you about my summer. First, I went to 〇〇.", "わたしの なつやすみの ことを はなします。まず、〇〇 に いきました。", "Wonderful!", "すばらしい！"],
    ]),
  ], ["Your speech is wonderful!", "きみの スピーチ、すばらしいね！"]),

  L(267, "kiko", [
    T("Welcome to the memory quiz show! Who went to Okinawa? Haru or Riko?", "おもいで クイズショーへ ようこそ！ おきなわに いったのは だれ？ ハルかな、リコかな？", [
      ["Haru went to Okinawa!", "ハルが おきなわに いったよ！", "Correct! One point!", "せいかい！ 1てん！"],
      ["Riko went to Okinawa!", "リコが おきなわに いったよ！", "Good try! It was Haru!", "おしい！ ハルだよ！"],
    ]),
    T("Next question! Who went to the zoo? Riko or Birimo?", "つぎの もんだい！ どうぶつえんに いったのは だれ？ リコかな、ビリモかな？", [
      ["Riko did!", "リコ！", "Correct! She saw a baby panda!", "せいかい！ パンダの あかちゃんを みたんだって！"],
      ["Birimo went to the zoo!", "ビリモが どうぶつえんに いったよ！", "Good try! It was Riko!", "おしい！ リコだよ！"],
    ]),
    T("Now tell me about a friend's summer!", "こんどは ともだちの なつやすみの ことを おしえて！", [
      ["My friend went to the pool.", "ともだちは プールに いったよ。", "The pool! Fun!", "プール！ たのしいね！"],
      ["My brother went to the mountains.", "おにいちゃんは やまに いったよ。", "The mountains! Cool!", "やま！ いいね！"],
      ["My friend went to 〇〇.", "ともだちは 〇〇 に いったよ。", "Sounds fun!", "たのしそう！"],
    ]),
    T("Quiz! I went camping. Who went camping?", "クイズ！ わたしは キャンプに いったよ。キャンプに いったのは だれ？", [
      ["You did!", "きみ！", "Yes! Easy one!", "そう！ かんたんだったね！"],
      ["Birimo did?", "ビリモ？", "No! I did! Ha ha!", "ちがうよ！ わたし！ あはは！"],
    ]),
    T("Last question! Who went to the mountains? Riko or Birimo?", "さいごの もんだい！ やまに いったのは だれ？ リコかな、ビリモかな？", [
      ["Riko went to the mountains!", "リコが やまに いったよ！", "Correct! You win!", "せいかい！ きみの かち！"],
      ["Birimo went to the mountains!", "ビリモが やまに いったよ！", "Good try! It was Riko!", "おしい！ リコだよ！"],
    ]),
  ], ["You got lots of points! What a quiz!", "てんすう いっぱい！ すごい クイズだったね！"]),

  L(268, "birimo", [
    T("Let's practice our speeches! Speak loudly and slowly. You go first!", "スピーチの れんしゅうを しよう！ おおきな こえで、ゆっくり はなしてね。きみから どうぞ！", [
      ["Let me tell you about my summer.", "わたしの なつやすみの ことを はなします。", "Nice and loud!", "おおきな こえ！ いいね！"],
      ["Hello, everyone! Let me tell you about my summer.", "みなさん、こんにちは！ わたしの なつやすみの ことを はなします。", "Great start!", "いい はじまり！"],
    ]),
    T("Great voice! What's next?", "いい こえ！ つぎは？", [
      ["I went to the sea.", "うみへ いきました。", "The sea! Nice!", "うみ！ いいね！"],
      ["I went to my grandma's house.", "おばあちゃんの いえに いきました。", "Grandma's house! Nice!", "おばあちゃんの いえ！ いいね！"],
      ["I went to 〇〇.", "〇〇 に いきました。", "Sounds fun!", "たのしそう！"],
    ]),
    T("Look at your friends when you speak! What did you do there?", "はなす ときは ともだちを みてね！ そこで なにを した？", [
      ["I went swimming. It was fun!", "およぎに いきました。たのしかった！", "Great! Your eyes are on me!", "いいね！ ちゃんと ぼくを みてる！"],
      ["I ate watermelon with my grandma.", "おばあちゃんと すいかを たべました。", "Yum! Nice and slow!", "おいしそう！ ゆっくりで いいね！"],
    ]),
    T("My turn! Let me tell you about my summer. I went to a summer fair!", "ぼくの ばん！ ぼくの なつやすみの ことを はなします。なつまつりに いきました！", [
      ["Good job, Birimo!", "ビリモ、よく できたね！", "Thank you! I was so nervous!", "ありがとう！ すごく どきどきした！"],
      ["Your voice is so clear!", "こえが とても はっきりしてる！", "Thanks! I spoke slowly!", "ありがとう！ ゆっくり はなしたよ！"],
      ["A little slower, please!", "もう すこし ゆっくり！", "Oops! OK! Thank you!", "おっと！ わかった！ ありがとう！"],
    ]),
    T("Now let's do your speech one more time! Ready?", "じゃあ きみの スピーチを もう いっかい！ じゅんび いい？", [
      ["Let me tell you about my summer. I went to the sea.", "わたしの なつやすみの ことを はなします。うみへ いきました。", "Wonderful! Loud and slow!", "すばらしい！ おおきな こえで ゆっくり！"],
      ["Let me tell you about my summer. I went to 〇〇.", "わたしの なつやすみの ことを はなします。〇〇 に いきました。", "Great speech!", "すてきな スピーチ！"],
    ]),
  ], ["Your speech was great! Everyone will love it!", "すてきな スピーチ！ みんな きっと よろこぶよ！"]),

  L(269, "haru", [
    T("Let's take a review walk! I'm good at running. What are you good at?", "ふりかえり さんぽを しよう！ ぼくは はしるのが とくい。きみは なにが とくい？", [
      ["I'm good at drawing.", "えを かくのが とくいだよ。", "Cool! You're an artist!", "すごい！ がかさんだね！"],
      ["I'm good at singing.", "うたが とくいだよ。", "Sing for me!", "うたって！"],
      ["I'm good at 〇〇.", "〇〇 が とくいだよ。", "Wow, great!", "わあ、すごい！"],
    ]),
    T("Which country do you want to visit?", "どの くにに いきたい？", [
      ["I want to go to France.", "フランスに いきたい。", "France! Nice!", "フランス！ いいね！"],
      ["I want to go to Egypt.", "エジプトに いきたい。", "Me too!", "ぼくも！"],
      ["I want to go to 〇〇.", "〇〇 に いきたい。", "Sounds fun!", "たのしそう！"],
    ]),
    T("Why do you want to go there?", "どうして そこに いきたいの？", [
      ["Because you can see famous paintings.", "ゆうめいな えが みられるから。", "Paintings! How nice!", "え！ すてき！"],
      ["I want to see the pyramids.", "ピラミッドが みたいから。", "Me too! They're so big!", "ぼくも！ すごく おおきいよね！"],
      ["I want to eat yummy food there.", "そこで おいしい ものが たべたいから。", "Yum! Good reason!", "おいしそう！ いい りゆう！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What are you good at?", "なにが とくい？", "I'm good at running! I can run very fast!", "はしるのが とくい！ すごく はやく はしれるよ！"],
      ["Where do you want to go?", "どこへ いきたい？", "I want to go to Egypt! I want to ride a camel!", "エジプトに いきたい！ ラクダに のりたい！"],
    ]),
    T("What time do you usually get up?", "たいてい なんじに おきる？", [
      ["I usually get up at seven.", "たいてい 7じに おきるよ。", "Same as Kiko!", "キコと おなじ！"],
      ["I usually get up at six thirty.", "たいてい 6じ30ぷんに おきるよ。", "Nice and early!", "はやおきだね！"],
    ]),
    T("The big show is soon! Say two things about you!", "もうすぐ はっぴょうかい！ じぶんの ことを 2つ いって！", [
      ["I'm good at drawing. I want to go to France.", "えを かくのが とくい。フランスに いきたい。", "Perfect! You're ready!", "かんぺき！ じゅんび OK！"],
      ["I'm good at 〇〇. I want to go to Italy.", "〇〇 が とくい。イタリアに いきたい。", "Great! You're ready!", "いいね！ じゅんび OK！"],
    ]),
  ], ["You're ready for the big show!", "はっぴょうかいの じゅんび、ばっちりだね！"]),

  L(270, "riko", [
    T("Welcome to the big show! Tell us about you!", "はっぴょうかいへ ようこそ！ きみの ことを おしえて！", [
      ["Hello, everyone! Please call me 〇〇.", "みなさん、こんにちは！ 〇〇 って よんでね。", "Welcome to the stage!", "ステージへ ようこそ！"],
      ["Please call me 〇〇.", "〇〇 って よんでね。", "Great voice!", "いい こえ！"],
    ]),
    T("What are you good at?", "なにが とくい？", [
      ["I'm good at drawing.", "えを かくのが とくいだよ。", "Wow! An artist!", "わあ！ がかさんだね！"],
      ["I'm good at swimming.", "およぐのが とくいだよ。", "Like a fish!", "さかなみたい！"],
      ["I'm good at 〇〇.", "〇〇 が とくいだよ。", "Wow, great!", "わあ、すごい！"],
    ]),
    T("Which country do you want to visit?", "どの くにに いきたい？", [
      ["I want to go to Australia. You can see koalas.", "オーストラリアに いきたい。コアラが みられるよ。", "Koalas! So cute!", "コアラ！ かわいい！"],
      ["I want to go to Italy. You can eat pizza.", "イタリアに いきたい。ピザが たべられるよ。", "Pizza! Yum!", "ピザ！ おいしそう！"],
      ["I want to go to 〇〇.", "〇〇 に いきたい。", "Sounds fun!", "たのしそう！"],
    ]),
    T("Now, tell us about your summer!", "こんどは なつやすみの ことを おしえて！", [
      ["I went to the sea with my family. It was fun.", "かぞくと うみへ いったよ。たのしかった。", "How nice!", "すてき！"],
      ["I went to the mountains. It was exciting!", "やまに いったよ。わくわくした！", "The mountains! Cool!", "やま！ いいね！"],
      ["I went to 〇〇. It was fun!", "〇〇 に いったよ。たのしかった！", "Sounds fun!", "たのしそう！"],
    ]),
    T("What do you always do at school?", "がっこうで いつも なにを する？", [
      ["I always eat lunch with my friends.", "いつも ともだちと おひるを たべるよ。", "Lunch with friends is the best!", "ともだちと たべる おひるは さいこう！"],
      ["I always read books in the library.", "いつも としょしつで ほんを よむよ。", "You love books!", "ほんが だいすきなんだね！"],
    ]),
    T("Last part! How do we finish?", "さいごだよ！ おわりは なんて いう？", [
      ["Thank you for listening!", "きいてくれて ありがとう！", "Perfect! Clap, clap!", "かんぺき！ パチ パチ！"],
      ["Thank you, everyone!", "みんな、ありがとう！", "Wonderful! Big hand!", "すばらしい！ はくしゅ！"],
    ]),
  ], ["What a great show! You did it!", "すばらしい はっぴょうかい！ よく がんばったね！"]),
];
