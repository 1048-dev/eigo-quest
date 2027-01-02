/**
 * run20 A: ワールド12（L331〜360・えいごのおうこく）の ロールプレイ台本。
 * 小2（4〜6 ターン）。ほとんど 5 ターン、まとめの L340・L350・L355・L360 は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（L1〜400）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_12: LessonRolePlay[] = [
  L(331, "haru", [
    T("Wow, what a big school! I am a new student. Are you a new student, too?", "わあ、おおきな がっこう！ ぼくは しんにゅうせい。きみも しんにゅうせい？", [
      ["Yes! I am a new student, too!", "うん！ わたしも しんにゅうせいだよ！", "Great! Let's be friends!", "やった！ ともだちに なろう！"],
      ["Yes, I am. I am in Class 1.", "うん、そうだよ。1くみ だよ。", "Me too! We're in the same class!", "ぼくも！ おなじ クラスだね！"],
    ]),
    T("Look at your new uniform! How do you feel?", "あたらしい せいふくを みて！ どんな きもち？", [
      ["I am happy. I like my uniform.", "うれしい。せいふくが すき。", "It looks great on you!", "とても にあってるよ！"],
      ["I am a little nervous.", "ちょっと きんちょう してる。", "That's OK. I'm nervous, too.", "だいじょうぶ。ぼくも きんちょう してるよ。"],
    ]),
    T("Now look at my uniform. How do I look?", "こんどは ぼくの せいふくを みて。どう？", [
      ["You are cool!", "かっこいいね！", "Thanks! You are cool, too!", "ありがとう！ きみも かっこいいよ！"],
      ["You are so tall!", "せが たかいね！", "Ha ha! I grew a lot!", "あはは！ たくさん せが のびたんだ！"],
    ]),
    T("The ceremony starts soon. My heart is beating fast! Can you say something nice?", "もうすぐ にゅうがくしきが はじまる。どきどき する！ なにか いい ことを いって くれる？", [
      ["Sure! You are brave!", "いいよ！ きみは ゆうきが あるよ！", "Thank you! I feel better!", "ありがとう！ げんきが でたよ！"],
      ["Sure! You are a good friend!", "いいよ！ きみは いい ともだちだよ！", "Thanks! You are, too!", "ありがとう！ きみもね！"],
    ]),
    T("Let's meet our classmates! What do you say first?", "クラスメートに あいに いこう！ さいしょに なんて いう？", [
      ["Hello! I am a new student.", "こんにちは！ しんにゅうせい です。", "Perfect! They're smiling!", "かんぺき！ みんな にこにこ してるよ！"],
      ["Hi! I am in Class 1. Nice to meet you.", "やあ！ 1くみ です。よろしくね。", "Great! Everyone says hi!", "いいね！ みんな こんにちはって いってるよ！"],
    ]),
  ], ["This school looks fun! Let's go in!", "この がっこう、たのしそう！ なかに はいろう！"]),

  L(332, "kiko", [
    T("Look! This is Haru. He is my friend. Do you have a photo of your friend?", "みて！ これは ハル。わたしの ともだちよ。きみの ともだちの しゃしんは ある？", [
      ["Yes! He is my best friend.", "うん！ この こが いちばんの なかよしだよ。", "Nice! Tell me more!", "いいね！ もっと おしえて！"],
      ["Yes! She is in my class.", "うん！ この こは おなじ クラスなの。", "Nice! Tell me more!", "いいね！ もっと おしえて！"],
    ]),
    T("What is your friend like?", "その こは どんな こ？", [
      ["He is very kind.", "とても やさしいよ。", "A kind friend is the best!", "やさしい ともだちは さいこう！"],
      ["She is funny.", "おもしろいよ。", "Ha ha! I like funny friends!", "あはは！ おもしろい ともだち、すき！"],
      ["He is smart.", "かしこいよ。", "Wow! A smart friend!", "わあ！ かしこい ともだちだね！"],
    ]),
    T("Show me your family photo! Who is this?", "かぞくの しゃしんを みせて！ これは だれ？", [
      ["She is my mom. She is kind.", "おかあさん だよ。やさしいの。", "She has a nice smile!", "すてきな えがおね！"],
      ["He is my dad. He is tall.", "おとうさん だよ。せが たかいの。", "Wow, he is so tall!", "わあ、とても せが たかいね！"],
      ["He is my little brother.", "おとうと だよ。", "He is so cute!", "とても かわいいね！"],
    ]),
    T("Look at my photo, too! Now you ask me!", "わたしの しゃしんも みて！ こんどは きみが きいてみて！", [
      ["Who is he?", "この おとこの ひとは だれ？", "He is my grandpa. He is funny!", "わたしの おじいちゃん。おもしろいの！"],
      ["Who is she?", "この おんなの ひとは だれ？", "She is my grandma. She is very kind!", "わたしの おばあちゃん。とても やさしいの！"],
    ]),
    T("Look at that girl! She is smiling. Is she nice?", "あの おんなのこを みて！ にこにこ してる。やさしい こかな？", [
      ["Yes! She is very nice.", "うん！ とても やさしいよ。", "Let's say hello to her!", "こんにちはって いいに いこう！"],
      ["Yes! She is my new friend.", "うん！ あたらしい ともだちだよ。", "Wow! You have a new friend!", "わあ！ もう あたらしい ともだちが いるのね！"],
    ]),
  ], ["You're great at introducing friends!", "ともだちの しょうかい、じょうずね！"]),

  L(333, "haru", [
    T("It's our first class! Are you ready?", "はじめての じゅぎょうだ！ じゅんび できた？", [
      ["Yes, I am!", "うん、できたよ！", "Great! Me too!", "よかった！ ぼくも！"],
      ["No, I'm not. Where is my pencil case?", "ううん、まだ。ふでばこは どこ？", "It's in your bag! Look!", "かばんの なかに あるよ！ みて！"],
    ]),
    T("Good! Are you sleepy?", "よし！ ねむい？", [
      ["No, I'm not. I'm excited!", "ううん、ねむくない。わくわく してる！", "Me too! I can't wait!", "ぼくも！ まちきれないよ！"],
      ["Yes, I am. I got up early.", "うん、ねむい。はやく おきたの。", "Me too! Let's wake up!", "ぼくも！ めを さまそう！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["Are you nervous?", "きんちょう してる？", "Yes, I am! But I'm excited, too!", "うん、してる！ でも わくわくも してるよ！"],
      ["Are you hungry?", "おなか すいてる？", "No, I'm not. I ate a big breakfast!", "ううん、すいてない。あさごはんを たくさん たべたんだ！"],
    ]),
    T("Look at that tall boy! Is he your brother?", "あの せの たかい おとこのこを みて！ きみの おにいさん？", [
      ["Yes, he is. He is tall!", "うん、そうだよ。せが たかいでしょ！", "Wow, so tall!", "わあ、とても たかいね！"],
      ["No, he isn't. I don't know him.", "ううん、ちがう。しらない ひと。", "Oh! Let's say hello!", "そっか！ こんにちはって いおう！"],
    ]),
    T("The bell is ringing! Are you excited?", "チャイムが なってる！ わくわく してる？", [
      ["Yes, I am! Let's go!", "うん、してる！ いこう！", "OK! Let's go in!", "よし！ なかに はいろう！"],
      ["Yes, I am. But I'm a little nervous.", "うん。でも ちょっと きんちょう してる。", "Don't worry! I'm with you!", "しんぱい ないよ！ ぼくが いっしょだよ！"],
    ]),
  ], ["Here comes the teacher! Let's sit down!", "せんせいが きたよ！ すわろう！"]),

  L(334, "riko", [
    T("Let's make a friend poster! Look! This is my friend Kiko. She can sing well. Who is on your poster?", "ともだち ポスターを つくろう！ みて！ こちらは わたしの ともだちの キコ。うたが じょうずなの。きみの ポスターには だれが いる？", [
      ["This is my friend. He likes soccer.", "こちらは わたしの ともだち。サッカーが すきなの。", "Cool! Let's draw a ball!", "いいね！ ボールを かこう！"],
      ["This is my friend. She can swim fast.", "こちらは わたしの ともだち。はやく およげるの。", "Wow! Let's draw the pool!", "すごい！ プールを かこう！"],
    ]),
    T("Nice! What does your friend like?", "いいね！ その ともだちは なにが すき？", [
      ["He likes music.", "おんがくが すきだよ。", "Cool! I'll write it!", "いいね！ かいて おくね！"],
      ["She likes animals.", "どうぶつが すきだよ。", "Cute! Let's draw a dog!", "かわいい！ イヌを かこう！"],
      ["He likes 〇〇.", "〇〇 が すきだよ。", "OK! I'll write it!", "わかった！ かいて おくね！"],
    ]),
    T("What can your friend do?", "その ともだちは なにが できる？", [
      ["She can run fast.", "はやく はしれるよ。", "Wow! Like a cheetah!", "わあ！ チーターみたい！"],
      ["He can play the piano.", "ピアノが ひけるよ。", "Great! Let's draw a piano!", "すてき！ ピアノを かこう！"],
      ["She can draw well.", "えが じょうずだよ。", "Then she can help us!", "じゃあ、てつだって もらえるね！"],
    ]),
    T("Here is a photo of Haru! What does he like?", "ハルの しゃしんが あるよ！ ハルは なにが すき？", [
      ["He likes soccer.", "サッカーが すきだよ。", "Yes! He plays every day!", "そう！ まいにち してるの！"],
      ["He likes curry and rice!", "カレーライスが すきだよ！", "Ha ha! Yes, he eats a lot!", "あはは！ そう、たくさん たべるの！"],
    ]),
    T("Our poster is almost done! Tell me about your friend!", "ポスターが もうすぐ できるよ！ ともだちの こと、おしえて！", [
      ["This is my friend. She likes books.", "こちらは わたしの ともだち。ほんが すきなの。", "Perfect! Nice and clear!", "かんぺき！ はっきり いえたね！"],
      ["This is my friend. He can run fast.", "こちらは わたしの ともだち。はやく はしれるの。", "Great! Big voice!", "いいね！ おおきな こえ！"],
    ]),
  ], ["What a great poster! Let's put it on the wall!", "すてきな ポスター！ かべに はろう！"]),

  L(335, "riko", [
    T("It's self-introduction time! Can you go first?", "じこしょうかいの じかんよ！ さいしょに やって くれる？", [
      ["Sure! Hello, I am a new student.", "いいよ！ こんにちは、しんにゅうせい です。", "Nice start!", "いい はじまり！"],
      ["OK! Hi, I am in Class 1.", "わかった！ やあ、1くみ です。", "Good! Big voice!", "いいね！ おおきな こえ！"],
    ]),
    T("Nice! What do you like?", "いいね！ なにが すき？", [
      ["I like books.", "ほんが すき。", "Me too! Let's read together!", "わたしも！ いっしょに よもう！"],
      ["I like soccer.", "サッカーが すき。", "Cool! Let's play together!", "いいね！ いっしょに あそぼう！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, nice!", "いいね！"],
    ]),
    T("What are you good at?", "なにが とくい？", [
      ["I am good at drawing.", "えを かくのが とくい。", "Wow! Draw me a cat!", "すごい！ ネコを かいて！"],
      ["I am good at running.", "はしるのが とくい。", "Wow! You are fast!", "すごい！ はやいのね！"],
    ]),
    T("Great! Now introduce a friend!", "いいね！ こんどは ともだちを しょうかいして！", [
      ["This is my friend. He is very kind.", "こちらは わたしの ともだち。とても やさしいよ。", "A kind friend! Nice!", "やさしい ともだち！ いいね！"],
      ["This is my friend. She is a great singer.", "こちらは わたしの ともだち。うたが とても じょうずなの。", "I want to hear her song!", "その こが うたうのを ききたい！"],
    ]),
    T("Now let's say it all! Go!", "さあ、ぜんぶ いってみよう！ どうぞ！", [
      ["Hello, I am a new student. I like music.", "こんにちは、しんにゅうせい です。おんがくが すきです。", "Perfect! Everyone is clapping!", "かんぺき！ みんな はくしゅ してる！"],
      ["Hi! I am in Class 1. I like soccer.", "やあ！ 1くみ です。サッカーが すきです。", "Great! Nice and clear!", "いいね！ はっきり いえたね！"],
    ]),
  ], ["Great speech! Now we're all friends!", "すてきな スピーチ！ これで みんな ともだちね！"]),

  L(336, "kiko", [
    T("Welcome to the gym! Do you like basketball?", "たいいくかんへ ようこそ！ バスケットボールは すき？", [
      ["Yes, I do! It's fun.", "うん、すき！ たのしいよ。", "Let's shoot some baskets!", "シュート してみよう！"],
      ["No, I don't. I like soccer.", "ううん、すきじゃない。サッカーが すき。", "Soccer is fun, too!", "サッカーも たのしいね！"],
    ]),
    T("Look, they're playing badminton! Do you like badminton?", "みて、バドミントンを してる！ バドミントンは すき？", [
      ["Yes, I do. I play it with my family.", "うん、すき。かぞくと するよ。", "Nice! Let's play together!", "いいね！ いっしょに しよう！"],
      ["No, I don't. I like tennis.", "ううん、すきじゃない。テニスが すき。", "There's a tennis club, too!", "テニスぶも あるよ！"],
    ]),
    T("I play the piano. Music is my favorite! Now you ask me!", "わたしは ピアノを ひくの。おんがくが いちばん すき！ こんどは きみが きいてみて！", [
      ["Do you like music?", "おんがくは すき？", "Yes, I do! I love singing!", "うん、すき！ うたうのが だいすき！"],
      ["Do you like sports?", "スポーツは すき？", "Yes, I do! But I like music more.", "うん、すき！ でも おんがくの ほうが すき。"],
    ]),
    T("Let's go to the music room! Do you like the piano?", "おんがくしつへ いこう！ ピアノは すき？", [
      ["Yes, I do. I can play a little.", "うん、すき。すこし ひけるよ。", "Great! Let's play a song!", "すてき！ いっしょに ひこう！"],
      ["No, I don't. I like the guitar.", "ううん、すきじゃない。ギターが すき。", "The guitar is cool!", "ギター、かっこいいね！"],
    ]),
    T("So many clubs! What club do you like?", "いろんな ぶかつが あるね！ どの ぶかつが すき？", [
      ["I like the art club.", "びじゅつぶが すき。", "You can paint a lot!", "えを たくさん かけるね！"],
      ["I like the soccer club.", "サッカーぶが すき。", "You can run a lot!", "たくさん はしれるね！"],
      ["I like the 〇〇 club.", "〇〇ぶが すき。", "Oh, nice!", "いいね！"],
    ]),
  ], ["Club week is so fun! Let's try more clubs!", "ぶかつ たいけん、たのしいね！ もっと ためそう！"]),

  L(337, "haru", [
    T("This is the computer club! Can you use a computer?", "ここは コンピューターぶ！ コンピューターは つかえる？", [
      ["Yes, I can. I can type my name.", "うん、つかえる。なまえを うてるよ。", "Wow! Cool!", "すごい！ かっこいい！"],
      ["No, I can't. Can you help me?", "ううん、つかえない。てつだって くれる？", "Sure! Let's try together!", "いいよ！ いっしょに やろう！"],
    ]),
    T("Look! This robot can dance! Can you make a robot?", "みて！ この ロボット、おどれるよ！ ロボットは つくれる？", [
      ["No, I can't. It's too hard!", "ううん、つくれない。むずかしすぎる！", "That's OK! Let's learn here!", "だいじょうぶ！ ここで ならおう！"],
      ["Yes, I can! I can make a paper robot.", "うん、つくれる！ かみの ロボットなら つくれるよ。", "Cool! Show me later!", "かっこいい！ あとで みせて！"],
    ]),
    T("Now the cooking club! Can you cook?", "こんどは りょうりぶ！ りょうりは できる？", [
      ["Yes, I can. I can make rice balls.", "うん、できる。おにぎりを つくれるよ。", "Yum! I love rice balls!", "おいしそう！ おにぎり だいすき！"],
      ["No, I can't. But I can wash dishes.", "ううん、できない。でも おさらは あらえるよ。", "That's a big help!", "それは たすかる！"],
    ]),
    T("Let's make banana bread! What can you do?", "バナナブレッドを つくろう！ きみは なにが できる？", [
      ["I can cut bananas.", "バナナを きれるよ。", "Great! Be careful!", "いいね！ きを つけてね！"],
      ["I can mix the eggs.", "たまごを まぜられるよ。", "OK! Mix, mix, mix!", "よし！ まぜ まぜ まぜ！"],
    ]),
    T("It smells so good! Now you ask me!", "いい におい！ こんどは きみが きいてみて！", [
      ["Can you cook curry?", "カレーは つくれる？", "Yes, I can! My curry is yummy!", "うん、つくれる！ ぼくの カレーは おいしいよ！"],
      ["Can you use a computer?", "コンピューターは つかえる？", "No, I can't. Not well! Teach me, please!", "ううん、うまく つかえない！ おしえて ください！"],
    ]),
  ], ["The banana bread is ready! Let's eat!", "バナナブレッドが できた！ たべよう！"]),

  L(338, "riko", [
    T("Look at the tennis club! What do you want to try?", "テニスぶを みて！ なにを やって みたい？", [
      ["I want to play tennis.", "テニスを したい。", "Me too! Let's hit some balls!", "わたしも！ ボールを うとう！"],
      ["I want to try the science club.", "かがくぶを ためしたい。", "OK! Let's go there next!", "わかった！ つぎに いこう！"],
    ]),
    T("My racket is old. I need a new one! What do you want?", "わたしの ラケットは ふるいの。あたらしいのが ひつよう！ きみは なにが ほしい？", [
      ["I want a new racket, too!", "わたしも あたらしい ラケットが ほしい！", "Let's go shopping together!", "いっしょに かいに いこう！"],
      ["I want new shoes.", "あたらしい くつが ほしい。", "Good idea! You can run fast!", "いい かんがえ！ はやく はしれるね！"],
      ["I want 〇〇.", "〇〇 が ほしい。", "Oh, nice!", "いいね！"],
    ]),
    T("Now the science club. Look! A helicopter robot! Will you fly it?", "こんどは かがくぶ。みて！ ヘリコプターの ロボット！ とばして みる？", [
      ["Yes! I want to fly it!", "うん！ とばしたい！", "Here's the remote control!", "はい、リモコンよ！"],
      ["No. I want to make one!", "ううん。つくって みたい！", "Wow! That's a big dream!", "わあ！ おおきな ゆめね！"],
    ]),
    T("I want to join the tennis club. Your turn!", "わたしは テニスぶに はいりたい。きみの ばん！", [
      ["I want to join the science club.", "かがくぶに はいりたい。", "Science is fun! Good choice!", "かがくは たのしいよ！ いいね！"],
      ["I want to join the tennis club, too!", "わたしも テニスぶに はいりたい！", "Yay! Let's play together!", "やった！ いっしょに やろう！"],
    ]),
    T("Clubs are so fun! What do you want to make?", "ぶかつって たのしいね！ なにを つくって みたい？", [
      ["I want to make a robot.", "ロボットを つくりたい。", "Cool! A dancing robot!", "かっこいい！ おどる ロボット！"],
      ["I want to make a rocket!", "ロケットを つくりたい！", "Wow! To the moon!", "わあ！ つきまで！"],
    ]),
  ], ["Let's try more clubs together!", "もっと いっしょに ぶかつを ためそうね！"]),

  L(339, "kiko", [
    T("Welcome to the art club! Do you like art?", "びじゅつぶへ ようこそ！ びじゅつは すき？", [
      ["Yes! I like art.", "うん！ びじゅつが すき。", "Me too! Let's paint!", "わたしも！ えを かこう！"],
      ["Yes! I like drawing animals.", "うん！ どうぶつの えを かくのが すき。", "Cute! Draw a cat!", "かわいい！ ネコを かいて！"],
      ["No. I like music more.", "ううん。おんがくの ほうが すき。", "That's OK! Try it with me!", "だいじょうぶ！ いっしょに やって みよう！"],
    ]),
    T("What can you do well?", "なにが じょうずに できる？", [
      ["I can draw well.", "えが じょうずに かけるよ。", "Wow! Show me!", "すごい！ みせて！"],
      ["I can paint flowers.", "はなの えが かけるよ。", "So pretty!", "とても きれい！"],
      ["I can 〇〇.", "〇〇 が できるよ。", "Oh, nice!", "いいね！"],
    ]),
    T("Look at my picture! It's a big sunflower. What do you think?", "わたしの えを みて！ おおきな ひまわりよ。どう？", [
      ["It's fantastic!", "すばらしい！", "Thank you! I'm happy!", "ありがとう！ うれしい！"],
      ["I like your sunflower!", "きみの ひまわりが すき！", "Thanks! Yellow is my favorite!", "ありがとう！ きいろが いちばん すきなの！"],
    ]),
    T("Let's paint together! What do you want to paint?", "いっしょに かこう！ なにを かきたい？", [
      ["I want to paint the sea.", "うみを かきたい。", "Lots of blue paint!", "あおい えのぐを たくさん！"],
      ["I want to paint my cat.", "ネコを かきたい。", "So cute!", "とても かわいい！"],
    ]),
    T("I like art. I can draw. I want to join the art club! Your turn!", "わたしは びじゅつが すき。えが かける。びじゅつぶに はいりたい！ きみの ばん！", [
      ["I like art. I can paint. I want to paint more!", "びじゅつが すき。えが かける。もっと かきたい！", "Yay! Join the art club with me!", "やった！ いっしょに びじゅつぶに はいろう！"],
      ["I like music. I can sing. I want to join the chorus.", "おんがくが すき。うたえる。がっしょうぶに はいりたい。", "Nice! I want to hear you sing!", "いいね！ きみの うたを ききたい！"],
    ]),
  ], ["Your art is fantastic! Let's paint again!", "きみの え、すばらしい！ また かこうね！"]),

  L(340, "birimo", [
    T("Trial week is over! Do you like sports?", "たいけん ウィークが おわったね！ スポーツは すき？", [
      ["Yes, I do. I like soccer.", "うん、すき。サッカーが すき。", "Cool! Kick, kick!", "いいね！ キック、キック！"],
      ["No, I don't. I like music.", "ううん、すきじゃない。おんがくが すき。", "Music is fun! La la la!", "おんがくは たのしいね！ ラ ラ ラ！"],
    ]),
    T("Can you run fast?", "はやく はしれる？", [
      ["Yes, I can! I can run very fast.", "うん、はしれる！ とても はやいよ。", "Wow! Faster than me!", "わあ！ ぼくより はやい！"],
      ["No, I can't. But I can swim.", "ううん、はやくは はしれない。でも およげるよ。", "Swimming is great!", "すいえい、すごいね！"],
    ]),
    T("Do you like tennis?", "テニスは すき？", [
      ["No, I don't. I like basketball.", "ううん、すきじゃない。バスケットボールが すき。", "Basketball is cool!", "バスケ、かっこいいね！"],
      ["Yes, I do! I can play a little.", "うん、すき！ すこし できるよ。", "Nice! Let's play!", "いいね！ やろう！"],
    ]),
    T("I can eat a lot! The cooking club is for me! What club do you want to join?", "ぼくは たくさん たべられる！ りょうりぶが ぴったり！ きみは どの ぶかつに はいりたい？", [
      ["I want to join the basketball club.", "バスケットボールぶに はいりたい。", "Great! You can jump high!", "いいね！ たかく とべるね！"],
      ["I want to join the art club.", "びじゅつぶに はいりたい。", "Nice! Draw me some bread!", "いいね！ パンの えを かいて！"],
      ["I want to join the 〇〇 club.", "〇〇ぶに はいりたい。", "Oh, nice!", "いいね！"],
    ]),
    T("Why do you want to join it?", "どうして はいりたいの？", [
      ["Because I like sports.", "スポーツが すきだから。", "Good reason!", "いい りゆう！"],
      ["I like drawing and I can draw well.", "えを かくのが すきで、じょうずに かけるから。", "Wow! Good reason!", "わあ！ いい りゆう！"],
    ]),
    T("Let's make your club poster! Say it all!", "きみの ぶかつ ポスターを つくろう！ ぜんぶ いってみて！", [
      ["I can run fast. I want to join the soccer club.", "はやく はしれる。サッカーぶに はいりたい。", "Perfect poster!", "かんぺきな ポスター！"],
      ["I can draw well. I want to join the art club.", "えが じょうず。びじゅつぶに はいりたい。", "Super! I love it!", "すごい！ だいすき！"],
    ]),
  ], ["Great choice! Let's have bread to celebrate!", "じょうずに えらべたね！ パンで おいわいしよう！"]),

  L(341, "haru", [
    T("Junior high kids are busy! What time do you get up?", "ちゅうがくせいは いそがしいんだ！ きみは なんじに おきる？", [
      ["I get up at six thirty.", "6じ30ぷんに おきるよ。", "Wow, early!", "わあ、はやいね！"],
      ["I get up at seven.", "7じに おきるよ。", "That's a nice time!", "ちょうど いい じかんだね！"],
    ]),
    T("What time do you eat breakfast?", "なんじに あさごはんを たべる？", [
      ["I eat breakfast at seven.", "7じに あさごはんを たべるよ。", "Nice! Breakfast is important!", "いいね！ あさごはんは だいじ！"],
      ["At seven fifteen.", "7じ15ふん。", "OK! Not too late!", "そっか！ おそくないね！"],
    ]),
    T("My mornings are busy, too! Now you ask me!", "ぼくの あさも いそがしいよ！ こんどは きみが きいてみて！", [
      ["What time do you get up?", "なんじに おきる？", "I get up at six thirty! I walk my dog.", "6じ30ぷんに おきるよ！ イヌの さんぽを するんだ。"],
      ["What time do you go to school?", "なんじに がっこうへ いく？", "I go to school at seven thirty.", "7じ30ぷんに がっこうへ いくよ。"],
    ]),
    T("What time do you go to school?", "きみは なんじに がっこうへ いく？", [
      ["I go to school at eight.", "8じに がっこうへ いくよ。", "OK! Don't be late!", "そっか！ ちこく しないでね！"],
      ["At seven forty.", "7じ40ぷん。", "Good! Just in time!", "いいね！ ちょうど いい じかん！"],
    ]),
    T("Junior high kids get up early. What time do you get up on Sundays?", "ちゅうがくせいは はやおき。にちようびは なんじに おきる？", [
      ["I get up at nine on Sundays!", "にちようびは 9じに おきるよ！", "Ha ha! Sleepy Sundays!", "あはは！ ねぼすけの にちようび！"],
      ["I get up at eight.", "8じに おきるよ。", "That's a nice time!", "ちょうど いい じかんだね！"],
    ]),
  ], ["Let's get up early tomorrow!", "あしたは はやおき しようね！"]),

  L(342, "riko", [
    T("Welcome to our school tour! Here's the map. Where is the library?", "がっこう ツアーへ ようこそ！ これが ちずよ。としょしつは どこ？", [
      ["It's on the third floor.", "3がいに あるよ。", "Right! Let's take the stairs!", "そのとおり！ かいだんで いこう！"],
      ["It's next to the music room.", "おんがくしつの となりに あるよ。", "Right! I can hear music!", "そのとおり！ おんがくが きこえる！"],
    ]),
    T("Thanks! Where is the music room?", "ありがとう！ おんがくしつは どこ？", [
      ["It's next to the library.", "としょしつの となりだよ。", "Yes! They're close!", "そう！ ちかいね！"],
      ["It's on the third floor.", "3がいだよ。", "Yes! Same floor!", "そう！ おなじ かいね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["Where is the gym?", "たいいくかんは どこ？", "It's behind the school. Let's go!", "こうしゃの うしろよ。いこう！"],
      ["Where is the art room?", "びじゅつしつは どこ？", "It's on the second floor!", "2かいよ！"],
      ["Where is the nurse's office?", "ほけんしつは どこ？", "It's on the first floor.", "1かいよ。"],
    ]),
    T("Look at the map again. Where is the computer room?", "もう いちど ちずを みて。コンピューターしつは どこ？", [
      ["It's on the second floor.", "2かいだよ。", "Right! Good map reading!", "そのとおり！ ちずを よむのが じょうず！"],
      ["It's next to the art room.", "びじゅつしつの となりだよ。", "Yes! You found it!", "そう！ みつけたね！"],
    ]),
    T("Let's go to your favorite room! Which room do you like?", "きみの すきな へやへ いこう！ どの へやが すき？", [
      ["I like the library. It's on the third floor.", "としょしつが すき。3がいに あるよ。", "Me too! Let's read!", "わたしも！ ほんを よもう！"],
      ["I like the music room. It's next to the library.", "おんがくしつが すき。としょしつの となりだよ。", "Let's sing a song there!", "そこで うたを うたおう！"],
      ["I like the 〇〇.", "〇〇 が すき。", "Oh, nice!", "いいね！"],
    ]),
  ], ["Now we know this big school!", "もう この おおきな がっこうが わかったね！"]),

  L(343, "kiko", [
    T("Junior high kids have six classes a day! How many classes do you have?", "ちゅうがくせいは 1にち 6じかん じゅぎょうが あるの！ きみは なんじかん ある？", [
      ["I have five classes a day.", "1にち 5じかん あるよ。", "Oh! One less!", "へえ！ 1つ すくないね！"],
      ["I have six classes on Monday.", "げつようびは 6じかん あるよ。", "Wow! Like junior high!", "わあ！ ちゅうがくせい みたい！"],
    ]),
    T("What's your favorite class?", "いちばん すきな じゅぎょうは？", [
      ["I like music class.", "おんがくの じゅぎょうが すき。", "Me too! I love singing!", "わたしも！ うたうのが だいすき！"],
      ["My favorite is math.", "いちばん すきなのは さんすう。", "Wow! Numbers are fun!", "わあ！ すうじって たのしいね！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, nice!", "いいね！"],
    ]),
    T("Where do you eat lunch?", "どこで きゅうしょくを たべる？", [
      ["We eat lunch in the classroom.", "きょうしつで たべるよ。", "Junior high kids do, too!", "ちゅうがくせいも そうなの！"],
      ["I eat lunch at my desk.", "じぶんの つくえで たべるよ。", "Nice! Junior high kids do, too!", "いいね！ ちゅうがくせいも そうなの！"],
    ]),
    T("After school, I sing at home. Your turn!", "ほうかごは いえで うたうの。きみの ばん！", [
      ["After school, I play soccer.", "ほうかごは サッカーを するよ。", "Fun! You're so active!", "たのしそう！ げんきだね！"],
      ["After school, I go to the park.", "ほうかごは こうえんに いくよ。", "Nice! Tag is fun!", "いいね！ おにごっこ たのしいよね！"],
      ["After school, I do my homework.", "ほうかごは しゅくだいを するよ。", "Wow! You work hard!", "わあ！ がんばりやさんね！"],
    ]),
    T("Do you have homework every day?", "しゅくだいは まいにち ある？", [
      ["Yes, I do. I have a lot!", "うん、ある。たくさん あるよ！", "Oh no! Let's do it together!", "たいへん！ いっしょに やろう！"],
      ["No, I don't. I have homework on Fridays.", "ううん。きんようびに しゅくだいが あるよ。", "Lucky you!", "いいなあ！"],
    ]),
  ], ["What a busy day! Let's do our best!", "いそがしい 1にちだね！ がんばろうね！"]),

  L(344, "riko", [
    T("Let's talk about practice! What do you practice?", "れんしゅうの はなしを しよう！ きみは なにを れんしゅうする？", [
      ["I practice soccer.", "サッカーを れんしゅうするよ。", "Cool! Kick, kick!", "いいね！ キック、キック！"],
      ["I practice the piano.", "ピアノを れんしゅうするよ。", "Nice! Play a song for me!", "すてき！ いっきょく ひいて！"],
      ["I practice 〇〇.", "〇〇 を れんしゅうするよ。", "Oh, nice!", "いいね！"],
    ]),
    T("Where do you practice?", "どこで れんしゅうする？", [
      ["I practice at home.", "いえで れんしゅうするよ。", "Home is a good place!", "いえは いい ばしょね！"],
      ["I practice in the gym.", "たいいくかんで れんしゅうするよ。", "The gym is so big!", "たいいくかんは ひろいね！"],
    ]),
    T("What time does your practice start?", "きみの れんしゅうは なんじに はじまる？", [
      ["It starts at four.", "4じに はじまるよ。", "After school! Nice!", "ほうかごね！ いいね！"],
      ["It starts at three thirty.", "3じはんに はじまるよ。", "Wow, early!", "わあ、はやいね！"],
    ]),
    T("Our tennis practice starts at four. Now you ask me!", "わたしたちの テニスの れんしゅうは 4じに はじまるの。こんどは きみが きいてみて！", [
      ["What time does it finish?", "なんじに おわる？", "It finishes at six. Two hours!", "6じに おわるの。2じかん！"],
      ["Where do you practice?", "どこで れんしゅうするの？", "We practice on the tennis court!", "テニスコートで れんしゅうするの！"],
    ]),
    T("Do you practice every day?", "まいにち れんしゅうする？", [
      ["Yes! I practice every day.", "うん！ まいにち れんしゅうするよ。", "Wow! You work hard!", "わあ！ がんばってるね！"],
      ["No. I practice on Saturdays.", "ううん。どようびに れんしゅうするよ。", "Saturdays are great for practice!", "どようびは れんしゅうに ぴったりね！"],
    ]),
  ], ["Let's practice hard together!", "いっしょに がんばって れんしゅうしようね！"]),

  L(345, "haru", [
    T("Let's share our days! What time do you get up?", "1にちの ことを はなそう！ なんじに おきる？", [
      ["I get up at seven.", "7じに おきるよ。", "Me too!", "ぼくも！"],
      ["I get up at six thirty.", "6じはんに おきるよ。", "Wow, early!", "わあ、はやいね！"],
    ]),
    T("What do you do in the morning?", "あさは なにを する？", [
      ["I eat breakfast and go to school.", "あさごはんを たべて がっこうへ いくよ。", "Good! Breakfast gives us energy!", "いいね！ あさごはんで げんきが でるね！"],
      ["I brush my teeth and wash my face.", "はを みがいて かおを あらうよ。", "Nice and clean!", "さっぱり きれい！"],
    ]),
    T("After school, I practice soccer. Your turn!", "ぼくは ほうかご サッカーを れんしゅうするよ。きみの ばん！", [
      ["After school, I read books.", "ほうかごは ほんを よむよ。", "Nice! Reading is fun!", "いいね！ よむのって たのしいね！"],
      ["After school, I play with my friends.", "ほうかごは ともだちと あそぶよ。", "Fun! Let's play together!", "たのしそう！ いっしょに あそぼう！"],
      ["After school, I 〇〇.", "ほうかごは 〇〇 を するよ。", "Oh, nice!", "いいね！"],
    ]),
    T("What time do you go to bed?", "なんじに ねる？", [
      ["I go to bed at nine.", "9じに ねるよ。", "Good! Sleep well!", "いいね！ よく ねてね！"],
      ["I go to bed at eight thirty.", "8じはんに ねるよ。", "Wow, early! Good night!", "わあ、はやいね！ おやすみ！"],
    ]),
    T("Now say your day in a speech! Go!", "さあ、きみの 1にちを スピーチして！ どうぞ！", [
      ["I get up at seven. I go to bed at nine.", "7じに おきる。9じに ねる。", "Perfect! Clap, clap!", "かんぺき！ パチ パチ！"],
      ["After school, I play soccer. I go to bed at nine.", "ほうかごは サッカーを する。9じに ねる。", "Great speech! Big voice!", "すてきな スピーチ！ おおきな こえ！"],
    ]),
  ], ["What a great day speech!", "すばらしい 1にちの スピーチ！"]),

  L(346, "riko", [
    T("Let's talk about this year! Where did you go in summer?", "ことしの はなしを しよう！ なつは どこに いった？", [
      ["I went to the sea in summer.", "なつに うみへ いったよ。", "Nice! The sea is so fun!", "いいね！ うみって たのしいよね！"],
      ["I went to my grandma's house in August.", "8がつに おばあちゃんの いえに いったよ。", "Nice! Grandmas are the best!", "いいね！ おばあちゃんって さいこう！"],
      ["I went to the mountains. I camped there.", "やまに いったよ。そこで キャンプしたの。", "Wow! Camping is fun!", "わあ！ キャンプ たのしいよね！"],
    ]),
    T("Fun! What did you do?", "たのしそう！ なにを したの？", [
      ["I played volleyball on the beach.", "すなはまで バレーボールを したよ。", "Cool! Jump and hit!", "かっこいい！ ジャンプして うつのね！"],
      ["I played in the river.", "かわで あそんだよ。", "Splash! So cool!", "バシャッ！ つめたくて きもちいい！"],
      ["I played with my cousins.", "いとこと あそんだよ。", "Fun! A big family!", "たのしそう！ おおぜいね！"],
    ]),
    T("Summer was so fun! Now you ask me!", "なつは たのしかった！ こんどは きみが きいてみて！", [
      ["Where did you go?", "どこに いったの？", "I went to the mountains. I camped there!", "やまに いったの。そこで キャンプしたよ！"],
      ["What did you play?", "なにを して あそんだの？", "I played badminton with my friends!", "ともだちと バドミントンを したよ！"],
    ]),
    T("Did you see fireworks?", "はなびは みた？", [
      ["Yes! I went to a fireworks festival.", "うん！ はなびたいかいに いったよ。", "Wow! Boom, boom!", "わあ！ ドーン、ドーン！"],
      ["No. I played games at home.", "ううん。いえで ゲームを したよ。", "That's fun, too!", "それも たのしいね！"],
    ]),
    T("What sport did you play this summer?", "この なつは どんな スポーツを した？", [
      ["I played soccer with my dad.", "おとうさんと サッカーを したよ。", "Nice! A soccer family!", "いいね！ サッカー かぞくね！"],
      ["I played tennis.", "テニスを したよ。", "Me too! Let's play together!", "わたしも！ いっしょに やろうね！"],
      ["I played 〇〇.", "〇〇 を したよ。", "Oh, nice!", "いいね！"],
    ]),
  ], ["What a great summer! Thanks for telling me!", "すてきな なつだったね！ おしえて くれて ありがとう！"]),

  L(347, "kiko", [
    T("Remember our field trip? What did you see?", "えんそく おぼえてる？ なにを みた？", [
      ["I saw a giant panda at the zoo.", "どうぶつえんで ジャイアントパンダを みたよ。", "Pandas are so cute!", "パンダって とても かわいいよね！"],
      ["I saw a big tree.", "おおきな きを みたよ。", "Yes! It was so tall!", "そう！ とても たかかったね！"],
    ]),
    T("How was it?", "どうだった？", [
      ["It was so cute!", "とても かわいかった！", "I want to see it again!", "また みたいな！"],
      ["It was so big!", "とても おおきかった！", "Yes! It was huge!", "そう！ すごく おおきかった！"],
      ["It was exciting!", "わくわく したよ！", "Me too! Great day!", "わたしも！ すてきな 1にち！"],
    ]),
    T("I took many photos with my camera! Now you ask me!", "カメラで しゃしんを たくさん とったの！ こんどは きみが きいてみて！", [
      ["What did you see?", "なにを みたの？", "I saw a big tree. It was so tall!", "おおきな きを みたの。とても たかかった！"],
      ["Did you see the monkeys?", "サルを みた？", "Yes! They were so funny!", "うん！ とても おもしろかったよ！"],
    ]),
    T("Did you eat lunch outside?", "おべんとうは そとで たべた？", [
      ["Yes! It was delicious.", "うん！ おいしかった。", "Lunch outside is the best!", "そとで たべる おべんとうは さいこう！"],
      ["Yes. I saw birds at lunch.", "うん。おべんとうの とき とりを みたよ。", "Wow! Tweet, tweet!", "わあ！ ピヨ ピヨ！"],
    ]),
    T("What was your favorite thing?", "いちばん よかった ものは なに？", [
      ["I saw a big elephant. It was great!", "おおきな ゾウを みたよ。すごかった！", "Elephants are amazing!", "ゾウって すごいよね！"],
      ["I saw a giraffe. It was so tall.", "キリンを みたよ。とても せが たかかった。", "Yes! So tall!", "そう！ たかいよね！"],
      ["I saw 〇〇.", "〇〇 を みたよ。", "Oh, nice!", "いいね！"],
    ]),
  ], ["What a fun field trip! Let's go again!", "たのしい えんそく だったね！ また いこうね！"]),

  L(348, "birimo", [
    T("I love food memories! What did you eat on your birthday?", "ぼく、たべものの おもいでが だいすき！ たんじょうびに なにを たべた？", [
      ["I ate a big cake.", "おおきな ケーキを たべたよ。", "Yum! I love cake!", "おいしそう！ ケーキ だいすき！"],
      ["I ate sushi with my family.", "かぞくと すしを たべたよ。", "Sushi! Lucky you!", "すし！ いいなあ！"],
    ]),
    T("Yum! How was it?", "おいしそう！ どうだった？", [
      ["It was delicious!", "おいしかった！", "I'm so hungry now!", "おなかが すいて きちゃった！"],
      ["It was very good!", "とても よかった！", "Lucky you!", "いいなあ！"],
    ]),
    T("I ate one hundred melon buns this year! Now you ask me!", "ぼくは ことし メロンパンを 100こ たべたよ！ こんどは きみが きいてみて！", [
      ["What did you eat at camp?", "キャンプで なにを たべたの？", "I ate curry and rice. It was delicious!", "カレーライスを たべたよ。おいしかった！"],
      ["Really? How was it?", "ほんとう？ どうだった？", "It was the best! My tummy was so full!", "さいこう だったよ！ おなかが いっぱい！"],
    ]),
    T("What did you eat for school lunch?", "きゅうしょくで なにを たべた？", [
      ["I ate fried chicken. It was crunchy.", "からあげを たべたよ。サクサク だった。", "Crunchy! My favorite!", "サクサク！ だいすき！"],
      ["I ate spaghetti.", "スパゲッティを たべたよ。", "Spaghetti! Slurp, slurp!", "スパゲッティ！ ツルツル！"],
    ]),
    T("Did you eat anything new this year?", "ことし はじめて たべた ものは ある？", [
      ["Yes! I ate a mango. It was sweet.", "うん！ マンゴーを たべたよ。あまかった。", "Mangoes are so sweet!", "マンゴーって あまいよね！"],
      ["No. I ate my favorite food a lot!", "ううん。すきな ものを たくさん たべたよ！", "Me too! Ha ha!", "ぼくも！ あはは！"],
    ]),
  ], ["Talking about food makes me hungry! Let's eat!", "たべものの はなしを したら おなかが すいた！ たべよう！"]),

  L(349, "haru", [
    T("Let's talk about school events! How was sports day?", "がっこうの ぎょうじの はなしを しよう！ うんどうかいは どうだった？", [
      ["It was exciting!", "わくわく したよ！", "Yes! I ran so fast!", "そう！ ぼく、すごく はやく はしったよ！"],
      ["It was fun! We had a relay.", "たのしかった！ リレーが あったよ。", "Yes! Our team was fast!", "そう！ ぼくたちの チーム、はやかったね！"],
    ]),
    T("We had tug-of-war, too! Did you pull hard?", "つなひきも あったね！ つよく ひっぱった？", [
      ["Yes! We pulled very hard.", "うん！ すごく つよく ひっぱった。", "Yeah! My hands hurt!", "うん！ てが いたかった！"],
      ["Yes! And our team won!", "うん！ それに わたしたちの チームが かったよ！", "Yay! Great job, team!", "やった！ チーム、すごい！"],
    ]),
    T("How was the school festival?", "がくえんさいは どうだった？", [
      ["It was fun. We had a stage show.", "たのしかった。ステージショーが あったよ。", "Yes! I sang a song!", "そう！ ぼく、うたを うたったよ！"],
      ["It was great! We had a cafe.", "すごく よかった！ カフェが あったよ。", "Yum! I had cake there!", "おいしかった！ ぼく、そこで ケーキを たべたよ！"],
    ]),
    T("I loved the festival! Now you ask me!", "がくえんさい、だいすき だった！ こんどは きみが きいてみて！", [
      ["How was sports day?", "うんどうかいは どうだった？", "It was exciting! I ran in the relay!", "わくわく したよ！ リレーで はしったんだ！"],
      ["How was the concert?", "おんがくかいは どうだった？", "It was great! We sang together!", "すごく よかった！ みんなで うたったね！"],
    ]),
    T("What was your favorite event?", "いちばん すきな ぎょうじは なに？", [
      ["Sports day! It was exciting!", "うんどうかい！ わくわく した！", "Me too! Let's run again!", "ぼくも！ また はしろう！"],
      ["The school festival! We had a play.", "がくえんさい！ げきが あったよ。", "Yes! You were a great actor!", "そう！ きみの えんぎ、すごかったよ！"],
    ]),
  ], ["What a great year of events!", "すてきな ぎょうじが いっぱいの 1ねん だったね！"]),

  L(350, "riko", [
    T("Welcome to our year talk show! Where did you go this year?", "1ねんの できごと トークショーへ ようこそ！ ことしは どこに いった？", [
      ["I went to the zoo in spring.", "はるに どうぶつえんへ いったよ。", "Nice! Spring is a good time!", "いいね！ はるは ちょうど いい きせつね！"],
      ["I went to the sea in summer.", "なつに うみへ いったよ。", "Fun! Splash, splash!", "たのしそう！ バシャ バシャ！"],
      ["I went to camp in summer.", "なつに キャンプに いったよ。", "Wow! Camping is fun!", "わあ！ キャンプ たのしいよね！"],
    ]),
    T("What did you see there?", "そこで なにを みた？", [
      ["I saw a big lion.", "おおきな ライオンを みたよ。", "Roar! So cool!", "ガオー！ かっこいい！"],
      ["I saw many stars.", "ほしを たくさん みたよ。", "Wow! So many stars!", "わあ！ ほしが いっぱい！"],
      ["I saw a big fish.", "おおきな さかなを みたよ。", "Wow! A big fish!", "わあ！ おおきな さかな！"],
    ]),
    T("How was it?", "どうだった？", [
      ["It was fun!", "たのしかった！", "I'm so happy for you!", "よかったね！"],
      ["It was beautiful!", "きれい だったよ！", "I want to see it, too!", "わたしも みたい！"],
    ]),
    T("Great story! Now you ask me!", "すてきな はなし！ こんどは きみが きいてみて！", [
      ["Where did you go?", "どこに いったの？", "I went to camp. I ate rice balls there!", "キャンプに いったの。そこで おにぎりを たべたよ！"],
      ["What did you see?", "なにを みたの？", "I saw many stars at camp!", "キャンプで ほしを たくさん みたよ！"],
    ]),
    T("What did you eat this year?", "ことしは なにを たべた？", [
      ["I ate a rice ball at camp. It was delicious.", "キャンプで おにぎりを たべたよ。おいしかった。", "Rice balls outside are the best!", "そとで たべる おにぎりは さいこう！"],
      ["I ate a big cake. It was sweet.", "おおきな ケーキを たべたよ。あまかった。", "Yum! Lucky you!", "おいしそう！ いいなあ！"],
    ]),
    T("Last question! What was the best event?", "さいごの しつもん！ いちばん よかった できごとは？", [
      ["I went to the zoo. It was so fun!", "どうぶつえんに いったこと。とても たのしかった！", "What a great memory!", "すてきな おもいでね！"],
      ["I saw fireworks. It was beautiful!", "はなびを みたこと。きれい だった！", "Boom! So pretty!", "ドーン！ とても きれい！"],
    ]),
  ], ["Thank you for joining our talk show!", "トークショーに でて くれて ありがとう！"]),

  L(351, "kiko", [
    T("Welcome to the interview contest! Who is your hero?", "インタビュー たいかいへ ようこそ！ きみの ヒーローは だれ？", [
      ["My hero is my coach.", "わたしの ヒーローは コーチ。", "Cool! Coaches are strong!", "かっこいい！ コーチって つよいよね！"],
      ["My hero is my mom.", "わたしの ヒーローは おかあさん。", "Nice! Moms are amazing!", "いいね！ おかあさんって すごいよね！"],
      ["My hero is a soccer player.", "わたしの ヒーローは サッカーせんしゅ。", "Cool! Soccer players are so fast!", "かっこいい！ サッカーせんしゅは とても はやいよね！"],
    ]),
    T("Cool! Why?", "いいね！ どうして？", [
      ["Because my hero is strong and kind.", "つよくて やさしいから。", "That's a real hero!", "ほんものの ヒーローね！"],
      ["Because my hero helps me a lot.", "たくさん たすけて くれるから。", "That's so nice!", "すてきね！"],
    ]),
    T("Next question! What is your favorite food?", "つぎの しつもん！ いちばん すきな たべものは なに？", [
      ["My favorite food is pizza.", "いちばん すきな たべものは ピザ。", "Yum! I love pizza!", "おいしいよね！ ピザ だいすき！"],
      ["It's ramen!", "ラーメン！", "Slurp! So good!", "ズルズル！ おいしいよね！"],
      ["My favorite food is 〇〇.", "いちばん すきな たべものは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("Now you interview me! Ask me a question!", "こんどは きみが わたしに インタビューして！ しつもんして！", [
      ["Who is your hero?", "きみの ヒーローは だれ？", "My hero is my grandma. She is so kind!", "わたしの ヒーローは おばあちゃん。とても やさしいの！"],
      ["What is your favorite food?", "いちばん すきな たべものは なに？", "My favorite food is fish! I like strawberries, too!", "いちばん すきな たべものは さかな！ いちごも すき！"],
    ]),
    T("Good question! One more, please!", "いい しつもん！ もう ひとつ どうぞ！", [
      ["What is your favorite color?", "いちばん すきな いろは なに？", "My favorite color is pink!", "いちばん すきな いろは ピンク！"],
      ["Who is your best friend?", "いちばんの なかよしは だれ？", "My best friend is Riko! She is so kind!", "いちばんの なかよしは リコ！ とても やさしいの！"],
    ]),
  ], ["You're a great interviewer!", "きみは すてきな インタビュアーね！"]),

  L(352, "birimo", [
    T("The big concert is coming! Look at the poster! When is the concert?", "おおきな コンサートが あるよ！ ポスターを みて！ コンサートは いつ？", [
      ["It's in December.", "12がつ だよ。", "December! So soon!", "12がつ！ もうすぐだ！"],
      ["It's in winter!", "ふゆ だよ！", "Winter! I'll wear a scarf!", "ふゆ！ マフラーを まいて いくね！"],
    ]),
    T("Where is it?", "どこで やるの？", [
      ["It's in the gym.", "たいいくかん だよ。", "The gym is big! Lots of seats!", "たいいくかんは ひろい！ せきが いっぱい！"],
      ["It's in the music hall.", "おんがくホール だよ。", "Wow! A real hall!", "わあ！ ほんものの ホールだ！"],
    ]),
    T("My bread party is coming, too! Now you ask me!", "ぼくの パンパーティーも もうすぐ！ こんどは きみが きいてみて！", [
      ["When is it?", "いつ なの？", "It's in March! Lots of bread!", "3がつ だよ！ パンが いっぱい！"],
      ["Where is the party?", "パーティーは どこ？", "It's in my kitchen! Come, come!", "ぼくの キッチン だよ！ おいで、おいで！"],
    ]),
    T("When is your birthday?", "きみの たんじょうびは いつ？", [
      ["It's in May.", "5がつ だよ。", "May! Flowers and sunshine!", "5がつ！ はなと おひさま！"],
      ["It's in October.", "10がつ だよ。", "October! I'll bake a cake!", "10がつ！ ケーキを やくね！"],
    ]),
    T("Where is your favorite toy?", "いちばん すきな おもちゃは どこに ある？", [
      ["It's in my room.", "じぶんの へやに あるよ。", "Let's play with it!", "いっしょに あそぼう！"],
      ["It's in my toy box!", "おもちゃばこの なか だよ！", "Ha ha! Let's play!", "あはは！ あそぼう！"],
    ]),
  ], ["See you at the concert! Bring some bread!", "コンサートで あおうね！ パンを もってきてね！"]),

  L(353, "haru", [
    T("Interview time! Which season do you like?", "インタビューの じかん！ どの きせつが すき？", [
      ["I like winter.", "ふゆが すき。", "Me too! Snow is fun!", "ぼくも！ ゆきって たのしいよね！"],
      ["I like summer.", "なつが すき。", "Summer is great!", "なつって いいよね！"],
      ["I like spring.", "はるが すき。", "Spring is so pretty!", "はるって きれいだよね！"],
    ]),
    T("Why do you like it?", "どうして すきなの？", [
      ["Because I can ski.", "スキーが できるから。", "Skiing is so fun!", "スキーって たのしいよね！"],
      ["Because I can swim in the sea.", "うみで およげるから。", "Swimming is fun!", "およぐのって たのしいよね！"],
      ["Because I can see flowers.", "はなが みられるから。", "Flowers are so pretty!", "はなって きれいだよね！"],
    ]),
    T("Summer is my favorite season! Now you ask me!", "なつは ぼくの いちばん すきな きせつ！ こんどは きみが きいてみて！", [
      ["Why do you like summer?", "どうして なつが すきなの？", "Because I can swim in the sea!", "うみで およげるから！"],
      ["Why do you like soccer?", "どうして サッカーが すきなの？", "Because I can run with my friends!", "ともだちと はしれるから！"],
    ]),
    T("How do you go to school?", "どうやって がっこうへ いく？", [
      ["I walk to school.", "あるいて いくよ。", "Me too! It's good exercise!", "ぼくも！ いい うんどうに なるね！"],
      ["I go by bus.", "バスで いくよ。", "Wow! A bus ride!", "わあ！ バスに のるんだね！"],
    ]),
    T("What food do you like? Why?", "どんな たべものが すき？ どうして？", [
      ["I like curry because it's yummy.", "カレーが すき。おいしいから。", "Me too! Curry is the best!", "ぼくも！ カレーは さいこう！"],
      ["I like apples because they're sweet.", "りんごが すき。あまいから。", "Yes! Sweet and crunchy!", "そう！ あまくて シャキシャキ！"],
    ]),
  ], ["Great answers! You know how to say why!", "いい こたえ！ りゆうを いうのが じょうずだね！"]),

  L(354, "riko", [
    T("It's the final round! You go first. Ask me a question!", "けっしょうよ！ きみが さきに どうぞ。しつもんして！", [
      ["Where do you want to go?", "どこに いきたい？", "I want to go to Egypt!", "エジプトに いきたい！"],
      ["How was your year?", "ことしは どうだった？", "It was great! I read fifty books!", "すごく よかった！ ほんを 50さつ よんだの！"],
    ]),
    T("Now I'll ask you. Where do you want to go?", "こんどは わたしが きくね。どこに いきたい？", [
      ["I want to go to Brazil. I can watch soccer there.", "ブラジルに いきたい。そこで サッカーが みられるよ。", "Wow! Brazil loves soccer!", "わあ！ ブラジルは サッカーが だいすきな くにね！"],
      ["I want to go to Hawaii. I can swim there.", "ハワイに いきたい。そこで およげるよ。", "Nice! The sea is so blue there!", "いいね！ そこの うみは とても あおいの！"],
    ]),
    T("I want to go to Egypt! It's my dream trip! Now you ask me!", "わたしは エジプトに いきたいの！ ゆめの りょこう！ こんどは きみが きいてみて！", [
      ["Why do you want to go to Egypt?", "どうして エジプトに いきたいの？", "Because I want to see the pyramids!", "ピラミッドが みたいから！"],
      ["Why Egypt?", "どうして エジプト？", "Because I love the pyramids!", "ピラミッドが だいすきだから！"],
    ]),
    T("Good question! How was your summer vacation?", "いい しつもん！ なつやすみは どうだった？", [
      ["It was fun! I went to the sea.", "たのしかった！ うみに いったよ。", "The sea! Lucky you!", "うみ！ いいなあ！"],
      ["It was great!", "すごく よかった！", "I'm happy for you!", "よかったね！"],
    ]),
    T("Last one! Now you ask me!", "さいごよ！ こんどは きみが きいてみて！", [
      ["How was the interview?", "インタビューは どうだった？", "It was so fun! Thank you!", "とても たのしかった！ ありがとう！"],
      ["Who do you want to meet?", "だれに あいたい？", "I want to meet a real astronaut!", "ほんものの うちゅうひこうしに あいたい！"],
    ]),
  ], ["You're a question champion!", "きみは しつもんの チャンピオンね！"]),

  L(355, "kiko", [
    T("You're the reporter today! Ask me a question!", "きょうは きみが レポーター！ わたしに しつもんして！", [
      ["What do you like?", "なにが すき？", "I like music! I sing every day.", "おんがくが すき！ まいにち うたうの。"],
      ["What sport do you like?", "どんな スポーツが すき？", "I like swimming!", "すいえいが すき！"],
    ]),
    T("Ask me why, too!", "どうしてかも きいてね！", [
      ["Why do you like it?", "どうして すきなの？", "Because it makes me happy!", "たのしい きもちに なるから！"],
      ["Why?", "どうして？", "Because it feels great!", "とても きもちいいから！"],
    ]),
    T("Now I'll ask you! What do you like?", "こんどは わたしが きくね！ きみは なにが すき？", [
      ["I like soccer.", "サッカーが すき。", "Cool!", "いいね！"],
      ["I like reading books.", "ほんを よむのが すき。", "Nice!", "すてき！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, nice!", "いいね！"],
    ]),
    T("Why do you like it?", "どうして すきなの？", [
      ["Because it's exciting!", "わくわく するから！", "I can see that! Your eyes are shining!", "わかる！ めが きらきら してる！"],
      ["Because I can do it with my friends.", "ともだちと できるから。", "Friends make it fun!", "ともだちと いっしょだと たのしいね！"],
    ]),
    T("What do you want to be?", "なにに なりたい？", [
      ["I want to be a teacher.", "せんせいに なりたい。", "Great! You can teach English!", "すてき！ えいごを おしえられるね！"],
      ["I want to be a soccer player.", "サッカーせんしゅに なりたい。", "Cool! I'll cheer for you!", "かっこいい！ おうえん するね！"],
    ]),
    T("That's all! How do you end the interview?", "これで おしまい！ インタビューの おわりは なんて いう？", [
      ["Thank you for the interview.", "インタビュー ありがとう。", "You're welcome! It was fun!", "どういたしまして！ たのしかった！"],
      ["Thank you for the interview. See you!", "インタビュー ありがとう。またね！", "You're welcome! See you!", "どういたしまして！ またね！"],
    ]),
  ], ["You're a question master!", "きみは しつもんの たつじんね！"]),

  L(356, "riko", [
    T("It's party time! Let's hang the balloons! Can you help me?", "パーティーの じかん！ ふうせんを かざろう！ てつだって くれる？", [
      ["Sure! I like balloons!", "いいよ！ ふうせん すき！", "Me too! Red and blue!", "わたしも！ あかと あお！"],
      ["OK! I can do it!", "わかった！ できるよ！", "Thanks! Up, up, up!", "ありがとう！ うえへ、うえへ！"],
    ]),
    T("Look, the guests are here! What do you say?", "みて、おきゃくさんが きたよ！ なんて いう？", [
      ["Welcome to the party!", "パーティーへ ようこそ！", "Perfect! They're smiling!", "かんぺき！ みんな にこにこ！"],
      ["Hello! Come in, please!", "こんにちは！ どうぞ はいって！", "Nice and friendly!", "やさしくて いいね！"],
    ]),
    T("Let's practice! I'm a new guest. Hello! Nice to meet you.", "れんしゅうしよう！ わたしは はじめての おきゃくさん。こんにちは！ はじめまして。", [
      ["Nice to meet you, too! I am the party helper.", "はじめまして！ わたしは パーティーの おてつだい です。", "Great! You're so welcoming!", "いいね！ おもてなし じょうずね！"],
      ["Nice to meet you! I am in Class 1.", "はじめまして！ 1くみ です。", "Good! Very friendly!", "いいね！ とても やさしい！"],
    ]),
    T("We have cake, too! Do you like cake?", "ケーキも あるよ！ ケーキは すき？", [
      ["Yes, I do! I like chocolate cake.", "うん、すき！ チョコレートケーキが すき。", "Me too! Let's eat it later!", "わたしも！ あとで たべよう！"],
      ["No, I don't. I like ice cream.", "ううん、すきじゃない。アイスクリームが すき。", "We have ice cream, too!", "アイスクリームも あるよ！"],
    ]),
    T("Let's greet the guests! Go!", "おきゃくさんに あいさつしよう！ どうぞ！", [
      ["Nice to meet you! I am the party helper.", "はじめまして！ パーティーの おてつだい です。", "Perfect! Everyone is happy!", "かんぺき！ みんな うれしそう！"],
      ["Welcome! Nice to meet you. I like games!", "ようこそ！ はじめまして。ゲームが すきです！", "Great! Let's play games!", "いいね！ ゲームを しよう！"],
    ]),
  ], ["Our party is starting! Let's have fun!", "パーティーが はじまるよ！ たのしもう！"]),

  L(357, "haru", [
    T("Look at the big cake! What can you do now?", "おおきな ケーキを みて！ いまは なにが できる？", [
      ["I can speak English!", "えいごが はなせるよ！", "Yes! You're so good!", "そう！ とても じょうずだよ！"],
      ["I can sing English songs.", "えいごの うたが うたえるよ。", "Wow! That's amazing!", "わあ！ すごいね！"],
      ["I can 〇〇.", "〇〇 が できるよ。", "Oh, nice!", "いいね！"],
    ]),
    T("Now make a wish! What do you want to do?", "さあ、ねがいごとを しよう！ なにが したい？", [
      ["I want to learn more words.", "もっと ことばを おぼえたい。", "Great wish!", "すてきな ねがいごと！"],
      ["I want friends around the world.", "せかいじゅうに ともだちが ほしい。", "Wow! A big wish!", "わあ！ おおきな ねがいごと！"],
    ]),
    T("English is so fun! Now you ask me!", "えいごって たのしいね！ こんどは きみが きいてみて！", [
      ["What can you do now?", "いまは なにが できる？", "I can speak English! I can sing songs, too!", "えいごが はなせるよ！ うたも うたえるよ！"],
      ["What do you want to do?", "なにが したい？", "I want to visit America!", "アメリカに いきたい！"],
    ]),
    T("Let's blow out the candles together! Ready?", "いっしょに ろうそくを ふきけそう！ いい？", [
      ["Yes! Let's blow out the candles!", "うん！ ろうそくを ふきけそう！", "One, two, three! Whoosh!", "いち、にの、さん！ フーッ！"],
      ["Ready! One, two, three!", "いいよ！ いち、にの、さん！", "Whoosh! We did it!", "フーッ！ できたね！"],
    ]),
    T("What do you want to try next year?", "らいねんは なにを やって みたい？", [
      ["I want to join a club.", "クラブに はいりたい。", "Great! You can do it!", "いいね！ きみなら できるよ！"],
      ["I want to read a big English book.", "えいごの あつい ほんを よみたい。", "Wow! Good luck!", "わあ！ がんばってね！"],
      ["I want to 〇〇.", "〇〇 したい。", "Oh, nice!", "いいね！"],
    ]),
  ], ["Let's eat cake! Happy party!", "ケーキを たべよう！ たのしい パーティー！"]),

  L(358, "riko", [
    T("Look at our photo album! What's your best memory?", "わたしたちの アルバムを みて！ いちばんの おもいでは なに？", [
      ["My best memory is camp.", "いちばんの おもいでは キャンプ。", "Yes! Camp was so fun!", "そう！ キャンプ、たのしかったね！"],
      ["My best memory is sports day.", "いちばんの おもいでは うんどうかい。", "Yes! You ran so fast!", "そう！ とても はやく はしったね！"],
      ["My best memory is the school festival.", "いちばんの おもいでは がくえんさい。", "Yes! The stage show was great!", "そう！ ステージショー、すてきだったね！"],
    ]),
    T("Tell me about another fun day! Where did you go?", "ほかの たのしかった ひの ことも おしえて！ どこに いったの？", [
      ["I went to the mountains. I saw stars there.", "やまに いったよ。そこで ほしを みたの。", "Wow! So many stars!", "わあ！ ほしが いっぱい！"],
      ["I went to the zoo in May.", "5がつに どうぶつえんに いったよ。", "Fun! Lots of animals!", "たのしそう！ どうぶつが いっぱい！"],
    ]),
    T("How was it?", "どうだった？", [
      ["It was wonderful!", "すばらしかった！", "I'm so happy for you!", "よかったね！"],
      ["It was so exciting!", "とても わくわく したよ！", "I can see that! You're smiling!", "わかる！ にこにこ してるもん！"],
    ]),
    T("Look at this photo! Now you ask me!", "この しゃしんを みて！ こんどは きみが きいてみて！", [
      ["What's your best memory?", "いちばんの おもいでは なに？", "My best memory is the star festival!", "いちばんの おもいでは ほしまつり！"],
      ["Where did you go?", "どこに いったの？", "We went to the star festival. It was beautiful!", "ほしまつりに いったの。きれい だったよ！"],
    ]),
    T("This was a wonderful year! How was your year?", "すばらしい 1ねん だった！ きみの 1ねんは どうだった？", [
      ["It was a great year!", "すてきな 1ねん だったよ！", "Yes! Thank you for everything!", "そう！ いろいろ ありがとう！"],
      ["It was fun! Thank you!", "たのしかった！ ありがとう！", "Thank you, too!", "わたしこそ ありがとう！"],
    ]),
  ], ["Let's make more memories together!", "いっしょに もっと おもいでを つくろうね！"]),

  L(359, "kiko", [
    T("Question game time! What did you learn this year?", "しつもんゲームの じかん！ ことしは なにを まなんだ？", [
      ["I learned many English words.", "えいごの ことばを たくさん まなんだよ。", "Wow! You know so many!", "わあ！ たくさん しってるね！"],
      ["I learned how to ask questions.", "しつもんの しかたを まなんだよ。", "Yes! You're a question master!", "そう！ しつもんの たつじんね！"],
    ]),
    T("Next question! Why do you like English?", "つぎの しつもん！ どうして えいごが すきなの？", [
      ["Because I can talk with new friends.", "あたらしい ともだちと はなせるから。", "That's a great reason!", "すてきな りゆうね！"],
      ["Because English songs are fun.", "えいごの うたが たのしいから。", "Me too! Let's sing!", "わたしも！ うたおう！"],
    ]),
    T("I learned lots of songs! Now you ask me!", "わたしは うたを たくさん まなんだよ！ こんどは きみが きいてみて！", [
      ["What did you learn this year?", "ことしは なにを まなんだ？", "I learned many songs! Let's sing one!", "うたを たくさん まなんだの！ 1きょく うたおう！"],
      ["Why do you like English?", "どうして えいごが すきなの？", "Because I can sing English songs!", "えいごの うたが うたえるから！"],
    ]),
    T("What do you want to learn next year?", "らいねんは なにを まなびたい？", [
      ["I want to learn more words.", "もっと ことばを まなびたい。", "Great! Let's learn together!", "いいね！ いっしょに まなぼう！"],
      ["I want to learn English songs.", "えいごの うたを まなびたい。", "Fun! I can teach you!", "たのしそう！ わたしが おしえて あげる！"],
    ]),
    T("Why do you want to learn that?", "どうして それを まなびたいの？", [
      ["Because I want to talk with friends.", "ともだちと はなしたいから。", "That's a wonderful reason!", "すばらしい りゆうね！"],
      ["Because I like singing.", "うたうのが すきだから。", "Let's sing together!", "いっしょに うたおう！"],
    ]),
  ], ["What a fun game! Let's play again!", "たのしい ゲーム だったね！ また あそぼう！"]),

  L(360, "birimo", [
    T("It's the Grand Finale party! Are you ready for your speech?", "グランドフィナーレ・パーティーだ！ スピーチの じゅんびは いい？", [
      ["Yes! I'm ready!", "うん！ じゅんび できた！", "Yay! Let's have fun!", "やった！ たのしもう！"],
      ["Yes, but I'm a little nervous.", "うん、でも ちょっと きんちょう してる。", "That's OK! You can do it!", "だいじょうぶ！ きみなら できる！"],
    ]),
    T("First, tell me! What can you do now?", "まず おしえて！ いまは なにが できる？", [
      ["I can speak English now!", "いまは えいごが はなせるよ！", "Yes! You're so good!", "そう！ とても じょうず！"],
      ["I can say lots of English words.", "えいごの ことばが たくさん いえるよ。", "Wow! That's amazing!", "わあ！ すごいね！"],
      ["I can 〇〇.", "〇〇 が できるよ。", "Oh, nice!", "いいね！"],
    ]),
    T("Wow! What's your best memory?", "わあ！ いちばんの おもいでは なに？", [
      ["My best memory is the party.", "いちばんの おもいでは パーティー。", "Me too! Cake and bread!", "ぼくも！ ケーキと パン！"],
      ["My best memory is the interview contest.", "いちばんの おもいでは インタビュー たいかい。", "Yes! You asked great questions!", "そう！ いい しつもんを したね！"],
      ["My best memory is camp.", "いちばんの おもいでは キャンプ。", "Yes! So many stars!", "そう！ ほしが いっぱい！"],
    ]),
    T("My best memory is eating bread! Now you ask me!", "ぼくの いちばんの おもいでは パンを たべた こと！ こんどは きみが きいてみて！", [
      ["Can you speak English now?", "いまは えいごが はなせる？", "Yes, I can! Listen! Bread, bread, bread!", "うん、はなせる！ きいて！ ブレッド、ブレッド、ブレッド！"],
      ["What do you want to do next?", "つぎは なにが したい？", "I want to eat more bread! Ha ha!", "もっと パンを たべたい！ あはは！"],
    ]),
    T("Now say thank you to your friends!", "さあ、ともだちに ありがとうを いおう！", [
      ["Thank you for a wonderful year!", "すばらしい 1ねんを ありがとう！", "Thank you, too!", "こちらこそ ありがとう！"],
      ["Thank you for everything!", "いろいろ ありがとう！", "You're welcome! I love you all!", "どういたしまして！ みんな だいすき！"],
    ]),
    T("Last, your big speech! Go!", "さいごに きみの おおきな スピーチ！ どうぞ！", [
      ["I can speak English now. Thank you for a wonderful year!", "いまは えいごが はなせます。すばらしい 1ねんを ありがとう！", "Yay! Everyone is clapping!", "やった！ みんな はくしゅ してる！"],
      ["My best memory is camp. Thank you for everything!", "いちばんの おもいでは キャンプ。いろいろ ありがとう！", "Yay! What a big voice!", "やった！ おおきな こえ！"],
    ]),
  ], ["What a wonderful finale! Let's speak English every day!", "すばらしい フィナーレ！ まいにち えいごを はなそうね！"]),
];
