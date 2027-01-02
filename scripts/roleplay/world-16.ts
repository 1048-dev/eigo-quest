/**
 * run20 A: ワールド16（L451〜480・きおくの いせき）の ロールプレイ台本。
 * 小3（4〜6 ターン）。ほとんど 5 ターン、ふりかえり・はっぴょうの L455・L460・L465・L470・L475・L476・L479・L480 は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド1〜15 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_16: LessonRolePlay[] = [
  L(451, "kiko", [
    T("Look! Stone walls and a tall tower! What do you think?", "みて！ いしの かべと たかい とう！ どう おもう？", [
      ["This place is very old!", "ここは とても ふるいね！", "Yes! The stones look so old!", "うん！ いしが とても ふるそう！"],
      ["Wow! It's so big!", "わあ！ すごく おおきい！", "Yes! The tower is so tall!", "うん！ とうが すごく たかい！"],
    ]),
    T("Who lived here, do you think?", "ここには だれが すんで いたと おもう？", [
      ["People lived here long ago.", "むかし ここに ひとが すんで いたんだよ。", "Long ago? How exciting!", "むかし？ わくわくするね！"],
      ["Maybe a king lived here!", "たぶん おうさまが すんで いたんだよ！", "A king? In this tower? Wow!", "おうさま？ この とうに？ わあ！"],
    ]),
    T("Look at these little rooms. Where did they live?", "この ちいさな へやを みて。みんな どこに すんで いたの？", [
      ["They lived in stone houses.", "いしの いえに すんで いたんだよ。", "Stone houses! They look strong!", "いしの いえ！ じょうぶそう！"],
      ["They lived in this tower!", "この とうに すんで いたんだよ！", "Wow! Up high in the tower!", "わあ！ とうの たかい ところに！"],
    ]),
    T("Look at this painting on the wall! What did the people do?", "かべの この えを みて！ ひとびとは なにを したの？", [
      ["They danced and smiled!", "おどって わらったんだよ！", "Yes! They look so happy!", "そう！ とても たのしそう！"],
      ["They played music!", "おんがくを えんそうしたんだよ！", "Yes! Look, a little drum!", "そう！ みて、ちいさな たいこ！"],
    ]),
    T("I want to know more! Let's look inside. Are you ready?", "もっと しりたい！ なかを みて みよう。じゅんびは いい？", [
      ["Yes! Let's go!", "うん！ いこう！", "OK! Stay with me!", "よし！ わたしの そばに いてね！"],
      ["Yes! I want to see more!", "うん！ もっと みたい！", "Me too! Here we go!", "わたしも！ さあ いこう！"],
    ]),
  ], ["These old ruins are so exciting!", "この ふるい いせき、すごく わくわくするね！"]),

  L(452, "haru", [
    T("Good morning! What did you do yesterday?", "おはよう！ きのう なにを した？", [
      ["I played soccer. It was fun!", "サッカーを したよ。たのしかった！", "Soccer? I love soccer, too!", "サッカー？ ぼくも サッカー だいすき！"],
      ["I watched TV with my family.", "かぞくと テレビを みたよ。", "Nice! TV with your family is fun!", "いいね！ かぞくで テレビって たのしいよね！"],
      ["I played 〇〇.", "〇〇 を したよ。", "Oh, that sounds fun!", "へえ、たのしそう！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What did you do yesterday?", "きのう なにを した？", "I tried a pancake on the plains!", "ぼくは そうげんで パンケーキを たべて みたよ！"],
      ["Haru, what did you do yesterday?", "ハル、きのう なにを した？", "I tried a pancake! It was really good!", "パンケーキを たべて みた！ すごく おいしかった！"],
    ]),
    T("It was really yummy. Do you like pancakes?", "すごく おいしかったよ。きみは パンケーキ すき？", [
      ["Yes, I do! I ate pancakes on Sunday.", "うん、すき！ にちようびに パンケーキを たべたよ。", "Yum! Pancakes on Sunday are the best!", "おいしそう！ にちようびの パンケーキは さいこう！"],
      ["No, I don't. I like rice.", "ううん。ごはんが すき。", "Rice is good, too!", "ごはんも おいしいよね！"],
    ]),
    T("What did you do last night?", "ゆうべは なにを した？", [
      ["I listened to music.", "おんがくを きいたよ。", "Nice! Music is so relaxing!", "いいね！ おんがくって ほっと するよね！"],
      ["I washed the dishes. It was hard!", "おさらを あらったよ。たいへん だった！", "Wow! You're a great helper!", "わあ！ おてつだい えらいね！"],
    ]),
    T("Birimo carried all our bags. They were heavy! Did you help, too?", "ビリモが にもつを ぜんぶ はこんで くれたよ。おもかった！ きみも てつだった？", [
      ["Yes, I did! I carried the water bottles.", "うん、てつだった！ すいとうを はこんだよ。", "Thank you! You're so strong!", "ありがとう！ ちからもち だね！"],
      ["No, I didn't. I was tired.", "ううん。つかれて いたの。", "That's OK. We walked a lot!", "だいじょうぶ。たくさん あるいたもんね！"],
    ]),
  ], ["Now let's explore the ruins!", "さあ、いせきを たんけん しよう！"]),

  L(453, "riko", [
    T("Wait! Stop! Look at this wall. What do you see?", "まって！ とまって！ この かべを みて。なにが みえる？", [
      ["I see a big painting!", "おおきな えが みえる！", "Yes! It's so old and pretty!", "そう！ とても ふるくて きれい！"],
      ["I see many people!", "ひとが たくさん みえる！", "Yes! There are so many!", "そう！ すごく たくさん いるね！"],
    ]),
    T("Look at the people in the painting. What did they do?", "えの なかの ひとたちを みて。なにを したの？", [
      ["They clapped their hands.", "てを たたいたんだよ。", "Yes! Maybe it was a party!", "そう！ パーティー だったのかも！"],
      ["They danced together.", "いっしょに おどったんだよ。", "Yes! They look so happy!", "そう！ とても たのしそう！"],
    ]),
    T("I looked at the other wall, too. Ask me about it!", "わたし、むこうの かべも みたの。きいてみて！", [
      ["What did you see?", "なにを みたの？", "I saw a big boat! People sailed on it.", "おおきな ふねを みたよ！ ひとが それに のって いたの。"],
      ["Riko, what did you see?", "リコ、なにを みたの？", "I saw a boy! He hopped like a rabbit.", "おとこのこを みたよ！ うさぎ みたいに はねて いたの。"],
    ]),
    T("Oops! I dropped my flashlight! OK, I got it. Can you hold it?", "あっ！ かいちゅうでんとうを おとしちゃった！ よし、ひろった。もって くれる？", [
      ["Sure! I can hold it.", "いいよ！ もって あげる。", "Thank you! Now I can draw.", "ありがとう！ これで えが かける。"],
      ["OK! I'll hold it high.", "いいよ！ たかく もつね。", "Thanks! Now the wall is bright!", "ありがとう！ かべが あかるく なった！"],
    ]),
    T("Let's write in our diaries! What did we do today?", "にっきに かこう！ きょう わたしたちは なにを した？", [
      ["We stopped and looked at the wall.", "とまって かべを みたよ。", "Yes! That's a great first line!", "そう！ いい さいしょの 1ぎょう だね！"],
      ["We stopped and looked at a big painting.", "とまって おおきな えを みたよ。", "Yes! I'll write that, too!", "そう！ わたしも それを かくね！"],
    ]),
  ], ["What a great diary day!", "すてきな にっきの 1にち だったね！"]),

  L(454, "kiko", [
    T("Did you see that? Something moved!", "いまの みた？ なにかが うごいた！", [
      ["Yes, I did! It was small.", "うん、みた！ ちいさかったよ。", "Small? I wonder what it was!", "ちいさい？ なんだろう！"],
      ["No, I didn't. Where?", "ううん、みて ない。どこ？", "Over there! By the wall!", "あそこ！ かべの そば！"],
    ]),
    T("Did you hear a noise?", "ものおと、きこえた？", [
      ["Yes, I did. It was a little sound.", "うん、きこえた。ちいさな おと だった。", "Me too! Tap, tap, tap!", "わたしも！ トン、トン、トン！"],
      ["No, I didn't.", "ううん、きこえなかった。", "OK. Maybe it was nothing.", "そっか。きのせい かもね。"],
    ]),
    T("Look! Over there! Now you ask me!", "みて！ あそこ！ こんどは きみが きいてみて！", [
      ["Did you see that?", "いまの みた？", "Yes, I did! It's just a little lizard!", "うん、みた！ ちいさな とかげ だよ！"],
      ["Kiko, did you see that?", "キコ、いまの みた？", "Yes! It's a cute little lizard!", "うん！ かわいい ちいさな とかげ だよ！"],
    ]),
    T("It hurried into a hole. Did you see it go?", "あなに いそいで はいったよ。はいる ところ みた？", [
      ["Yes, I did! It was so fast!", "うん、みた！ すごく はやかった！", "Yes! Zoom! It was gone!", "そう！ ビューン！ いなく なった！"],
      ["No, I didn't. It was too quick!", "ううん、みて ない。はやすぎたよ！", "Ha ha! It was a fast lizard!", "あはは！ はやい とかげ だったね！"],
    ]),
    T("Oh! I was a little scared. Were you scared?", "あー、わたし ちょっと こわかった。きみは こわかった？", [
      ["No, I wasn't. It was cute!", "ううん、こわく なかった。かわいかった！", "You're right. It was cute!", "そうだね。かわいかった！"],
      ["Yes, a little! But I'm OK now.", "うん、ちょっと！ でも もう だいじょうぶ。", "Me too! We're OK now!", "わたしも！ もう だいじょうぶ！"],
    ]),
  ], ["Bye, little lizard! Have a nice day!", "バイバイ、とかげさん！ いい 1にちを！"]),

  L(455, "haru", [
    T("Let's read our ruins diaries! Can you go first?", "いせき にっきを よみあおう！ さきに よんで くれる？", [
      ["Sure! We walked to the ruins.", "いいよ！ わたしたちは いせきまで あるいた。", "Nice start! It was a long walk!", "いい はじまり！ ながい みち だったね！"],
      ["OK! We walked to the old tower.", "いいよ！ わたしたちは ふるい とうまで あるいた。", "Nice start! The tower was so tall!", "いい はじまり！ とうは すごく たかかったね！"],
    ]),
    T("What did you find there?", "そこで なにを みつけた？", [
      ["We found a big door.", "おおきな とびらを みつけた。", "Yes! A heavy stone door!", "そう！ おもい いしの とびら！"],
      ["We found an old painting.", "ふるい えを みつけた。", "Yes! The people were dancing!", "そう！ ひとびとが おどって いたね！"],
      ["We found 〇〇.", "〇〇 を みつけた。", "Wow! Good find!", "わあ！ いい ものを みつけたね！"],
    ]),
    T("Was it dark inside?", "なかは くらかった？", [
      ["Yes. It was dark, but we weren't scared.", "うん。くらかったけど、こわく なかった。", "That's a great diary line!", "にっきに ぴったりの ぶん だね！"],
      ["No. It was bright inside.", "ううん。なかは あかるかったよ。", "Right! The sun came in!", "そうだね！ ひが さしこんで いたね！"],
    ]),
    T("Now listen to my diary! We walked by the river. We found a frog! Your turn to ask!", "ぼくの にっきも きいて！ かわの そばを あるいた。カエルを みつけた！ きみが きく ばんだよ！", [
      ["Was it big?", "おおきかった？", "No, it was tiny! It jumped away.", "ううん、すごく ちいさかった！ ぴょんと にげたよ。"],
      ["What color was it?", "なにいろ だった？", "It was green! It jumped away.", "みどり だったよ！ ぴょんと にげたよ。"],
    ]),
    T("How did you feel in the ruins?", "いせきで どんな きもち だった？", [
      ["I was happy. It was fun!", "うれしかった。たのしかったよ！", "Me too! What a fun day!", "ぼくも！ たのしい 1にち だったね！"],
      ["I was excited!", "わくわく した！", "Me too! My heart was jumping!", "ぼくも！ どきどき したよ！"],
    ]),
    T("Let's add one more line! What did you do at the end?", "もう 1ぎょう ふやそう！ さいごに なにを した？", [
      ["We walked to the tent. It was late.", "テントまで あるいた。おそい じかん だった。", "Good! Then we went to sleep!", "いいね！ それから ねたんだよね！"],
      ["We ate dinner and sang songs.", "ばんごはんを たべて、うたを うたった。", "Yes! That was so much fun!", "そう！ すごく たのしかったね！"],
    ]),
  ], ["What a great diary! Good night!", "すてきな にっき！ おやすみ！"]),

  L(456, "riko", [
    T("Last night was so much fun! What did we do?", "ゆうべは すごく たのしかったね！ なにを したっけ？", [
      ["We sang a song by the campfire.", "キャンプファイヤーの そばで うたを うたったね。", "Yes! It was a happy song!", "そう！ たのしい うた だったね！"],
      ["We sang and danced!", "うたって おどったね！", "Yes! Everyone danced!", "そう！ みんなで おどったね！"],
    ]),
    T("And I drank hot milk. What did you drink?", "それに わたしは あたたかい ミルクを のんだの。きみは なにを のんだ？", [
      ["I drank hot milk, too.", "わたしも あたたかい ミルクを のんだよ。", "It was warm and sweet!", "ぽかぽかで あまかったね！"],
      ["I drank cocoa. It was sweet.", "ココアを のんだよ。あまかった。", "Cocoa! Yum!", "ココア！ おいしそう！"],
      ["I drank 〇〇.", "〇〇 を のんだよ。", "Oh, nice!", "へえ、いいね！"],
    ]),
    T("Birimo sang very loudly! Now you ask me!", "ビリモは すごく おおきな こえで うたったよ！ こんどは きみが きいてみて！", [
      ["Did you sing, too?", "きみも うたった？", "Yes, I did! I sang a funny song.", "うん、うたったよ！ おもしろい うたを うたったの。"],
      ["Riko, did you sing, too?", "リコも うたった？", "Yes! I sang with Kiko.", "うん！ キコと いっしょに うたったよ。"],
    ]),
    T("Then someone rang the old bell! Do you know who?", "それから だれかが ふるい かねを ならしたよね！ だれだか しってる？", [
      ["Yes! Haru rang the bell.", "うん！ ハルが かねを ならしたよ。", "That's right! It was so loud!", "そのとおり！ すごく おおきな おと だったね！"],
      ["No. Who was it?", "ううん。だれ だったの？", "It was Haru! He said sorry.", "ハル だったの！ ごめんねって いってたよ。"],
    ]),
    T("The bell sounded beautiful! What was your favorite part?", "かねの おと、きれい だったね！ きみの いちばん すきな ところは？", [
      ["We sang together. It was fun!", "みんなで うたった こと。たのしかった！", "Me too! Singing together is the best!", "わたしも！ みんなで うたうのが さいこう！"],
      ["I liked the stars.", "ほしが きれい だった。", "Yes! There were so many stars!", "そう！ ほしが たくさん あったね！"],
    ]),
  ], ["Let's sing again tonight!", "こんやも また うたおうね！"]),

  L(457, "riko", [
    T("Look, an old mailbox! It still works! Did you write a letter?", "みて、ふるい ポスト！ まだ つかえるよ！ てがみ かいた？", [
      ["Yes! I wrote a letter to my grandma.", "うん！ おばあちゃんに てがみを かいたよ。", "Nice! She'll be so happy!", "いいね！ きっと すごく よろこぶよ！"],
      ["Yes! I wrote a letter to my friend.", "うん！ ともだちに てがみを かいたよ。", "Nice! Your friend will smile!", "いいね！ ともだち、にっこり するね！"],
    ]),
    T("What did you write about?", "なにに ついて かいたの？", [
      ["I wrote about the ruins.", "いせきの ことを かいたよ。", "Good idea! The ruins are amazing!", "いい かんがえ！ いせきって すごいもんね！"],
      ["I wrote about the big painting.", "おおきな えの ことを かいたよ。", "Nice! The dancing people!", "いいね！ おどる ひとたちの え！"],
      ["I wrote about 〇〇.", "〇〇 の ことを かいたよ。", "Oh, that sounds nice!", "へえ、すてきだね！"],
    ]),
    T("I wrote a letter, too. Ask me about it!", "わたしも てがみを かいたの。きいてみて！", [
      ["Who did you write to?", "だれに かいたの？", "I wrote to my grandma! She loves old things.", "おばあちゃんに かいたの！ ふるい ものが だいすきなの。"],
      ["Riko, who did you write to?", "リコ、だれに かいたの？", "My grandma! I miss her.", "おばあちゃん！ あいたいな。"],
    ]),
    T("Did you draw a picture, too?", "えも かいた？", [
      ["Yes, I did! I drew the tower.", "うん、かいた！ とうを かいたよ。", "Wow! A tall tower!", "わあ！ たかい とう！"],
      ["No, I didn't. I wrote a lot!", "ううん。もじを たくさん かいたの！", "Great! A long letter!", "すごい！ ながい てがみ！"],
    ]),
    T("Let's put our letters in the mailbox! Ready?", "てがみを ポストに いれよう！ いい？", [
      ["Ready! Here we go!", "いいよ！ せーの！", "In they go! Bye, letters!", "はいった！ バイバイ、てがみ！"],
      ["Yes! One, two, three!", "うん！ いち、に、さん！", "In they go! Have a good trip, letters!", "はいった！ いってらっしゃい、てがみ！"],
    ]),
  ], ["I hope our letters get there soon!", "てがみが はやく とどくと いいね！"]),

  L(458, "birimo", [
    T("This door has a riddle! I have many words, but I can't talk. You open me, but I'm not a door. What am I?", "この とびらに なぞなぞが あるよ！ ことばは たくさん あるけど はなせない。ひらくけど とびらじゃ ない。なーんだ？", [
      ["It's a book!", "ほんだ！", "Yes! Look, the door is opening!", "せいかい！ みて、とびらが ひらいて いく！"],
      ["A box?", "はこ？", "Not a box. It's a book! Look, the door is opening!", "はこじゃ ないよ。ほんだよ！ みて、とびらが ひらいて いく！"],
    ]),
    T("Wow! Did you know the answer?", "すごい！ こたえ、わかってた？", [
      ["Yes! I knew the answer!", "うん！ こたえを しってたよ！", "Wow! You're so smart!", "すごい！ あたまが いいね！"],
      ["No. I didn't know.", "ううん。わからなかった。", "That's OK! It was a hard one!", "だいじょうぶ！ むずかしかったもんね！"],
    ]),
    T("Here's my riddle! It's yellow and long. Monkeys love it. What is it?", "ぼくの なぞなぞ！ きいろくて ながい。サルが だいすき。なーんだ？", [
      ["It's a banana! I knew the answer!", "バナナ！ こたえ わかったよ！", "Yes! You knew the answer!", "せいかい！ こたえを しってたね！"],
      ["A lemon?", "レモン？", "Not a lemon. It's a banana!", "レモンじゃ ないよ。バナナだよ！"],
    ]),
    T("Here's a fun fact. An octopus has three hearts! Did you know that?", "おもしろい ことを おしえるね。タコには しんぞうが 3つ あるんだ！ しってた？", [
      ["No! I didn't know.", "ううん！ しらなかった。", "It's true! Octopuses are amazing!", "ほんとうだよ！ タコって すごいね！"],
      ["Yes! I knew that!", "うん！ しってたよ！", "Wow! You know a lot!", "わあ！ ものしり だね！"],
    ]),
    T("Now you tell me a fun fact!", "こんどは きみが おもしろい ことを おしえて！", [
      ["Penguins can't fly. Did you know that?", "ペンギンは とべないんだよ。しってた？", "Yes! But they swim so fast!", "うん！ でも すごく はやく およぐよね！"],
      ["Cats sleep a lot. Did you know that?", "ネコは たくさん ねるんだよ。しってた？", "No, I didn't know! Just like me!", "しらなかった！ ぼく みたい！"],
    ]),
  ], ["Riddles and fun facts are the best!", "なぞなぞと おもしろい はなしって さいこう！"]),

  L(459, "haru", [
    T("Let's talk about the weekend! What did you do last weekend?", "しゅうまつの はなしを しよう！ せんしゅうまつ なにを した？", [
      ["I went to the park.", "こうえんに いったよ。", "The park! Nice!", "こうえん！ いいね！"],
      ["I stayed home. I read a book.", "いえに いたよ。ほんを よんだの。", "Nice! Reading at home is fun, too!", "いいね！ いえで よむのも たのしいよね！"],
      ["I went to 〇〇.", "〇〇 に いったよ。", "Oh, sounds fun!", "へえ、たのしそう！"],
    ]),
    T("Was it fun?", "たのしかった？", [
      ["Yes! It was a lot of fun.", "うん！ すごく たのしかった。", "Great! Happy weekend!", "よかった！ いい しゅうまつ だったね！"],
      ["Not really. It was rainy.", "あんまり。あめ だったの。", "Oh no! I hope it's sunny next time!", "あらら！ つぎは はれると いいね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["Where did you go last weekend?", "せんしゅうまつ どこへ いった？", "I went to the river! I caught a fish!", "かわに いったよ！ さかなを つったんだ！"],
      ["Haru, where did you go last weekend?", "ハル、せんしゅうまつ どこへ いった？", "I went to the river! I went fishing!", "かわに いったよ！ つりを したんだ！"],
    ]),
    T("It was a big fish! But I let it go. Do you like fishing?", "おおきな さかな だったよ！ でも にがして あげた。きみは つり すき？", [
      ["Yes! I went to the river with my dad.", "うん！ パパと かわに いったよ。", "Cool! Let's fish together someday!", "いいね！ いつか いっしょに つりを しよう！"],
      ["No, I don't. I like swimming.", "ううん。すいえいが すき。", "Swimming is fun, too!", "すいえいも たのしいよね！"],
    ]),
    T("What do you want to do next weekend?", "こんどの しゅうまつは なにを したい？", [
      ["I want to go to the zoo!", "どうぶつえんに いきたい！", "The zoo! I want to see the lions!", "どうぶつえん！ ぼくは ライオンが みたい！"],
      ["I want to play with my friends.", "ともだちと あそびたい。", "Nice! That's the best!", "いいね！ それが いちばん！"],
    ]),
  ], ["Weekends are so fun!", "しゅうまつって たのしいね！"]),

  L(460, "kiko", [
    T("This is a nice place to rest. Let's talk about last weekend! What did you do?", "ここ、やすむのに いい ところ。せんしゅうまつの はなしを しよう！ なにを した？", [
      ["I went to the river!", "かわに いったよ！", "The river! How nice!", "かわ！ いいね！"],
      ["I went to the zoo with my family.", "かぞくと どうぶつえんに いったよ。", "The zoo! I love animals!", "どうぶつえん！ わたし どうぶつ だいすき！"],
      ["I went to 〇〇.", "〇〇 に いったよ。", "Oh, nice!", "へえ、いいね！"],
    ]),
    T("Was it fun?", "たのしかった？", [
      ["Yes! It was exciting!", "うん！ わくわく したよ！", "Yay! Exciting weekends are the best!", "やった！ わくわくする しゅうまつは さいこう！"],
      ["Yes, it was. But I was tired.", "うん、たのしかった。でも つかれた。", "Ha ha! A busy weekend!", "あはは！ いそがしい しゅうまつ だったね！"],
    ]),
    T("I went to a big park! Ask me more!", "わたしは おおきな こうえんに いったの！ もっと きいて！", [
      ["What did you do there?", "そこで なにを したの？", "I rode a bike! It was exciting!", "じてんしゃに のったよ！ わくわく した！"],
      ["Was it exciting?", "わくわく した？", "Yes! I went down a big slide!", "うん！ おおきな すべりだいを すべったの！"],
    ]),
    T("Birimo sang songs by the river. Do you like singing?", "ビリモは かわの そばで うたを うたったんだって。きみは うたうの すき？", [
      ["Yes, I do! I sang at school.", "うん、すき！ がっこうで うたったよ。", "Nice! What a good singer!", "いいね！ うたが じょうず なんだね！"],
      ["No, I don't. I like dancing.", "ううん。おどるのが すき。", "Dancing is fun, too!", "おどるのも たのしいよね！"],
    ]),
    T("What did you do on Sunday?", "にちようびは なにを した？", [
      ["I went to the library.", "としょかんに いったよ。", "Nice! I love the library, too!", "いいね！ わたしも としょかん すき！"],
      ["I played games. It was exciting!", "ゲームを したよ。わくわく した！", "Fun! I like games, too!", "たのしそう！ わたしも ゲーム すき！"],
      ["I stayed home and rested.", "いえで やすんだよ。", "Good! Rest is important!", "いいね！ やすむのも だいじ！"],
    ]),
    T("What do you want to do next weekend?", "こんどの しゅうまつは なにを したい？", [
      ["I want to go to the beach!", "うみに いきたい！", "The beach! Let's build a sandcastle!", "うみ！ すなの おしろを つくろう！"],
      ["I want to play soccer!", "サッカーが したい！", "Cool! I can be the goalie!", "いいね！ わたしが キーパーを やるよ！"],
    ]),
  ], ["Thanks for the fun weekend talk!", "たのしい しゅうまつトーク、ありがとう！"]),

  L(461, "riko", [
    T("Here's the souvenir shop! Look at all these things! What do you like?", "おみやげやさんだよ！ いろいろ あるね！ きみは どれが すき？", [
      ["I like the keychains!", "キーホルダーが すき！", "Me too! They're so cute!", "わたしも！ すごく かわいい！"],
      ["I like the postcards.", "えはがきが すき。", "Me too! They have pretty pictures!", "わたしも！ きれいな えが ついてるね！"],
    ]),
    T("I bought something, too! But first, what did you buy?", "わたしも かったよ！ でも まず、きみは なにを かったの？", [
      ["I bought a map.", "ちずを かったよ。", "A map! Now we won't get lost!", "ちず！ これで まいごに ならないね！"],
      ["I bought a stone keychain.", "いしの キーホルダーを かったよ。", "Cute! It looks like the tower!", "かわいい！ とう みたい！"],
      ["I bought 〇〇.", "〇〇 を かったよ。", "Oh, nice!", "へえ、いいね！"],
    ]),
    T("Who is it for?", "だれに あげるの？", [
      ["I bought it for my dad.", "おとうさんに かったの。", "Your dad will love it!", "おとうさん、きっと よろこぶよ！"],
      ["I bought it for my sister.", "おねえちゃんに かったの。", "How kind! She'll be happy!", "やさしい！ きっと よろこぶね！"],
      ["It's for me!", "じぶんの！", "Ha ha! Good choice!", "あはは！ いい えらびかた！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What did you buy?", "なにを かったの？", "I bought a postcard for my mom! It has the tower on it.", "おかあさんに えはがきを かったの！ とうの えが ついてるよ。"],
      ["Riko, what did you buy?", "リコ、なにを かったの？", "I bought a postcard! It's for my mom.", "えはがきを かったの！ おかあさんに あげるんだ。"],
    ]),
    T("Haru can't choose. What's a good present for him?", "ハルが えらべないんだって。ハルに なにが いいかな？", [
      ["A keychain! It's cute.", "キーホルダー！ かわいいよ。", "Good idea! Let's tell him!", "いい かんがえ！ おしえて あげよう！"],
      ["A map! He can use it.", "ちず！ つかえるよ。", "Yes! He loves maps!", "そう！ ハルは ちずが だいすき！"],
    ]),
  ], ["Shopping is so fun!", "かいものって たのしいね！"]),

  L(462, "kiko", [
    T("Look! Something white is moving over there! What is it?", "みて！ あっちで しろい ものが うごいてる！ なに あれ？", [
      ["Maybe it's a ghost!", "おばけ かも！", "A ghost? Really? Let's look!", "おばけ？ ほんと？ みて みよう！"],
      ["It's a big bird!", "おおきな とりだ！", "A bird? Let's look closely!", "とり？ ちかくで みて みよう！"],
    ]),
    T("Let's hold hands and go slowly. Can you see it now?", "てを つないで ゆっくり いこう。こんどは みえる？", [
      ["Yes! It was just a sheet!", "うん！ ただの シーツ だった！", "Ha ha! It's drying in the wind!", "あはは！ かぜで かわかして いるんだ！"],
      ["Yes! It's a sheet on a rope!", "うん！ ロープに かかった シーツだ！", "Ha ha! It's just laundry!", "あはは！ ただの せんたくもの！"],
    ]),
    T("What did you think it was?", "なんだと おもった？", [
      ["I thought it was a ghost!", "おばけだと おもった！", "Me too! Ha ha!", "わたしも！ あはは！"],
      ["I thought it was a big bird!", "おおきな とりだと おもった！", "A sheet bird! So funny!", "シーツの とり！ おもしろい！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["Were you scared?", "こわかった？", "Yes, I was! But now I'm laughing!", "うん、こわかった！ でも いまは わらっちゃう！"],
      ["Kiko, were you scared?", "キコ、こわかった？", "Just a little! Now it's funny!", "ちょっと だけ！ いまは おもしろい！"],
    ]),
    T("Do you have a funny story, too?", "きみも おもしろい はなし ある？", [
      ["Yes! I thought it was a dog. It was just a bag!", "うん！ いぬだと おもったら、ただの かばん だった！", "Ha ha! A bag dog!", "あはは！ かばんの いぬ！"],
      ["Yes! I thought it was candy. It was just a stone!", "うん！ あめだと おもったら、ただの いし だった！", "Ha ha! Don't eat it!", "あはは！ たべちゃ だめ！"],
    ]),
  ], ["Funny stories are the best! Good night!", "おもしろい はなしって さいこう！ おやすみ！"]),

  L(463, "riko", [
    T("Look at these pots! The pot maker made them. What can you do?", "この つぼを みて！ しょくにんさんが つくったんだって。きみは なにが できる？", [
      ["I can swim.", "およげるよ。", "Wow! Swimming is cool!", "わあ！ およげるの かっこいい！"],
      ["I can ride a bike.", "じてんしゃに のれるよ。", "Nice! Riding a bike is fun!", "いいね！ じてんしゃって たのしいよね！"],
      ["I can 〇〇.", "〇〇 が できるよ。", "Oh, that's great!", "へえ、すごいね！"],
    ]),
    T("Who taught you?", "だれに おそわったの？", [
      ["My dad taught me.", "パパが おしえて くれたよ。", "What a nice dad!", "やさしい パパ だね！"],
      ["My mom did.", "ママだよ。", "Your mom is a great teacher!", "ママ、おしえるの じょうず だね！"],
      ["My teacher taught me.", "せんせいが おしえて くれたよ。", "Great! Teachers are so kind!", "いいね！ せんせいって やさしいね！"],
    ]),
    T("I can cook a little! Ask me something!", "わたし、すこし りょうりが できるの！ なにか きいて！", [
      ["Who taught you?", "だれに おそわったの？", "My grandma taught me! She makes great soup.", "おばあちゃんが おしえて くれたの！ スープが じょうずなの。"],
      ["Riko, who taught you?", "リコ、だれに おそわったの？", "My grandma did! We cook every Sunday.", "おばあちゃんだよ！ まいしゅう にちようびに いっしょに つくるの。"],
    ]),
    T("The pot maker's grandpa taught her. Can you make a pot?", "つぼの しょくにんさんは おじいちゃんに おそわったんだって。きみは つぼを つくれる？", [
      ["Yes! My teacher taught me at school.", "うん！ がっこうで せんせいが おしえて くれたよ。", "Wow! You're an artist!", "わあ！ げいじゅつか だね！"],
      ["No, but I want to try!", "ううん、でも やって みたい！", "Me too! Let's ask her!", "わたしも！ たのんで みよう！"],
    ]),
    T("She can teach us! What can we say to her?", "おしえて くれるって！ なんて いおうか？", [
      ["Thank you for teaching us!", "おしえて くれて ありがとう！", "Perfect! She's smiling!", "ばっちり！ にこにこ してるよ！"],
      ["Can you teach us, please?", "おしえて くれますか？", "Nice and polite! She said yes!", "ていねいで いいね！ いいよって！"],
    ]),
  ], ["Let's make a pretty pot together!", "いっしょに きれいな つぼを つくろう！"]),

  L(464, "kiko", [
    T("So many stairs! Ninety-eight, ninety-nine, one hundred! We're at the top!", "かいだんが いっぱい！ 98、99、100！ てっぺんに ついた！", [
      ["We did it!", "やったね！", "Yes! We did it!", "うん！ やったね！"],
      ["Wow! Look at the view!", "わあ！ けしきを みて！", "It's so beautiful!", "すごく きれい！"],
    ]),
    T("Were you tired? Were you scared?", "つかれた？ こわかった？", [
      ["Yes, I was tired. But I wasn't scared.", "うん、つかれた。でも こわく なかった。", "Tired but brave! Great!", "つかれたけど ゆうきが あったね！ すごい！"],
      ["Yes, I was tired!", "うん、つかれた！", "Me too! My legs hurt!", "わたしも！ あしが いたい！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["Were you tired?", "つかれた？", "Yes, I was! It wasn't easy, but I did it!", "うん、つかれた！ かんたんじゃ なかったけど、やったよ！"],
      ["Kiko, were you tired?", "キコ、つかれた？", "Yes! But I'm so happy now!", "うん！ でも いまは すごく うれしい！"],
    ]),
    T("Look! A big bird flew over the tower! Did you see it?", "みて！ おおきな とりが とうの うえを とんで いった！ みた？", [
      ["Yes, I did! It was so big!", "うん、みた！ すごく おおきかった！", "Yes! Its wings were huge!", "そう！ はねが すごく おおきかった！"],
      ["No, I didn't. Where is it?", "ううん、みて ない。どこ？", "Over there! Near the clouds!", "あそこ！ くもの ちかく！"],
    ]),
    T("What was hard for you this year?", "ことし むずかしかった ことは なに？", [
      ["Swimming! It wasn't easy, but I did it.", "すいえい！ かんたんじゃ なかったけど、できたよ。", "Wow! You didn't give up!", "すごい！ あきらめなかったね！"],
      ["Math! It wasn't easy, but I did it.", "さんすう！ かんたんじゃ なかったけど、できたよ。", "Great! You worked so hard!", "すごい！ すごく がんばったね！"],
      ["I learned 〇〇. It wasn't easy, but I did it.", "〇〇 を ならったよ。かんたんじゃ なかったけど、できたよ。", "Wow! I'm proud of you!", "わあ！ すごいね！"],
    ]),
  ], ["Let's draw this view together!", "いっしょに この けしきを かこう！"]),

  L(465, "haru", [
    T("What a day! Let's look back. What did we do today?", "すごい 1にち だったね！ ふりかえろう。きょうは なにを した？", [
      ["We climbed, we found a key, and we laughed!", "のぼって、かぎを みつけて、わらった！", "Yes! What a busy day!", "そう！ いそがしい 1にち だったね！"],
      ["We walked, we climbed, and we rested.", "あるいて、のぼって、やすんだ。", "Yes! My legs are tired!", "そう！ あしが つかれたよ！"],
    ]),
    T("Where did we find the key?", "かぎは どこで みつけたっけ？", [
      ["At the top of the tower!", "とうの てっぺん！", "Right! It was so high!", "そうだ！ すごく たかかったね！"],
      ["It was under a stone.", "いしの したに あったよ。", "Right! Under a big stone!", "そうだ！ おおきな いしの した！"],
    ]),
    T("What did we do in the morning?", "あさは なにを したっけ？", [
      ["In the morning, we walked to the tower.", "あさ、とうまで あるいたよ。", "Yes! It was a sunny morning!", "そう！ はれた あさ だったね！"],
      ["In the morning, we ate breakfast.", "あさ、あさごはんを たべたよ。", "Yes! The bread was yummy!", "そう！ パンが おいしかった！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What was your favorite part?", "いちばん よかった ところは？", "The view! A bird flew right next to us!", "けしき！ とりが すぐ よこを とんで いったよ！"],
      ["Haru, what was your favorite part?", "ハル、いちばん よかった ところは？", "Finding the key! It was so shiny!", "かぎを みつけた こと！ ピカピカ だった！"],
    ]),
    T("What was the best part for you?", "きみは なにが いちばん よかった？", [
      ["The key! It was so cool.", "かぎ！ かっこよかった。", "Yes! I want to use it!", "うん！ つかって みたい！"],
      ["The big painting!", "おおきな え！", "Me too! The dancing people!", "ぼくも！ おどる ひとたち！"],
    ]),
    T("Tomorrow we can use the key! What do you want to open?", "あした かぎを つかえるよ！ なにを あけたい？", [
      ["A treasure box!", "たからばこ！", "Yes! Maybe there's gold inside!", "いいね！ きんが はいってる かも！"],
      ["A secret door!", "ひみつの とびら！", "Wow! That sounds exciting!", "わあ！ わくわくするね！"],
    ]),
  ], ["What a great day at the ruins!", "いせきで すてきな 1にち だったね！"]),

  L(466, "birimo", [
    T("Look! There are words on this stone! How does the story start?", "みて！ この いしに もじが ある！ おはなしは どう はじまる？", [
      ["Once upon a time, a king lived here.", "むかしむかし、ここに おうさまが すんで いました。", "A king! Here in the ruins!", "おうさま！ この いせきに！"],
      ["Once upon a time, a king lived in a castle.", "むかしむかし、おしろに おうさまが すんで いました。", "A castle! That sounds fancy!", "おしろ！ ごうかだね！"],
    ]),
    T("Was he kind?", "やさしい ひと だった？", [
      ["Yes! He was very kind.", "うん！ とても やさしかったよ。", "Yes! But he was lonely.", "そう！ でも さびしかったんだ。"],
      ["Maybe. He was lonely.", "たぶん。さびしかったんだよ。", "Yes! He had no friends.", "そう！ ともだちが いなかったんだ。"],
    ]),
    T("He lived all alone in his big castle. What happened one day?", "おおきな おしろで ひとりで くらして いたんだ。ある ひ、なにが あった？", [
      ["One day, a little bird came.", "ある ひ、ちいさな とりが きました。", "Yes! And it brought him a box!", "そう！ はこを もって きたんだ！"],
      ["One day, a bird brought him a box.", "ある ひ、とりが はこを もって きました。", "Yes! A small box!", "そう！ ちいさな はこ！"],
    ]),
    T("What was inside, do you think?", "なにが はいって いたと おもう？", [
      ["Maybe a seed!", "たぶん たね！", "A seed? Good guess!", "たね？ いい よそう！"],
      ["Maybe gold!", "たぶん きん！", "Gold? Wow, maybe!", "きん？ わあ、そう かも！"],
    ]),
    T("Let's make our own story! Once upon a time, who lived here?", "じぶんたちの おはなしを つくろう！ むかしむかし、ここに だれが すんで いた？", [
      ["Once upon a time, a dragon lived here.", "むかしむかし、ここに ドラゴンが すんで いました。", "A dragon! How cool!", "ドラゴン！ かっこいい！"],
      ["Once upon a time, a cat lived in the tower.", "むかしむかし、とうに ネコが すんで いました。", "A cat in a tower! So cute!", "とうに ネコ！ かわいい！"],
      ["Once upon a time, 〇〇 lived here.", "むかしむかし、ここに 〇〇 が すんで いました。", "Oh, what a fun story!", "わあ、たのしい おはなし！"],
    ]),
  ], ["What a fun story! Let's read more tomorrow!", "たのしい おはなし！ あした もっと よもうね！"]),

  L(467, "kiko", [
    T("The king got the box! What did he do first?", "おうさまが はこを もらったよ！ まず なにを した？", [
      ["First, he opened the box.", "まず、はこを あけました。", "Yes! He opened it slowly.", "そう！ ゆっくり あけたの。"],
      ["First, he looked at it.", "まず、それを みました。", "Yes! It was a pretty box.", "そう！ きれいな はこ だったの。"],
    ]),
    T("I want to know more! Can you ask me?", "もっと しりたい！ きみが きいて くれる？", [
      ["Sure! What happened next?", "いいよ！ つぎに どう なったの？", "Then, he looked inside. He found a tiny seed!", "それから、なかを のぞいたの。ちいさな たねを みつけたよ！"],
      ["OK! What happened next, Kiko?", "うん！ キコ、つぎに どう なったの？", "Then, he found a tiny seed!", "それから、ちいさな たねを みつけたの！"],
    ]),
    T("Just a seed! What did he do after that?", "たね だけ！ そのあと なにを した？", [
      ["After that, he planted it.", "そのあと、それを うえました。", "Yes! In his garden!", "そう！ にわに！"],
      ["After that, he watered it.", "そのあと、みずを あげました。", "Yes! Every day!", "そう！ まいにち！"],
    ]),
    T("Let's tell it in order! First, he opened the box. Then?", "じゅんばんに いって みよう！ まず、はこを あけました。それから？", [
      ["Then, he found a seed.", "それから、たねを みつけました。", "Yes! Great order!", "そう！ じゅんばん ばっちり！"],
      ["Then, he looked inside.", "それから、なかを のぞきました。", "Yes! You remember it!", "そう！ よく おぼえてるね！"],
    ]),
    T("Now let's make a sandwich! What do we do first?", "こんどは サンドイッチを つくろう！ まず なにを する？", [
      ["First, we wash our hands!", "まず、てを あらう！", "Yes! Clean hands first!", "そう！ まずは きれいな て！"],
      ["First, we get some bread. Then, we add ham.", "まず、パンを よういする。それから、ハムを のせる。", "Yum! I'm hungry now!", "おいしそう！ おなかが すいちゃった！"],
    ]),
  ], ["First, then, after that. It's like a recipe!", "まず、それから、そのあと。レシピ みたい！"]),

  L(468, "riko", [
    T("Here's the last part of the story! The seed grew and grew. What grew?", "ここが おはなしの さいごの ところ！ たねは ぐんぐん そだったの。なにが そだった？", [
      ["A big tree grew!", "おおきな きが そだった！", "Yes! An apple tree, next to the castle!", "そう！ おしろの よこの りんごの き！"],
      ["A tall tree with apples!", "りんごの なる たかい き！", "Yes! Lots of red apples!", "そう！ あかい りんごが いっぱい！"],
    ]),
    T("Then children came. What did they do?", "それから こどもたちが きたの。なにを した？", [
      ["They played under the tree.", "きの したで あそんだよ。", "Yes! They laughed a lot!", "そう！ たくさん わらったの！"],
      ["They climbed the tree!", "きに のぼったよ！", "Yes! So much fun!", "そう！ すごく たのしそう！"],
    ]),
    T("The king brought them apples. How did he feel at the end?", "おうさまは こどもたちに りんごを あげたの。さいごは どんな きもち だった？", [
      ["He was happy!", "しあわせ だった！", "Yes! He smiled a big smile!", "そう！ にっこり わらったの！"],
      ["He wasn't lonely anymore.", "もう さびしく なかった。", "That's right! He had friends now.", "そのとおり！ もう ともだちが いたの。"],
    ]),
    T("Can you say the last line?", "さいごの 1ぎょうを いえる？", [
      ["Sure! Finally, the king smiled.", "うん！ さいごに、おうさまは にっこり わらいました。", "Perfect! What a nice ending!", "ばっちり！ すてきな おわり！"],
      ["OK! Finally, everyone was happy.", "うん！ さいごに、みんな しあわせに なりました。", "Perfect! Everyone was happy!", "ばっちり！ みんな しあわせ！"],
    ]),
    T("What do we say at the very end?", "いちばん さいごに なんて いう？", [
      ["The end!", "おしまい！", "Yes! The end!", "そう！ おしまい！"],
      ["That's all! It's a happy story.", "これで おわり！ しあわせな おはなしだね。", "Yes! I love happy stories!", "うん！ しあわせな おはなし だいすき！"],
    ]),
  ], ["I think the little bird knew he was lonely.", "ちいさな とりは、おうさまが さびしいって しってたんだと おもう。"]),

  L(469, "kiko", [
    T("Let's talk about the king. At the start, how did he feel?", "おうさまの ことを はなそう。はじめは どんな きもち だった？", [
      ["He felt sad.", "かなしかったよ。", "Yes. He was all alone.", "そう。ひとりぼっち だったの。"],
      ["He felt lonely because he had no friends.", "ともだちが いなかったから さびしかったよ。", "Yes! Great reason!", "そう！ いい りゆう！"],
    ]),
    T("Then the bird came with a box. Now you ask me!", "それから とりが はこを もって きたの。こんどは きみが きいてみて！", [
      ["How did he feel?", "おうさまは どんな きもち だった？", "I think he felt surprised! A box for him!", "びっくり したと おもう！ じぶんに はこが きたんだもん！"],
      ["Kiko, how did he feel?", "キコ、おうさまは どんな きもち だった？", "I think he felt surprised!", "びっくり したと おもう！"],
    ]),
    T("And at the end?", "じゃあ、さいごは？", [
      ["He felt warm and happy.", "あたたかくて しあわせな きもち だった。", "Yes! Warm and happy!", "そう！ あたたかくて しあわせ！"],
      ["He felt happy because children came.", "こどもたちが きたから しあわせ だった。", "Yes! He wasn't alone!", "そう！ ひとりじゃ なかった！"],
    ]),
    T("What about the little bird? How did it feel?", "ちいさな とりは？ どんな きもち だった？", [
      ["It felt happy, too.", "とりも しあわせ だった。", "Yes! It helped the king!", "そう！ おうさまを たすけたもんね！"],
      ["It felt proud!", "とくいな きもち だった！", "Yes! It did a good thing!", "そう！ いい ことを したもんね！"],
    ]),
    T("How did you feel when you read it?", "きみは よんで どう かんじた？", [
      ["I felt warm. It's a kind story.", "あたたかい きもちに なった。やさしい おはなしだね。", "Me too! I love this story.", "わたしも！ この おはなし だいすき。"],
      ["I felt happy because the king smiled.", "おうさまが わらったから うれしかった。", "Me too! What a nice ending!", "わたしも！ すてきな おわりかた！"],
    ]),
  ], ["Great thinking! Stories have so many feelings.", "よく かんがえたね！ おはなしには いろんな きもちが あるね。"]),

  L(470, "birimo", [
    T("It's story time! Can you tell a story?", "おはなし タイムだよ！ おはなしを して くれる？", [
      ["Sure! Once upon a time, a dragon lived in the tower.", "いいよ！ むかしむかし、とうに ドラゴンが すんで いました。", "A dragon! I like it already!", "ドラゴン！ もう すきに なっちゃった！"],
      ["OK! Once upon a time, a cat lived by the river.", "いいよ！ むかしむかし、かわの そばに ネコが すんで いました。", "A cat! Cute!", "ネコ！ かわいい！"],
    ]),
    T("Oh, nice! What did it do first?", "いいね！ まず なにを したの？", [
      ["First, it flew to the river. Then, it met a fish.", "まず、かわへ とんで いきました。それから、さかなに あいました。", "A fish friend! Nice!", "さかなの ともだち！ いいね！"],
      ["First, it walked to the park. Then, it saw a dog.", "まず、こうえんへ あるいて いきました。それから、いぬを みました。", "A dog! Were they friends?", "いぬ！ なかよく なったの？"],
    ]),
    T("What happened after that?", "そのあと どう なったの？", [
      ["After that, they played all day.", "そのあと、1にちじゅう あそびました。", "All day? So fun!", "1にちじゅう？ たのしそう！"],
      ["After that, they ate lunch together.", "そのあと、いっしょに おひるを たべました。", "Yum! What a nice lunch!", "おいしそう！ すてきな おひる！"],
    ]),
    T("How did it feel?", "どんな きもち だった？", [
      ["It felt happy!", "しあわせ だった！", "Of course! It had a friend!", "そうだよね！ ともだちが できたもんね！"],
      ["It felt excited!", "わくわく した！", "Me too! What a fun story!", "ぼくも！ たのしい おはなし！"],
    ]),
    T("How does your story end?", "きみの おはなしは どう おわる？", [
      ["Finally, they became best friends.", "さいごに、なかよしに なりました。", "Best friends! I love it!", "なかよし！ だいすき！"],
      ["Finally, it went home. The end!", "さいごに、おうちに かえりました。おしまい！", "The end! Great story!", "おしまい！ いい おはなし！"],
    ]),
    T("Thanks! Now I'll tell one. Will you listen?", "ありがとう！ こんどは ぼくが はなすよ。きいて くれる？", [
      ["Sure! I'm ready!", "いいよ！ じゅんび できた！", "Great! Here I go!", "よし！ はじめるよ！"],
      ["Yes! Tell me!", "うん！ はなして！", "OK! Listen carefully!", "よし！ よく きいてね！"],
    ]),
  ], ["Once upon a time, a little monster found a friend. The end!", "むかしむかし、ちいさな モンスターが ともだちを みつけました。おしまい！"]),

  L(471, "riko", [
    T("Summer is over. How was your summer?", "なつやすみが おわったね。きみの なつは どうだった？", [
      ["It was great! I went to the beach.", "さいこう だった！ うみに いったよ。", "The beach! Lucky you!", "うみ！ いいなあ！"],
      ["It was great! I played a lot.", "さいこう だった！ たくさん あそんだよ。", "Nice! Playing is the best!", "いいね！ あそぶのが いちばん！"],
      ["It was OK. I stayed home.", "まあまあ。いえに いたよ。", "Staying home is nice, too!", "いえで すごすのも いいよね！"],
    ]),
    T("What was the best part?", "いちばん よかった ことは？", [
      ["I swam in the sea!", "うみで およいだ！", "Fun! I love the sea!", "たのしそう！ うみ だいすき！"],
      ["I ate watermelon!", "すいかを たべた！", "Yum! I love watermelon!", "おいしそう！ すいか だいすき！"],
      ["I saw fireworks!", "はなびを みた！", "Wow! So pretty!", "わあ！ きれい だよね！"],
    ]),
    T("Now ask me!", "こんどは きみが きいてみて！", [
      ["How was your summer?", "きみの なつは どうだった？", "It was great! I went to the mountains.", "さいこう だった！ やまに いったの。"],
      ["How about you?", "きみは どう？", "My summer was great, too! I went to the mountains.", "わたしの なつも さいこう だった！ やまに いったの。"],
    ]),
    T("I enjoyed hiking. Did you go to the mountains?", "ハイキングを たのしんだよ。きみは やまに いった？", [
      ["No, I didn't. I went to the sea.", "ううん。うみに いったよ。", "The sea is fun, too!", "うみも たのしいよね！"],
      ["Yes! I went hiking. It was great!", "うん！ ハイキング したよ。さいこう だった！", "Cool! We're hiking friends!", "いいね！ ハイキング なかま だね！"],
    ]),
    T("Kiko saw fireworks. I love fireworks! How about you?", "キコは はなびを みたんだって。わたし、はなび だいすき！ きみは？", [
      ["I love fireworks, too!", "わたしも はなび だいすき！", "Let's watch them together next summer!", "らいねんの なつ、いっしょに みようね！"],
      ["I like them, but they're loud!", "すきだけど、おとが おおきい！", "Ha ha! That's true!", "あはは！ そうだね！"],
    ]),
  ], ["Summer memories are special!", "なつの おもいでは とくべつだね！"]),

  L(472, "haru", [
    T("Let's talk about a fun trip! Did you go anywhere last summer?", "たのしい りょこうの はなしを しよう！ この まえの なつ、どこかに いった？", [
      ["Yes! I went to the sea.", "うん！ うみに いったよ。", "The sea! Nice!", "うみ！ いいね！"],
      ["Yes! I went to my grandma's house.", "うん！ おばあちゃんの いえに いったよ。", "Nice! Grandmas are the best!", "いいね！ おばあちゃんって さいこう！"],
    ]),
    T("Who did you go with?", "だれと いったの？", [
      ["I went with my family.", "かぞくと いったよ。", "A family trip! Fun!", "かぞく りょこう！ たのしそう！"],
      ["I went with my dad.", "パパと いったよ。", "Just you and your dad? Cool!", "パパと ふたりで？ いいね！"],
    ]),
    T("How long did you stay?", "どのくらい いたの？", [
      ["For three days.", "3日かん。", "Three days! That's a long time!", "3日かん！ ながいね！"],
      ["Just one day.", "1にち だけ。", "One day is fun, too!", "1にちでも たのしいよね！"],
    ]),
    T("I went on a trip, too! Ask me who!", "ぼくも りょこうに いったよ！ だれと いったか きいて！", [
      ["Who did you go with?", "だれと いったの？", "I went with my grandpa! We went by train.", "おじいちゃんと いったよ！ でんしゃで いったんだ。"],
      ["Haru, who did you go with?", "ハル、だれと いったの？", "My grandpa! We went to the mountains.", "おじいちゃん！ やまに いったんだ。"],
    ]),
    T("Ask me one more question!", "もう 1つ しつもん して！", [
      ["How long did you stay?", "どのくらい いたの？", "For two days! We climbed a mountain.", "2日かん！ やまに のぼったよ。"],
      ["What did you do there?", "そこで なにを したの？", "We climbed a mountain! It was so high!", "やまに のぼったよ！ すごく たかかった！"],
    ]),
  ], ["Trip stories are so fun!", "りょこうの はなしって たのしいね！"]),

  L(473, "haru", [
    T("Last week, I dropped my ice cream on the ground!", "せんしゅう、アイスクリームを じめんに おとしちゃったんだ！", [
      ["Oh no! What happened?", "えっ、たいへん！ どう なったの？", "A dog ate it! Ha ha!", "いぬが たべちゃった！ あはは！"],
      ["Oh no! Are you OK now?", "えっ、たいへん！ もう だいじょうぶ？", "Yes, I'm OK! A dog ate it! Ha ha!", "うん、だいじょうぶ！ いぬが たべちゃった！ あはは！"],
    ]),
    T("Then my dad bought me a new one. We laughed a lot!", "それから パパが あたらしいのを かって くれたんだ。たくさん わらったよ！", [
      ["Sounds fun!", "たのしそう！", "Yes! It was a happy ending!", "うん！ いい おわりかた だったよ！"],
      ["Ha ha! That's funny!", "あはは！ おもしろい！", "I know! Silly dog!", "でしょ！ おもしろい いぬ！"],
    ]),
    T("Do you have a funny story?", "きみも おもしろい はなし ある？", [
      ["Yes! I fell in the snow.", "うん！ ゆきの なかで ころんだの。", "Oh no! Snow is so cold!", "えっ！ ゆきって つめたいよね！"],
      ["Yes! My cat ate my toast.", "うん！ ネコが わたしの トーストを たべたの。", "Ha ha! A hungry cat!", "あはは！ くいしんぼうの ネコ！"],
    ]),
    T("I went to the beach last summer. I built a big sandcastle!", "この まえの なつ、うみに いったんだ。おおきな すなの おしろを つくったよ！", [
      ["Wow! Sounds fun!", "わあ！ たのしそう！", "Yes! It was so tall!", "うん！ すごく たかかったよ！"],
      ["Cool! Was it big?", "いいね！ おおきかった？", "Yes! It was as tall as me!", "うん！ ぼくと おなじ くらい たかかった！"],
    ]),
    T("But a big wave came! My sandcastle fell down!", "でも おおきな なみが きて！ すなの おしろが くずれちゃった！", [
      ["Oh no! What happened then?", "えっ、たいへん！ それから どう なったの？", "I built a new one! Ha ha!", "また つくったよ！ あはは！"],
      ["Oh no! Are you OK now?", "えっ、たいへん！ もう だいじょうぶ？", "Yes! Now it's a funny story!", "うん！ いまは おもしろい はなし！"],
    ]),
  ], ["Great reactions! Talking with you is fun!", "いい はんのう！ きみと はなすと たのしいね！"]),

  L(474, "riko", [
    T("What a view! Let's talk about our best days. What was your best day?", "すごい けしき！ いちばんの ひの はなしを しよう。きみの いちばんの ひは？", [
      ["My best day was my birthday.", "わたしの いちばんの ひは たんじょうび。", "Your birthday! How fun!", "たんじょうび！ たのしそう！"],
      ["My best day was sports day.", "わたしの いちばんの ひは うんどうかい。", "Sports day! Exciting!", "うんどうかい！ わくわく するね！"],
      ["My best day was 〇〇.", "わたしの いちばんの ひは 〇〇。", "Oh, nice!", "へえ、いいね！"],
    ]),
    T("Nice! What did you do?", "いいね！ なにを したの？", [
      ["I had a party. I was so happy!", "パーティーを したの。とても うれしかった！", "A party! That sounds great!", "パーティー！ すてき！"],
      ["I ran fast. I was so happy!", "はやく はしったの。とても うれしかった！", "Wow! You're a fast runner!", "わあ！ はしるの はやいね！"],
    ]),
    T("My best day was our school play. Now you ask me!", "わたしの いちばんの ひは がっこうの げき。こんどは きみが きいてみて！", [
      ["Why was it your best day?", "どうして いちばん だったの？", "I practiced a lot, and I did it!", "たくさん れんしゅう して、やりとげたの！"],
      ["Riko, why was it your best day?", "リコ、どうして いちばん だったの？", "I was nervous, but I did it!", "どきどき したけど、やりとげたの！"],
    ]),
    T("Wow, how did you feel on your best day?", "わあ、いちばんの ひは どんな きもち だった？", [
      ["I was so happy!", "とても うれしかった！", "I can see your big smile!", "おおきな えがおが みえるよ！"],
      ["I was excited!", "わくわく した！", "Me too! Best days are exciting!", "わたしも！ いちばんの ひって わくわく するよね！"],
    ]),
    T("Birimo says today is his best day! What about today?", "ビリモは きょうが いちばんの ひ だって！ きょうは どう？", [
      ["Today is fun, too!", "きょうも たのしい！", "Yes! What a beautiful sunset!", "うん！ ゆうひが きれい！"],
      ["Today was a great day!", "きょうは さいこうの ひ だった！", "I think so, too! The view is amazing!", "わたしも そう おもう！ けしきが すごい！"],
    ]),
  ], ["Let's make more great days together!", "いっしょに もっと すてきな ひを つくろうね！"]),

  L(475, "riko", [
    T("Let's do a memory interview! I'm the interviewer. Are you ready?", "おもいで インタビューを しよう！ わたしが インタビュアー。じゅんびは いい？", [
      ["Yes! I'm ready!", "うん！ じゅんび できた！", "Great! First question!", "よし！ さいしょの しつもん！"],
      ["Yes! Let's start!", "うん！ はじめよう！", "OK! Here's the first question!", "うん！ さいしょの しつもん だよ！"],
    ]),
    T("When did you learn to ride a bike?", "いつ じてんしゃに のれるように なったの？", [
      ["Last year.", "きょねん。", "Last year! Not so long ago!", "きょねん！ わりと さいきん だね！"],
      ["When I was five.", "5さいの とき。", "Five! That's so young!", "5さい！ ちいさい ときだね！"],
    ]),
    T("How was it?", "どうだった？", [
      ["It was hard at first.", "さいしょは むずかしかった。", "I see! But you did it!", "そっか！ でも できたね！"],
      ["It was easy!", "かんたん だった！", "Wow! You're so good!", "わあ！ じょうず だね！"],
    ]),
    T("Now you're the interviewer! Ask me!", "こんどは きみが インタビュアー！ きいてみて！", [
      ["When did you learn to swim?", "いつ およげるように なったの？", "Last summer! My dad helped me.", "きょねんの なつ！ パパが てつだって くれたの。"],
      ["When did you learn to ride a bike?", "いつ じてんしゃに のれるように なったの？", "When I was six! My family helped me.", "6さいの とき！ かぞくが てつだって くれたの。"],
    ]),
    T("Ask me one more!", "もう 1つ きいて！", [
      ["How was it?", "どうだった？", "It was hard at first. But now I love it!", "さいしょは むずかしかった。でも いまは だいすき！"],
      ["Were you scared?", "こわかった？", "A little! But I didn't give up.", "ちょっと！ でも あきらめなかったよ。"],
    ]),
    T("Thanks! Great interview! What did you learn about me?", "ありがとう！ いい インタビュー！ わたしの こと、なにが わかった？", [
      ["You worked hard!", "がんばりやさん！", "Thank you! You did, too!", "ありがとう！ きみもね！"],
      ["You didn't give up!", "あきらめなかった！", "That's right! Just like you!", "そのとおり！ きみと おなじ！"],
    ]),
  ], ["Interviews are so fun!", "インタビューって たのしいね！"]),

  L(476, "birimo", [
    T("This box has a lock! Say the past forms, and it will open. Ready?", "この はこ、かぎが かかってる！ すぎた かたちを いえば あくよ。いい？", [
      ["Ready!", "いいよ！", "OK! Here we go!", "よし！ いくよ！"],
      ["Yes! Let's try!", "うん！ やって みよう！", "OK! Listen carefully!", "よし！ よく きいてね！"],
    ]),
    T("The first word is go!", "さいしょの ことばは go！", [
      ["Go, went!", "go は went！", "Click! That's right!", "カチッ！ せいかい！"],
      ["Went, I think!", "went だと おもう！", "Yes! Go, went! Click!", "そう！ go は went！ カチッ！"],
    ]),
    T("Great! The next one is see!", "いいね！ つぎは see！", [
      ["See, saw!", "see は saw！", "Click! You got it!", "カチッ！ せいかい！"],
      ["Saw, I think!", "saw だと おもう！", "Yes! See, saw! Click!", "そう！ see は saw！ カチッ！"],
    ]),
    T("Two more! Next is eat!", "あと 2つ！ つぎは eat！", [
      ["Eat, ate!", "eat は ate！", "Click! Perfect!", "カチッ！ ばっちり！"],
      ["Ate, I think!", "ate だと おもう！", "Yes! Eat, ate! Click!", "そう！ eat は ate！ カチッ！"],
    ]),
    T("Last one! Buy, like buy a toy!", "さいご！ おもちゃを かう の buy！", [
      ["Buy, bought!", "buy は bought！", "Click! The box is open!", "カチッ！ はこが あいた！"],
      ["Bought, I think!", "bought だと おもう！", "Yes! Buy, bought! The box is open!", "そう！ buy は bought！ はこが あいた！"],
    ]),
    T("We did it! Now you give me a word!", "やったね！ こんどは きみが ことばを だして！", [
      ["OK! Sing!", "いいよ！ sing！", "Sing, sang! Easy!", "sing は sang！ かんたん！"],
      ["OK! Write!", "いいよ！ write！", "Write, wrote! I know it!", "write は wrote！ しってるよ！"],
    ]),
  ], ["Look inside! It's a very old diary!", "なかを みて！ とても ふるい にっきだ！"]),

  L(477, "birimo", [
    T("I drew a picture story! Look at the first picture. Who is this?", "4コマの えを かいたよ！ 1まいめを みて。これは だれ？", [
      ["It's Kiko!", "キコだ！", "That's right! She's at the park.", "せいかい！ こうえんに いるんだ。"],
      ["That's Kiko! She's smiling.", "キコだね！ わらってる。", "Yes! She's so happy.", "そう！ とても たのしそう。"],
    ]),
    T("What did she do yesterday?", "きのう、キコは なにを した？", [
      ["Yesterday, Kiko went to the park.", "きのう、キコは こうえんに いきました。", "Yes! It was a sunny day!", "そう！ はれた ひ だったんだ！"],
      ["Yesterday, she went to the park.", "きのう、キコは こうえんに いきました。", "Right! She had a new hat!", "そのとおり！ あたらしい ぼうしを かぶってたよ！"],
    ]),
    T("Look at the next picture! What happened?", "つぎの えを みて！ なにが あった？", [
      ["The wind blew her hat away!", "かぜで ぼうしが とばされた！", "Yes! The wind was strong!", "そう！ かぜが つよかったんだ！"],
      ["Her hat flew away!", "ぼうしが とんで いった！", "Yes! Up, up, up!", "そう！ たかく たかく！"],
    ]),
    T("Oh no! Then what?", "たいへん！ それから？", [
      ["Then, it flew into a tree.", "それから、きの うえに とんで いきました。", "Yes! Kiko was sad.", "そう！ キコは かなしかったんだ。"],
      ["Then, Kiko cried.", "それから、キコは なきました。", "Yes! Her hat was in a tree.", "そう！ ぼうしが きの うえに あったんだ。"],
    ]),
    T("Look at the last picture! How does it end?", "さいごの えを みて！ どう おわる？", [
      ["Finally, a tall man got it down.", "さいごに、せの たかい おとこの ひとが とって くれました。", "Yes! He was so kind!", "そう！ とても やさしい ひと だったんだ！"],
      ["Finally, she got her hat back.", "さいごに、ぼうしが もどって きました。", "Yes! A happy ending!", "そう！ しあわせな おわり！"],
    ]),
  ], ["A beginning, a middle, and an end! I love picture stories!", "はじめ、なか、おわり！ えで おはなし だいすき！"]),

  L(478, "riko", [
    T("Let's write our own diaries! What did you do last Sunday?", "じぶんの にっきを かこう！ この まえの にちようびは なにを した？", [
      ["Last Sunday, I went to the library.", "この まえの にちようび、としょかんに いきました。", "The library! Nice!", "としょかん！ いいね！"],
      ["Last Sunday, I went to the park.", "この まえの にちようび、こうえんに いきました。", "The park! Fun!", "こうえん！ たのしそう！"],
    ]),
    T("How was it?", "どうだった？", [
      ["It was quiet.", "しずか でした。", "Good! That's a nice diary line.", "いいね！ にっきに ぴったり。"],
      ["It was fun!", "たのしかった です！", "Great! Let's write that down.", "いいね！ それを かこう。"],
      ["It was crowded.", "こんで いました。", "Oh! Lots of people!", "へえ！ ひとが いっぱい！"],
    ]),
    T("How did you feel at the end?", "さいごは どんな きもち だった？", [
      ["I was tired, but I was happy.", "つかれたけど、しあわせ でした。", "What a nice ending!", "すてきな おわりかた！"],
      ["I was sleepy, but I was happy.", "ねむかったけど、しあわせ でした。", "Ha ha! A happy, sleepy day!", "あはは！ しあわせで ねむい ひ！"],
    ]),
    T("Here's my diary. Last Saturday, I went to the tower. Can you guess how it was?", "わたしの にっきだよ。この まえの どようび、とうに いきました。どうだったか わかる？", [
      ["Yes! It was high!", "うん！ たかかった！", "That's right! It was so high!", "そのとおり！ すごく たかかった！"],
      ["Yes! It was windy!", "うん！ かぜが つよかった！", "That's right! My hair flew everywhere!", "そのとおり！ かみが ぼさぼさに なったよ！"],
    ]),
    T("Let's tell Ms. Emma about our diaries! Can you start?", "エマせんせいに にっきの はなしを しよう！ さきに はなして くれる？", [
      ["Sure! Last Sunday, I went to the park. It was fun!", "いいよ！ この まえの にちようび、こうえんに いきました。たのしかった です！", "Great job! She's clapping!", "じょうずに いえたね！ せんせいが はくしゅ してるよ！"],
      ["OK! Last Sunday, I went to a big library.", "いいよ！ この まえの にちようび、おおきな としょかんに いきました。", "Nice and clear! Great job!", "はっきり いえたね！ じょうず！"],
    ]),
  ], ["Maybe someday, someone will read our diaries, too!", "いつか だれかが わたしたちの にっきを よむかもね！"]),

  L(479, "haru", [
    T("This is our goodbye tour! What did you do at the ruins?", "さよなら ツアーだよ！ いせきで なにを した？", [
      ["I climbed the tower!", "とうに のぼった！", "Me too! It was so high!", "ぼくも！ すごく たかかったね！"],
      ["I found a key!", "かぎを みつけた！", "Yes! A shiny key!", "そう！ ピカピカの かぎ！"],
      ["I read a story.", "おはなしを よんだ。", "Yes! The king's story!", "そう！ おうさまの おはなし！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What did you do?", "なにを した？", "I climbed the tower and found the key!", "とうに のぼって、かぎを みつけたよ！"],
      ["Haru, what did you do?", "ハル、なにを した？", "I opened the box with the key!", "かぎで はこを あけたよ！"],
    ]),
    T("Where did you go first?", "さいしょに どこへ いった？", [
      ["I went to the wall painting. It's so old!", "かべの えの ところに いった。すごく ふるいね！", "Yes! The dancing people!", "そう！ おどる ひとたち！"],
      ["I went to the tower first. It's so tall!", "さいしょに とうに いった。すごく たかいね！", "Yes! A hundred stairs!", "そう！ かいだん 100だん！"],
    ]),
    T("Ask me where!", "どこへ いったか きいて！", [
      ["Where did you go?", "どこへ いった？", "I went to the riddle door! It was fun!", "なぞなぞの とびらに いったよ！ たのしかった！"],
      ["Haru, where did you go?", "ハル、どこへ いった？", "To the old mailbox! I sent a letter.", "ふるい ポストに！ てがみを だしたよ。"],
    ]),
    T("Did you like the riddle door?", "なぞなぞの とびらは すきだった？", [
      ["Yes, I did! It was fun!", "うん、すきだった！ たのしかった！", "Me too! The answer was a book!", "ぼくも！ こたえは ほん だったね！"],
      ["Yes! The riddle was hard!", "うん！ なぞなぞが むずかしかった！", "I know! Birimo knew the answer!", "だよね！ ビリモは こたえを しってたね！"],
    ]),
    T("Now ask me about the story stone!", "こんどは おはなしの いしに ついて きいて！", [
      ["Did you like the story?", "おはなしは すきだった？", "Yes! It was a happy story!", "うん！ しあわせな おはなし だったね！"],
      ["Did you like the king?", "おうさまは すきだった？", "Yes! He was happy in the end.", "うん！ さいごは しあわせ だったね。"],
    ]),
  ], ["We have so many memories here! Goodbye, ruins!", "ここには たくさんの おもいでが あるね！ さようなら、いせき！"]),

  L(480, "haru", [
    T("Welcome to our story show! Can you start our story?", "おはなし はっぴょうかいへ ようこそ！ おはなしを はじめて くれる？", [
      ["Sure! Once upon a time, four friends found a map.", "いいよ！ むかしむかし、4にんの ともだちが ちずを みつけました。", "A map! Great start!", "ちず！ いい はじまり！"],
      ["OK! Once upon a time, two friends lived by the ruins.", "いいよ！ むかしむかし、いせきの そばに ふたりの ともだちが すんで いました。", "Two friends! Nice start!", "ふたりの ともだち！ いい はじまり！"],
    ]),
    T("What did they do first?", "まず なにを したの？", [
      ["First, they walked to the ruins. Then, they found a key.", "まず、いせきまで あるきました。それから、かぎを みつけました。", "A key! Exciting!", "かぎ！ わくわく するね！"],
      ["First, they climbed a tower. Then, they saw a bird.", "まず、とうに のぼりました。それから、とりを みました。", "A bird! So pretty!", "とり！ きれい！"],
    ]),
    T("What happened after that?", "そのあと どう なったの？", [
      ["After that, they opened a box.", "そのあと、はこを あけました。", "A box! How exciting!", "はこ！ わくわく するね！"],
      ["After that, they found an old diary.", "そのあと、ふるい にっきを みつけました。", "An old diary! So cool!", "ふるい にっき！ かっこいい！"],
    ]),
    T("How did they feel?", "どんな きもち だった？", [
      ["They were so happy!", "すごく うれしかった！", "Of course! They found a treasure!", "そうだよね！ たからものを みつけたもんね！"],
      ["They were surprised!", "びっくり した！", "Wow! What a surprise!", "わあ！ びっくり！"],
    ]),
    T("How does the story end?", "おはなしは どう おわる？", [
      ["Finally, they read the story and smiled.", "さいごに、おはなしを よんで にっこり わらいました。", "What a nice ending!", "すてきな おわりかた！"],
      ["Finally, they smiled. The end!", "さいごに、にっこり わらいました。おしまい！", "The end! Bravo!", "おしまい！ ブラボー！"],
    ]),
    T("Look at the last page of the diary! What do you see?", "にっきの さいごの ページを みて！ なにが みえる？", [
      ["A map of the stars!", "ほしの ちず！", "Yes! The stars are so pretty!", "そう！ ほしが すごく きれい！"],
      ["A tower on a mountain!", "やまの うえの とう！", "Yes! Maybe that's our next stop!", "そう！ つぎは あそこ かも！"],
    ]),
  ], ["What a wonderful story show!", "すてきな おはなし はっぴょうかい だったね！"]),
];
