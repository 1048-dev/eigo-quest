/**
 * run20 A: ワールド26（L751〜780・ひびきの げきじょう）の ロールプレイ だいほん。
 * しょう4（4〜6 ターン）。ほとんど 5 ターン、ふりかえり・はっぴょうの L755・L760・L765・L770・L775・L779・L780 と、
 * 「A ― B」の りょうほうを こどもが いう L764 は 6 ターン。
 * あいての セリフの あとに こどもが こたえ、あいては その こたえに はんのう する。
 * goalJa で あいてが やくを する ときは「Let's pretend I'm ～.」、こどもが べつの やくの セリフを いう ときは「Now let's switch!」→「Let's switch back!」。
 * にほんごは ひらがな・カタカナ だけ（ワールド1〜22 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_26: LessonRolePlay[] = [
  L(751, "kiko", [
    T("Let's pretend I'm Mr. Hoot. Hello there! You found my old theater!", "わたしが フートさんって ことに しよう。こんにちは！ わたしの ふるい げきじょうを みつけたね！", [
      ["Hello, Mr. Hoot! Wow, what a big theater!", "こんにちは、フートさん！ わあ、おおきな げきじょう！", "Yes! It's very old, too.", "そう！ とても ふるいんだよ。"],
      ["Hi, Mr. Hoot! Nice to meet you!", "こんにちは、フートさん！ はじめまして！", "Nice to meet you, too!", "こちらこそ、はじめまして！"],
    ]),
    T("Let's say hello to the stage together. Hello! What do you notice?", "いっしょに ぶたいに あいさつ しよう。ハロー！ なにか きづいた？", [
      ["Listen! Can you hear the echo?", "きいて！ こだまが きこえる？", "Yes! It said hello back, very softly.", "うん！ とても ちいさな こえで ハローって かえって きたね。"],
      ["I can hear a small echo. It's very soft.", "ちいさな こだまが きこえる。とても ちいさい こえ。", "Yes. It was much louder before.", "そう。まえは もっと おおきかったんだよ。"],
    ]),
    T("The echoes are sleepy these days. Oh, the show begins in five minutes! Ask me about the seats!", "さいきん こだまが ねむそう なんだ。あ、あと 5ふんで ショーが はじまるよ！ せきの こと きいて みて！", [
      ["Where do we sit?", "どこに すわるの？", "Good question! The front seats are the best.", "いい しつもん！ まえの せきが いちばん いいよ。"],
      ["Excuse me. Can we sit anywhere?", "すみません。どこに すわっても いいの？", "Yes! But the front seats are the best.", "うん！ でも まえの せきが いちばん いいよ。"],
    ]),
    T("Now let's switch! You're Mr. Hoot, and I'm a visitor. Hello! Is this the theater?", "こんどは こうたい しよう！ きみが フートさんで、わたしは おきゃくさん。こんにちは！ ここが げきじょうですか？", [
      ["Yes! Welcome to the theater! The show starts soon.", "はい！ げきじょうへ ようこそ！ もうすぐ ショーが はじまります。", "Oh, how exciting! I can't wait!", "わあ、わくわく する！ まちきれない！"],
      ["Yes, it is! Please come in.", "はい、そうです！ どうぞ はいって ください。", "Thank you! Wow, it's so big inside!", "ありがとう！ わあ、なかは すごく ひろい！"],
    ]),
    T("Excuse me. Where do we sit?", "すみません。どこに すわるんですか？", [
      ["Sit in the front row. It's close to the stage.", "いちばん まえの れつに すわって ください。ぶたいに ちかいですよ。", "Thanks! I can see the whole stage from here!", "ありがとう！ ここから ぶたいが ぜんぶ みえる！"],
      ["Sit in the front row, please. The seats are soft!", "いちばん まえの れつに すわって ください。せきが ふかふか ですよ！", "Thanks! Oh, they really are soft!", "ありがとう！ わあ、ほんとに ふかふか！"],
    ]),
  ], ["Let's switch back! I'm Mr. Hoot again. Enjoy the show!", "やくを もどそう！ わたしは また フートさん。ショーを たのしんでね！"]),

  L(752, "birimo", [
    T("Let's pretend I'm Lulu the rabbit. Hi! Nice to meet you! What do you enjoy?", "ぼくが うさぎの ルルって ことに しよう。やあ！ はじめまして！ きみは なにを するのが すき？", [
      ["I enjoy acting. How about you?", "えんじるのが すき。あなたは？", "I enjoy dancing! Hop, hop!", "ぼくは おどるのが すき！ ぴょん、ぴょん！"],
      ["I enjoy 〇〇. How about you?", "〇〇 が すき。あなたは？", "Oh, nice! I enjoy dancing!", "へえ、いいね！ ぼくは おどるのが すき！"],
    ]),
    T("Look, here's the stage! What do you enjoy doing up there?", "みて、ここが ステージ だよ！ あそこで なにを するのが すき？", [
      ["I enjoy dancing on the stage.", "ステージで おどるのが すき。", "Me too! Let's dance together!", "ぼくも！ いっしょに おどろう！"],
      ["I enjoy acting on the stage.", "ステージで えんじるのが すき。", "Wow! You can be a star!", "わあ！ スターに なれるね！"],
    ]),
    T("I have a question for you. Do you enjoy singing?", "きみに しつもん。うたうのは すき？", [
      ["Yes, I do. I sing every day.", "うん、すき。まいにち うたってるよ。", "Every day? You must be a great singer!", "まいにち？ きっと うたが じょうず なんだね！"],
      ["No, I don't. But I enjoy drawing.", "ううん。でも えを かくのが すき。", "That's OK! Drawing is fun, too.", "だいじょうぶ！ えを かくのも たのしいよね。"],
    ]),
    T("Your turn! Ask me the same question!", "きみの ばん！ おなじ しつもんを して みて！", [
      ["Do you enjoy singing?", "うたうのは すき？", "Yes, I do! I sing every morning.", "うん、すき！ まいあさ うたってるよ。"],
      ["Do you enjoy singing songs with friends?", "ともだちと うたを うたうのは すき？", "Yes! Singing with friends is the best!", "うん！ ともだちと うたうのが いちばん！"],
    ]),
    T("Mr. Hoot needs actors for his play. Do you want to join?", "フートさんが げきの やくしゃを さがしてるよ。きみも はいる？", [
      ["Yes! I want to be in the play!", "うん！ げきに でたい！", "Hooray! Let's tell him now!", "やった！ いま つたえに いこう！"],
      ["Yes! Acting is so much fun!", "うん！ えんじるのって すごく たのしい！", "I agree! Let's tell him now!", "そうだね！ いま つたえに いこう！"],
    ]),
  ], ["Let's enjoy the play together!", "いっしょに げきを たのしもうね！"]),

  L(753, "haru", [
    T("Let's pretend I'm Mr. Hoot. Our play has four roles. Which role do you want?", "ぼくが フートさんって ことに しよう。この げきには やくが 4つ あるよ。きみは どの やくが やりたい？", [
      ["I want to be the dragon in the play.", "げきで ドラゴンの やくを やりたい。", "The dragon! That's a big role!", "ドラゴン！ おおきな やく だね！"],
      ["I want to be the princess.", "おひめさまの やくを やりたい。", "The princess! That's a lovely role!", "おひめさま！ すてきな やく だね！"],
      ["I want to be the 〇〇 in the play.", "げきで 〇〇 の やくを やりたい。", "Oh, that's a fun role!", "わあ、たのしい やく だね！"],
    ]),
    T("Why do you want that role?", "どうして その やくが いいの？", [
      ["Because it's a cool role!", "かっこいい やく だから！", "Yes, it really is!", "うん、ほんとに そうだね！"],
      ["Because I like brave characters!", "ゆうかんな キャラクターが すき だから！", "Brave characters are fun to play!", "ゆうかんな キャラクターを えんじるのは たのしいよ！"],
      ["Because 〇〇.", "〇〇 だから。", "That's a good reason!", "いい りゆう だね！"],
    ]),
    T("Now let's switch! You're Mr. Hoot, and I'm an actor. Ask me a question!", "こんどは こうたい しよう！ きみが フートさんで、ぼくは やくしゃ。しつもん して みて！", [
      ["Which role do you want?", "どの やくが やりたい？", "I want to be the knight! He's so brave.", "きしの やくが やりたい！ とても ゆうかん だから。"],
      ["Hello, actor! Which role do you want?", "こんにちは、やくしゃさん！ どの やくが やりたい？", "Hello! I want to be the knight!", "こんにちは！ きしの やくが やりたい！"],
    ]),
    T("Let's switch back! I'm Mr. Hoot again. Oh no! Lots of kids want to be the dragon! I want to choose fairly. How about you?", "やくを もどそう！ ぼくは また フートさん。たいへん！ ドラゴンを やりたい こが たくさん いる！ こうへいに えらびたいな。きみは どう？", [
      ["Me too! Let's have an audition.", "わたしも！ オーディションを しよう。", "Good idea! An audition is fair.", "いい かんがえ！ オーディションなら こうへい だね。"],
      ["Wow, so many! Let's have an audition for it.", "わあ、そんなに！ オーディションを しよう。", "Yes! That's the fair way.", "うん！ それが こうへいな やりかた だね。"],
    ]),
    T("The audition is tomorrow. What will you practice?", "オーディションは あした だよ。なにを れんしゅう する？", [
      ["I'll practice my roar!", "ほえる れんしゅうを する！", "Ha ha! Let me hear it tomorrow!", "あはは！ あした きかせてね！"],
      ["I'll practice my lines!", "セリフの れんしゅうを する！", "Good! Lines are very important.", "いいね！ セリフは とても だいじ だよ。"],
      ["I'll practice 〇〇.", "〇〇 の れんしゅうを する。", "OK! Do your best!", "わかった！ がんばってね！"],
    ]),
  ], ["See you at the audition tomorrow!", "あしたの オーディションで あおうね！"]),

  L(754, "riko", [
    T("Let's pretend I'm the judge. Welcome to the audition! What are you good at?", "わたしが しんさいんって ことに しよう。オーディションへ ようこそ！ あなたは なにが とくい？", [
      ["I'm good at singing. Can I try?", "うたうのが とくい です。やって みても いいですか？", "Sure! Wow, what a beautiful voice!", "どうぞ！ わあ、なんて きれいな こえ！"],
      ["I'm good at acting. Can I try?", "えんじるのが とくい です。やって みても いいですか？", "Sure! Wow, that was great!", "どうぞ！ わあ、すばらしかった！"],
    ]),
    T("The dragon role needs a big voice. Can you dance, too?", "ドラゴンの やくには おおきな こえが いるの。ダンスも できる？", [
      ["No. I'm not good at dancing, but I'm good at roaring.", "ううん。おどるのは とくいじゃ ないけど、ほえるのは とくい です。", "Roaring? I want to hear it!", "ほえるの？ きいて みたい！"],
      ["Yes, I can! I'm good at dancing, too.", "はい、できます！ おどるのも とくい です。", "Wonderful! Dancers are important, too.", "すてき！ おどれる ひとも だいじ だよ。"],
    ]),
    T("Show me! Come up on the stage.", "みせて！ ステージに あがって。", [
      ["Here I go! Roar!", "いきます！ ガオー！", "Wow! The whole theater is shaking!", "わあ！ げきじょうが ぜんぶ ゆれてる！"],
      ["Here I go! La la la!", "いきます！ ラ ラ ラ！", "What a lovely song!", "なんて すてきな うた！"],
    ]),
    T("Now let's switch! You're the judge, and I'm the next actor!", "こんどは こうたい しよう！ あなたが しんさいんで、わたしが つぎの やくしゃ！", [
      ["Next, please.", "つぎの かた、どうぞ。", "Here I go! I'm good at jumping!", "いきます！ わたしは ジャンプが とくい です！"],
      ["OK! Who's next? Come up, please.", "はい！ つぎは だれ？ あがって ください。", "Me! I'm good at jumping!", "わたし！ ジャンプが とくい です！"],
    ]),
    T("Watch this! Jump, jump! How was it?", "みてて！ ジャンプ、ジャンプ！ どうだった？", [
      ["That was great!", "すばらしかった！", "Thank you very much!", "どうも ありがとう ございます！"],
      ["You're really good at jumping!", "ジャンプが ほんとに じょうず ですね！", "Thank you! I practiced a lot.", "ありがとう！ たくさん れんしゅう したの。"],
    ]),
  ], ["Let's switch back! I'm the judge again. Thank you, everyone!", "やくを もどそう！ わたしは また しんさいん。みなさん、ありがとう！"]),

  L(755, "kiko", [
    T("Look! The cast list is on the wall! Can you read the first two lines?", "みて！ はいやくひょうが かべに はって ある！ さいしょの 2ぎょう、よめる？", [
      ["Sure! Riko plays the princess. Birimo plays the dragon.", "いいよ！ リコが おひめさま。ビリモが ドラゴン。", "Yes! They'll be great in those roles.", "そう！ ふたりとも ぴったりの やく だね。"],
      ["OK! The princess is Riko, and the dragon is Birimo!", "うん！ おひめさまは リコで、ドラゴンは ビリモ！", "Yes! They'll be great in those roles.", "そう！ ふたりとも ぴったりの やく だね。"],
    ]),
    T("Now ask me about the knight!", "こんどは きしの こと、きいて みて！", [
      ["Who plays the knight?", "きしは だれが やるの？", "Good question! Let's look together.", "いい しつもん！ いっしょに みて みよう。"],
      ["What about the knight? Who plays him?", "きしは？ だれが やるの？", "Good question! Let's look together.", "いい しつもん！ いっしょに みて みよう。"],
    ]),
    T("Look at the third line. Who plays the knight?", "3ぎょうめを みて。きしは だれが やるの？", [
      ["Haru does.", "ハルだよ。", "Yes! He'll be a brave knight.", "そう！ ゆうかんな きしに なるね。"],
      ["It's Haru! Look, his name is here.", "ハルだよ！ みて、なまえが ここに ある。", "You're right! He'll be a brave knight.", "ほんとだ！ ゆうかんな きしに なるね。"],
    ]),
    T("And I play the little bird! What do you say to me?", "それに わたしは ことりの やく！ わたしに なんて いう？", [
      ["Congratulations! You'll be a great little bird.", "おめでとう！ すてきな ことりに なるね。", "Thank you! Tweet, tweet!", "ありがとう！ ピピッ、ピピッ！"],
      ["Wow, congratulations! Birds are so cute!", "わあ、おめでとう！ ことりって かわいいよね！", "Thank you! I'll fly all over the stage!", "ありがとう！ ステージじゅうを とびまわるね！"],
    ]),
    T("But Haru looks a little sad. He wanted to be the dragon. What can we tell him?", "でも ハルが ちょっと かなしそう。ドラゴンを やりたかったんだって。なんて いって あげようか？", [
      ["Let's tell him the knight is brave and strong!", "きしは ゆうかんで つよいよって いって あげよう！", "Yes! That will cheer him up.", "うん！ それで げんきが でるね。"],
      ["Let's say the knight is a great role, too!", "きしも すてきな やくだよって いおう！", "Good idea! That will cheer him up.", "いい かんがえ！ それで げんきが でるね。"],
    ]),
    T("Look, he's smiling now. Which role do you want to try someday?", "みて、いまは にこにこ してる。きみは いつか どの やくを やって みたい？", [
      ["I want to try the dragon someday!", "いつか ドラゴンを やって みたい！", "A big roaring dragon! Cool!", "ほえる おおきな ドラゴン！ かっこいい！"],
      ["I want to try the princess someday!", "いつか おひめさまを やって みたい！", "A brave princess! Lovely!", "ゆうかんな おひめさま！ すてき！"],
      ["I want to be 〇〇 someday!", "いつか 〇〇 を やって みたい！", "That sounds fun!", "たのしそう！"],
    ]),
  ], ["Congratulations, everyone! Let's make a great play!", "みんな、おめでとう！ すてきな げきに しようね！"]),

  L(756, "birimo", [
    T("Let's pretend I'm Lulu. Oh no, my hands are shaking. I'm so nervous!", "ぼくが ルルって ことに しよう。どうしよう、てが ふるえてる。すごく きんちょう してるの！", [
      ["Don't worry. You'll be great.", "しんぱい しないで。きっと うまく いくよ。", "Really? Thank you.", "ほんと？ ありがとう。"],
      ["It's OK. You're a good actor!", "だいじょうぶ。あなたは じょうずな やくしゃ だよ！", "Thanks. That makes me feel better.", "ありがとう。ちょっと ほっと した。"],
    ]),
    T("How about you? How do you feel before a show?", "きみは どう？ ショーの まえは どんな きもち？", [
      ["I'm nervous, too.", "わたしも きんちょう する。", "You too? Then we're the same!", "きみも？ じゃあ おなじ だね！"],
      ["I'm excited!", "わくわく する！", "Excited? You're so brave!", "わくわく？ きみって ゆうかん だね！"],
    ]),
    T("Do you have a tip for me?", "なにか こつを おしえて くれる？", [
      ["Yes! Take a deep breath.", "うん！ しんこきゅう してね。", "OK. In and out. I feel calmer now.", "わかった。すって、はいて。おちついて きた。"],
      ["Yes! Smile and look at your friends.", "うん！ にっこり して、ともだちを みてね。", "Good idea! Smiling helps a lot.", "いい かんがえ！ にっこり すると らくに なるね。"],
    ]),
    T("We practiced for two hours. How do you feel now?", "2じかん れんしゅう したね。いまは どんな きもち？", [
      ["I'm tired.", "つかれた。", "Me too. My legs hurt from hopping!", "ぼくも。はねすぎて あしが いたい！"],
      ["I'm tired, but I'm happy!", "つかれたけど、うれしい！", "Me too. Practice is hard, but fun!", "ぼくも。れんしゅうは たいへん だけど、たのしい！"],
    ]),
    T("So, what should we do now?", "じゃあ、これから どう しよう？", [
      ["Let's take a break.", "ひとやすみ しよう。", "Yes! Let's have some carrot juice!", "うん！ にんじんジュースを のもう！"],
      ["Let's take a break and drink some water.", "ひとやすみ して、みずを のもう。", "Good idea! I'm so thirsty.", "いい かんがえ！ のどが からから。"],
    ]),
  ], ["Thank you! I'm not nervous anymore.", "ありがとう！ もう きんちょう してないよ。"]),

  L(757, "haru", [
    T("The dragon scene is coming soon! How do you feel about the play?", "もうすぐ ドラゴンの ばめん だよ！ げきに ついて どんな きもち？", [
      ["The play is exciting. I'm excited!", "げきは わくわく するね。わくわく してる！", "Me too! I love the dragon scene!", "ぼくも！ ドラゴンの ばめん、だいすき！"],
      ["I'm a little nervous, but I'm happy!", "ちょっと きんちょう してるけど、うれしい！", "Don't worry! It'll be fun!", "しんぱい しないで！ きっと たのしいよ！"],
    ]),
    T("The show is next week! Are you excited?", "ショーは らいしゅう だよ！ わくわく してる？", [
      ["Yes! I can't wait!", "うん！ まちきれない！", "Me too! I'm counting the days!", "ぼくも！ ひにちを かぞえてるよ！"],
      ["Yes! My heart is beating fast!", "うん！ むねが どきどき してる！", "Ha ha! Mine is, too!", "あはは！ ぼくの むねもだよ！"],
    ]),
    T("Your turn! Ask me the same question!", "きみの ばん！ おなじ しつもんを して みて！", [
      ["Are you excited?", "わくわく してる？", "Yes! I really am!", "うん！ すごく わくわく してる！"],
      ["Are you excited about the play?", "げきが たのしみ？", "Yes! I think about it every day!", "うん！ まいにち げきの ことを かんがえてるよ！"],
    ]),
    T("Here's the script. What do you think of the story?", "これが だいほん だよ。おはなしを どう おもう？", [
      ["This story is interesting. I'm interested in the dragon.", "この おはなしは おもしろい。ドラゴンに きょうみが ある。", "Me too! I want to know why he's so angry.", "ぼくも！ どうして あんなに おこってるのか しりたい。"],
      ["It's interesting! I want to know more about the princess.", "おもしろい！ おひめさまの ことを もっと しりたい。", "The princess is so brave!", "おひめさまは とても ゆうかん だよね！"],
    ]),
    T("Let's keep reading! Which scene do you like best?", "もっと よもう！ どの ばめんが いちばん すき？", [
      ["I like the dragon scene!", "ドラゴンの ばめんが すき！", "It's so exciting!", "すごく わくわく するよね！"],
      ["I like the forest scene!", "もりの ばめんが すき！", "It's a little scary, but fun!", "ちょっと こわいけど、たのしいよね！"],
      ["I like the 〇〇 scene.", "〇〇 の ばめんが すき。", "Nice! That's a good one.", "いいね！ いい ばめん だよね。"],
    ]),
  ], ["This play is going to be amazing!", "この げき、きっと すごく なるよ！"]),

  L(758, "riko", [
    T("Let's pretend I'm Mr. Hoot. In this scene, the king talks and talks and talks. What do you think?", "わたしが フートさんって ことに しよう。この ばめんでは、おうさまが ずっと ずっと はなしてるの。どう おもう？", [
      ["This scene is boring. Let's make it better.", "この ばめんは たいくつ。もっと よく しよう。", "You're right. It's too long.", "そうだね。ながすぎるね。"],
      ["It's a little long. I'm bored.", "ちょっと ながい。たいくつ しちゃう。", "Yes, it really is long.", "うん、ほんとに ながいね。"],
    ]),
    T("How can we make it fun?", "どう したら たのしく なる？", [
      ["How about adding a song?", "うたを いれるのは どう？", "A song! The little bird can sing it.", "うた！ ことりが うたえるね。"],
      ["How about adding a dance?", "ダンスを いれるのは どう？", "A dance! Lulu can dance in the background.", "ダンス！ ルルが うしろで おどれるね。"],
    ]),
    T("Here's my idea, too. How about adding a magic trick?", "わたしにも アイデアが あるの。てじなを いれるのは どう？", [
      ["That's a great idea!", "それは いい かんがえ！", "Thank you! The king can do it.", "ありがとう！ おうさまが やれば いいね。"],
      ["Sounds fun! Let's try it.", "たのしそう！ やって みよう。", "OK! The king can do it.", "わかった！ おうさまが やれば いいね。"],
    ]),
    T("Now the king's scene has fun ideas and magic! How will the audience feel?", "これで おうさまの ばめんに たのしい アイデアと てじなが はいったね！ おきゃくさんは どんな きもちに なるかな？", [
      ["The audience will be amazed.", "おきゃくさんは「すごい！」って おどろくよ。", "Yes! They'll love it.", "うん！ きっと よろこぶよ。"],
      ["They'll be so happy!", "すごく よろこぶよ！", "Yes! Everyone will smile.", "うん！ みんな にっこり するよ。"],
    ]),
    T("Let's practice the new scene. Are you still bored?", "あたらしい ばめんを れんしゅう しよう。まだ たいくつ？", [
      ["No! Now the scene is amazing!", "ううん！ いまは すばらしい ばめん だよ！", "I think so, too!", "わたしも そう おもう！"],
      ["No, not at all! It's so fun now.", "ううん、ぜんぜん！ いまは すごく たのしい。", "I'm glad!", "よかった！"],
    ]),
  ], ["Let's show the audience our new scene!", "おきゃくさんに あたらしい ばめんを みせましょう！"]),

  L(759, "kiko", [
    T("Practice is over! You worked hard today. Tell me how you feel now!", "れんしゅう おわり！ きょうは よく がんばったね。いまの きもちを おしえて！", [
      ["I feel relaxed.", "ほっと してる。", "That's good! You can rest now.", "よかった！ もう やすめるね。"],
      ["I feel proud of myself.", "じぶんを ほこらしく おもう。", "You should be! You did so well.", "そうだよね！ すごく よかったもん。"],
      ["I feel 〇〇.", "〇〇 な きもち。", "Thanks for telling me!", "おしえて くれて ありがとう！"],
    ]),
    T("Were you worried before practice?", "れんしゅうの まえは しんぱい だった？", [
      ["Yes. I was worried, but I remembered all my lines.", "うん。しんぱい だったけど、セリフを ぜんぶ おぼえて いたよ。", "All of them? That's amazing!", "ぜんぶ？ すごい！"],
      ["No, I wasn't. I was excited!", "ううん。わくわく してた！", "Excited! That's wonderful!", "わくわく！ すてき だね！"],
    ]),
    T("Your turn! Ask me how I feel!", "きみの ばん！ わたしの きもちを きいて みて！", [
      ["How do you feel now?", "いまは どんな きもち？", "I feel happy! Practice was so fun.", "うれしい きもち！ れんしゅう、すごく たのしかった。"],
      ["Are you tired now?", "いま つかれてる？", "A little! But I feel happy.", "ちょっとね！ でも うれしい きもち。"],
    ]),
    T("Listen! Birimo just roared, and the echo roared back a little! Did you hear that?", "きいて！ いま ビリモが ほえたら、こだまが ちょっと ほえかえした！ きこえた？", [
      ["Yes! I heard it!", "うん！ きこえた！", "Maybe the echoes are waking up!", "こだまが めを さまして きたのかも！"],
      ["Yes! Maybe the echoes are coming back!", "うん！ こだまが もどって きてるのかも！", "I hope so!", "そう だと いいな！"],
    ]),
    T("What will you practice next time?", "つぎは なにを れんしゅう する？", [
      ["I'll practice my lines again.", "また セリフの れんしゅうを する。", "Good plan! I'll help you.", "いい けいかく！ てつだうね。"],
      ["I'll practice my songs!", "うたの れんしゅうを する！", "Great! Let's sing together.", "いいね！ いっしょに うたおう。"],
      ["I'll practice 〇〇.", "〇〇 の れんしゅうを する。", "OK! You can do it!", "うん！ きみなら できるよ！"],
    ]),
  ], ["See you at the next practice!", "つぎの れんしゅうで あおうね！"]),

  L(760, "birimo", [
    T("Let's play feelings charades! My eyes are big, and my mouth is open! Guess my feeling!", "きもちの ジェスチャーゲームを しよう！ ぼくの めは まんまるで、くちが あいてるよ！ どんな きもちか あてて！", [
      ["Are you surprised?", "びっくり してるの？", "Yes! I'm very surprised!", "そう！ すごく びっくり してる！"],
      ["Are you scared?", "こわがってる？", "No! But close. I'm surprised!", "ちがう！ でも おしい。びっくり してるの！"],
    ]),
    T("Next one! I'm yawning, and I'm looking at the clock. Guess!", "つぎ！ ぼくは あくびを して、とけいを みてるよ。あてて！", [
      ["You look bored.", "たいくつ そうだね。", "That's it! I'm so bored!", "それ！ すごく たいくつ！"],
      ["Are you sleepy?", "ねむいの？", "No! I'm bored. The clock is so slow.", "ちがう！ たいくつ なの。とけいが すごく おそいんだ。"],
    ]),
    T("Now you act, and I'll guess! Are you surprised?", "こんどは きみが やって、ぼくが あてるよ！ びっくり してるの？", [
      ["No, I'm confused!", "ちがうよ、こんらん してるの！", "Confused! Oh, that was hard!", "こんらん！ うわあ、むずかしかった！"],
      ["Yes! I'm surprised!", "うん！ びっくり してる！", "Yay! I got it!", "やった！ あたった！"],
    ]),
    T("Let me guess again. You look happy!", "もう いちど あてるね。うれしそう！", [
      ["That's right! Your turn.", "あたり！ つぎは あなたの ばん。", "Yay! OK, here's my last one.", "やった！ じゃあ、さいごの もんだい だよ。"],
      ["No, I'm sleepy!", "ううん、ねむいの！", "Sleepy! Oh, I was wrong. OK, here's my last one.", "ねむい！ あれ、はずれた。じゃあ、さいごの もんだい だよ。"],
    ]),
    T("I'm smiling, and I'm jumping up and down. Guess!", "ぼくは にこにこ して、ぴょんぴょん はねてるよ。あてて！", [
      ["Are you happy?", "うれしいの？", "Yes! I love this game!", "そう！ この ゲーム、だいすき！"],
      ["Are you excited?", "わくわく してる？", "Yes! This game is so fun!", "そう！ この ゲーム、すごく たのしい！"],
    ]),
    T("That was fun! Which feeling was the hardest to guess?", "たのしかった！ どの きもちが いちばん あてにくかった？", [
      ["Confused was the hardest!", "こんらん が いちばん むずかしかった！", "Yes! It's a tricky one.", "そうだね！ むずかしい きもち だよね。"],
      ["Bored was the hardest!", "たいくつ が いちばん むずかしかった！", "Really? I yawned a lot!", "ほんと？ いっぱい あくび したのに！"],
      ["Surprised was the hardest!", "びっくり が いちばん むずかしかった！", "Really? My eyes were so big!", "ほんと？ めを まんまるに したのに！"],
    ]),
  ], ["Let's play again soon!", "また すぐ あそぼうね！"]),

  L(761, "haru", [
    T("Let's pretend I'm Mr. Hoot. Here's the old script. Oh dear! What's wrong with it?", "ぼくが フートさんって ことに しよう。これが ふるい だいほん。おや まあ！ どこが おかしい？", [
      ["The last pages are missing.", "さいごの ページが なくなってる。", "Oh no! Nobody knows the ending!", "たいへん！ だれも おわりを しらない！"],
      ["Some pages are gone! There's no ending.", "ページが なくなってる！ おわりが ない。", "Yes. Nobody knows the ending.", "そう。だれも おわりを しらないんだ。"],
    ]),
    T("What can we do now?", "どう したら いいかな？", [
      ["We decided to write our own play.", "わたしたちは じぶんたちの げきを かく ことに したよ。", "Your own play? What a wonderful idea!", "じぶんたちの げき？ すばらしい アイデア！"],
      ["Let's write a new story!", "あたらしい おはなしを かこう！", "A new story? What a wonderful idea!", "あたらしい おはなし？ すばらしい アイデア！"],
    ]),
    T("I want to help. Ask me something!", "てつだいたいな。なにか きいて みて！", [
      ["What should our play be about?", "わたしたちの げきは なんの おはなしに したら いい？", "Good question! Let's think together.", "いい しつもん！ いっしょに かんがえよう。"],
      ["Who should be in our play?", "げきには だれが でたら いい？", "Good question! Let's think together.", "いい しつもん！ いっしょに かんがえよう。"],
    ]),
    T("I love dragons, but you decide. What should it be about?", "ぼくは ドラゴンが すき だけど、きみが きめて。なんの おはなしに する？", [
      ["It should be about a brave princess.", "ゆうかんな おひめさまの おはなしが いい。", "A brave princess! I like it!", "ゆうかんな おひめさま！ いいね！"],
      ["It should be about a lonely dragon.", "さびしい ドラゴンの おはなしが いい。", "A lonely dragon! How interesting!", "さびしい ドラゴン！ おもしろそう！"],
      ["It should be about 〇〇.", "〇〇 の おはなしが いい。", "Interesting! Let's write it down.", "おもしろい！ かいて おこう。"],
    ]),
    T("Every play needs a narrator. Who will be the narrator?", "げきには ナレーターが いるね。だれが ナレーターを する？", [
      ["I'll be the narrator!", "わたしが ナレーターを する！", "Wonderful! You have a clear voice.", "すばらしい！ きみは こえが はっきり してるから。"],
      ["You can be the narrator!", "あなたが ナレーターを やって！", "Me? I'd love to!", "ぼく？ よろこんで！"],
    ]),
  ], ["Let's write our own play together!", "いっしょに じぶんたちの げきを かこう！"]),

  L(762, "riko", [
    T("Let's make a story together! How does our story start?", "いっしょに おはなしを つくろう！ どんな ふうに はじまる？", [
      ["The princess and the knight climbed the tall tower.", "おひめさまと きしが たかい とうに のぼった。", "Nice! Now they're at the top.", "いいね！ いま てっぺんに いるのね。"],
      ["The princess and the knight walked to a tall tower.", "おひめさまと きしが たかい とうまで あるいた。", "Nice! Then they went inside.", "いいね！ それから なかに はいったのね。"],
    ]),
    T("And then, something surprising happened. Tell me!", "そして、びっくりする ことが おきたの。おしえて！", [
      ["Suddenly, the lights went out.", "とつぜん、あかりが きえた。", "Oh no! It's so dark!", "たいへん！ まっくら！"],
      ["Suddenly, a big bird flew in!", "とつぜん、おおきな とりが とびこんで きた！", "Wow! What a surprise!", "わあ！ びっくり！"],
      ["Suddenly, 〇〇.", "とつぜん、〇〇。", "Wow! I didn't expect that!", "わあ！ おもって なかった！"],
    ]),
    T("I'm scared! What happened next?", "こわい！ つぎに なにが おきたの？", [
      ["They heard a strange sound.", "へんな おとが きこえた。", "A strange sound! Now I'm really scared.", "へんな おと！ ほんとに こわく なって きた。"],
      ["They saw a little light.", "ちいさな ひかりが みえた。", "A little light! I wonder what it is.", "ちいさな ひかり！ なんだろう。"],
    ]),
    T("Let's keep going. Now you ask me!", "つづけよう。こんどは あなたが きいて！", [
      ["What happened next?", "つぎに なにが おきたの？", "A big dragon came out from behind the door!", "ドアの うしろから おおきな ドラゴンが でて きたの！"],
      ["Then what happened?", "それから どう なったの？", "A big dragon came out from behind the door!", "ドアの うしろから おおきな ドラゴンが でて きたの！"],
    ]),
    T("This is a fun story! What part do you like?", "たのしい おはなし だね！ どこが すき？", [
      ["I like the surprise part!", "びっくりする ところが すき！", "Me too! It's so exciting.", "わたしも！ すごく わくわく する。"],
      ["I like the dragon part!", "ドラゴンが でて くる ところが すき！", "Me too! He's a little scary.", "わたしも！ ちょっと こわいよね。"],
      ["I like 〇〇.", "〇〇 が すき。", "Nice! Thanks for telling me.", "いいね！ おしえて くれて ありがとう。"],
    ]),
  ], ["Let's write it all down!", "ぜんぶ かいて おこう！"]),

  L(763, "kiko", [
    T("The princess and the knight are in the dark tower. They need help! Who helped them?", "おひめさまと きしは くらい とうの なか。たすけが いるの！ だれが たすけたの？", [
      ["A little bird did.", "ことりだよ。", "That's me! Tweet, tweet!", "それ、わたし！ ピピッ、ピピッ！"],
      ["Luckily, a little bird helped them.", "よかった ことに、ことりが たすけて くれたんだ。", "Yes! That's me, of course!", "そう！ もちろん、わたしだよ！"],
    ]),
    T("How did the bird help them?", "ことりは どうやって たすけたの？", [
      ["The bird found the key and brought a light.", "ことりが かぎを みつけて、あかりを もって きた。", "A key and a light. Perfect!", "かぎと あかり。ばっちり！"],
      ["The bird showed them the way out.", "ことりが でぐちを おしえた。", "Good idea! Birds can fly anywhere.", "いい かんがえ！ とりは どこへでも とべるもんね。"],
    ]),
    T("Now you ask me about the story!", "こんどは きみが おはなしの こと きいて！", [
      ["Who helped them?", "だれが たすけたの？", "The little bird, of course! That's me!", "もちろん ことり！ わたしだよ！"],
      ["How did they get out?", "ふたりは どうやって でたの？", "The bird opened the door with the key!", "ことりが かぎで ドアを あけたの！"],
    ]),
    T("They're free now! What does the princess say to the bird?", "これで じゆうに なった！ おひめさまは ことりに なんて いう？", [
      ["Thank you, little bird!", "ありがとう、ことりさん！", "You're welcome! Tweet!", "どういたしまして！ ピピッ！"],
      ["You saved us! Thank you so much!", "たすけて くれて ほんとうに ありがとう！", "Anytime! Tweet!", "いつでも どうぞ！ ピピッ！"],
    ]),
    T("First a problem, then some help. What happens at the end?", "まず じけん、それから たすけ。さいごは どう なる？", [
      ["They all become friends!", "みんな ともだちに なる！", "What a happy ending!", "しあわせな おわり！"],
      ["They go home and have a party!", "おうちに かえって パーティーを する！", "A party! I love it!", "パーティー！ いいね！"],
    ]),
  ], ["Luckily, we have a great story!", "よかった、すてきな おはなしが できたね！"]),

  L(764, "birimo", [
    T("Let's pretend I'm the dragon. Roar! What happened to the princess and the knight?", "ぼくが ドラゴンって ことに しよう。ガオー！ おひめさまと きしは どう なった？", [
      ["They tried to escape, but the door was locked.", "にげようと したけど、ドアに かぎが かかって いた。", "Ha ha! That's my door!", "あはは！ それは ぼくの ドア だよ！"],
      ["They came to get the music box back!", "オルゴールを とりかえしに きたんだよ！", "My music box? Oh no!", "ぼくの オルゴール？ たいへん！"],
    ]),
    T("Princess, did you try to open the door?", "おひめさま、ドアを あけようと した？", [
      ["Yes. I tried to open it, but it was too heavy.", "うん。あけようと したけど、おもすぎた。", "Of course! It's a dragon door!", "とうぜん！ ドラゴンの ドア だもん！"],
      ["Yes, but it didn't move at all!", "うん、でも ぜんぜん うごかなかった！", "Of course! Dragon doors are strong!", "とうぜん！ ドラゴンの ドアは つよいんだ！"],
    ]),
    T("Look! The little bird opened the gate. But please, don't go!", "みて！ ことりが もんを あけちゃった。でも おねがい、いかないで！", [
      ["Why did you take the music box?", "どうして オルゴールを とったの？", "Because I was so lonely.", "とても さびしかったから。"],
      ["Why do you want us to stay?", "どうして わたしたちに いて ほしいの？", "Because I'm so lonely here.", "ここで とても さびしいから。"],
    ]),
    T("I'm sorry I took it. Will you be my friend?", "とって ごめんね。ともだちに なって くれる？", [
      ["Yes! Come with us!", "うん！ いっしょに おいでよ！", "Really? Thank you!", "ほんと？ ありがとう！"],
      ["Of course! Let's be friends!", "もちろん！ ともだちに なろう！", "Hooray! A real friend!", "やった！ ほんとうの ともだち！"],
    ]),
    T("Let's switch back! I'm Birimo again. Let's have a story quiz! You go first. Ask me!", "やくを もどそう！ ぼくは また ビリモ。おはなしクイズを しよう！ きみから。きいて！", [
      ["Why did the dragon take the music box?", "どうして ドラゴンは オルゴールを とったの？", "Oh, I forgot! Please tell me.", "あれ、わすれちゃった！ おしえて。"],
      ["Why did the dragon take the music box, Birimo?", "ビリモ、どうして ドラゴンは オルゴールを とったの？", "Oh, I forgot! Please tell me.", "あれ、わすれちゃった！ おしえて。"],
    ]),
    T("Why did he take it?", "どうして とったの？", [
      ["Because he was lonely.", "さびしかった から。", "Yes! Now I remember!", "そう！ おもいだした！"],
      ["Because he had no friends.", "ともだちが いなかった から。", "That's right! Poor dragon.", "そのとおり！ かわいそうな ドラゴン。"],
    ]),
  ], ["The dragon isn't bad. He just needed friends!", "ドラゴンは わるくない。ともだちが ほしかった だけ なんだ！"]),

  L(765, "haru", [
    T("Let's pretend I'm Mr. Hoot. I hear you have a story outline. Please tell me about it!", "ぼくが フートさんって ことに しよう。おはなしの ながれが できたんだって？ おしえて ください！", [
      ["Our story has a beginning, a problem, a solution, and an ending.", "わたしたちの おはなしには、はじめ、じけん、かいけつ、おわりが あります。", "Four parts! Wonderful!", "4つの ぶぶん！ すばらしい！"],
      ["Our story has four parts!", "わたしたちの おはなしには 4つの ぶぶんが あるよ！", "Four parts! Wonderful!", "4つの ぶぶん！ すばらしい！"],
    ]),
    T("What happens at the beginning?", "はじめに なにが おきるの？", [
      ["At the beginning, the dragon took the music box.", "はじめに、ドラゴンが オルゴールを とりました。", "Oh no! The music box!", "たいへん！ オルゴールが！"],
      ["At the beginning, a dragon took a music box from the town.", "はじめに、ドラゴンが まちから オルゴールを とりました。", "Oh no! The poor town!", "たいへん！ まちの ひとが かわいそう！"],
    ]),
    T("And then? What's the problem?", "それから？ じけんは なに？", [
      ["Suddenly, the lights went out.", "とつぜん、あかりが きえました。", "In the dark tower? How scary!", "くらい とうの なかで？ こわい！"],
      ["They tried to escape, but the door was locked.", "にげようと したけど、ドアに かぎが かかって いました。", "Locked! What a big problem!", "かぎが！ おおきな じけん だね！"],
    ]),
    T("Oh dear! What's the solution?", "おや まあ！ かいけつは なに？", [
      ["Luckily, the little bird helped them.", "よかった ことに、ことりが たすけて くれました。", "A helpful little bird! I love it.", "やくに たつ ことり！ いいね。"],
      ["Luckily, the bird found the key.", "よかった ことに、ことりが かぎを みつけました。", "The key! Very clever!", "かぎ！ とても かしこい！"],
    ]),
    T("And what happens at the end?", "それで、おわりは どう なるの？", [
      ["In the end, they became friends.", "さいごに、みんな ともだちに なりました。", "Friends! What a happy ending!", "ともだち！ しあわせな おわり だね！"],
      ["In the end, they played music together.", "さいごに、みんなで いっしょに えんそう しました。", "Music together! What a happy ending!", "いっしょに おんがく！ しあわせな おわり だね！"],
    ]),
    T("This story is amazing! Which part do you like best?", "この おはなし、すばらしい！ どこが いちばん すき？", [
      ["I like the ending best!", "おわりが いちばん すき！", "Me too! It made me smile.", "ぼくも！ にっこり しちゃった。"],
      ["I like the dark part best!", "まっくらに なる ところが いちばん すき！", "Me too! It's so exciting.", "ぼくも！ すごく わくわく する。"],
      ["I like 〇〇 best.", "〇〇 が いちばん すき。", "Oh, that's a good part!", "わあ、そこ いいよね！"],
    ]),
  ], ["Thank you for a wonderful story!", "すばらしい おはなしを ありがとう！"]),

  L(766, "riko", [
    T("Let's pretend I'm Mr. Hoot. Let's practice the princess's line. Listen. I'm free. How does that sound?", "わたしが フートさんって ことに しよう。おひめさまの セリフを れんしゅう しよう。きいて。わたしは じゆう。どう きこえる？", [
      ["It sounds a little boring.", "ちょっと たいくつに きこえる。", "You're right. It needs something.", "そうだね。なにかが たりないね。"],
      ["Say it with feeling.", "きもちを こめて いって。", "With feeling? OK, but which feeling?", "きもちを こめて？ わかった、でも どんな きもち？"],
    ]),
    T("Let's think. How does the princess feel here?", "かんがえて みよう。ここで おひめさまは どんな きもち？", [
      ["She feels really happy.", "とても うれしい きもち。", "Yes! She was in the dark tower for a long time!", "そう！ ながい あいだ くらい とうに いたんだものね！"],
      ["She feels so excited!", "すごく わくわく してる！", "Yes! She's free at last!", "そう！ やっと じゆうに なれたんだものね！"],
    ]),
    T("Now let's switch! You're Mr. Hoot, and I'm the princess. Give me a line to say!", "こんどは こうたい しよう！ あなたが フートさんで、わたしが おひめさま。いう セリフを ちょうだい！", [
      ["Try this line: \"I'm free!\"", "この セリフを いって みて。「じゆうだ！」", "OK. I'm free.", "わかった。わたしは じゆう。"],
      ["Please say, \"I'm free!\"", "「じゆうだ！」って いって ください。", "OK. I'm free.", "わかった。わたしは じゆう。"],
    ]),
    T("Was that good?", "いまの よかった？", [
      ["Not quite. Say it with feeling!", "もう ちょっと！ きもちを こめて いって！", "OK! I'm free! I'm free!", "わかった！ わたしは じゆう！ じゆうよ！"],
      ["Not yet. How does the princess feel here?", "まだまだ。ここで おひめさまは どんな きもち？", "Oh! Really happy! I'm free! I'm free!", "あっ！ とても うれしい！ わたしは じゆう！ じゆうよ！"],
    ]),
    T("How about that?", "これは どう？", [
      ["That was great!", "すばらしかった！", "Thank you! It was fun to say.", "ありがとう！ いうのが たのしかった。"],
      ["Wow! I could feel it, too!", "わあ！ わたしにも きもちが つたわった！", "Really? I'm so glad!", "ほんと？ とても うれしい！"],
    ]),
  ], ["Let's switch back! I'm Mr. Hoot again. Thank you for your help!", "やくを もどそう！ わたしは また フートさん。てつだって くれて ありがとう！"]),

  L(767, "kiko", [
    T("Let's pretend I'm Lulu. I'm on the stage now. Is anyone there? How was my voice?", "わたしが ルルって ことに しよう。いま ステージに いるよ。だれか いますか？ わたしの こえ、どうだった？", [
      ["Speak louder, please. The people at the back can't hear.", "もっと おおきな こえで いって。うしろの ひとが きこえないよ。", "Oh, OK! I'll use a bigger voice.", "あ、わかった！ もっと おおきな こえで いうね。"],
      ["It was too quiet. I can't hear you.", "ちいさすぎた。きこえないよ。", "Oh, sorry! I'll use a bigger voice.", "あ、ごめんね！ もっと おおきな こえで いうね。"],
    ]),
    T("Now listen to my next line. Help me I'm in the tower please come quickly! How was that?", "つぎの セリフを きいて。たすけて とうに いるの はやく きて！ いまのは どうだった？", [
      ["You're speaking too fast. Speak more slowly.", "はやすぎるよ。もっと ゆっくり はなして。", "I see. I'll slow down.", "そっか。ゆっくり いうね。"],
      ["That was too fast! I couldn't understand.", "はやすぎた！ わからなかったよ。", "Oh, sorry! I'll slow down.", "あ、ごめんね！ ゆっくり いうね。"],
    ]),
    T("Let's practice together. Now you're on the stage, and I'm at the back. Ask me something!", "いっしょに れんしゅう しよう。こんどは きみが ステージで、わたしが うしろの せき。なにか きいて！", [
      ["Can you hear me at the back?", "うしろの せきまで きこえる？", "Yes, every word!", "うん、ぜんぶ きこえるよ！"],
      ["Hello! Can you hear my voice?", "やあ！ わたしの こえ、きこえる？", "Yes, very well!", "うん、よく きこえる！"],
    ]),
    T("My turn again. I'm on the stage. Can you hear me at the back?", "また わたしの ばん。ステージに いるよ。うしろの せきまで きこえる？", [
      ["Yes, loud and clear!", "うん、おおきく はっきり きこえる！", "Yay! Thank you!", "やった！ ありがとう！"],
      ["No. Speak a little louder, please!", "ううん。もう すこし おおきな こえで いって！", "OK! I'll try again!", "わかった！ もう いちど やって みる！"],
    ]),
    T("Listen! The echoes are getting stronger! Can you hear them?", "きいて！ こだまが つよく なって きてる！ きこえる？", [
      ["Yes! They're getting louder!", "うん！ おおきく なって きてる！", "Our voices are helping them!", "わたしたちの こえが こだまを たすけてるんだね！"],
      ["Yes! I can hear them, too!", "うん！ わたしにも きこえる！", "Our voices are helping them!", "わたしたちの こえが こだまを たすけてるんだね！"],
    ]),
  ], ["Thanks for helping me with my voice!", "こえの れんしゅうを てつだって くれて ありがとう！"]),

  L(768, "birimo", [
    T("Let's play a strong word game! Listen. I didn't eat YOUR cake. What do you want to ask?", "つよく いう ことばの ゲームを しよう！ きいて。ぼくは きみの ケーキは たべて ない。なにを ききたい？", [
      ["Which word is important?", "どの ことばが だいじ？", "Let's find out! Listen carefully.", "しらべて みよう！ よく きいてね。"],
      ["Which word is strong?", "どの ことばが つよいの？", "Let's find out! Listen carefully.", "しらべて みよう！ よく きいてね。"],
    ]),
    T("I didn't eat YOUR cake. Which word is strong? Can you tell?", "ぼくは きみの ケーキは たべて ない。どの ことばが つよい？ わかる？", [
      ["Yes! YOUR is important.", "うん！ ユア が だいじ。", "Right! So I ate a different cake.", "あたり！ だから ぼくは べつの ケーキを たべたの。"],
      ["Yes! I think it's cake.", "うん！ ケーキ だと おもう。", "Not this time! YOUR is the strong word.", "こんどは ちがう！ つよい ことばは ユア だよ。"],
    ]),
    T("So, what do you want to ask me now?", "じゃあ、こんどは なにを ききたい？", [
      ["So whose cake did you eat?", "じゃあ、だれの ケーキを たべたの？", "I ate MY cake! The strawberry one!", "ぼくの ケーキを たべたの！ いちごの！"],
      ["Did you eat my cake?", "わたしの ケーキを たべた？", "No! I ate MY cake!", "ううん！ ぼくの ケーキを たべたの！"],
    ]),
    T("Now let's switch! You say it, and I'll ask. Did you eat my cake?", "こんどは こうたい しよう！ きみが いって、ぼくが きくね。ぼくの ケーキ、たべた？", [
      ["No! I didn't eat YOUR cake.", "ううん！ あなたの ケーキは たべて ない。", "Ha ha! Then whose cake did you eat?", "あはは！ じゃあ、だれの ケーキを たべたの？"],
      ["No! Not YOUR cake!", "ううん！ あなたの ケーキじゃ ないよ！", "Ha ha! Then whose cake did you eat?", "あはは！ じゃあ、だれの ケーキを たべたの？"],
    ]),
    T("Tell me with a strong word!", "つよい ことばで おしえて！", [
      ["I ate MY cake!", "じぶんの ケーキを たべたの！", "MY cake! Got it!", "じぶんの ケーキ！ わかった！"],
      ["I ate MY cake! The chocolate one!", "じぶんの ケーキを たべたの！ チョコの！", "Chocolate! Yum!", "チョコ！ おいしそう！"],
    ]),
  ], ["Next time, let's share our cake!", "つぎは ケーキを わけっこ しようね！"]),

  L(769, "haru", [
    T("Let's pretend I'm Mr. Hoot. Here's the script. Let's act out the stage directions! Ask me about the first one!", "ぼくが フートさんって ことに しよう。これが だいほん。ト書きの とおりに うごいて みよう！ さいしょの ト書きを きいて みて！", [
      ["What does it say here?", "ここには なんて かいて あるの？", "It says, “The knight enters from the left.”", "「きしが ひだりから でて くる」って かいて あるよ。"],
      ["What's the first stage direction?", "さいしょの ト書きは なに？", "The knight enters from the left!", "きしが ひだりから でて くる！"],
    ]),
    T("Now let's switch! You tell me, and I'll act. What does it say next?", "こんどは こうたい しよう！ きみが おしえて、ぼくが うごくね。つぎは なんて かいて ある？", [
      ["It says, “Walk to the center. Then, look up.”", "「まんなかまで あるく。それから、うえを みる」って かいて ある。", "OK! I'm walking to the center, and now I'm looking up!", "わかった！ まんなかまで あるいて、こんどは うえを みてる！"],
      ["It says, “The knight waves his sword.”", "「きしが けんを ふる」って かいて ある。", "OK! I'm waving my sword!", "わかった！ けんを ふってる！"],
    ]),
    T("What does the next line say?", "つぎの ぎょうは なんて かいて ある？", [
      ["Enter from the left, and exit to the right.", "ひだりから でて、みぎへ さがる。", "OK! In from the left, out to the right!", "わかった！ ひだりから でて、みぎへ さがる！"],
      ["It says, “The princess cries quietly.”", "「おひめさまが しずかに なく」って かいて ある。", "That's the princess's part! Let's find her.", "それは おひめさまの ところ！ さがして こよう。"],
    ]),
    T("Let's switch back! I'm Mr. Hoot again. Look, the little bird drops the key. What does the knight do?", "やくを もどそう！ ぼくは また フートさん。みて、ことりが かぎを おとすよ。きしは どう する？", [
      ["He picks up the key!", "かぎを ひろう！", "Yes! Then he opens the door.", "そう！ それから ドアを あけるんだ。"],
      ["He looks up at the bird!", "ことりを みあげる！", "Yes! Then he picks up the key.", "そう！ それから かぎを ひろうんだ。"],
    ]),
    T("The scene looks great now. Was it fun to follow the directions?", "これで ばめんが すてきに なったね。ト書きの とおりに うごくの、たのしかった？", [
      ["Yes! It was so fun!", "うん！ すごく たのしかった！", "I'm glad! Let's do the next scene.", "よかった！ つぎの ばめんも やろう。"],
      ["Yes! I want to try again!", "うん！ もう いちど やりたい！", "Sure! Let's do it from the top.", "いいよ！ さいしょから やろう。"],
    ]),
  ], ["Stage directions make a scene great!", "ト書きが あると ばめんが よく なるね！"]),

  L(770, "riko", [
    T("Let's pretend I'm the dragon. Someone is knocking at my door. Who's there?", "わたしが ドラゴンって ことに しよう。だれかが ドアを たたいてる。だれ？", [
      ["It's me, your friend!", "わたしだよ、あなたの ともだちだよ！", "Oh. Hello.", "あ。こんにちは。"],
      ["It's me! We brought the music box back.", "わたしだよ！ オルゴールを かえしに きたよ。", "Oh. Thank you.", "あ。ありがとう。"],
    ]),
    T("Let's stop here. How was my line?", "ここで とめよう。わたしの セリフ、どうだった？", [
      ["It was too quiet. Say it with more feeling!", "しずかすぎた。もっと きもちを こめて いって！", "I see. I'll try harder.", "そっか。もっと がんばるね。"],
      ["The dragon is very surprised! Say it louder!", "ドラゴンは すごく びっくり してるんだよ！ もっと おおきな こえで！", "I see. I'll try harder.", "そっか。もっと がんばるね。"],
    ]),
    T("Shall we do it again?", "もう いちど やる？", [
      ["Let's try that scene again.", "その ばめんを もう いちど やって みよう。", "OK! I'm ready.", "うん！ じゅんび できたよ。"],
      ["Yes! One more time!", "うん！ もう いっかい！", "OK! I'm ready.", "うん！ じゅんび できたよ。"],
    ]),
    T("Here we go. Someone is knocking. Who's there?", "いくよ。だれかが ドアを たたいてる。だれ？", [
      ["It's me, your friend! We brought the music box back.", "わたしだよ、あなたの ともだちだよ！ オルゴールを かえしに きたよ。", "Oh! My music box! Thank you so much!", "わあ！ わたしの オルゴール！ ほんとうに ありがとう！"],
      ["It's your friend! Here's your music box.", "ともだちだよ！ はい、あなたの オルゴール。", "Oh! My music box! Thank you so much!", "わあ！ わたしの オルゴール！ ほんとうに ありがとう！"],
    ]),
    T("Now let's switch! You're the dragon, and I'm the friend. Knock, knock!", "こんどは こうたい しよう！ あなたが ドラゴンで、わたしが ともだち。コン、コン！", [
      ["Who's there?", "だれ？", "It's me, your friend!", "わたしだよ、あなたの ともだちだよ！"],
      ["Who's there? Is it the princess?", "だれ？ おひめさま？", "Yes! It's me, your friend!", "そう！ わたしだよ、あなたの ともだちだよ！"],
    ]),
    T("That was fun! Should we try the whole scene?", "たのしかった！ ばめんを ぜんぶ やって みる？", [
      ["Yes! From the top!", "うん！ さいしょから！", "OK! Places, everyone!", "わかった！ みんな、いちに ついて！"],
      ["Let's try that scene again from the top!", "その ばめんを さいしょから もう いちど やろう！", "OK! Places, everyone!", "わかった！ みんな、いちに ついて！"],
    ]),
  ], ["Let's switch back! I'm the dragon again. Thank you, my friend!", "やくを もどそう！ わたしは また ドラゴン。ありがとう、ともだち！"]),

  L(771, "kiko", [
    T("Let's get ready for the play! What do we need for the princess and the knight?", "げきの じゅんびを しよう！ おひめさまと きしに なにが いる？", [
      ["We need a crown and a cape.", "かんむりと マントが いるね。", "Right! Look, the crown is here!", "そうだね！ みて、かんむりは ここに ある！"],
      ["We need a crown for the princess!", "おひめさまの かんむりが いるね！", "Right! Look, the crown is here!", "そうだね！ みて、かんむりは ここに ある！"],
    ]),
    T("We have the crown now. What else do we need?", "かんむりは もう ある。ほかに なにが いる？", [
      ["We need a sword and a music box.", "けんと オルゴールが いるね。", "Right! A sword can be made of cardboard.", "そうだね！ けんは ダンボールで つくれるよ。"],
      ["We need a cape for the knight.", "きしの マントが いるね。", "Right! A long cape!", "そうだね！ ながい マント！"],
    ]),
    T("Let's check the list again. Now you ask me!", "もう いちど リストを みよう。こんどは きみが きいて！", [
      ["What else do we need?", "ほかに なにが いる？", "Big green wings for the dragon!", "ドラゴンの おおきな みどりの はね！"],
      ["Do we need anything else?", "ほかにも なにか いる？", "Yes! Big green wings for the dragon!", "うん！ ドラゴンの おおきな みどりの はね！"],
    ]),
    T("Wings are hard to make. Who can make the cape? Ask me for help!", "はねは つくるのが たいへん。マントは だれが つくる？ わたしに たのんで みて！", [
      ["Can you make the cape?", "マントを つくって くれる？", "Sure! I can sew the cape.", "いいよ！ わたし、マントを ぬえるよ。"],
      ["Could you make the cape, please?", "マントを つくって もらえる？", "Sure! I can sew the cape.", "いいよ！ わたし、マントを ぬえるよ。"],
    ]),
    T("Can you help me? You cut the cloth, and I'll sew it.", "てつだって くれる？ きみが ぬのを きって、わたしが ぬうね。", [
      ["Sure. I'll use red cloth.", "いいよ。あかい ぬのを つかうね。", "Thank you! Red is perfect for a knight.", "ありがとう！ きしには あかが ぴったり。"],
      ["OK! I'll try my best.", "うん！ がんばって みる。", "Thank you! You can use my red cloth.", "ありがとう！ わたしの あかい ぬのを つかってね。"],
    ]),
  ], ["Great teamwork! Our play is almost ready!", "すてきな チームワーク！ げきの じゅんびは もうすぐ おわり！"]),

  L(772, "birimo", [
    T("Here we are on the big stage! What do you think of your costume?", "おおきな ステージに ついたよ！ きみの いしょう、どう？", [
      ["It's fun to act in costumes!", "いしょうを きて えんじるのは たのしい！", "Yes! I really feel like a dragon!", "うん！ ほんとうに ドラゴンに なった きぶん！"],
      ["It's hard to walk in this dress.", "この ドレスで あるくのは むずかしい。", "Oh no! Be careful!", "たいへん！ きを つけてね！"],
    ]),
    T("My wings are so big. Oops! I hit the door! What should I do?", "ぼくの はね、すごく おおきいんだ。おっと！ ドアに ぶつけた！ どう したら いい？", [
      ["Take small steps.", "ちいさな ほはばで あるいて。", "Small steps. OK, that's better!", "ちいさな ほはば。うん、よく なった！"],
      ["Go slowly and keep going!", "ゆっくり、とまらずに すすんで！", "Slowly. OK, that's better!", "ゆっくりね。うん、よく なった！"],
    ]),
    T("We're almost ready to start. What do you ask everyone?", "もうすぐ はじめるよ。みんなに なんて きく？", [
      ["Is everyone ready?", "みんな、じゅんび できた？", "Yes! I'm ready!", "うん！ ぼくは できてる！"],
      ["Are we all ready to start?", "みんな はじめる じゅんび できた？", "Yes, I'm ready!", "うん、ぼくは できてる！"],
    ]),
    T("Now I'll ask, too. Is everyone ready?", "こんどは ぼくも きくね。みんな、じゅんび できた？", [
      ["Yes, let's start from the top!", "うん、はじめから やろう！", "OK! Lights on!", "よし！ ライト、オン！"],
      ["Not yet! Wait a minute, please.", "まだ！ ちょっと まって。", "OK! Tell me when you're ready.", "わかった！ できたら おしえてね。"],
    ]),
    T("That was a great rehearsal! Was it fun?", "すてきな リハーサル だったね！ たのしかった？", [
      ["Yes! It was so much fun!", "うん！ すごく たのしかった！", "For me, too! I didn't fall once!", "ぼくも！ いちども ころばなかったよ！"],
      ["Yes, but my costume was heavy!", "うん、でも いしょうが おもかった！", "Mine, too! But you did it!", "ぼくのも！ でも やりきったね！"],
    ]),
  ], ["Tomorrow is the real show!", "あしたは いよいよ ほんばん だよ！"]),

  L(773, "haru", [
    T("The show starts in ten minutes. Oh no! My hands are shaking!", "あと 10ぷんで ショーが はじまる。どうしよう！ てが ふるえてる！", [
      ["Take a deep breath. You can do it!", "しんこきゅう して。きみなら できるよ！", "OK. In and out. Thanks.", "わかった。すって、はいて。ありがとう。"],
      ["Don't worry! You'll be a great knight.", "しんぱい しないで！ きみは すてきな きしに なるよ。", "Thanks. I feel a little better.", "ありがとう。ちょっと らくに なった。"],
    ]),
    T("How about you? How do you feel?", "きみは どう？ どんな きもち？", [
      ["I'm nervous, too. My hands are shaking.", "わたしも きんちょう してる。てが ふるえてる。", "You too? Let's breathe together.", "きみも？ いっしょに いきを すおう。"],
      ["I'm excited!", "わくわく してる！", "Excited? That's great!", "わくわく？ いいね！"],
    ]),
    T("Actors say a special phrase before a show. Do you know it?", "やくしゃは ショーの まえに とくべつな ことばを いうんだ。しってる？", [
      ["Yes! Break a leg!", "うん！ ブレイク ア レッグ！", "That's right! It means good luck.", "そのとおり！ がんばってね って いみ だよ。"],
      ["No. What is it?", "ううん。なに？", "It's Break a leg! It means good luck.", "ブレイク ア レッグ だよ！ がんばってね って いみ。"],
    ]),
    T("So, break a leg, my friend!", "じゃあ、ブレイク ア レッグ！", [
      ["Thanks! I'll do my best.", "ありがとう！ がんばるね。", "Me too! Let's have a great show.", "ぼくも！ すてきな ショーに しよう。"],
      ["Break a leg, too!", "きみも ブレイク ア レッグ！", "Ha ha! Thank you!", "あはは！ ありがとう！"],
    ]),
    T("The curtain is opening! Are you ready?", "まくが あがるよ！ じゅんびは いい？", [
      ["Yes! Let's go!", "うん！ いこう！", "Here we go!", "さあ、いくよ！"],
      ["Yes, I'm ready!", "うん、できてる！", "Me too! Here we go!", "ぼくも！ さあ、いくよ！"],
    ]),
  ], ["Let's have the best show ever!", "さいこうの ショーに しよう！"]),

  L(774, "riko", [
    T("Let's pretend I'm Lulu. I saw the start of the play. A princess and a knight climbed a tall tower. Then I had to leave!", "わたしが ルルって ことに しよう。げきの はじめは みたの。おひめさまと きしが たかい とうに のぼったの。そこで でなくちゃ いけなくて！", [
      ["What happened next?", "つぎに なにが おきたの？", "That's what I want to know! Please tell me.", "それを ききたいの！ おしえて。"],
      ["Oh no! You missed the best part!", "えー！ いちばん いい ところを みのがしたね！", "I know! Please tell me.", "そうなの！ おしえて。"],
    ]),
    T("So, what happened in the tower?", "それで、とうの なかで なにが あったの？", [
      ["The lights went out!", "あかりが きえたの！", "Oh no! That's scary!", "たいへん！ こわい！"],
      ["They tried to escape, but the door was locked.", "にげようと したけど、ドアに かぎが かかって いたの。", "Locked? Oh no!", "かぎが？ たいへん！"],
    ]),
    T("Did anyone help them?", "だれかが たすけたの？", [
      ["Yes! The little bird found the key.", "うん！ ことりが かぎを みつけたの。", "Hooray for the bird!", "ことり、ばんざい！"],
      ["Yes! Luckily, a little bird helped them.", "うん！ よかった ことに、ことりが たすけたの。", "Yay, a little bird!", "やった、ことり！"],
    ]),
    T("Then what did the princess do?", "それから、おひめさまは なにを したの？", [
      ["The princess opened the gate.", "おひめさまが もんを あけたの。", "So she was free!", "じゃあ、じゆうに なれたのね！"],
      ["She opened the gate and shouted, “I'm free!”", "もんを あけて「わたしは じゆう！」って さけんだの！", "Yay! She was free!", "やった！ じゆうに なれたのね！"],
    ]),
    T("And how did the story end?", "それで、おはなしは どう おわったの？", [
      ["In the end, they played music together.", "さいごに、みんなで いっしょに おんがくを ならしたの。", "Music together! What a happy ending!", "いっしょに おんがく！ しあわせな おわり！"],
      ["In the end, the dragon wasn't lonely anymore.", "さいごに、ドラゴンは もう さびしく なくなったの。", "Oh, I'm so happy for him!", "わあ、ドラゴン よかった！"],
    ]),
  ], ["Thanks! Now I know the whole story!", "ありがとう！ これで おはなしが ぜんぶ わかった！"]),

  L(775, "kiko", [
    T("The show is over! How was my bird song?", "ショーが おわった！ わたしの ことりの うた、どうだった？", [
      ["Your song was beautiful.", "あなたの うた、きれい だった。", "Really? Thank you so much!", "ほんと？ ほんとうに ありがとう！"],
      ["You were amazing! I loved the ending.", "すごかったよ！ おわりの ところ、だいすき。", "Thank you! I'm so happy!", "ありがとう！ とても うれしい！"],
    ]),
    T("And your acting was so good!", "それに、きみの えんぎも すごく よかったよ！", [
      ["Thank you! You were great, too.", "ありがとう！ あなたも すばらしかったよ。", "Ha ha! We're a great team!", "あはは！ わたしたち、いい チーム だね！"],
      ["Thanks! I was a little nervous.", "ありがとう！ ちょっと きんちょう してたの。", "I couldn't tell at all!", "ぜんぜん わからなかったよ！"],
    ]),
    T("Which part did you like best?", "どこが いちばん よかった？", [
      ["My favorite part was the dark scene.", "いちばん すきな ところは まっくらな ばめん。", "Me too! It was so exciting!", "わたしも！ すごく どきどき した！"],
      ["My favorite part was the music at the end.", "いちばん すきな ところは さいごの おんがく。", "Me too! It was so beautiful!", "わたしも！ すごく きれい だった！"],
      ["My favorite part was 〇〇.", "いちばん すきな ところは 〇〇。", "Oh, that was a good part!", "わあ、そこ よかったよね！"],
    ]),
    T("What about Birimo's roar?", "ビリモの ほえごえは どうだった？", [
      ["It was so loud!", "すごく おおきかった！", "Yes! The whole theater was shaking!", "うん！ げきじょうが ぜんぶ ゆれてた！"],
      ["It was a little scary!", "ちょっと こわかった！", "But he was a kind dragon in the end!", "でも さいごは やさしい ドラゴン だったね！"],
    ]),
    T("Riko was the princess. What can we say about her?", "リコは おひめさま だったね。リコの こと、なんて いえる？", [
      ["She was a wonderful princess!", "すてきな おひめさま だった！", "Yes! She was so brave.", "うん！ とても ゆうかん だった。"],
      ["Her voice was so clear!", "こえが すごく はっきり してた！", "Yes! Everyone could hear her.", "うん！ みんなに きこえてたね。"],
    ]),
    T("Listen! Can you hear the echoes now?", "きいて！ いま こだまが きこえる？", [
      ["Yes! They're loud and clear again!", "うん！ また おおきく はっきり きこえる！", "We did it! The echoes are back!", "やったね！ こだまが もどって きた！"],
      ["Yes! The theater is singing!", "うん！ げきじょうが うたってる！", "We did it! The echoes are back!", "やったね！ こだまが もどって きた！"],
    ]),
  ], ["You were all amazing!", "みんな、すごかったよ！"]),

  L(776, "birimo", [
    T("Let's look back on our play. What was the best part?", "げきを ふりかえろう。いちばん よかった ところは どこ？", [
      ["The best part was the dragon's song.", "いちばん よかったのは ドラゴンの うた。", "Thank you! I practiced it a lot.", "ありがとう！ たくさん れんしゅう したんだ。"],
      ["The best part was the ending.", "いちばん よかったのは おわりの ところ。", "I think so, too! Everyone smiled.", "ぼくも そう おもう！ みんな にっこり してた。"],
      ["The best part was 〇〇.", "いちばん よかったのは 〇〇。", "Nice! Thanks for telling me.", "いいね！ おしえて くれて ありがとう。"],
    ]),
    T("What was difficult for you?", "きみには なにが むずかしかった？", [
      ["Remembering my lines was difficult.", "セリフを おぼえるのが むずかしかった。", "I see. There were so many lines!", "そっか。セリフが すごく たくさん あったもんね！"],
      ["Singing loudly was difficult.", "おおきな こえで うたうのが むずかしかった。", "I see. It's not easy!", "そっか。かんたんじゃ ないよね！"],
    ]),
    T("Your turn! Ask me the same question!", "きみの ばん！ おなじ しつもんを して みて！", [
      ["What was difficult?", "なにが むずかしかった？", "Walking in my big wings!", "おおきな はねで あるく こと！"],
      ["Was anything hard for you?", "なにか たいへんな ことは あった？", "Yes! Walking in my big wings!", "うん！ おおきな はねで あるく こと！"],
    ]),
    T("Some lines were too fast. What should we do next time?", "はやすぎる セリフが あったね。つぎは どう したら いい？", [
      ["Next time, we should speak more slowly.", "つぎは もっと ゆっくり はなした ほうが いいね。", "Good idea! Slowly and clearly.", "いい かんがえ！ ゆっくり、はっきり。"],
      ["Next time, we should practice more.", "つぎは もっと れんしゅう した ほうが いいね。", "Good idea! Let's practice every day.", "いい かんがえ！ まいにち れんしゅう しよう。"],
    ]),
    T("Will you join the next play?", "つぎの げきにも でる？", [
      ["Yes! I want to be the dragon next time!", "うん！ つぎは ドラゴンを やりたい！", "Ha ha! Then let's take turns!", "あはは！ じゃあ こうたいで やろう！"],
      ["Yes, of course!", "うん、もちろん！", "Hooray! Let's do it together!", "やった！ いっしょに やろう！"],
    ]),
  ], ["When we look back, we can do even better!", "ふりかえると、もっと よく できるね！"]),

  L(777, "haru", [
    T("Let's write a short script together! How does the narrator start?", "いっしょに みじかい だいほんを かこう！ ナレーターは どう はじめる？", [
      ["Narrator: One day, a fox found a magic hat.", "ナレーター「ある ひ、キツネが まほうの ぼうしを みつけました」", "A magic hat! That's interesting!", "まほうの ぼうし！ おもしろいね！"],
      ["Narrator: Once upon a time, a fox lived in a forest.", "ナレーター「むかし むかし、もりに キツネが すんで いました」", "A fox in a forest! Nice start!", "もりの キツネ！ いい はじまり！"],
    ]),
    T("I want to help with the script. Ask me a question!", "だいほん、てつだいたいな。しつもん して みて！", [
      ["Who are the characters?", "とうじょうじんぶつは だれ？", "Good question! You decide!", "いい しつもん！ きみが きめて！"],
      ["What happens next?", "つぎは どう なるの？", "Good question! You decide!", "いい しつもん！ きみが きめて！"],
    ]),
    T("So, who are the characters?", "じゃあ、とうじょうじんぶつは だれ？", [
      ["A fox and a rabbit.", "キツネと ウサギ。", "A fox and a rabbit! Cute!", "キツネと ウサギ！ かわいい！"],
      ["A fox, a rabbit, and a bear.", "キツネと ウサギと クマ。", "Three characters! Fun!", "3にんの とうじょうじんぶつ！ たのしい！"],
      ["A fox, a rabbit, and a little bird.", "キツネと ウサギと ことり。", "A bird, too! Fun!", "ことりも！ たのしい！"],
    ]),
    T("What does the fox say first? Say the name, then the line.", "キツネは さいしょに なんて いう？ なまえを いって、それから セリフを いってね。", [
      ["Fox: \"Look at my new hat!\"", "キツネ「みて、ぼくの あたらしい ぼうし！」", "Ha ha! He's so proud!", "あはは！ とても じまんげ だね！"],
      ["Fox: \"Hello! Do you like my hat?\"", "キツネ「こんにちは！ ぼくの ぼうし、すき？」", "Ha ha! He wants everyone to see it!", "あはは！ みんなに みて ほしいんだね！"],
    ]),
    T("Now make the next character's line!", "こんどは つぎの とうじょうじんぶつの セリフを かんがえて！", [
      ["Rabbit: \"Wow! Can I try it on?\"", "ウサギ「わあ！ かぶって みても いい？」", "Ha ha! What a fun line!", "あはは！ たのしい セリフ！"],
      ["Rabbit: \"That hat is too big for you!\"", "ウサギ「その ぼうし、あなたには おおきすぎるよ！」", "Ha ha! So funny!", "あはは！ おもしろい！"],
    ]),
  ], ["Let's act out our script!", "だいほんを えんじて みよう！"]),

  L(778, "riko", [
    T("We have time before dinner. What game should we play?", "ごはんまで じかんが あるね。なんの ゲームを しようか？", [
      ["Let's make a story one word at a time.", "ことばを 1つずつ つないで おはなしを つくろう。", "Fun! Let's start together.", "たのしそう！ いっしょに はじめよう。"],
      ["Let's play the story circle game!", "おはなしの わの ゲームを しよう！", "Fun! Let's start together.", "たのしそう！ いっしょに はじめよう。"],
    ]),
    T("How do stories often start? Say the first four words slowly!", "おはなしって よく どう はじまる？ さいしょの 4つの ことばを ゆっくり いって！", [
      ["Once upon a time.", "むかし むかし。", "Yes! That's a perfect start.", "そう！ ぴったりの はじまり。"],
      ["A long time ago.", "ずっと むかし。", "Nice! That works, too.", "いいね！ それも いいね。"],
    ]),
    T("I'll add some words. There was a little what? Now it's your turn!", "わたしが つづけるね。ある ところに いたのは、ちいさな なに？ こんどは きみの ばん！", [
      ["OK. Dragon!", "よし。ドラゴン！", "A little dragon! Then the dragon ate a huge what?", "ちいさな ドラゴン！ それで その ドラゴンが たべたのは、とても おおきな なに？"],
      ["OK. Princess!", "よし。おひめさま！", "A little princess! Then the princess ate a huge what?", "ちいさな おひめさま！ それで その おひめさまが たべたのは、とても おおきな なに？"],
      ["OK. 〇〇!", "よし。〇〇！", "Ha ha! Then it ate a huge what?", "あはは！ それで それが たべたのは、とても おおきな なに？"],
    ]),
    T("Say the next word!", "つぎの ことばを いって！", [
      ["Banana!", "バナナ！", "A huge banana? That's silly!", "バナナ？ へんてこ！"],
      ["Cake!", "ケーキ！", "A cake? Yum! That's silly!", "ケーキ？ おいしそう！ へんてこ！"],
      ["Pizza!", "ピザ！", "A pizza? Ha ha! That's silly!", "ピザ？ あはは！ へんてこ！"],
    ]),
    T("Let's keep going! Who goes next?", "つづけよう！ つぎは だれ？", [
      ["It's your turn!", "きみの ばんだよ！", "OK! The end!", "わかった！ おしまい！"],
      ["You go next, please!", "つぎは あなた だよ！", "OK! The end!", "わかった！ おしまい！"],
    ]),
  ], ["What a silly story! Let's play again!", "へんてこな おはなし！ また あそぼう！"]),

  L(779, "kiko", [
    T("This is our goodbye show at the theater! What do you enjoy here?", "げきじょうでの さよなら こうえん だね！ ここで なにを するのが たのしい？", [
      ["I enjoy singing on the stage.", "ステージで うたうのが たのしい。", "Me too! The echoes sing with us!", "わたしも！ こだまも いっしょに うたって くれる！"],
      ["I enjoy acting on the stage.", "ステージで えんじるのが たのしい。", "Me too! It's like magic!", "わたしも！ まほう みたい！"],
      ["I enjoy 〇〇.", "〇〇 が たのしい。", "That sounds fun!", "たのしそう！"],
    ]),
    T("Think about the whole play. What did you enjoy?", "げき ぜんぶを おもいだして。なにが たのしかった？", [
      ["I enjoyed acting with my friends.", "ともだちと えんじるのが たのしかった。", "Me too! We were a great team.", "わたしも！ いい チーム だったね。"],
      ["I enjoyed making costumes.", "いしょうを つくるのが たのしかった。", "Your cape was so cool!", "きみの マント、すごく かっこよかった！"],
    ]),
    T("Your turn! Ask me the same question!", "きみの ばん！ おなじ しつもんを して みて！", [
      ["What did you enjoy?", "なにが たのしかった？", "I enjoyed being the little bird!", "ことりの やくが たのしかった！"],
      ["What was the most fun for you?", "なにが いちばん たのしかった？", "Being the little bird! Tweet, tweet!", "ことりの やく！ ピピッ、ピピッ！"],
    ]),
    T("Birimo was a dragon for the first time. Did you try anything new?", "ビリモは はじめて ドラゴンに なったよ。きみは なにか あたらしい ことに ちょうせん した？", [
      ["Yes! I decided to try something new.", "うん！ あたらしい ことに ちょうせん する ことに したの。", "Wow! That's brave.", "わあ！ ゆうかん だね。"],
      ["Yes! I tried acting for the first time.", "うん！ はじめて えんぎに ちょうせん したの。", "Wow! That's brave.", "わあ！ ゆうかん だね。"],
    ]),
    T("Mr. Hoot says there's a Village of Springs over the mountain. Do you want to go?", "フートさんが、やまの むこうに いずみの さとが あるって。いって みたい？", [
      ["Yes! I want to see the springs!", "うん！ いずみを みて みたい！", "Me too! Soon, we'll go there.", "わたしも！ もうすぐ いこうね。"],
      ["Yes, but I'll miss this theater.", "うん、でも この げきじょうと はなれるのは さびしい。", "Me too. It's a special place.", "わたしも。とくべつな ばしょ だもんね。"],
    ]),
    T("But first, our goodbye show! What will you say to the theater?", "でも まずは、さよなら こうえん！ げきじょうに なんて いう？", [
      ["Thank you, theater!", "ありがとう、げきじょう！", "Listen! The echo is saying it back!", "きいて！ こだまが かえして くれてる！"],
      ["Goodbye, theater! I'll miss you!", "さよなら、げきじょう！ さびしく なるよ！", "Listen! The echo is saying it back!", "きいて！ こだまが かえして くれてる！"],
    ]),
  ], ["Let's give a great goodbye show!", "すてきな さよなら こうえんに しよう！"]),

  L(780, "birimo", [
    T("Let's pretend I'm a visitor. I watched your whole play from the back! Clap, clap!", "ぼくが おきゃくさんって ことに しよう。うしろの せきから きみたちの げきを ぜんぶ みたよ！ パチパチ！", [
      ["Thank you for watching our play!", "わたしたちの げきを みて くれて ありがとう！", "Thank you! It was wonderful!", "こちらこそ ありがとう！ すばらしかったよ！"],
      ["Thank you so much for coming!", "きて くれて ほんとうに ありがとう！", "I'm so glad I came! It was wonderful!", "きて よかった！ すばらしかったよ！"],
    ]),
    T("That was my first time in a big theater!", "おおきな げきじょうは はじめて だったんだ！", [
      ["We hope you enjoyed it.", "たのしんで もらえて いたら うれしいな。", "I did! Very much!", "たのしかった！ とっても！"],
      ["Really? Was it fun?", "ほんと？ たのしかった？", "Yes! Very much!", "うん！ とっても！"],
    ]),
    T("I have time now. Ask me about the show!", "いま じかんが あるよ。ショーの こと きいて みて！", [
      ["Did you have fun?", "たのしかった？", "Yes! I laughed a lot!", "うん！ たくさん わらったよ！"],
      ["Which part did you like?", "どこが よかった？", "The dragon's roar! So loud!", "ドラゴンの ほえごえ！ すごく おおきかった！"],
    ]),
    T("Now I'll ask you. Did you have fun?", "こんどは ぼくが きくね。たのしかった？", [
      ["Yes! It was the best show ever!", "うん！ いままでで いちばんの ショー だった！", "I think so, too!", "ぼくも そう おもう！"],
      ["Yes, but I was a little nervous!", "うん、でも ちょっと きんちょう した！", "You didn't look nervous at all!", "ぜんぜん そう みえなかったよ！"],
    ]),
    T("Listen! The theater is saying it, too. Play, play, play! What happened to the echoes?", "きいて！ げきじょうも いってる。げき… げき… げき！ こだまは どう なった？", [
      ["The echoes are back!", "こだまが もどって きた！", "Yes! Loud and clear!", "うん！ おおきく はっきり！"],
      ["They're loud and clear again!", "また おおきく はっきり きこえる！", "Yes! You helped them!", "うん！ きみたちが たすけたんだ！"],
    ]),
    T("What do you want to say to everyone now?", "いま みんなに なんて いいたい？", [
      ["We did it!", "やったね！", "Yes, you did! Now take a bow!", "うん、やったね！ さあ、おじぎ して！"],
      ["Thank you, everyone!", "みんな、ありがとう！", "Thank you! Now take a bow!", "ありがとう！ さあ、おじぎ して！"],
    ]),
  ], ["Let's switch back! I'm Birimo again. What an exciting show! I'm so proud of you!", "やくを もどそう！ ぼくは ビリモに もどるよ。なんて わくわく する ショー！ ほんとうに よく がんばったね！"]),
];
