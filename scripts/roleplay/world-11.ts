/**
 * run20 A: ワールド11（L301〜330・ゆめのみやこ）の ロールプレイ台本。
 * 小2（4〜6 ターン）。ほとんど 5 ターン、まとめ・はっぴょうの L305・L310・L320・L325・L329・L330 は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（L1〜400）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_11: LessonRolePlay[] = [
  L(301, "haru", [
    T("Welcome to the City of Dreams! Let's make our graduation album! What's your best memory?", "ゆめのみやこへ ようこそ！ そつぎょうアルバムを つくろう！ きみの いちばんの おもいでは？", [
      ["My best memory is our school trip.", "いちばんの おもいでは しゅうがくりょこう。", "Me too! The trip was so fun!", "ぼくも！ りょこう、すごく たのしかったね！"],
      ["My best memory is sports day.", "いちばんの おもいでは うんどうかい。", "Nice! You ran so fast!", "いいね！ すごく はやく はしってたね！"],
      ["My best memory is 〇〇.", "いちばんの おもいでは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("Look! Here's our school trip photo. We walked to an old castle. Was it fun?", "みて！ しゅうがくりょこうの しゃしんだよ。ふるい おしろまで あるいたね。たのしかった？", [
      ["Yes! It was so fun!", "うん！ すごく たのしかった！", "I was tired, but happy!", "ぼくは つかれたけど、たのしかった！"],
      ["Yes! The castle was big!", "うん！ おしろが おおきかった！", "Yes! It was so tall!", "そう！ とても たかかったね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What's your best memory?", "いちばんの おもいでは？", "My best memory is the school trip. I loved the castle!", "ぼくの いちばんの おもいでは しゅうがくりょこう。おしろが だいすき！"],
      ["Is your best memory the school trip?", "いちばんの おもいでは しゅうがくりょこう？", "Yes! We walked to an old castle!", "うん！ ふるい おしろまで あるいたね！"],
    ]),
    T("Let's pick a photo for the album! Which photo do you like?", "アルバムに いれる しゃしんを えらぼう！ どの しゃしんが すき？", [
      ["I like this photo. You jumped so high!", "この しゃしんが すき。すごく たかく とんでるね！", "Ha ha! That was sports day!", "あはは！ それは うんどうかいの ときだよ！"],
      ["I like the castle photo.", "おしろの しゃしんが すき。", "Me too! Let's put it in!", "ぼくも！ いれよう！"],
    ]),
    T("Now write your page! Tell me about your best memory.", "きみの ページを かこう！ いちばんの おもいでを おしえて。", [
      ["My best memory is the music festival.", "いちばんの おもいでは おんがくかい。", "Nice! I'll find a photo!", "いいね！ しゃしんを さがすね！"],
      ["My best memory is our school trip. We saw a castle.", "いちばんの おもいでは しゅうがくりょこう。おしろを みたよ。", "Great! It's a nice page!", "いいね！ すてきな ページ！"],
      ["My best memory is 〇〇.", "いちばんの おもいでは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
  ], ["Our album looks great! I love it!", "ぼくたちの アルバム、すてきだね！ だいすき！"]),

  L(302, "riko", [
    T("Look! These are our sports day photos! What's your best memory?", "みて！ うんどうかいの しゃしんよ！ きみの いちばんの おもいでは？", [
      ["My best memory is sports day.", "いちばんの おもいでは うんどうかい。", "Me too! It was so exciting!", "わたしも！ すごく わくわく したね！"],
      ["My best memory is the relay.", "いちばんの おもいでは リレー。", "Yes! Everyone cheered!", "そう！ みんな おうえん してたね！"],
    ]),
    T("What did you enjoy on sports day?", "うんどうかいで なにが たのしかった？", [
      ["I enjoyed the relay.", "リレーが たのしかった。", "Me too! You ran so fast!", "わたしも！ すごく はやかったね！"],
      ["I enjoyed tug-of-war.", "つなひきが たのしかった。", "Pull, pull! Our team won!", "ひっぱれ、ひっぱれ！ わたしたちの チームが かったね！"],
      ["I enjoyed the dance.", "ダンスが たのしかった。", "Yes! It was so fun!", "そう！ すごく たのしかった！"],
    ]),
    T("Look at this photo! We played tug-of-war. Do you remember?", "この しゃしんを みて！ つなひきを したね。おぼえてる？", [
      ["Yes! We pulled so hard!", "うん！ ちからいっぱい ひっぱったね！", "Yes! And we won!", "そう！ それで かったの！"],
      ["Yes! Our team won!", "うん！ ぼくたちの チームが かった！", "That's right! Hooray!", "そのとおり！ ばんざい！"],
    ]),
    T("Look at this one. Our class is cheering! Now you ask me!", "これも みて。わたしたちの クラスが おうえん してる！ こんどは きみが きいてみて！", [
      ["What did you enjoy?", "なにが たのしかった？", "I enjoyed the cheering! We were so loud!", "おうえんが たのしかった！ すごく おおきな こえ だったね！"],
      ["What's your best memory?", "いちばんの おもいでは？", "My best memory is the relay. I ran with my friends!", "わたしの いちばんの おもいでは リレー。ともだちと はしったの！"],
    ]),
    T("Let's write it in the album. What do you want to write?", "アルバムに かこう。なんて かきたい？", [
      ["My best memory is sports day. I enjoyed the relay.", "いちばんの おもいでは うんどうかい。リレーが たのしかった。", "Perfect! Let's put this photo in!", "かんぺき！ この しゃしんを いれよう！"],
      ["I enjoyed tug-of-war. It was fun!", "つなひきが たのしかった。たのしかったよ！", "Great! I'll glue the photo here!", "いいね！ ここに しゃしんを はるね！"],
      ["My best memory is 〇〇.", "いちばんの おもいでは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
  ], ["Our sports day page is done! It looks great!", "うんどうかいの ページ、できあがり！ すてきね！"]),

  L(303, "birimo", [
    T("I missed the school trip! Let's write words under the photos. What did you do?", "ぼく、しゅうがくりょこうに いけなかったんだ！ しゃしんの したに ことばを かこう。なにを したの？", [
      ["We visited an old temple.", "ふるい おてらを たずねたよ。", "Wow! I want to see it!", "わあ！ みて みたいな！"],
      ["We visited a big castle.", "おおきな おしろを たずねたよ。", "A castle! So cool!", "おしろ！ かっこいい！"],
      ["We visited Kyoto.", "きょうとを たずねたよ。", "Kyoto! It has many temples!", "きょうと！ おてらが たくさん あるね！"],
    ]),
    T("Look at this photo! What did you see there?", "この しゃしんを みて！ そこで なにを みたの？", [
      ["We saw a big temple.", "おおきな おてらを みたよ。", "Wow! It's so big!", "わあ！ すごく おおきいね！"],
      ["We saw deer in the park.", "こうえんで シカを みたよ。", "Deer! So cute!", "シカ！ かわいい！"],
    ]),
    T("I wanted to go, too! Now you ask me!", "ぼくも いきたかったな！ こんどは きみが きいてみて！", [
      ["What did you do?", "なにを したの？", "I stayed home. I made a paper castle!", "ぼくは いえに いたよ。かみの おしろを つくったんだ！"],
      ["Did you go to the park?", "こうえんに いったの？", "Yes! I flew a kite!", "うん！ たこあげを したよ！"],
    ]),
    T("Let's write a caption! What did you do at the temple?", "しゃしんの ことばを かこう！ おてらで なにを したの？", [
      ["I painted a picture of the temple.", "おてらの えを かいたよ。", "Wow! You're a great artist!", "わあ！ えが じょうずだね！"],
      ["We visited the temple and took photos.", "おてらを たずねて しゃしんを とったよ。", "Nice photos! Let's use them!", "すてきな しゃしん！ つかおう！"],
    ]),
    T("Last photo! What did you do at the castle?", "さいごの しゃしん！ おしろで なにを したの？", [
      ["We visited the castle. It was huge!", "おしろを たずねたよ。とても おおきかった！", "Huge! I want to go next time!", "おおきい！ こんどは ぼくも いきたい！"],
      ["We walked up many stairs.", "かいだんを たくさん のぼったよ。", "Wow! You're strong!", "わあ！ つよいね！"],
    ]),
  ], ["Great captions! Our album is so fun!", "すてきな ことばだね！ ぼくたちの アルバム、たのしい！"]),

  L(304, "kiko", [
    T("Let's make album pages! Look at my photo. This is me at the music festival. Now show me your photo!", "アルバムの ページを つくろう！ わたしの しゃしんを みて。これは おんがくかいの わたし。こんどは きみの しゃしんを みせて！", [
      ["This is me at sports day.", "これは うんどうかいの ぼく。", "You look so fast!", "すごく はやそう！"],
      ["This is me at the beach.", "これは うみに いった ときの ぼく。", "Fun! The sea looks blue!", "たのしそう！ うみが あおいね！"],
      ["This is me at 〇〇.", "これは 〇〇 の ときの ぼく。", "Oh, nice!", "いいね！"],
    ]),
    T("How was it?", "どうだった？", [
      ["It was fun!", "たのしかった！", "Yay! You smiled a lot!", "やったね！ たくさん わらってるね！"],
      ["It was exciting!", "わくわく した！", "Yes! I can see that!", "そう！ しゃしんで わかるよ！"],
      ["It was a little hard.", "ちょっと たいへん だった。", "But you did it!", "でも できたね！"],
    ]),
    T("I danced with my friends. We needed a lot of practice. Now you ask me!", "わたしは ともだちと おどったの。たくさん れんしゅうが ひつようだったよ。こんどは きみが きいてみて！", [
      ["How was it?", "どうだった？", "It was fun! But I was nervous.", "たのしかった！ でも どきどき したよ。"],
      ["Was it hard?", "たいへん だった？", "Yes! But it was fun!", "うん！ でも たのしかった！"],
    ]),
    T("Let's put another photo on your page. Which photo do you like?", "きみの ページに もう 1まい はろう。どの しゃしんが すき？", [
      ["This is me at the zoo. It was fun!", "これは どうぶつえんの ぼく。たのしかった！", "Cute! Look at the panda!", "かわいい！ パンダを みて！"],
      ["This is me at the park. It was sunny.", "これは こうえんの ぼく。はれてたよ。", "Nice! Let's glue it here!", "いいね！ ここに はろう！"],
    ]),
    T("What can we write at the top?", "いちばん うえに なんて かこうか？", [
      ["My Happy Year!", "たのしい 1ねん！", "Nice title! I'll write it big!", "いい タイトル！ おおきく かくね！"],
      ["It was a great year!", "すてきな 1ねん だった！", "I love it! So true!", "いいね！ ほんとうに そうだね！"],
    ]),
  ], ["Your page looks great! I love it!", "きみの ページ、すてき！ だいすき！"]),

  L(305, "haru", [
    T("Our graduation album is almost done! What's your best memory?", "そつぎょうアルバムが もうすぐ できるよ！ きみの いちばんの おもいでは？", [
      ["My best memory is the school trip. We visited Nara.", "いちばんの おもいでは しゅうがくりょこう。ならを たずねたよ。", "Me too! The deer were so cute!", "ぼくも！ シカが かわいかったね！"],
      ["My best memory is the music festival.", "いちばんの おもいでは おんがくかい。", "Nice! You sounded great!", "いいね！ すてきな おとだったよ！"],
      ["My best memory is 〇〇.", "いちばんの おもいでは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("Here's the music festival photo! What did you play?", "おんがくかいの しゃしんだよ！ なにを えんそう したの？", [
      ["I played the drums.", "ドラムを たたいたよ。", "Boom, boom! Cool!", "ドン ドン！ かっこいい！"],
      ["I played the recorder.", "リコーダーを ふいたよ。", "Nice! It sounded pretty!", "いいね！ きれいな おと だったよ！"],
      ["I sang a song.", "うたを うたったよ。", "Your voice was great!", "きみの こえ、すてき だったよ！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What's your best memory?", "いちばんの おもいでは？", "My best memory is the school trip. I fed the deer!", "ぼくの いちばんの おもいでは しゅうがくりょこう。シカに えさを あげたんだ！"],
      ["Is your best memory sports day?", "いちばんの おもいでは うんどうかい？", "No! My best memory is the school trip!", "ううん！ ぼくの いちばんの おもいでは しゅうがくりょこう！"],
    ]),
    T("Let's glue the photos! Can you pass me the glue?", "しゃしんを はろう！ のりを とって くれる？", [
      ["Sure! Here you are.", "いいよ！ はい、どうぞ。", "Thanks!", "ありがとう！"],
      ["OK! Here it is.", "うん！ はい、これ。", "Thank you!", "ありがとう！"],
    ]),
    T("Now let's write messages for our classmates. What do you want to write?", "こんどは クラスメートへの メッセージを かこう。なんて かきたい？", [
      ["Thank you, everyone!", "みんな、ありがとう！", "Nice! Short and sweet!", "いいね！ みじかくて すてき！"],
      ["My best memory is our class. Thank you!", "いちばんの おもいでは この クラス。ありがとう！", "That's so nice!", "すごく すてき！"],
      ["Let's be friends forever!", "ずっと ともだちで いようね！", "Yes! Forever!", "うん！ ずっとね！"],
    ]),
    T("Look! The album is done! How does it look?", "みて！ アルバムが できたよ！ どう？", [
      ["It looks great!", "すごく いいね！", "Yes! I'm so happy!", "うん！ とても うれしい！"],
      ["It's beautiful!", "きれい！", "Let's show everyone!", "みんなに みせよう！"],
    ]),
  ], ["Our album is the best! Let's show the class!", "ぼくたちの アルバム、さいこう！ クラスの みんなに みせよう！"]),

  L(306, "riko", [
    T("We had sports day last week! How was it?", "せんしゅう うんどうかいが あったね！ どうだった？", [
      ["It was exciting!", "わくわく した！", "Yes! I loved the relay!", "そう！ リレーが だいすき だった！"],
      ["It was fun, but I was tired.", "たのしかったけど、つかれた。", "Me too! We ran a lot!", "わたしも！ たくさん はしったね！"],
    ]),
    T("I was on the red team. What team were you on?", "わたしは あかぐみ だったの。きみは なにぐみ だった？", [
      ["I was on the white team.", "しろぐみ だったよ。", "Oh! We were on different teams!", "そうなの！ ちがう チーム だったね！"],
      ["I was on the red team, too!", "ぼくも あかぐみ だったよ！", "Yay! Go, red team!", "やった！ がんばれ、あかぐみ！"],
    ]),
    T("What other events did we have this year?", "ことし ほかに どんな がっこうの ぎょうじが あった？", [
      ["We had a music festival.", "おんがくかいが あったよ。", "Yes! You sang so well!", "そう！ うたが じょうず だったね！"],
      ["We had a school trip.", "しゅうがくりょこうが あったよ。", "Yes! It was so fun!", "そう！ すごく たのしかったね！"],
      ["We had a field trip to the zoo.", "どうぶつえんへの えんそくが あったよ。", "Yes! I saw a lion!", "そう！ ライオンを みたよ！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["How was the music festival?", "おんがくかいは どうだった？", "It was great! I played the piano!", "すてき だったよ！ わたしは ピアノを ひいたの！"],
      ["How was the school trip?", "しゅうがくりょこうは どうだった？", "It was fun! We saw a big temple!", "たのしかった！ おおきな おてらを みたね！"],
    ]),
    T("What do you want to tell your family?", "おうちの ひとに なにを つたえたい？", [
      ["We had sports day. It was exciting!", "うんどうかいが あったよ。わくわく した！", "Your family will be happy!", "おうちの ひと、きっと よろこぶね！"],
      ["We had a school trip. It was fun!", "しゅうがくりょこうが あったよ。たのしかった！", "Great! Tell them tonight!", "いいね！ こんや はなしてね！"],
    ]),
  ], ["What a great year! I want to run again!", "すてきな 1ねん だったね！ また はしりたいな！"]),

  L(307, "kiko", [
    T("Let's watch the sports day video! Look! How were the races?", "うんどうかいの ビデオを みよう！ みて！ きょうそうは どうだった？", [
      ["The races were exciting!", "きょうそうは わくわく したよ！", "Yes! Everyone ran so fast!", "そう！ みんな すごく はやかったね！"],
      ["They were so fast!", "すごく はやかったよ！", "Yes! Look at that!", "そう！ みて みて！"],
    ]),
    T("Here's the dance! How was the dance?", "ダンスだよ！ ダンスは どうだった？", [
      ["The dance was beautiful.", "ダンスは きれい だったよ。", "Thank you! We practiced a lot!", "ありがとう！ たくさん れんしゅう したの！"],
      ["It was so cool!", "すごく かっこよかった！", "Yay! I'm so happy!", "やった！ とても うれしい！"],
    ]),
    T("And here's the end. Look at our faces! How were we?", "そして さいごの ところ。みんなの かおを みて！ わたしたち、どんな ようす だった？", [
      ["We were tired but happy.", "つかれたけど うれしかった。", "Yes! It was a great day!", "そう！ すてきな ひ だったね！"],
      ["We were all smiling!", "みんな わらってたよ！", "Yes! Big smiles!", "そう！ にこにこ だね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["How was the relay?", "リレーは どうだった？", "It was exciting! My heart was beating fast!", "わくわく したよ！ むねが どきどき してたの！"],
      ["Were you tired?", "つかれた？", "Yes, I was! But I was happy!", "うん、つかれた！ でも うれしかった！"],
    ]),
    T("Look! It rained the day before. How were our shoes?", "みて！ まえの ひに あめが ふったの。わたしたちの くつは どう だった？", [
      ["Our shoes were so muddy!", "くつが どろどろ だったよ！", "Ha ha! Yes, very muddy!", "あはは！ そう、どろどろ！"],
      ["They were dirty!", "よごれてたよ！", "Yes! We washed them after!", "そう！ あとで あらったね！"],
    ]),
  ], ["That video was so fun! Let's watch it again!", "ビデオ、たのしかったね！ また みよう！"]),

  L(308, "riko", [
    T("The chorus contest is over! How was it?", "がっしょうコンクールが おわったね！ どうだった？", [
      ["It was fun! We sang together!", "たのしかった！ いっしょに うたったね！", "Yes! We sang so well!", "そう！ じょうずに うたえたね！"],
      ["It was great! We sang well!", "すごく よかった！ じょうずに うたえた！", "Yes! Our voices were beautiful!", "そう！ みんなの こえ、きれい だったね！"],
    ]),
    T("What did our teacher say?", "せんせいは なんて いった？", [
      ["Our teacher said, \"Well done!\"", "せんせいは「よく できたね！」って いったよ。", "Yes! I was so happy!", "そう！ とても うれしかった！"],
      ["She said, \"Great singing!\"", "「すてきな うた！」って いったよ。", "Yes! She smiled a lot!", "そう！ すごく にこにこ してたね！"],
    ]),
    T("What did your family say?", "おうちの ひとは なんて いった？", [
      ["My mom said, \"Beautiful!\"", "おかあさんは「きれい！」って いったよ。", "How nice!", "すてきね！"],
      ["My dad said, \"Great job!\"", "おとうさんは「よく がんばったね！」って いったよ。", "Your dad was proud!", "おとうさん、ほこらしかったのね！"],
    ]),
    T("We sang a song together. Now you ask me!", "みんなで いっしょに うたったね。こんどは きみが きいてみて！", [
      ["What did your grandma say?", "おばあちゃんは なんて いった？", "She said, \"Wonderful!\" I was so happy.", "「すばらしい！」って いったの。とても うれしかった。"],
      ["Was it fun?", "たのしかった？", "Yes! It was so fun!", "うん！ すごく たのしかった！"],
    ]),
    T("Let's tell the class! What can we say?", "クラスの みんなに つたえよう！ なんて いう？", [
      ["We had a chorus contest. We sang well!", "がっしょうコンクールが あったよ。じょうずに うたえた！", "Perfect! Let's tell them!", "かんぺき！ つたえよう！"],
      ["We had a contest. Our teacher said, \"Well done!\"", "コンクールが あったよ。せんせいは「よく できたね！」って いったよ。", "Great! Everyone will be happy!", "いいね！ みんな よろこぶね！"],
    ]),
  ], ["Let's sing again soon!", "また すぐ うたおうね！"]),

  L(309, "haru", [
    T("Birimo missed the school festival. Let's tell him about it! Were there many people?", "ビリモは がくえんさいに こられなかったんだ。おしえて あげよう！ ひとは たくさん いた？", [
      ["Yes! There were many people.", "うん！ ひとが たくさん いたよ。", "Yes! It was so busy!", "そう！ すごく にぎやか だったね！"],
      ["There were many families.", "かぞくが たくさん きてたよ。", "Yes! My grandma came, too!", "そう！ ぼくの おばあちゃんも きたよ！"],
    ]),
    T("What was in the gym?", "たいいくかんには なにが あった？", [
      ["There was a big stage.", "おおきな ステージが あったよ。", "Yes! We sang on it!", "そう！ そこで うたったね！"],
      ["There was a big poster.", "おおきな ポスターが あったよ。", "Yes! We drew it together!", "そう！ みんなで かいたね！"],
    ]),
    T("Our class had a booth. We sold cookies. Now you ask me!", "ぼくたちの クラスは おみせを だしたね。クッキーを うったよ。こんどは きみが きいてみて！", [
      ["Was there a game booth?", "ゲームの おみせは あった？", "Yes! There was a fishing game!", "うん！ つりゲームが あったよ！"],
      ["Were there many cookies?", "クッキーは たくさん あった？", "Yes! But we sold them all!", "うん！ でも ぜんぶ うれたよ！"],
    ]),
    T("What food was there?", "どんな たべものが あった？", [
      ["There were cookies and juice.", "クッキーと ジュースが あったよ。", "Yum! Our cookies were the best!", "おいしかった！ ぼくたちの クッキーが いちばん！"],
      ["There was curry and rice.", "カレーライスが あったよ。", "Yum! It smelled good!", "おいしそう だった！ いい におい だったね！"],
    ]),
    T("Let's write a note for Birimo! What do you want to write?", "ビリモに てがみを かこう！ なんて かきたい？", [
      ["We had a school festival. There were many people.", "がくえんさいが あったよ。ひとが たくさん いたよ。", "Great! Birimo will love it!", "いいね！ ビリモ、きっと よろこぶよ！"],
      ["There was a big stage. It was fun!", "おおきな ステージが あったよ。たのしかった！", "Nice! Let's give it to Birimo!", "いいね！ ビリモに わたそう！"],
    ]),
  ], ["Birimo will be so happy! Let's go!", "ビリモ、きっと よろこぶよ！ いこう！"]),

  L(310, "riko", [
    T("Let's make a class newspaper about sports day! What's the big news?", "うんどうかいの かべしんぶんを つくろう！ いちばんの ニュースは なに？", [
      ["We had sports day. It was exciting.", "うんどうかいが あったよ。わくわく した。", "Great start! I'll write that!", "いい はじまり！ それを かくね！"],
      ["We had sports day last week!", "せんしゅう うんどうかいが あったよ！", "Yes! That's our big news!", "そう！ それが いちばんの ニュース！"],
    ]),
    T("Who came to watch?", "だれが みに きた？", [
      ["There were many families.", "かぞくが たくさん きてたよ。", "Yes! My grandma was there, too!", "そう！ わたしの おばあちゃんも いたの！"],
      ["There were many people.", "ひとが たくさん いたよ。", "Yes! It was so busy!", "そう！ すごく にぎやか だったね！"],
    ]),
    T("What did our teacher say?", "せんせいは なんて いった？", [
      ["Our teacher said, \"Great running!\"", "せんせいは「よく はしったね！」って いったよ。", "Yes! I was so happy!", "そう！ とても うれしかった！"],
      ["She said, \"Well done!\"", "「よく できたね！」って いったよ。", "Yes! Let's write it!", "そう！ それを かこう！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["How was the relay?", "リレーは どうだった？", "It was exciting! Our team won!", "わくわく したよ！ わたしたちの チームが かったの！"],
      ["Were there medals?", "メダルは あった？", "Yes! There were gold medals!", "うん！ きんメダルが あったよ！"],
    ]),
    T("Let's pick a photo for the newspaper! Which photo do you like?", "しんぶんに のせる しゃしんを えらぼう！ どの しゃしんが すき？", [
      ["I like the relay photo. It was exciting!", "リレーの しゃしんが すき。わくわく した！", "Me too! Let's use it!", "わたしも！ それに しよう！"],
      ["I like the dance photo.", "ダンスの しゃしんが すき。", "Nice! Everyone is smiling!", "いいね！ みんな わらってる！"],
    ]),
    T("Let's read our news together! Ready?", "いっしょに ニュースを よもう！ いい？", [
      ["We had sports day. There were many families.", "うんどうかいが あったよ。かぞくが たくさん きてたよ。", "Great news! Let's put it on the wall!", "すてきな ニュース！ かべに はろう！"],
      ["It was exciting. Everyone did their best!", "わくわく した。みんな がんばったよ！", "Perfect! Let's put it up!", "かんぺき！ はりだそう！"],
    ]),
  ], ["Our class newspaper is done! Everyone will read it!", "かべしんぶんの できあがり！ みんなが よんで くれるね！"]),

  L(311, "kiko", [
    T("It's dream interview day! What do you want to be?", "きょうは ゆめ インタビューの ひ！ しょうらい なにに なりたい？", [
      ["I want to be a teacher.", "せんせいに なりたい。", "Nice! You're good at teaching!", "いいね！ おしえるのが じょうずだもんね！"],
      ["I want to be a soccer player.", "サッカーせんしゅに なりたい。", "Cool! You're so fast!", "かっこいい！ あしが はやいもんね！"],
      ["I want to be 〇〇.", "〇〇 に なりたい。", "That's a nice dream!", "すてきな ゆめだね！"],
    ]),
    T("What do you like to do?", "なにを するのが すき？", [
      ["I like playing soccer.", "サッカーを するのが すき。", "Me too! It's fun!", "わたしも！ たのしいよね！"],
      ["I like helping my friends.", "ともだちを てつだうのが すき。", "You're so kind!", "とても やさしいね！"],
      ["I like drawing.", "えを かくのが すき。", "Your pictures are great!", "きみの え、すてきだよ！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What do you want to be?", "しょうらい なにに なりたい？", "I want to be a singer! I love music!", "わたしは かしゅに なりたい！ おんがくが だいすき！"],
      ["Is your dream to be a singer?", "かしゅに なるのが ゆめなの？", "Yes! I love singing!", "うん！ うたうのが だいすき！"],
    ]),
    T("Let's think about jobs! Who helps sick people?", "しごとの ことを かんがえよう！ びょうきの ひとを たすけるのは だれ？", [
      ["Doctors help sick people.", "いしゃが びょうきの ひとを たすけるよ。", "Yes! Doctors are kind!", "そう！ おいしゃさんは やさしいね！"],
      ["Nurses help sick people.", "かんごしさんが びょうきの ひとを たすけるよ。", "Yes! Nurses are great, too!", "そう！ かんごしさんも すごいね！"],
    ]),
    T("Let's write your dream card! What do you want to write?", "ゆめカードを かこう！ なんて かきたい？", [
      ["I want to be a doctor.", "いしゃに なりたい。", "Great! You can help people!", "いいね！ ひとを たすけられるね！"],
      ["I want to be a baker.", "パンやさんに なりたい。", "Yum! I'll buy your bread!", "おいしそう！ きみの パンを かうね！"],
      ["I want to be 〇〇.", "〇〇 に なりたい。", "That's a nice dream!", "すてきな ゆめだね！"],
    ]),
  ], ["Your dream card is great! Good luck!", "きみの ゆめカード、すてき！ がんばってね！"]),

  L(312, "birimo", [
    T("Look at this bakery! It smells so good! Now you ask me!", "この パンやさんを みて！ すごく いい におい！ こんどは きみが きいてみて！", [
      ["What do you want to be?", "しょうらい なにに なりたい？", "I want to be a baker!", "ぼくは パンやさんに なりたい！"],
      ["Is your dream to be a baker?", "パンやさんに なるのが ゆめなの？", "Yes! I love this bakery!", "うん！ この パンやさん だいすき！"],
    ]),
    T("Why do I want to be a baker? Guess!", "ぼくは どうして パンやさんに なりたいと おもう？ あててね！", [
      ["Because you like bread!", "パンが すきだから！", "That's right! I love bread!", "あたり！ パンが だいすき なんだ！"],
      ["Because it smells good?", "いい においが するから？", "Yes! And bread is yummy!", "そう！ それに パンは おいしいし！"],
    ]),
    T("Now you! What do you want to be?", "こんどは きみ！ しょうらい なにに なりたい？", [
      ["I want to be a writer.", "さっかに なりたい。", "Wow, a writer!", "わあ、さっか！"],
      ["I want to be a bus driver.", "バスの うんてんしゅに なりたい。", "Cool! Beep, beep!", "かっこいい！ ブッブー！"],
      ["I want to be 〇〇.", "〇〇 に なりたい。", "Wow! Nice dream!", "わあ！ すてきな ゆめ！"],
    ]),
    T("Why do you want to be that?", "どうして それに なりたいの？", [
      ["Because I like stories.", "おはなしが すきだから。", "Nice reason! I like stories, too!", "いい りゆう！ ぼくも おはなし すき！"],
      ["Because I like buses.", "バスが すきだから。", "Ha ha! Good reason!", "あはは！ いい りゆう！"],
      ["Because it's fun!", "たのしいから！", "Great reason!", "いい りゆうだね！"],
    ]),
    T("Let's tell the baker! Say your dream and why!", "パンやさんに つたえよう！ ゆめと りゆうを いって！", [
      ["I want to be a writer. Because I like stories.", "さっかに なりたい。おはなしが すきだから。", "Wonderful reason!", "すばらしい りゆう！"],
      ["I want to be a baker. Because I like bread.", "パンやさんに なりたい。パンが すきだから。", "Me too! Let's be bakers together!", "ぼくも！ いっしょに パンやさんに なろう！"],
    ]),
  ], ["Wonderful dreams! Let's buy some bread!", "すてきな ゆめだね！ パンを かおう！"]),

  L(313, "haru", [
    T("Welcome to the sports center! What do you want to be?", "スポーツセンターへ ようこそ！ しょうらい なにに なりたい？", [
      ["I want to be a swimmer.", "すいえいの せんしゅに なりたい。", "Cool! The pool is over there!", "かっこいい！ プールは あっちだよ！"],
      ["I want to be a soccer player.", "サッカーせんしゅに なりたい。", "Nice! Let's kick a ball!", "いいね！ ボールを けろう！"],
      ["I want to be 〇〇.", "〇〇 に なりたい。", "That's a great dream!", "すてきな ゆめだね！"],
    ]),
    T("Look! People are training hard. What do you practice?", "みて！ みんな いっしょうけんめい れんしゅう してる。きみは なにを れんしゅう してる？", [
      ["I practice swimming every day.", "まいにち すいえいを れんしゅう してるよ。", "Wow! You're a strong swimmer!", "わあ！ およぐのが つよいね！"],
      ["I practice soccer every day.", "まいにち サッカーを れんしゅう してるよ。", "Great! Let's play together!", "いいね！ いっしょに やろう！"],
      ["I practice the piano every day.", "まいにち ピアノを れんしゅう してるよ。", "Wow! I want to hear it!", "わあ！ きいて みたいな！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["Why do you practice so hard?", "どうして そんなに がんばって れんしゅう するの？", "I want to be a fast runner!", "はやい ランナーに なりたいんだ！"],
      ["When do you practice?", "いつ れんしゅう するの？", "I practice running after school!", "ほうかごに はしる れんしゅうを するよ！"],
    ]),
    T("Look! There's a coach. What do coaches do?", "みて！ コーチが いるよ。コーチは なにを するの？", [
      ["Coaches help players.", "コーチは せんしゅを たすけるよ。", "Yes! They teach us a lot!", "そう！ たくさん おしえて くれるね！"],
      ["They teach sports.", "スポーツを おしえるよ。", "That's right!", "そのとおり！"],
    ]),
    T("Let's tell the coach about your dream! Ready? Go!", "コーチに きみの ゆめを つたえよう！ いい？ どうぞ！", [
      ["I want to be a swimmer. I practice swimming every day.", "すいえいの せんしゅに なりたい。まいにち すいえいを れんしゅう してるよ。", "Great! Keep going!", "いいね！ そのまま がんばって！"],
      ["I want to be a fast runner. I practice running every day.", "はやい ランナーに なりたい。まいにち はしる れんしゅうを してるよ。", "Me too! Let's run together!", "ぼくも！ いっしょに はしろう！"],
    ]),
  ], ["Practice makes you strong! Let's practice together!", "れんしゅうすると つよく なるね！ いっしょに れんしゅう しよう！"]),

  L(314, "riko", [
    T("Let's write letters to our future selves! What do you want to do better?", "みらいの じぶんへ てがみを かこう！ なにが もっと じょうずに なりたい？", [
      ["I want to run faster.", "もっと はやく はしりたい。", "Me too! Let's practice!", "わたしも！ れんしゅう しよう！"],
      ["I want to swim faster.", "もっと はやく およぎたい。", "Great! You can do it!", "いいね！ きみなら できる！"],
      ["I want to be taller!", "もっと せが たかく なりたい！", "Ha ha! Me too!", "あはは！ わたしも！"],
    ]),
    T("When you're older, what do you want to be?", "おとなに なったら、なにに なりたい？", [
      ["When I'm older, I want to be a teacher.", "おとなに なったら、せんせいに なりたい。", "Wow! Me too!", "わあ！ わたしも！"],
      ["When I'm older, I want to be a doctor.", "おとなに なったら、いしゃに なりたい。", "Great! You can help people!", "いいね！ ひとを たすけられるね！"],
      ["When I'm older, I want to be 〇〇.", "おとなに なったら、〇〇 に なりたい。", "What a nice dream!", "なんて すてきな ゆめ！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What do you want to be?", "なにに なりたい？", "I want to be a teacher! Like our teacher!", "わたしは せんせいに なりたい！ わたしたちの せんせい みたいに！"],
      ["What do you want to do better?", "なにが もっと じょうずに なりたい？", "I want to read faster!", "もっと はやく よめるように なりたい！"],
    ]),
    T("Let's draw a picture for the letter! Which picture do you like?", "てがみに えを かこう！ どの えが すき？", [
      ["I like the rocket picture!", "ロケットの えが すき！", "Cool! Your dream is big!", "かっこいい！ きみの ゆめは おおきいね！"],
      ["I like the star picture.", "ほしの えが すき。", "Pretty! Shine like a star!", "きれい！ ほしみたいに かがやいてね！"],
    ]),
    T("Let's write the last line! What do you want to write?", "さいごの 1ぎょうを かこう！ なんて かきたい？", [
      ["When I'm older, I want to be a pilot.", "おとなに なったら、パイロットに なりたい。", "Wow! Fly high!", "わあ！ たかく とんでね！"],
      ["My dream is bigger than the sky!", "ぼくの ゆめは そらより おおきい！", "I love that line!", "その ことば、だいすき！"],
    ]),
  ], ["Let's open our letters when we're older!", "おとなに なったら てがみを あけようね！"]),

  L(315, "kiko", [
    T("Welcome to Dream Radio! Today's guest is you! What do you want to be?", "ゆめラジオへ ようこそ！ きょうの ゲストは きみ！ しょうらい なにに なりたい？", [
      ["I want to be a singer.", "かしゅに なりたい。", "Wow! A singer!", "わあ！ かしゅ！"],
      ["I want to be a vet.", "じゅういに なりたい。", "Nice! You love animals!", "いいね！ どうぶつが すき なんだね！"],
      ["I want to be 〇〇.", "〇〇 に なりたい。", "What a nice dream!", "なんて すてきな ゆめ！"],
    ]),
    T("Why do you want to be that?", "どうして それに なりたいの？", [
      ["Because I like music.", "おんがくが すきだから。", "That's a nice dream.", "すてきな ゆめね。"],
      ["Because I love animals.", "どうぶつが だいすきだから。", "That's a nice reason!", "すてきな りゆう！"],
      ["Because it's fun!", "たのしいから！", "Great answer!", "いい こたえ！"],
    ]),
    T("What do you do for your dream?", "ゆめの ために なにを してる？", [
      ["I practice singing every day.", "まいにち うたの れんしゅうを してるよ。", "Wow! That's great!", "わあ！ すごいね！"],
      ["I read animal books.", "どうぶつの ほんを よんでるよ。", "Nice! You know a lot!", "いいね！ よく しってるね！"],
    ]),
    T("You're the host now! Ask me!", "こんどは きみが しかいしゃ！ わたしに きいて！", [
      ["What do you want to be?", "しょうらい なにに なりたい？", "I want to be a singer! Because I love music!", "わたしは かしゅに なりたい！ おんがくが だいすきだから！"],
      ["Is your dream to be a singer?", "かしゅに なるのが ゆめなの？", "Yes! Because I love music!", "うん！ おんがくが だいすきだから！"],
    ]),
    T("Thank you, guest! Any message for the listeners?", "ゲストさん、ありがとう！ きいている みんなに メッセージは？", [
      ["Follow your dream!", "ゆめに むかって すすもう！", "What a great message!", "すてきな メッセージ！"],
      ["I want to be a singer. Because I like music.", "かしゅに なりたい。おんがくが すきだから。", "That's a nice dream!", "すてきな ゆめね！"],
      ["Let's do our best!", "みんなで がんばろう！", "Yes! Great message!", "うん！ いい メッセージ！"],
    ]),
  ], ["Thank you for listening to Dream Radio!", "ゆめラジオを きいて くれて ありがとう！"]),

  L(316, "haru", [
    T("Look! A junior high club guide! What club do you want to join?", "みて！ ちゅうがっこうの ぶかつ しょうかいだよ！ なにぶに はいりたい？", [
      ["I want to join the tennis team.", "テニスぶに はいりたい。", "Cool! Tennis is fun!", "かっこいい！ テニスは たのしいよ！"],
      ["I want to join the basketball team.", "バスケットボールぶに はいりたい。", "Me too! Let's play together!", "ぼくも！ いっしょに やろう！"],
      ["I want to join 〇〇.", "〇〇 に はいりたい。", "Sounds fun!", "たのしそう！"],
    ]),
    T("Why do you want to join it?", "どうして はいりたいの？", [
      ["Because I like sports.", "スポーツが すきだから。", "Me too! Sports are fun!", "ぼくも！ スポーツは たのしいね！"],
      ["Because it looks fun!", "たのしそう だから！", "Yes! It does!", "うん！ たのしそう！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What club do you want to join?", "なにぶに はいりたい？", "I want to join the basketball team!", "ぼくは バスケットボールぶに はいりたい！"],
      ["Will you join the soccer team?", "サッカーぶに はいるの？", "No. I want to play basketball!", "ううん。ぼくは バスケットボールが したい！"],
    ]),
    T("Look at this player. He's so tall! Do you like basketball?", "この せんしゅを みて。すごく せが たかい！ きみは バスケットボール すき？", [
      ["Yes! I like basketball.", "うん！ バスケットボールが すき。", "Cool! Let's play after school!", "いいね！ ほうかごに やろう！"],
      ["No. I like soccer.", "ううん。サッカーが すき。", "Soccer is fun, too!", "サッカーも たのしいよね！"],
    ]),
    T("There's an art club and a music club! What other club looks fun?", "びじゅつぶと おんがくぶも あるよ。ほかに どの ぶかつが たのしそう？", [
      ["I want to join the art club. I like drawing.", "びじゅつぶに はいりたい。えを かくのが すき。", "Your drawings are great!", "きみの え、すてきだよ！"],
      ["I want to join the music club!", "おんがくぶに はいりたい！", "Nice! You can play the drums!", "いいね！ ドラムが たたけるね！"],
    ]),
  ], ["Junior high will be so fun!", "ちゅうがっこう、すごく たのしみだね！"]),

  L(317, "haru", [
    T("Look! Junior high uniforms! Let's try them on! How do I look?", "みて！ ちゅうがっこうの せいふく！ きてみよう！ ぼく、どう？", [
      ["You look cool!", "かっこいいよ！", "Thanks! You look great, too!", "ありがとう！ きみも にあってるよ！"],
      ["It's a little big!", "ちょっと おおきいね！", "Ha ha! I'll grow!", "あはは！ これから おおきく なるよ！"],
    ]),
    T("What do you want to do in junior high?", "ちゅうがっこうで なにが したい？", [
      ["I want to make many friends.", "ともだちを たくさん つくりたい。", "Me too! Let's make friends together!", "ぼくも！ いっしょに ともだちを つくろう！"],
      ["I want to study English hard.", "えいごを いっしょうけんめい べんきょう したい。", "Great! You can do it!", "いいね！ きみなら できるよ！"],
      ["I want to join a club.", "ぶかつに はいりたい。", "Sounds fun!", "たのしそう！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What do you want to do?", "なにが したい？", "I want to be the strongest player!", "いちばん つよい せんしゅに なりたい！"],
      ["Will you make many friends?", "ともだちを たくさん つくる？", "Yes! Many, many friends!", "うん！ たくさん たくさん！"],
    ]),
    T("There are many subjects in junior high. What do you want to study?", "ちゅうがっこうには きょうかが たくさん あるよ。なにを べんきょう したい？", [
      ["I want to study English.", "えいごを べんきょう したい。", "Me too! It's fun!", "ぼくも！ たのしいよね！"],
      ["I want to study math.", "すうがくを べんきょう したい。", "Wow! You're good at numbers!", "わあ！ かずが とくい なんだね！"],
      ["I want to study 〇〇.", "〇〇 を べんきょう したい。", "Oh, nice!", "いいね！"],
    ]),
    T("Let's write our junior high goals! What's your goal?", "ちゅうがっこうの もくひょうを かこう！ きみの もくひょうは？", [
      ["I want to make many friends. I want to study hard.", "ともだちを たくさん つくりたい。いっしょうけんめい べんきょう したい。", "Great goals!", "すてきな もくひょう！"],
      ["I want to run fast. I want to be strong!", "はやく はしりたい。つよく なりたい！", "You will!", "きっと なれるよ！"],
    ]),
  ], ["Junior high will be great! Let's do our best!", "ちゅうがっこう、たのしみ！ がんばろうね！"]),

  L(318, "riko", [
    T("Here's the club guide. Look at this! Which club is the biggest?", "ぶかつ ガイドよ。これを みて！ いちばん おおきな ぶかつは どれ？", [
      ["The soccer club is the biggest club.", "サッカーぶが いちばん おおきな ぶかつ だよ。", "That's right! It has many members!", "そのとおり！ メンバーが たくさん いるの！"],
      ["Is it the soccer club?", "サッカーぶ かな？", "Yes! The soccer club is the biggest!", "そう！ サッカーぶが いちばん おおきいの！"],
    ]),
    T("They practice after school. Do you like soccer?", "ほうかごに れんしゅう してるの。きみは サッカー すき？", [
      ["Yes! It's fun.", "うん！ たのしいよ。", "Me too! Let's play!", "わたしも！ やろう！"],
      ["No. I like tennis.", "ううん。テニスが すき。", "Tennis is fun, too!", "テニスも たのしいよね！"],
    ]),
    T("The art club is small. Now you ask me!", "びじゅつぶは ちいさいの。こんどは きみが きいてみて！", [
      ["Is the art club fun?", "びじゅつぶは たのしい？", "Yes! It's fun! I love drawing!", "うん！ たのしいよ！ えを かくのが だいすき！"],
      ["What club do you like?", "どの ぶかつが すき？", "I like the art club! It's small, but it's fun.", "わたしは びじゅつぶが すき！ ちいさいけど、たのしいの。"],
    ]),
    T("Look! The brass band is big, too. What do you think of it?", "みて！ すいそうがくぶも おおきいよ。どう おもう？", [
      ["It's fun and exciting!", "たのしくて わくわく するね！", "Yes! The music is so loud!", "そう！ おとが とても おおきいの！"],
      ["It's cool!", "かっこいい！", "Yes! I like the trumpet!", "そう！ わたしは トランペットが すき！"],
    ]),
    T("Let's make a club poster! What do you want to write?", "ぶかつの ポスターを つくろう！ なんて かきたい？", [
      ["The soccer club is the biggest club. It's fun!", "サッカーぶが いちばん おおきな ぶかつ。たのしいよ！", "Great poster!", "すてきな ポスター！"],
      ["The art club is small, but it's fun.", "びじゅつぶは ちいさいけど、たのしいよ。", "Nice! I'll draw a picture!", "いいね！ えを かくね！"],
    ]),
  ], ["Our club poster is great!", "わたしたちの ぶかつ ポスター、すてき！"]),

  L(319, "kiko", [
    T("It's club trial day! Look, badminton! This is the largest gym! Will you try it?", "たいけんにゅうぶの ひ！ みて、バドミントン！ ここは いちばん ひろい たいいくかん！ やって みる？", [
      ["Yes! Can I try it?", "うん！ やって みても いい？", "Sure! Here's a racket!", "もちろん！ はい、ラケット！"],
      ["Yes! It looks fun!", "うん！ たのしそう！", "Let's play together!", "いっしょに やろう！"],
    ]),
    T("Good hit! How was it?", "ナイス ショット！ どうだった？", [
      ["It was fun!", "たのしかった！", "You're good at it!", "じょうずだね！"],
      ["It was hard, but fun!", "むずかしかったけど、たのしかった！", "You'll get better!", "もっと じょうずに なるよ！"],
    ]),
    T("Next is the drama club! Look at this funny hat!", "つぎは えんげきぶ！ この おもしろい ぼうしを みて！", [
      ["Wow! Can I try it?", "わあ！ かぶって みても いい？", "Sure! Put it on!", "もちろん！ かぶって みて！"],
      ["Ha ha! It's so funny!", "あはは！ おもしろいね！", "Yes! The drama club is the funniest!", "そう！ えんげきぶが いちばん おもしろい！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["Which club was the funniest?", "どの ぶかつが いちばん おもしろかった？", "The drama club was the funniest!", "えんげきぶが いちばん おもしろかった！"],
      ["Which club do you like?", "どの ぶかつが すき？", "I like badminton! The older students are nice.", "バドミントンが すき！ せんぱいたちが やさしいの。"],
    ]),
    T("We tried so many clubs! What a day!", "たくさんの ぶかつを ためしたね！ なんて すてきな ひ！", [
      ["This is the happiest day!", "きょうは いちばん しあわせな ひ！", "Me too! I'm so happy!", "わたしも！ とても うれしい！"],
      ["I'm tired, but happy!", "つかれたけど、うれしい！", "Me too! Let's rest!", "わたしも！ やすもう！"],
    ]),
  ], ["What a fun trial day! See you in a club!", "たのしい たいけんにゅうぶ だったね！ ぶかつで あおうね！"]),

  L(320, "riko", [
    T("Let's share our club posters! What club do you want to join?", "ぶかつの ポスターを はっぴょう しよう！ なにぶに はいりたい？", [
      ["I want to join the tennis team.", "テニスぶに はいりたい。", "Me too! Let's be partners!", "わたしも！ ペアに なろう！"],
      ["I want to join the art club.", "びじゅつぶに はいりたい。", "Nice! You draw so well!", "いいね！ えが じょうずだもんね！"],
      ["I want to join 〇〇.", "〇〇 に はいりたい。", "Sounds fun!", "たのしそう！"],
    ]),
    T("Why do you want to join it?", "どうして はいりたいの？", [
      ["Because I like tennis.", "テニスが すきだから。", "Me too! I love tennis!", "わたしも！ テニス だいすき！"],
      ["Because I like drawing.", "えを かくのが すきだから。", "Your pictures are great!", "きみの え、すてきだよ！"],
      ["Because it's fun!", "たのしいから！", "Good reason!", "いい りゆう！"],
    ]),
    T("Look at my poster. It's the strongest team! Now you ask me!", "わたしの ポスターを みて。いちばん つよい チームよ！ こんどは きみが きいてみて！", [
      ["What club do you want to join?", "なにぶに はいりたい？", "I want to join the tennis team!", "わたしは テニスぶに はいりたい！"],
      ["Why do you like tennis?", "どうして テニスが すきなの？", "Because it's exciting!", "わくわく するから！"],
    ]),
    T("What can we draw on your poster?", "きみの ポスターに なにを かこうか？", [
      ["Let's draw a tennis racket!", "テニスの ラケットを かこう！", "Good idea!", "いい かんがえ！"],
      ["Let's draw a paintbrush!", "ふでを かこう！", "Nice! So colorful!", "いいね！ カラフル！"],
    ]),
    T("What's a good title?", "どんな タイトルが いい？", [
      ["It's the best club for me!", "わたしに いちばん いい ぶかつ！", "I love it!", "だいすき！"],
      ["Join us! It's fun!", "はいって！ たのしいよ！", "Great! Big letters!", "いいね！ おおきな もじで！"],
    ]),
    T("Now present your poster! Go!", "さあ、ポスターを はっぴょう して！ どうぞ！", [
      ["I want to join the tennis team. Because I like tennis.", "テニスぶに はいりたい。テニスが すきだから。", "Wonderful! Clap, clap!", "すばらしい！ パチ パチ！"],
      ["I want to join the art club. Because I like drawing.", "びじゅつぶに はいりたい。えを かくのが すきだから。", "Great! Nice and clear!", "いいね！ はっきり いえたね！"],
    ]),
  ], ["Great posters! I can't wait for junior high!", "すてきな ポスター！ ちゅうがっこうが まちどおしいね！"]),

  L(321, "haru", [
    T("Graduation is coming. Let's write thank-you cards! Who do you want to thank?", "もうすぐ そつぎょう。ありがとうカードを かこう！ だれに ありがとうを いいたい？", [
      ["I want to thank my friends.", "ともだちに ありがとうを いいたい。", "Nice! Friends are important!", "いいね！ ともだちは たいせつ だね！"],
      ["I want to thank my teacher.", "せんせいに ありがとうを いいたい。", "Great! Our teacher is so kind!", "いいね！ せんせいは とても やさしいね！"],
      ["I want to thank my family.", "かぞくに ありがとうを いいたい。", "Nice! Families help us a lot!", "いいね！ かぞくは たくさん たすけて くれるね！"],
    ]),
    T("What do you want to write?", "なんて かきたい？", [
      ["Thank you for your help.", "てつだって くれて ありがとう。", "That's simple and nice!", "わかりやすくて すてき！"],
      ["Thank you for everything.", "いろいろ ありがとう。", "Wonderful! Short and kind!", "すばらしい！ みじかくて やさしいね！"],
    ]),
    T("I could do something new this year! Now you ask me!", "ぼく、ことし あたらしい ことが できたんだ！ こんどは きみが きいてみて！", [
      ["What could you do?", "なにが できたの？", "I could swim 25 meters!", "25メートル およげたんだ！"],
      ["Could you swim far?", "とおくまで およげたの？", "Yes! I could swim 25 meters!", "うん！ 25メートル およげたよ！"],
    ]),
    T("What could you do this year?", "きみは ことし なにが できた？", [
      ["I could ride a unicycle!", "いちりんしゃに のれたよ！", "Wow! That's hard!", "わあ！ それは むずかしいよね！"],
      ["I could swim 25 meters, too!", "ぼくも 25メートル およげたよ！", "Wow! We did it!", "わあ！ ぼくたち、やったね！"],
      ["I could jump rope fifty times.", "なわとびが 50かい できたよ。", "Amazing!", "すごい！"],
    ]),
    T("Let's finish your card! Who helped you?", "カードを しあげよう！ だれが たすけて くれた？", [
      ["My friends! Thank you for your help!", "ともだち！ てつだって くれて ありがとう！", "Your friends will be happy!", "ともだち、きっと よろこぶよ！"],
      ["My teacher! Thank you for everything!", "せんせい！ いろいろ ありがとう！", "Wonderful card!", "すてきな カード！"],
    ]),
  ], ["Our thank-you cards are ready!", "ありがとうカード、できあがり！"]),

  L(322, "riko", [
    T("We're at the teachers' room. Let's say it politely! What do you say first?", "しょくいんしつに ついたよ。ていねいに いおうね！ さいしょに なんて いう？", [
      ["Excuse me. I would like to say thank you.", "しつれいします。ありがとうを いいたいです。", "Perfect! So polite!", "かんぺき！ とても ていねい！"],
      ["I would like to give you this letter.", "この てがみを わたしたいです。", "Nice! Very polite!", "いいね！ とても ていねい！"],
    ]),
    T("Now, I'm the teacher. Oh, how nice! Would you read your letter?", "こんどは わたしが せんせい。まあ、うれしい！ てがみを よんで くれる？", [
      ["Sure! Thank you for teaching us.", "はい！ おしえて くれて ありがとう ございます。", "That makes me so happy!", "とても うれしいわ！"],
      ["Yes! Thank you for your kind words.", "はい！ やさしい ことばを ありがとう ございます。", "How sweet!", "なんて やさしいの！"],
    ]),
    T("Now, my turn! Ask me to read my letter!", "つぎは わたしの ばん！ てがみを よんでって いって！", [
      ["Would you read your letter?", "てがみを よんで くれる？", "Sure! Thank you for teaching us. Your lessons were fun!", "はい！ おしえて くれて ありがとう ございます。じゅぎょうが たのしかったです！"],
      ["Can you read it?", "よんで くれる？", "Of course! Thank you for everything!", "もちろん！ いろいろ ありがとう ございます！"],
    ]),
    T("And these flowers are for her. What can we say?", "それから この はなたばは せんせいに。なんて いおうか？", [
      ["These flowers are for you.", "この はなたば、せんせいに どうぞ。", "Lovely! She will smile!", "すてき！ せんせい、にっこり するね！"],
      ["I would like to give you these flowers.", "この はなたばを わたしたいです。", "Very polite! Nice!", "とても ていねい！ いいね！"],
    ]),
    T("What else can we thank her for?", "ほかに なにの ありがとうを いいたい？", [
      ["Thank you for your help.", "てつだって くれて ありがとう ございます。", "Yes! She always helps us!", "そう！ いつも たすけて くれるね！"],
      ["Thank you for the fun lessons.", "たのしい じゅぎょうを ありがとう ございます。", "Yes! They were so fun!", "そう！ とても たのしかったね！"],
      ["Thank you for 〇〇.", "〇〇 を ありがとう ございます。", "That's so kind!", "とても やさしいね！"],
    ]),
  ], ["Our teacher will be so happy!", "せんせい、きっと とても よろこぶね！"]),

  L(323, "haru", [
    T("Let's exchange messages! This is for you!", "メッセージを こうかん しよう！ これ、きみに！", [
      ["Thank you for the card!", "カードを ありがとう！", "You're welcome! I wrote it last night.", "どういたしまして！ きのうの よるに かいたんだ。"],
      ["Thank you! It's so pretty!", "ありがとう！ とても きれい！", "I drew the flowers!", "はなは ぼくが かいたんだ！"],
    ]),
    T("It says, \"Thank you for being my friend.\" Do you know why?", "「ともだちで いて くれて ありがとう」って かいて あるよ。どうしてか わかる？", [
      ["No. Why?", "ううん。どうして？", "Because you helped me on my first day!", "さいしょの ひに たすけて くれたから！"],
      ["Yes! Because we played together!", "うん！ いっしょに あそんだから！", "That's right! You played with me every day!", "そのとおり！ まいにち あそんで くれたね！"],
    ]),
    T("Now write your message for me! What do you want to say?", "こんどは きみが ぼくに メッセージを かいて！ なんて いいたい？", [
      ["Thank you for being my friend.", "ともだちで いて くれて ありがとう。", "Oh, I'm so happy!", "わあ、とても うれしい！"],
      ["Thank you for playing with me.", "あそんで くれて ありがとう。", "It was so fun!", "すごく たのしかったね！"],
      ["You are my best friend!", "きみは いちばんの ともだち！", "You're my best friend, too!", "きみも ぼくの いちばんの ともだち だよ！"],
    ]),
    T("Why? Tell me why!", "どうして？ りゆうを おしえて！", [
      ["Because you were kind to me.", "やさしく して くれたから。", "That makes me happy!", "それは うれしいな！"],
      ["Because you always help me.", "いつも たすけて くれるから。", "I'm so happy!", "とても うれしい！"],
      ["Because you make me laugh!", "いつも わらわせて くれるから！", "Ha ha! I'm glad!", "あはは！ よかった！"],
    ]),
    T("Let's write one more line. How do you feel now?", "もう 1ぎょう かこう。いま どんな きもち？", [
      ["I'm happy because you're my friend.", "きみが ともだちだから うれしい。", "Me too! Best friends!", "ぼくも！ いちばんの ともだち！"],
      ["I'm happy because we had fun.", "たのしかったから うれしい。", "Yes! So much fun!", "うん！ すごく たのしかった！"],
    ]),
  ], ["Best friends forever! Let's play tomorrow!", "ずっと いちばんの ともだち！ あした あそぼうね！"]),

  L(324, "birimo", [
    T("Let's make a message board for our teacher! It's a secret! What do you want to write?", "せんせいに よせがきを つくろう！ ないしょだよ！ なんて かきたい？", [
      ["Thank you for your kind words.", "やさしい ことばを ありがとう。", "Nice! She will love it!", "いいね！ きっと よろこぶよ！"],
      ["Thank you for teaching us.", "おしえて くれて ありがとう。", "Great! I'll write it big!", "いいね！ おおきく かくね！"],
    ]),
    T("Now write about you! What could you do because of her?", "こんどは きみの こと！ せんせいの おかげで なにが できた？", [
      ["Because of you, I could speak English.", "せんせいの おかげで、えいごが はなせたよ。", "Wow! That's a great message!", "わあ！ すてきな メッセージ！"],
      ["Because of you, I could read English books.", "せんせいの おかげで、えいごの ほんが よめたよ。", "Amazing!", "すごい！"],
      ["Because of you, I could 〇〇.", "せんせいの おかげで、〇〇 が できたよ。", "Oh, nice!", "いいね！"],
    ]),
    T("I'll write one, too! Now you ask me!", "ぼくも かくよ！ こんどは きみが きいてみて！", [
      ["What do you want to write?", "なんて かきたい？", "Because of you, I could make many friends!", "せんせいの おかげで、ともだちが たくさん できた！"],
      ["What color pen do you want?", "なにいろの ペンが いい？", "Red! I love red!", "あか！ あかが だいすき！"],
    ]),
    T("Let's add one more line! What else?", "もう 1ぎょう たそう！ ほかには？", [
      ["Thank you for everything!", "いろいろ ありがとう！", "Perfect! Short and sweet!", "かんぺき！ みじかくて すてき！"],
      ["I would like to see you again.", "また あいたいです。", "That's so sweet!", "とても やさしいね！"],
    ]),
    T("She's coming! Quick! Let's hide it!", "せんせいが くるよ！ はやく！ かくそう！", [
      ["Hurry! Put it behind the desk!", "いそいで！ つくえの うしろに おいて！", "Phew! That was close!", "ふう！ あぶなかった！"],
      ["Let's give it to her at the party!", "パーティーで わたそう！", "Good idea! It's our secret!", "いい かんがえ！ ぼくたちの ひみつ！"],
    ]),
  ], ["She will be so surprised!", "せんせい、きっと びっくり するね！"]),

  L(325, "haru", [
    T("The party is ready! When she comes in, what do we say?", "パーティーの じゅんび できた！ せんせいが はいって きたら、なんて いう？", [
      ["Surprise!", "サプライズ！", "Yes! Let's say it loud!", "うん！ おおきな こえで いおう！"],
      ["Surprise! Thank you for teaching us English!", "サプライズ！ えいごを おしえて くれて ありがとう！", "Perfect! She will be so happy!", "かんぺき！ きっと とても よろこぶよ！"],
    ]),
    T("Let's practice! I'll be the teacher. Oh my! What's this?", "れんしゅう しよう！ ぼくが せんせいの やくね。まあ！ これは なに？", [
      ["It's a thank-you party for you!", "せんせいへの ありがとうパーティー です！", "Oh, I'm so happy!", "まあ、とても うれしい！"],
      ["It's a surprise party!", "サプライズ パーティー です！", "Wow! I didn't know!", "わあ！ しらなかった！"],
    ]),
    T("Now give the message! Go!", "さあ、メッセージを わたして！ どうぞ！", [
      ["I would like to give you this message.", "この メッセージを わたしたいです。", "Lovely! I'm so happy!", "すてき！ とても うれしい！"],
      ["I would like to read this letter.", "この てがみを よみたいです。", "Oh, how nice!", "まあ、うれしい！"],
    ]),
    T("Please read it!", "よんで みて！", [
      ["Thank you for teaching us English.", "えいごを おしえて くれて ありがとう ございます。", "You're welcome! You all did your best!", "どういたしまして！ みんな よく がんばったね！"],
      ["We did our best because you helped us.", "せんせいが たすけて くれたから、がんばれました。", "Oh, that's so kind!", "まあ、なんて やさしいの！"],
    ]),
    T("Now, the present! What do we say?", "つぎは プレゼント！ なんて いう？", [
      ["This is for you!", "これ、せんせいに！", "Thank you! It's beautiful!", "ありがとう！ きれいね！"],
      ["I would like to give you these flowers.", "この はなたばを わたしたいです。", "Thank you! They smell so nice!", "ありがとう！ とても いい におい！"],
    ]),
    T("Let's sing a song for her! Which song do you want to sing?", "せんせいに うたを うたおう！ どの うたを うたいたい？", [
      ["Let's sing our class song!", "クラスの うたを うたおう！", "Yes! One, two, three!", "うん！ いち、に、さん！"],
      ["Let's sing the graduation song.", "そつぎょうの うたを うたおう。", "Good idea! She loves it!", "いい かんがえ！ せんせい、あの うた だいすき だもんね！"],
    ]),
  ], ["What a happy party! I'm so glad!", "とても たのしい パーティー！ うれしいな！"]),

  L(326, "riko", [
    T("Let's write dream speeches! First, your best memory. What's your best memory?", "ゆめの スピーチを かこう！ まずは いちばんの おもいで。きみの いちばんの おもいでは？", [
      ["My best memory is the school trip.", "いちばんの おもいでは しゅうがくりょこう。", "Nice! A great start!", "いいね！ すてきな はじまり！"],
      ["My best memory is sports day.", "いちばんの おもいでは うんどうかい。", "Good! I remember it!", "いいね！ わたしも おぼえてる！"],
      ["My best memory is 〇〇.", "いちばんの おもいでは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("Next, your dream! What do you want to be?", "つぎは ゆめ！ しょうらい なにに なりたい？", [
      ["My dream is to be a teacher.", "ぼくの ゆめは せんせいに なること。", "Wonderful! Like our teacher!", "すばらしい！ わたしたちの せんせい みたい！"],
      ["My dream is to be a vet.", "ぼくの ゆめは じゅういに なること。", "Cool! You love animals!", "かっこいい！ どうぶつが すきだもんね！"],
      ["My dream is to be 〇〇.", "ぼくの ゆめは 〇〇 に なること。", "That's a great dream!", "すてきな ゆめね！"],
    ]),
    T("Last, the reason. Why?", "さいごは りゆう。どうして？", [
      ["Because I want to teach children.", "こどもたちに おしえたいから。", "Good! That's a great reason!", "いいね！ すてきな りゆうだね！"],
      ["Because I love animals.", "どうぶつが だいすきだから。", "Great reason!", "いい りゆう！"],
      ["Because it's fun!", "たのしいから！", "Nice reason!", "いい りゆうね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What's your dream?", "きみの ゆめは？", "My dream is to be a teacher! Because I like children.", "わたしの ゆめは せんせいに なること！ こどもが すきだから。"],
      ["What's your best memory?", "いちばんの おもいでは？", "My best memory is sports day. I enjoyed the relay!", "わたしの いちばんの おもいでは うんどうかい。リレーが たのしかったの！"],
    ]),
    T("Now read your dream and your reason! Go!", "ゆめと りゆうを よんで みて！ どうぞ！", [
      ["My dream is to be a vet. Because I love animals.", "ぼくの ゆめは じゅういに なること。どうぶつが だいすきだから。", "Wonderful speech!", "すばらしい スピーチ！"],
      ["My dream is to be a teacher. Because I like children.", "ぼくの ゆめは せんせいに なること。こどもが すきだから。", "Great! Nice and clear!", "いいね！ はっきり いえたね！"],
    ]),
  ], ["Your speech is great! Let's practice more!", "きみの スピーチ、すてき！ もっと れんしゅう しようね！"]),

  L(327, "birimo", [
    T("Welcome to the dream quiz show! A girl loves music. She sings every day. What does she want to be?", "ゆめ クイズショーへ ようこそ！ おんがくが だいすきな おんなのこ。まいにち うたうよ。なにに なりたい？", [
      ["She wants to be a singer!", "かしゅに なりたいんだ！", "Correct! One point!", "せいかい！ 1てん！"],
      ["She wants to be a piano teacher?", "ピアノの せんせいに なりたいの？", "Good try! She wants to be a singer!", "おしい！ かしゅに なりたいんだよ！"],
    ]),
    T("Next card! A boy loves basketball. He's very tall! Guess his dream!", "つぎの カード！ バスケットボールが だいすきな おとこのこ。せが とても たかいよ！ ゆめを あててね！", [
      ["He wants to be a basketball player!", "バスケットボールの せんしゅに なりたいんだ！", "Correct! One more point!", "せいかい！ もう 1てん！"],
      ["He wants to join the basketball team!", "バスケットボールぶに はいりたいんだ！", "Yes! One more point!", "そう！ もう 1てん！"],
    ]),
    T("Your turn! Give me a quiz!", "きみの ばん！ クイズを だして！", [
      ["She loves animals. What does she want to be?", "どうぶつが だいすき。なにに なりたい？", "I know! She wants to be a vet!", "わかった！ じゅういに なりたいんだ！"],
      ["He likes bread. What does he want to be?", "パンが すき。なにに なりたい？", "Easy! He wants to be a baker!", "かんたん！ パンやさんに なりたいんだ！"],
    ]),
    T("My turn! This boy likes children. Guess his dream!", "ぼくの ばん！ この おとこのこは こどもが すき。ゆめを あててね！", [
      ["He wants to be a teacher!", "せんせいに なりたいんだ！", "Correct! One more point!", "せいかい！ もう 1てん！"],
      ["He wants to be a doctor?", "いしゃに なりたいの？", "Good try! He wants to be a teacher!", "おしい！ せんせいに なりたいんだよ！"],
    ]),
    T("Last one from you! Ready?", "さいごは きみから！ いい？", [
      ["She likes stories. Guess her dream!", "おはなしが すき。ゆめを あててね！", "I know! She wants to be a writer!", "わかった！ さっかに なりたいんだ！"],
      ["He likes trains. Guess his dream!", "でんしゃが すき。ゆめを あててね！", "Easy! He wants to be a train driver!", "かんたん！ でんしゃの うんてんしゅに なりたいんだ！"],
    ]),
  ], ["What a fun quiz show! You got so many points!", "たのしい クイズショー だったね！ たくさん てんを とったね！"]),

  L(328, "kiko", [
    T("Let's practice your speech on the stage! How do you start?", "ステージで スピーチの れんしゅうを しよう！ どうやって はじめる？", [
      ["Hello, everyone. Let me tell you about my dream.", "みなさん、こんにちは。ぼくの ゆめに ついて はなします。", "Great start! Nice and clear!", "いい はじまり！ はっきり してるね！"],
      ["Let me tell you about my dream.", "ぼくの ゆめに ついて はなします。", "Good! Keep going!", "いいね！ つづけて！"],
    ]),
    T("Good! Now tell me your dream!", "いいね！ じゃあ、きみの ゆめを おしえて！", [
      ["My dream is to be a soccer player.", "ぼくの ゆめは サッカーせんしゅに なること。", "Cool!", "かっこいい！"],
      ["My dream is to be a singer.", "ぼくの ゆめは かしゅに なること。", "Nice!", "いいね！"],
      ["My dream is to be 〇〇.", "ぼくの ゆめは 〇〇 に なること。", "What a nice dream!", "すてきな ゆめ！"],
    ]),
    T("That was a little fast. Can you speak more slowly?", "ちょっと はやかったよ。もっと ゆっくり はなせる？", [
      ["OK! Let me tell you about my dream.", "うん！ ぼくの ゆめに ついて はなします。", "Much better! Nice and slow!", "ずっと いいね！ ゆっくりで いいよ！"],
      ["Sure! I'll speak slowly.", "いいよ！ ゆっくり はなすね。", "Thank you! Much better!", "ありがとう！ ずっと いいね！"],
    ]),
    T("How do you end the speech?", "スピーチの おわりは どう する？", [
      ["Thank you for listening.", "きいて くれて ありがとう。", "Perfect! Bow, too!", "かんぺき！ おじぎも してね！"],
      ["That's my dream. Thank you for listening.", "それが ぼくの ゆめです。きいて くれて ありがとう。", "Wonderful! Clap, clap!", "すばらしい！ パチ パチ！"],
    ]),
    T("I'll give my speech, too. Now you ask me!", "わたしも スピーチ するね。こんどは きみが きいてみて！", [
      ["Can I hear your speech?", "スピーチを きかせて くれる？", "Sure! Let me tell you about my dream. I want to be a singer!", "いいよ！ わたしの ゆめに ついて はなします。わたしは かしゅに なりたい！"],
      ["What's your dream?", "きみの ゆめは？", "My dream is to be a singer! Thank you for listening!", "わたしの ゆめは かしゅに なること！ きいて くれて ありがとう！"],
    ]),
  ], ["Great rehearsal! You're ready for the stage!", "すてきな リハーサル！ ステージの じゅんび ばっちり！"]),

  L(329, "haru", [
    T("Let's walk around the City of Dreams! Look, the tallest tower! What's your best memory?", "ゆめのみやこを さんぽ しよう！ みて、いちばん たかい とう！ きみの いちばんの おもいでは？", [
      ["My best memory is sports day.", "いちばんの おもいでは うんどうかい。", "Me too! It was so exciting!", "ぼくも！ すごく わくわく したね！"],
      ["My best memory is the school trip.", "いちばんの おもいでは しゅうがくりょこう。", "Yes! The castle was so big!", "そう！ おしろが すごく おおきかったね！"],
      ["My best memory is 〇〇.", "いちばんの おもいでは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("This is the music hall. We had a music festival here. How was it?", "ここは おんがくホール。ここで おんがくかいが あったね。どうだった？", [
      ["It was exciting!", "わくわく した！", "Yes! You played so well!", "そう！ じょうずに えんそう してたね！"],
      ["It was fun! I played the drums.", "たのしかった！ ドラムを たたいたよ。", "Boom, boom! Cool!", "ドン ドン！ かっこいい！"],
    ]),
    T("Here's the junior high school! What club do you want to join?", "ちゅうがっこうだよ！ なにぶに はいりたい？", [
      ["I want to join the art club.", "びじゅつぶに はいりたい。", "Nice! You draw so well!", "いいね！ えが じょうずだもんね！"],
      ["I want to join the soccer team.", "サッカーぶに はいりたい。", "Cool! Let's play together!", "かっこいい！ いっしょに やろう！"],
      ["I want to join 〇〇.", "〇〇 に はいりたい。", "Sounds fun!", "たのしそう！"],
    ]),
    T("Look, the bakery! What do you want to be?", "みて、パンやさん！ しょうらい なにに なりたい？", [
      ["I want to be a teacher.", "せんせいに なりたい。", "Wonderful! You're so kind!", "すばらしい！ とても やさしいもんね！"],
      ["I want to be a baker. Because I like bread.", "パンやさんに なりたい。パンが すきだから。", "Yum! I'll buy your bread!", "おいしそう！ きみの パンを かうね！"],
      ["I want to be 〇〇.", "〇〇 に なりたい。", "That's a great dream!", "すてきな ゆめだね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What do you want to be?", "しょうらい なにに なりたい？", "I want to be a basketball player!", "ぼくは バスケットボールの せんしゅに なりたい！"],
      ["What club do you want to join?", "なにぶに はいりたい？", "I want to join the basketball team!", "ぼくは バスケットボールぶに はいりたい！"],
    ]),
    T("This was a great walk. Anything to say to your friends?", "すてきな さんぽ だったね。ともだちに なにか いいたい ことは ある？", [
      ["Thank you for being kind to me.", "やさしく して くれて ありがとう。", "You're kind, too!", "きみも やさしいよ！"],
      ["Thank you for everything!", "いろいろ ありがとう！", "Thank you, too!", "こちらこそ ありがとう！"],
    ]),
  ], ["I love the City of Dreams! What a great walk!", "ゆめのみやこ、だいすき！ すてきな さんぽ だったね！"]),

  L(330, "riko", [
    T("Welcome to the Grade 6 show! I'm a little nervous. Are you ready?", "6ねんせい はっぴょうかいへ ようこそ！ わたし、ちょっと どきどき してる。じゅんび いい？", [
      ["Yes! I'm ready!", "うん！ じゅんび できた！", "Great! Let's do our best!", "よかった！ がんばろうね！"],
      ["Yes, but I'm a little nervous, too.", "うん、でも ぼくも ちょっと どきどき する。", "That's OK! We can do it together!", "だいじょうぶ！ いっしょなら できるよ！"],
    ]),
    T("First, your best memory! Go!", "まずは いちばんの おもいで！ どうぞ！", [
      ["My best memory is the school trip.", "いちばんの おもいでは しゅうがくりょこう。", "Nice! Big voice!", "いいね！ おおきな こえ！"],
      ["My best memory is the music festival.", "いちばんの おもいでは おんがくかい。", "Great! I remember that!", "いいね！ わたしも おぼえてる！"],
      ["My best memory is 〇〇.", "いちばんの おもいでは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("Next, your dream!", "つぎは ゆめ！", [
      ["My dream is to be a singer.", "ぼくの ゆめは かしゅに なること。", "Wonderful! Sing for us someday!", "すばらしい！ いつか うたって きかせてね！"],
      ["My dream is to be a soccer player.", "ぼくの ゆめは サッカーせんしゅに なること。", "Cool! Score a goal!", "かっこいい！ ゴールを きめてね！"],
      ["My dream is to be 〇〇.", "ぼくの ゆめは 〇〇 に なること。", "What a great dream!", "なんて すてきな ゆめ！"],
    ]),
    T("Why? Tell everyone!", "どうして？ みんなに おしえて！", [
      ["Because I like music.", "おんがくが すきだから。", "Great reason!", "いい りゆう！"],
      ["Because I love soccer.", "サッカーが だいすきだから。", "Nice reason!", "いい りゆうね！"],
      ["Because it's my favorite thing!", "いちばん すきな ことだから！", "Wonderful!", "すばらしい！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What's your best memory?", "いちばんの おもいでは？", "My best memory is sports day! I enjoyed the relay!", "わたしの いちばんの おもいでは うんどうかい！ リレーが たのしかった！"],
      ["What's your dream?", "きみの ゆめは？", "My dream is to be a teacher!", "わたしの ゆめは せんせいに なること！"],
    ]),
    T("Last, let's thank our teacher and families!", "さいごに せんせいと おうちの ひとに ありがとうを いおう！", [
      ["Thank you for everything!", "いろいろ ありがとう！", "Beautiful! Everyone is clapping!", "すてき！ みんな はくしゅ してる！"],
      ["Thank you for listening.", "きいて くれて ありがとう。", "Perfect ending!", "かんぺきな おわりかた！"],
      ["Thank you for teaching us English!", "えいごを おしえて くれて ありがとう！", "Wonderful! Our teacher is smiling!", "すばらしい！ せんせいが にこにこ してる！"],
    ]),
  ], ["What a great show! I'm so proud of us!", "すばらしい はっぴょうかい！ わたしたち、よく がんばったね！"]),
];
