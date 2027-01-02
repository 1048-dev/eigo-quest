/**
 * run20 A: ワールド18（L511〜540・こだまの たに）の ロールプレイ台本。
 * 小3（4〜6 ターン）。ほとんど 5 ターン、はっぴょう・ふりかえりの L515・L520・L525・L530・L535・L539・L540 は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド1〜17 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_18: LessonRolePlay[] = [
  L(511, "kiko", [
    T("Welcome to Echo Valley! Let's shout hello together. Ready?", "こだまの たにへ ようこそ！ いっしょに ハローって さけぼう。いい？", [
      ["Hello! Hello! Hello!", "ハロー！ ハロー！ ハロー！", "Listen! Hello... hello... It's the echo!", "きいて！ ハロー…ハロー… こだまだ！"],
      ["Yes! Hello, Echo Valley!", "うん！ ハロー、こだまの たに！", "Wow! The echo said it back!", "わあ！ こだまが かえって きたよ！"],
    ]),
    T("Look at the valley! Is it bigger than your park?", "たにを みて！ きみの こうえんより ひろい？", [
      ["Yes! The valley is bigger than my park.", "うん！ たには わたしの こうえんより ひろいよ。", "Yes! It's so wide!", "そう！ すごく ひろいね！"],
      ["Yes! It's much bigger than my park!", "うん！ わたしの こうえんより ずっと ひろい！", "Right! We can run all day here!", "そうだね！ ここなら 1にちじゅう はしれるね！"],
    ]),
    T("Now look up at the mountains and the trees. What can you say?", "こんどは やまと きを みあげて。なんて いえる？", [
      ["The mountains are taller than the trees.", "やまは きより たかい。", "Yes! They touch the clouds!", "そう！ くもに とどいてる！"],
      ["The trees are tall, but the mountains are taller!", "きも たかいけど、やまの ほうが たかい！", "That's right! So, so tall!", "そのとおり！ すごく すごく たかい！"],
    ]),
    T("Look at the river and the road. Which is longer?", "かわと みちを みて。どっちが ながい？", [
      ["The river is longer than the road.", "かわは みちより ながい。", "Yes! The river goes far, far away!", "そう！ かわは ずっと とおくまで つづいてる！"],
      ["The road is short. The river is longer!", "みちは みじかい。かわの ほうが ながい！", "Right! It goes all the way to the mountains!", "そうだね！ やままで ずっと つづいてるよ！"],
    ]),
    T("Let's shout one more time! What do you want to say?", "もう いちど さけぼう！ なんて いいたい？", [
      ["Hello, Echo Valley!", "ハロー、こだまの たに！", "Hello... hello... It's saying hello back!", "ハロー…ハロー… ハローって かえして くれてる！"],
      ["Hello! I'm here!", "ハロー！ ここに いるよ！", "Listen! The echo says hi to you!", "きいて！ こだまが きみに あいさつ してる！"],
    ]),
  ], ["Echo Valley is so much fun!", "こだまの たにって すごく たのしいね！"]),

  L(512, "birimo", [
    T("Look at these two big trees! Which tree is taller, do you think?", "この 2ほんの おおきな きを みて！ どっちの きが たかいと おもう？", [
      ["This tree is taller than that tree.", "この きは あの きより たかい。", "Good guess! Let me fly up and check.", "いい よそう！ とんで いって たしかめるね。"],
      ["I think this one is taller!", "こっちの ほうが たかいと おもう！", "Me too! Let me fly up and check.", "ぼくも！ とんで いって たしかめるね。"],
    ]),
    T("I'm at the top! This tree is very tall. Is that tree tall, too?", "てっぺんに ついた！ この きは とても たかい。あの きも たかい？", [
      ["No. That one is shorter.", "ううん。あっちは ひくいよ。", "You're right! It's a little shorter.", "そのとおり！ ちょっと ひくいね。"],
      ["Yes, but that one is shorter.", "うん、でも あっちの ほうが ひくい。", "Yes! Just a little shorter.", "そう！ ほんの ちょっと ひくいね。"],
    ]),
    T("Look at the old tower and this tree. Now you ask me!", "ふるい とうと この きを みて。こんどは きみが きいてみて！", [
      ["Which is taller?", "どっちが たかい？", "The tower is taller! It's very old, too.", "とうの ほうが たかい！ とても ふるいんだよ。"],
      ["Birimo, which is taller?", "ビリモ、どっちが たかい？", "The tower! It's taller than the tree.", "とう！ きより たかいよ。"],
    ]),
    T("Look at the flowers. This flower is tall. What about that one?", "はなを みて。この はなは せが たかい。あっちは どう？", [
      ["That one is shorter.", "あっちは ひくいよ。", "Yes! It's tiny!", "そう！ すごく ちいさい！"],
      ["It's shorter, but it's pretty!", "ひくいけど、きれい！", "Yes! Small and pretty!", "そう！ ちいさくて きれい！"],
    ]),
    T("I like tall trees. They're good for naps! Which do you like?", "ぼくは たかい きが すき。おひるねに ぴったり！ きみは どっちが すき？", [
      ["I like tall trees, too!", "わたしも たかい きが すき！", "Let's take a nap up there!", "あそこで いっしょに おひるね しよう！"],
      ["I like short trees. I can climb them!", "ひくい きが すき。のぼれるもん！", "Good idea! Climbing is fun!", "いいね！ きのぼりって たのしいよね！"],
    ]),
  ], ["Thanks for helping me check the trees!", "きを しらべるのを てつだって くれて ありがとう！"]),

  L(513, "haru", [
    T("We're walking along the river. It's so long! Is it the longest river here?", "かわに そって あるいて いるよ。すごく ながい！ ここで いちばん ながい かわ かな？", [
      ["Yes! It's the longest river in the valley.", "うん！ たにで いちばん ながい かわだよ。", "Wow! It goes so far!", "わあ！ すごく とおくまで つづいてる！"],
      ["Yes, I think it's the longest river!", "うん、いちばん ながい かわだと おもう！", "Me too! It never ends!", "ぼくも そう おもう！ どこまでも つづいてる！"],
    ]),
    T("Look at all the rocks! Which one is the biggest rock?", "いわが いっぱい！ どれが いちばん おおきい いわ？", [
      ["The one in the water is the biggest rock!", "みずの なかの いわが いちばん おおきい！", "Yes! It's huge!", "そう！ すごく おおきい！"],
      ["The gray one is the biggest rock.", "はいいろの いわが いちばん おおきい。", "Yes! It's so big and round!", "そう！ おおきくて まるいね！"],
    ]),
    T("Let's stand on it! I'll jump on now!", "その うえに たとう！ いま とびのるよ！", [
      ["Be careful! It's wet.", "きを つけて！ ぬれてるよ。", "Oops! You're right. It's slippery!", "おっと！ そうだね。すべりやすい！"],
      ["Wait! Be careful!", "まって！ きを つけて！", "OK, OK! I'll go slowly.", "わかった、わかった！ ゆっくり いくね。"],
    ]),
    T("The water looks dark here. Is this the deepest part?", "ここは みずが くらく みえる。ここが いちばん ふかい ところ？", [
      ["Yes! This is the deepest part.", "うん！ ここが いちばん ふかい ところだよ。", "Wow! I can't see the bottom!", "わあ！ みずの そこが みえない！"],
      ["Maybe. It looks very deep!", "たぶん。とても ふかそう！", "Yes! Let's stay out of the water!", "うん！ みずには はいらないで おこう！"],
    ]),
    T("There's a bridge over there. How should we cross the river?", "あそこに はしが あるよ。どうやって かわを わたろうか？", [
      ["Let's walk on the bridge!", "はしの うえを あるこう！", "Good idea! The bridge is the safest way.", "いい かんがえ！ はしが いちばん あんぜんだね。"],
      ["Let's walk slowly and be careful.", "ゆっくり、きを つけて あるこう。", "OK! Slowly, slowly!", "よし！ ゆっくり、ゆっくり！"],
    ]),
  ], ["What a fun river walk!", "たのしい かわの さんぽ だったね！"]),

  L(514, "riko", [
    T("Welcome to the museum! Look at the horse and the dog. Which is heavier, a horse or a dog?", "はくぶつかんへ ようこそ！ うまと いぬを みて。うまと いぬ、どっちが おもい？", [
      ["A horse is heavier than a dog.", "うまは いぬより おもい。", "Right! A horse is very big.", "そうだね！ うまは とても おおきいもんね。"],
      ["The horse! It's heavier.", "うま！ うまの ほうが おもい。", "That's right! A horse is so big!", "そのとおり！ うまは すごく おおきいね！"],
    ]),
    T("Now look at the hippo! Is a hippo heavier than a horse?", "こんどは カバを みて！ カバは うまより おもい？", [
      ["Yes! A hippo is heavier than a horse.", "うん！ カバは うまより おもいよ。", "That's right! Hippos are so heavy!", "そのとおり！ カバって すごく おもいの！"],
      ["Yes! A horse is lighter than a hippo.", "うん！ うまは カバより かるいよ。", "Right! Hippos are super heavy!", "そうだね！ カバは とっても おもいの！"],
    ]),
    T("Here's a picture of a cat and a mouse. Now you ask me!", "ネコと ネズミの えだよ。こんどは きみが きいてみて！", [
      ["Which is heavier?", "どっちが おもい？", "The cat! A mouse is so tiny.", "ネコ！ ネズミは すごく ちいさいもん。"],
      ["Riko, which is heavier?", "リコ、どっちが おもい？", "The cat is heavier! The mouse is very light.", "ネコの ほうが おもい！ ネズミは とても かるいの。"],
    ]),
    T("Birimo is little. Is he lighter than a cat?", "ビリモは ちいさいよね。ネコより かるい かな？", [
      ["Yes! He's lighter than a cat.", "うん！ ネコより かるいよ。", "Ha ha! He can sit on my head!", "あはは！ わたしの あたまに のれちゃうね！"],
      ["Maybe! He's very small.", "たぶん！ とても ちいさいもん。", "I think so! He's so light!", "わたしも そう おもう！ すごく かるいの！"],
    ]),
    T("Look! The biggest picture! It's a blue whale. What do you think?", "みて！ いちばん おおきな え！ シロナガスクジラだよ。どう おもう？", [
      ["It's heavier than an elephant!", "ぞうより おもいよ！", "Yes! It's the heaviest animal!", "そう！ いちばん おもい どうぶつ なの！"],
      ["Wow! It's so big and heavy!", "わあ！ すごく おおきくて おもそう！", "Yes! It's heavier than many elephants!", "そう！ ぞう なんとう ぶんよりも おもいの！"],
    ]),
  ], ["The museum is so much fun!", "はくぶつかんって すごく たのしいね！"]),

  L(515, "kiko", [
    T("I love the record book! Do you know the fastest land animal?", "きろくの ほん、だいすき！ りくで いちばん はやい どうぶつ、しってる？", [
      ["Yes! The cheetah is the fastest.", "うん！ チーターが いちばん はやいよ。", "That's right! It runs so fast!", "そのとおり！ すごく はやく はしるの！"],
      ["Yes! It's the cheetah!", "うん！ チーターだよ！", "Correct! Zoom!", "せいかい！ ビューン！"],
    ]),
    T("Is a cheetah faster than a horse?", "チーターは うまより はやい？", [
      ["Yes! A cheetah is faster than a horse.", "うん！ チーターは うまより はやいよ。", "Right! It's super fast!", "そうだね！ ものすごく はやいね！"],
      ["Yes, it's much faster!", "うん、ずっと はやいよ！", "Right! A horse can't catch it!", "そうだね！ うまでも おいつけない！"],
    ]),
    T("Now let's make your record card. Which animal do you want to tell me about?", "こんどは きみの きろくカードを つくろう。どの どうぶつの ことを おしえて くれる？", [
      ["The giraffe. It's the tallest animal.", "キリン。いちばん せが たかい どうぶつだよ。", "Great choice! Its neck is so long!", "いい えらびかた！ くびが すごく ながいよね！"],
      ["The blue whale. It's the biggest animal.", "シロナガスクジラ。いちばん おおきい どうぶつだよ。", "Great choice! It's huge!", "いい えらびかた！ すごく おおきいよね！"],
      ["My card is about 〇〇.", "わたしの カードは 〇〇 の こと。", "Oh, nice choice!", "へえ、いい えらびかた！"],
    ]),
    T("Now listen to my card! The ostrich is the biggest bird. It can't fly, but it runs fast! What do you think?", "わたしの カードも きいて！ ダチョウは いちばん おおきい とり。とべないけど、はやく はしるの！ どう おもう？", [
      ["Wow! It's faster than me!", "わあ！ わたしより はやい！", "Ha ha! Faster than all of us!", "あはは！ みんなより はやいね！"],
      ["Wow! I didn't know that!", "わあ！ しらなかった！", "Its eggs are huge, too!", "たまごも すごく おおきいんだよ！"],
    ]),
    T("Which is taller, a giraffe or an elephant?", "キリンと ゾウ、どっちが せが たかい？", [
      ["The giraffe! It's the tallest animal!", "キリン！ いちばん せが たかい どうぶつだよ！", "Right! It can eat leaves from tall trees!", "そうだね！ たかい きの はっぱも たべられるの！"],
      ["A giraffe! It's taller than an elephant.", "キリン！ ゾウより せが たかいよ。", "Yes! Much taller!", "そう！ ずっと たかいね！"],
    ]),
    T("You're a great reporter! Which card do you like the best?", "きみは すごい レポーターだね！ どの カードが いちばん すき？", [
      ["I like your ostrich card the best!", "きみの ダチョウの カードが いちばん すき！", "Thanks! Ostriches are so cool!", "ありがとう！ ダチョウって かっこいいよね！"],
      ["I like my card the best!", "じぶんの カードが いちばん すき！", "Ha ha! Your card is great!", "あはは！ きみの カード、すてきだもんね！"],
    ]),
  ], ["What a fun record book!", "たのしい きろくの ほん だったね！"]),

  L(516, "birimo", [
    T("Look at the red flower and the white flower. Which flower is more beautiful, do you think?", "あかい はなと しろい はなを みて。どっちの はなが きれいだと おもう？", [
      ["I think this one is. The red one!", "こっちだと おもう。あかい ほう！", "The red one! It's so bright!", "あかい ほう！ すごく あざやか！"],
      ["The white flower is more beautiful.", "しろい はなの ほうが きれい。", "Yes! It looks soft and pretty!", "そう！ やわらかくて きれいだね！"],
    ]),
    T("Now look at the blue flower. Is it more beautiful than the red one?", "こんどは あおい はなを みて。あかい はなより きれい？", [
      ["Yes! It's more beautiful than the red one.", "うん！ あかい はなより きれい。", "I like blue, too!", "ぼくも あおが すき！"],
      ["No. The red one is more beautiful.", "ううん。あかい ほうが きれい。", "OK! Red is so pretty!", "そっか！ あかって すごく きれいだよね！"],
    ]),
    T("Look at the yellow flower and the pink flower. Now you ask me!", "きいろい はなと ピンクの はなを みて。こんどは きみが きいてみて！", [
      ["Which flower is more beautiful?", "どっちの はなが きれい？", "The yellow one! It's big and bright!", "きいろい はな！ おおきくて あかるいんだ！"],
      ["Birimo, which one is more beautiful?", "ビリモ、どっちが きれいだと おもう？", "I think the yellow one is!", "きいろい はなだと おもう！"],
    ]),
    T("Look! A butterfly! Is it more beautiful than the flowers?", "みて！ ちょうちょ！ はなより きれい？", [
      ["Yes! It's more beautiful than all the flowers!", "うん！ どの はなよりも きれい！", "Look at its pretty wings!", "きれいな はねを みて！"],
      ["No! The flowers are more beautiful.", "ううん！ はなの ほうが きれい。", "Ha ha! They're both pretty!", "あはは！ どっちも きれいだね！"],
    ]),
    T("Let's pick one flower for Riko! Which one do you like?", "リコに はなを 1ぽん つもう！ どれが すき？", [
      ["I like the blue one!", "あおい はなが すき！", "Good choice! Riko loves blue!", "いい えらびかた！ リコは あおが だいすき！"],
      ["I like the white one. It's so pretty!", "しろい はなが すき。すごく きれい！", "Riko will love it!", "リコ、きっと よろこぶよ！"],
      ["I like the 〇〇 one.", "〇〇 の はなが すき。", "Nice! Riko will smile!", "いいね！ リコが にっこり するよ！"],
    ]),
  ], ["Flowers make everyone happy!", "はなって みんなを しあわせに するね！"]),

  L(517, "haru", [
    T("I'm asking everyone at the zoo. What's your favorite animal?", "どうぶつえんで みんなに きいて いるんだ。きみの すきな どうぶつは なに？", [
      ["My favorite animal is the panda.", "わたしの すきな どうぶつは パンダ。", "Pandas! So cute!", "パンダ！ かわいいよね！"],
      ["My favorite animal is the lion.", "わたしの すきな どうぶつは ライオン。", "Lions! So cool!", "ライオン！ かっこいいよね！"],
      ["My favorite animal is 〇〇.", "わたしの すきな どうぶつは 〇〇。", "Oh, nice! Thank you!", "へえ、いいね！ ありがとう！"],
    ]),
    T("Here are the survey results. Ten people chose pandas! Five chose koalas. Which animal is the most popular?", "アンケートの けっかだよ。10にんが パンダを えらんだ！ 5にんが コアラ。いちばん にんきの どうぶつは どれ？", [
      ["Pandas are the most popular.", "パンダが いちばん にんき。", "That's right! Pandas win!", "そのとおり！ パンダの かち！"],
      ["The panda! It's the most popular animal.", "パンダ！ いちばん にんきの どうぶつだよ。", "Yes! Ten votes!", "そう！ 10ぴょう！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What's your favorite animal?", "すきな どうぶつは なに？", "My favorite animal is the koala! It sleeps a lot.", "ぼくの すきな どうぶつは コアラ！ たくさん ねるんだ。"],
      ["Haru, what's your favorite animal?", "ハル、すきな どうぶつは なに？", "The koala! It's so sleepy and cute.", "コアラ！ ねむそうで かわいいんだ。"],
    ]),
    T("Koalas sleep about twenty hours a day! Do you like sleeping, too?", "コアラは 1にち 20じかんぐらい ねるんだって！ きみも ねるの すき？", [
      ["Yes! I like sleeping a lot!", "うん！ ねるの だいすき！", "Ha ha! Me too!", "あはは！ ぼくも！"],
      ["No. I like playing better!", "ううん。あそぶ ほうが すき！", "Playing is fun, too!", "あそぶのも たのしいよね！"],
    ]),
    T("Let's make a sign for the zoo! What can we write?", "どうぶつえんの かんばんを つくろう！ なんて かこうか？", [
      ["The panda is the most popular animal!", "パンダは いちばん にんきの どうぶつ！", "Perfect! Let's draw a panda, too!", "ばっちり！ パンダの えも かこう！"],
      ["Come and see the most popular animal!", "いちばん にんきの どうぶつを みに きてね！", "Great! Everyone will come!", "いいね！ みんな きて くれるよ！"],
    ]),
  ], ["Thanks for helping with the survey!", "アンケートを てつだって くれて ありがとう！"]),

  L(518, "riko", [
    T("Look at all this fruit! Which do you like better, apples or oranges?", "くだものが いっぱい！ りんごと オレンジ、どっちが すき？", [
      ["I like apples better than oranges.", "オレンジより りんごの ほうが すき。", "Me too! Apples are crunchy!", "わたしも！ りんごは シャキシャキ！"],
      ["I like oranges better. They're juicy!", "オレンジの ほうが すき。みずみずしいもん！", "Juicy oranges are so good!", "みずみずしい オレンジ、おいしいよね！"],
    ]),
    T("There are grapes and peaches, too. Which fruit do you like the best?", "ぶどうと ももも あるよ。どの くだものが いちばん すき？", [
      ["I like peaches the best!", "ももが いちばん すき！", "Peaches! So soft and sweet!", "もも！ やわらかくて あまいよね！"],
      ["I like grapes the best.", "ぶどうが いちばん すき。", "Grapes! Small and sweet!", "ぶどう！ ちいさくて あまいね！"],
      ["I like 〇〇 the best.", "〇〇 が いちばん すき。", "Oh, good choice!", "へえ、いい えらびかた！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["Which fruit do you like the best?", "どの くだものが いちばん すき？", "I like peaches the best! They smell so good.", "わたしは ももが いちばん すき！ いい においが するの。"],
      ["Riko, which fruit do you like the best?", "リコ、どの くだものが いちばん すき？", "Peaches! I love their sweet smell.", "もも！ あまい においが だいすき。"],
    ]),
    T("Let's pick the best apple! This one or that one?", "いちばん いい りんごを とろう！ これ？ それとも あれ？", [
      ["That one! It looks better.", "あれ！ あっちの ほうが よさそう。", "Yes! It's so red and shiny!", "そう！ まっかで ピカピカ！"],
      ["This one is the best!", "これが いちばん！", "OK! Let's pick it!", "よし！ これを とろう！"],
    ]),
    T("Let's eat it together! How is it?", "いっしょに たべよう！ どう？", [
      ["It's the best apple ever!", "いままでで いちばん おいしい りんご！", "Yes! So sweet!", "うん！ すごく あまい！"],
      ["It's crunchy and sweet!", "シャキシャキで あまい！", "I love crunchy apples!", "シャキシャキの りんご、だいすき！"],
    ]),
  ], ["Fruit picking is so fun!", "くだものがりって すごく たのしいね！"]),

  L(519, "kiko", [
    T("Let's talk over dinner. Which do you like better, summer or winter?", "ゆうごはんを たべながら はなそう。なつと ふゆ、どっちが すき？", [
      ["I like summer better. I can swim!", "なつの ほうが すき。およげるもん！", "Swimming is so fun!", "すいえいって すごく たのしいよね！"],
      ["I like winter better. Snow is pretty!", "ふゆの ほうが すき。ゆきが きれい！", "I love snow, too!", "わたしも ゆき だいすき！"],
    ]),
    T("Now let's talk about food. Which do you like better, rice or bread?", "こんどは たべものの はなし。ごはんと パン、どっちが すき？", [
      ["I like rice better. How about you?", "ごはんの ほうが すき。きみは？", "I like rice, too! It's warm and soft.", "わたしも ごはん！ あったかくて やわらかいもん。"],
      ["I like bread better. How about you?", "パンの ほうが すき。きみは？", "I like rice better! But bread is good, too.", "わたしは ごはんの ほうが すき！ でも パンも おいしいね。"],
    ]),
    T("Now you ask me! Ask me about dogs and cats.", "こんどは きみが きいてみて！ いぬと ネコの ことを きいて。", [
      ["Which do you like better, dogs or cats?", "いぬと ネコ、どっちが すき？", "I like cats better. They're so soft!", "ネコの ほうが すき。すごく ふわふわ なの！"],
      ["Kiko, which do you like better, dogs or cats?", "キコ、いぬと ネコ、どっちが すき？", "Cats! They're so soft and quiet.", "ネコ！ ふわふわで しずか なの。"],
    ]),
    T("Birimo likes soup better. He had three bowls! How about you? Soup or salad?", "ビリモは スープの ほうが すきで、3ばいも のんだの！ きみは？ スープと サラダ、どっち？", [
      ["Soup! I like soup better.", "スープ！ スープの ほうが すき。", "Ha ha! Just like Birimo!", "あはは！ ビリモと おなじだね！"],
      ["Salad! I like salad better.", "サラダ！ サラダの ほうが すき。", "Salad is so fresh and crunchy!", "サラダって シャキシャキで おいしいよね！"],
    ]),
    T("Which season do you like the best?", "どの きせつが いちばん すき？", [
      ["I like spring the best. Flowers!", "はるが いちばん すき。はなが さくから！", "Spring is so pretty!", "はるって すごく きれいだよね！"],
      ["I like fall the best.", "あきが いちばん すき。", "Fall is nice! Red leaves!", "あき、いいね！ あかい はっぱ！"],
      ["I like 〇〇 the best.", "〇〇 が いちばん すき。", "Oh, nice!", "へえ、いいね！"],
    ]),
  ], ["Thanks for the fun dinner talk!", "たのしい ばんごはんトーク、ありがとう！"]),

  L(520, "birimo", [
    T("I'm making a ranking of favorite sports. What sport do you like the best?", "すきな スポーツの ランキングを つくって いるんだ。どの スポーツが いちばん すき？", [
      ["I like soccer the best!", "サッカーが いちばん すき！", "Soccer! One vote for soccer!", "サッカー！ サッカーに 1ぴょう！"],
      ["I like swimming the best.", "すいえいが いちばん すき。", "Swimming! Me too!", "すいえい！ ぼくも！"],
      ["I like 〇〇 the best.", "〇〇 が いちばん すき。", "Great! One vote!", "いいね！ 1ぴょう！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What sport do you like the best?", "どの スポーツが いちばん すき？", "I like swimming the best! I can float!", "ぼくは すいえいが いちばん すき！ うかべるんだ！"],
      ["Birimo, what sport do you like the best?", "ビリモ、どの スポーツが いちばん すき？", "Swimming! Look, I can float!", "すいえい！ みて、うかべるよ！"],
    ]),
    T("Let's ask Haru, Riko and Kiko, too! Can you ask them?", "ハルと リコと キコにも きこう！ きいて くれる？", [
      ["Sure! What sport do you like the best?", "いいよ！ どの スポーツが いちばん すき？", "Great question! They all said soccer!", "いい しつもん！ 3にんとも サッカーだって！"],
      ["OK! Let's ask them together!", "いいよ！ いっしょに きこう！", "They all said soccer! Wow!", "3にんとも サッカーだって！ わあ！"],
    ]),
    T("So, which sport is the most popular?", "じゃあ、いちばん にんきの スポーツは どれ？", [
      ["Soccer is the most popular.", "サッカーが いちばん にんき。", "Yes! Soccer is number one!", "そう！ サッカーが 1い！"],
      ["Soccer! It's the most popular sport.", "サッカー！ いちばん にんきの スポーツだよ。", "That's right! Number one!", "そのとおり！ 1い！"],
    ]),
    T("Let's tell everyone the result! Can you say it loudly?", "みんなに けっかを はっぴょう しよう！ おおきな こえで いえる？", [
      ["Sure! Soccer is the most popular sport in our group!", "いいよ！ わたしたちの グループで いちばん にんきの スポーツは サッカー！", "Clap, clap! Well done!", "パチパチ！ よく できました！"],
      ["OK! Soccer is number one!", "いいよ！ サッカーが 1い！", "Yay! Soccer wins!", "やった！ サッカーの かち！"],
    ]),
    T("Next, let's make a food ranking! What food do you like the best?", "つぎは たべものの ランキングを つくろう！ どの たべものが いちばん すき？", [
      ["I like curry the best!", "カレーが いちばん すき！", "Curry! Yum!", "カレー！ おいしいよね！"],
      ["I like sushi the best!", "おすしが いちばん すき！", "Sushi! I love it, too!", "おすし！ ぼくも だいすき！"],
      ["I like 〇〇 the best.", "〇〇 が いちばん すき。", "Oh, yummy!", "へえ、おいしそう！"],
    ]),
  ], ["Rankings are so fun!", "ランキングって たのしいね！"]),

  L(521, "haru", [
    T("Look at this fossil! This dinosaur was very big. Was it bigger than a car?", "この かせきを みて！ この きょうりゅうは とても おおきかったんだ。くるまより おおきかった？", [
      ["Yes! It was as big as a bus!", "うん！ バスと おなじくらい おおきかったよ！", "A bus? Wow! That's huge!", "バス？ わあ！ すごく おおきい！"],
      ["Yes! Maybe as big as a house!", "うん！ いえぐらい おおきかった かも！", "A house? Wow! It was really big!", "いえ？ わあ！ ほんとうに おおきかったんだね！"],
    ]),
    T("Now look at this tooth. How long is it?", "こんどは この はを みて。どのくらい ながい？", [
      ["It's as long as a banana!", "バナナと おなじくらい ながいよ！", "Yes! A banana tooth!", "そう！ バナナみたいな は！"],
      ["It's as long as my hand!", "わたしの てと おなじくらい ながいよ！", "Wow! So long!", "わあ！ すごく ながい！"],
    ]),
    T("Was the dinosaur as tall as a giraffe?", "その きょうりゅうは キリンと おなじくらい せが たかかった？", [
      ["Yes! It was as tall as a giraffe.", "うん！ キリンと おなじくらい たかかったよ。", "Wow! It could eat from the treetops!", "わあ！ きの てっぺんの はっぱも たべられたね！"],
      ["No, it wasn't. But it was very long!", "ううん。でも とても ながかったよ！", "Right! Its tail was so long!", "そうだね！ しっぽが すごく ながかった！"],
    ]),
    T("Look at this little dinosaur. Now you ask me!", "この ちいさな きょうりゅうを みて。こんどは きみが きいてみて！", [
      ["Was it as big as a cat?", "ネコと おなじくらいの おおきさ だった？", "Yes! It was so small!", "うん！ すごく ちいさかったんだ！"],
      ["Haru, was it as tall as me?", "ハル、わたしと おなじくらいの せの たかさ だった？", "No! It was shorter than you!", "ううん！ きみより ひくかったよ！"],
    ]),
    T("Let's brush the fossil slowly. What do you want to find next?", "かせきを ゆっくり ブラシで はらおう。つぎは なにを みつけたい？", [
      ["A tooth as long as a pencil!", "えんぴつと おなじくらい ながい は！", "Cool! Let's look!", "いいね！ さがそう！"],
      ["A big dinosaur egg!", "おおきな きょうりゅうの たまご！", "That would be amazing!", "それは すごいね！"],
    ]),
  ], ["I'll be as careful as a scientist!", "ぼく、かがくしゃみたいに ていねいに やるよ！"]),

  L(522, "riko", [
    T("That race was fun! Are you as fast as a horse?", "かけっこ、たのしかった！ きみは うまと おなじくらい はやい？", [
      ["No! I'm not as fast as a horse.", "ううん！ うまほど はやく ないよ。", "Me neither! Horses are so fast!", "わたしも！ うまって すごく はやいね！"],
      ["No way! A horse is faster than me.", "むりむり！ うまは わたしより はやいよ。", "Ha ha! That's true!", "あはは！ そうだね！"],
    ]),
    T("Are you as strong as a gorilla?", "ゴリラと おなじくらい ちからもち？", [
      ["No. I'm not as strong as a gorilla.", "ううん。ゴリラほど つよく ないよ。", "Gorillas are super strong!", "ゴリラって ものすごく つよいもんね！"],
      ["No! A gorilla is stronger than me.", "ううん！ ゴリラは わたしより つよいよ。", "Right! Gorillas are so strong!", "そう！ ゴリラって すごく つよいの！"],
    ]),
    T("But look at that turtle. Are you faster than a turtle?", "でも あの かめを みて。きみは かめより はやい？", [
      ["Yes! I'm faster than a turtle.", "うん！ かめより はやいよ。", "Ha ha! Yes, you are!", "あはは！ そうだね！"],
      ["Yes, I am! Turtles are slow.", "うん、はやいよ！ かめは ゆっくりだもん。", "Right! They walk so slowly!", "そうだね！ すごく ゆっくり あるくもんね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["Are you stronger than Birimo?", "ビリモより ちからもち？", "Ha ha! Yes! He's so little!", "あはは！ うん！ ビリモは ちいさいもん！"],
      ["Riko, are you faster than a turtle?", "リコ、かめより はやい？", "Yes! But the turtle never gives up!", "うん！ でも かめは ぜったい あきらめないの！"],
    ]),
    T("We all have a special power. What can you do well?", "みんな とくべつな ちからを もってるよ。きみは なにが とくい？", [
      ["I'm not as fast as a horse, but I can swim!", "うまほど はやく ないけど、およげるよ！", "Swimming is a great power!", "およげるって すごい ちからだね！"],
      ["I can draw well!", "えを かくのが とくい！", "That's a great power, too!", "それも すてきな ちからだね！"],
      ["I can 〇〇.", "〇〇 が できるよ。", "Wow! That's your power!", "わあ！ それが きみの ちからだね！"],
    ]),
  ], ["Let's do our best, like the turtle!", "かめみたいに がんばろうね！"]),

  L(523, "kiko", [
    T("We're in the bird hut. The birds are sleeping. How should we walk?", "とりの かんさつごやに いるよ。とりたちが ねてるの。どうやって あるいたら いい？", [
      ["Walk quietly.", "しずかに あるこう。", "Yes! Tiptoe, tiptoe.", "そう！ そーっと、そーっと。"],
      ["OK! Slowly and quietly.", "うん！ ゆっくり しずかに。", "Yes! Like a cat.", "そう！ ネコみたいに。"],
    ]),
    T("How should we talk?", "どうやって はなしたら いい？", [
      ["Speak softly.", "そっと はなそう。", "Yes. Like a little mouse.", "うん。ちいさな ネズミみたいに。"],
      ["Use a small voice.", "ちいさな こえで。", "Yes. A tiny, tiny voice.", "うん。ちいさな、ちいさな こえ。"],
    ]),
    T("It's hot in here. Can you open the window?", "ここ、あついね。まどを あけて くれる？", [
      ["Sure! I'll open the window slowly.", "いいよ！ まどを ゆっくり あけるね。", "Thanks! Nice and quiet!", "ありがとう！ しずかで いいね！"],
      ["OK! But slowly.", "いいよ！ でも ゆっくりね。", "Yes! Slowly, slowly.", "そう！ ゆっくり、ゆっくり。"],
    ]),
    T("Look! There's a nest in that tree! Now you tell me the rules!", "みて！ あの きに すが ある！ こんどは きみが ルールを いって！", [
      ["Walk quietly and speak softly.", "しずかに あるいて、そっと はなす。", "Perfect! The birds are still sleeping.", "ばっちり！ とりたちは まだ ねてるよ。"],
      ["Don't run. Walk quietly.", "はしらない。しずかに あるく。", "Yes! Good rules!", "そう！ いい ルール！"],
    ]),
    T("Birimo wants to take a picture. What should he do?", "ビリモが しゃしんを とりたいって。どう したら いい？", [
      ["Take it quickly and quietly.", "すばやく しずかに とってね。", "Yes! Click! Got it!", "そう！ カシャ！ とれた！"],
      ["Don't make a sound!", "おとを たてないで！", "Right! Quiet as a mouse!", "そうだね！ ネズミみたいに しずかに！"],
    ]),
  ], ["The birds look so happy and peaceful.", "とりたち、とても しあわせそうで おだやかだね。"]),

  L(524, "birimo", [
    T("Look at these two birds! One is red and yellow. The other one is gray. Which bird is more colorful?", "この 2わの とりを みて！ 1わは あかと きいろ。もう 1わは はいいろ。どっちが カラフル？", [
      ["That one is. The red and yellow one!", "あっちだよ。あかと きいろの とり！", "Yes! So bright!", "そう！ すごく あざやか！"],
      ["The red and yellow bird is more colorful.", "あかと きいろの とりの ほうが カラフル。", "Yes! It looks like a rainbow!", "そう！ にじ みたい！"],
    ]),
    T("Look at the gray bird. Which bird is bigger?", "はいいろの とりを みて。どっちの とりが おおきい？", [
      ["The gray bird is bigger than the red one.", "はいいろの とりは あかい とりより おおきい。", "Yes! It's big and round!", "そう！ おおきくて まるいね！"],
      ["The gray one! It's bigger.", "はいいろの ほう！ おおきいよ。", "Right! It has big wings!", "そうだね！ おおきな はねが あるね！"],
    ]),
    T("Here's a new bird. It's red, blue and green! Compare it with the gray bird!", "あたらしい とりだよ。あかと あおと みどり！ はいいろの とりと くらべて みて！", [
      ["That bird is more colorful than this one.", "あの とりは この とりより カラフル。", "Yes! It has three colors!", "そう！ 3しょくも あるね！"],
      ["Wow! It's more colorful than this one!", "わあ！ この とりより カラフル！", "Yes! Red, blue and green!", "そう！ あかと あおと みどり！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["Which bird is bigger?", "どっちの とりが おおきい？", "The gray one is! Its wings are longer, too.", "はいいろの ほう！ はねも ながいんだ。"],
      ["Birimo, which bird is more colorful?", "ビリモ、どっちの とりが カラフル？", "The new one! Three colors!", "あたらしい とり！ 3しょく！"],
    ]),
    T("Let's draw them! Which bird do you want to draw?", "とりの えを かこう！ どの とりを かきたい？", [
      ["That one! It's so colorful.", "あれ！ すごく カラフル だから。", "Great! Use lots of colors!", "いいね！ いろを たくさん つかおう！"],
      ["The gray one. It's bigger than the others.", "はいいろの とり。ほかの とりより おおきいから。", "Nice! Big and fluffy!", "いいね！ おおきくて ふわふわ！"],
    ]),
  ], ["Birds are so much fun to watch!", "とりを みるのって すごく たのしいね！"]),

  L(525, "haru", [
    T("You're a nature detective today! What animal did you watch?", "きょうは きみが しぜんたんていだ！ どんな どうぶつを かんさつ した？", [
      ["I watched an owl.", "フクロウを かんさつ したよ。", "An owl! Cool!", "フクロウ！ かっこいい！"],
      ["I watched a rabbit.", "ウサギを かんさつ したよ。", "A rabbit! Cute!", "ウサギ！ かわいい！"],
      ["I watched 〇〇.", "〇〇 を かんさつ したよ。", "Oh, interesting!", "へえ、おもしろいね！"],
    ]),
    T("How does it move?", "どんなふうに うごく？", [
      ["It moves quietly.", "しずかに うごくよ。", "Quietly! Like a ninja!", "しずかに！ にんじゃ みたい！"],
      ["It moves quickly!", "すばやく うごくよ！", "Quickly! Zoom!", "すばやく！ ビューン！"],
    ]),
    T("What can it do?", "なにが できる？", [
      ["It can see well at night.", "よるでも よく みえるよ。", "Wow! Great eyes!", "わあ！ すごい め！"],
      ["It can jump high.", "たかく とべるよ。", "Wow! So high!", "わあ！ すごく たかい！"],
      ["It can 〇〇.", "〇〇 が できるよ。", "Wow! Amazing!", "わあ！ すごい！"],
    ]),
    T("Is it a special animal?", "とくべつな どうぶつ？", [
      ["Yes! It's one of the best hunters.", "うん！ かりが いちばん じょうずな どうぶつの 1つだよ。", "Wow! A super hunter!", "わあ！ スーパー ハンター！"],
      ["Yes! It's one of the cutest animals.", "うん！ いちばん かわいい どうぶつの 1つだよ。", "Yes! So cute!", "うん！ かわいいよね！"],
      ["Yes! It's one of the fastest animals.", "うん！ いちばん はやい どうぶつの 1つだよ。", "Wow! A speedy animal!", "わあ！ はやい どうぶつ！"],
    ]),
    T("Great! Now say your report in three sentences!", "いいね！ じゃあ レポートを 3つの ぶんで いって みて！", [
      ["It's an owl. It moves quietly. It's one of the best hunters.", "フクロウです。しずかに うごきます。かりが いちばん じょうずな どうぶつの 1つです。", "Wonderful report!", "すばらしい レポート！"],
      ["It's a rabbit. It moves quickly. It can jump high.", "ウサギです。すばやく うごきます。たかく とべます。", "Great report! Hop, hop!", "いい レポート！ ぴょん、ぴょん！"],
    ]),
    T("Now listen to my report! I watched a woodpecker. It's one of the loudest birds! Ask me a question!", "ぼくの レポートも きいて！ キツツキを かんさつ したよ。いちばん おとが おおきい とりの 1つなんだ！ しつもん してみて！", [
      ["How does it move?", "どんなふうに うごくの？", "It moves quickly up the tree!", "きを すばやく のぼって いくんだ！"],
      ["What can it do?", "なにが できるの？", "It can make holes in trees! Knock, knock!", "きに あなを あけられるんだ！ コン、コン！"],
    ]),
  ], ["You're a great nature detective!", "きみは すごい しぜんたんていだね！"]),

  L(526, "riko", [
    T("Listen... the echo is so quiet today. What can we say to it?", "きいて… きょうは こだまが すごく しずか。なんて いって あげようか？", [
      ["What's wrong, Echo?", "どうしたの、こだまさん？", "Listen! It says, \"I'm lonely.\"", "きいて！「さびしいの」って いってる。"],
      ["Hello, Echo! What's wrong?", "こんにちは、こだまさん！ どうしたの？", "Listen! It's saying, \"I'm lonely.\"", "きいて！「さびしいの」って いってるよ。"],
    ]),
    T("Poor echo. Let's talk to it kindly. What can you say?", "かわいそうな こだま。やさしく はなしかけよう。なんて いえる？", [
      ["You sound unhappy, Echo.", "こだまさん、かなしそうな こえだね。", "Yes. Its voice is so small.", "うん。こえが すごく ちいさいね。"],
      ["Are you OK? You sound unhappy.", "だいじょうぶ？ かなしそうな こえだね。", "Yes. It sounds so sad.", "うん。すごく かなしそう。"],
    ]),
    T("Nobody comes to the valley now. That's why it's lonely. How can we cheer it up?", "いまは だれも たにに こないの。だから さびしいんだね。どうやって げんきに しようか？", [
      ["Don't worry. We're here!", "しんぱい しないで。わたしたちが いるよ！", "Yes! Listen, the echo is a little louder!", "そう！ きいて、こだまが すこし おおきく なった！"],
      ["Don't worry. We'll be your friends!", "しんぱい しないで。わたしたちが ともだちに なるよ！", "Listen! The echo said, \"Friends!\"", "きいて！ こだまが「ともだち！」って いった！"],
    ]),
    T("Let's say it all together! Ready?", "みんなで いっしょに いおう！ いい？", [
      ["We'll be your friends!", "わたしたちが ともだちに なるよ！", "Friends... friends... It's getting louder!", "ともだち…ともだち… こえが おおきく なって きた！"],
      ["Don't worry, Echo! We're your friends!", "しんぱい しないで、こだまさん！ わたしたちは ともだちだよ！", "Yes! Listen to that!", "そう！ きいて みて！"],
    ]),
    T("The echo sounds a little happier now! How do you feel?", "こだまが すこし げんきに なったみたい！ きみは どんな きもち？", [
      ["I'm happy! The echo is happier.", "うれしい！ こだまが げんきに なったから。", "Me too! Let's play with it again!", "わたしも！ また いっしょに あそぼうね！"],
      ["I'm still a little worried.", "まだ ちょっと しんぱい。", "Don't worry. We'll come every day!", "だいじょうぶ。まいにち こようね！"],
    ]),
  ], ["Let's cheer up the echo together!", "みんなで こだまを げんきに しようね！"]),

  L(527, "kiko", [
    T("We're going to cross the rope bridge now. It's a little scary! What should we remember?", "これから つりばしを わたるよ。ちょっと こわい！ なにに きを つけたら いい？", [
      ["Be careful! Hold the rope.", "きを つけて！ ロープを もってね。", "Yes! With both hands!", "そう！ りょうてでね！"],
      ["Walk slowly!", "ゆっくり あるこう！", "Right! Step by step.", "そうだね！ いっぽずつ。"],
    ]),
    T("Birimo wants to run on the bridge! What can you tell him?", "ビリモが はしの うえを はしりたいって！ なんて いって あげる？", [
      ["Don't run! Walk slowly.", "はしらないで！ ゆっくり あるいて。", "Good! He's walking now.", "いいね！ いまは あるいてるよ。"],
      ["Don't be careless! Be careful!", "ゆだん しないで！ きを つけて！", "Yes! He's listening now.", "そう！ ちゃんと きいてるよ。"],
    ]),
    T("Whoa! The bridge is moving! What should I do?", "わっ！ はしが ゆれてる！ どう したら いい？", [
      ["Hold the rope with both hands!", "りょうてで ロープを もって！", "OK! I've got it!", "わかった！ もったよ！"],
      ["Don't look down. Look at me!", "したを みないで。わたしを みて！", "OK! I'm looking at you!", "わかった！ きみを みてるよ！"],
    ]),
    T("Now it's my turn to help you! You're in the middle. Ready?", "こんどは わたしが たすける ばん！ きみは まんなかに いるよ。いい？", [
      ["Yes! I'll walk slowly.", "うん！ ゆっくり あるくね。", "Good! Slow and steady!", "いいね！ ゆっくり、しっかり！"],
      ["OK! I'm holding the rope.", "いいよ！ ロープを もってるよ。", "Great! You're doing well!", "いいね！ じょうずだよ！"],
    ]),
    T("We made it! How do you feel?", "わたれた！ どんな きもち？", [
      ["I'm happy! We did it!", "うれしい！ やったね！", "Yay! High five!", "やった！ ハイタッチ！"],
      ["I was scared, but I'm OK now!", "こわかったけど、もう だいじょうぶ！", "You were so brave!", "すごく ゆうきが あったね！"],
    ]),
  ], ["Being careful is so important!", "きを つけるって とても だいじだね！"]),

  L(528, "birimo", [
    T("I want to buy a souvenir. I think this keychain is better than the postcard. Do you think so, too?", "おみやげを かいたいな。ぼくは えはがきより この キーホルダーが いいと おもう。きみも そう おもう？", [
      ["Yes! I think so, too.", "うん！ わたしも そう おもう。", "Yay! It's an echo bird!", "やった！ こだまの とりだよ！"],
      ["No, I don't think so.", "ううん、そうは おもわない。", "Really? OK, let's look again!", "ほんと？ じゃあ もう いちど みて みよう！"],
    ]),
    T("Look at the postcard. It has a pretty picture. What do you think?", "えはがきを みて。きれいな えが ついてるよ。どう おもう？", [
      ["I think this one is better.", "こっちの ほうが いいと おもう。", "The postcard? OK! We can write a message on it!", "えはがき？ いいね！ メッセージが かけるね！"],
      ["It's pretty, but the keychain is cuter.", "きれいだけど、キーホルダーの ほうが かわいい。", "Ha ha! The keychain is so cute!", "あはは！ キーホルダー、すごく かわいいもんね！"],
    ]),
    T("Riko says, \"Let's buy both!\" Do you think so, too?", "リコが「りょうほう かおう！」って。きみも そう おもう？", [
      ["Yes, I think so, too!", "うん、わたしも そう おもう！", "Great! One keychain and one postcard!", "やった！ キーホルダー 1つと えはがき 1まい！"],
      ["No, I don't think so. One is enough.", "ううん、そうは おもわない。1つで じゅうぶん。", "OK! Let's choose one, then.", "わかった！ じゃあ 1つ えらぼう。"],
    ]),
    T("Let's find a present for our teacher, too. I think this cup is nice. Do you think so, too?", "せんせいにも プレゼントを さがそう。ぼくは この カップが いいと おもう。きみも そう おもう？", [
      ["I think so, too! It's very pretty.", "わたしも そう おもう！ とても きれい。", "Great! Let's buy it!", "よし！ これを かおう！"],
      ["I don't think so. This hat is better.", "そうは おもわない。この ぼうしの ほうが いい。", "A hat! Good idea!", "ぼうし！ いい かんがえ！"],
    ]),
    T("Let's pay! What do we say to the shop owner?", "おかねを はらおう！ おみせの ひとに なんて いう？", [
      ["Thank you very much!", "どうも ありがとう！", "The shop owner is smiling!", "おみせの ひとが にこにこ してるよ！"],
      ["We'll take these, please!", "これを ください！", "Perfect! So polite!", "ばっちり！ ていねいだね！"],
    ]),
  ], ["I love our souvenirs!", "ぼくたちの おみやげ、だいすき！"]),

  L(529, "haru", [
    T("Look at these two caps. One is red and one is blue. Which one do you like better?", "この 2つの ぼうしを みて。あかと あお。どっちが すき？", [
      ["I like the red one better because it's brighter.", "あかい ほうが すき。もっと あざやか だから。", "Good reason! Red looks great on you!", "いい りゆう！ あか、にあうよ！"],
      ["I like the blue one better because it's cooler.", "あおい ほうが すき。もっと かっこいい から。", "Good reason! Blue is so cool!", "いい りゆう！ あおって かっこいいよね！"],
    ]),
    T("I like the blue one better. Ask me why!", "ぼくは あおい ほうが すき。なんでか きいて！", [
      ["Why?", "どうして？", "Because it's bigger! It fits my head.", "もっと おおきい から！ ぼくの あたまに ぴったり。"],
      ["Why do you like it better?", "どうして そっちが すきなの？", "Because it's softer! Feel it!", "もっと やわらかい から！ さわって みて！"],
    ]),
    T("Now look at these stuffed animals. A bear and a rabbit! Which one do you like better? Why?", "こんどは この ぬいぐるみを みて。くまと うさぎ！ どっちが すき？ どうして？", [
      ["I like the bear better because it's bigger.", "くまの ほうが すき。もっと おおきい から。", "Big bears are great for hugs!", "おおきな くまは ぎゅって するのに ぴったり！"],
      ["I like the rabbit better because it's cuter.", "うさぎの ほうが すき。もっと かわいい から。", "Yes! Look at its long ears!", "そう！ ながい みみを みて！"],
    ]),
    T("Kiko likes the rabbit. Birimo likes the rabbit, too. Why do they like it, do you think?", "キコは うさぎが すき。ビリモも うさぎが すき。どうして すきだと おもう？", [
      ["Because it's softer!", "もっと やわらかい から！", "Maybe! It's really soft!", "そう かも！ ほんとうに やわらかいね！"],
      ["Because its ears are longer!", "みみが もっと ながい から！", "Ha ha! Birimo loves long ears!", "あはは！ ビリモは ながい みみが だいすき！"],
    ]),
    T("Last one! Here's a green bag and a yellow bag. Which one do you like better?", "さいごだよ！ みどりの かばんと きいろの かばん。どっちが すき？", [
      ["I like the green one better because it's bigger.", "みどりの ほうが すき。もっと おおきい から。", "Good reason! It holds lots of things!", "いい りゆう！ たくさん はいるね！"],
      ["I like the yellow one better because it's brighter.", "きいろの ほうが すき。もっと あかるい から。", "Nice! It's like the sun!", "いいね！ たいようみたい！"],
    ]),
  ], ["You give great reasons!", "きみは りゆうを いうのが じょうずだね！"]),

  L(530, "riko", [
    T("Let's have a mini discussion. Dogs or cats? Which do you like better?", "ミニはなしあいを しよう。いぬと ネコ、どっちが すき？", [
      ["I like dogs better because they're friendly.", "いぬの ほうが すき。ひとなつっこい から。", "Good reason! Dogs love to play.", "いい りゆう！ いぬは あそぶのが だいすき。"],
      ["I like cats better because they're soft.", "ネコの ほうが すき。ふわふわ だから。", "Cats are so soft and cute!", "ネコって ふわふわで かわいいよね！"],
      ["I like both!", "どっちも すき！", "Both? They're both cute!", "どっちも？ どっちも かわいいよね！"],
    ]),
    T("I like cats better because they're quiet. What do you think?", "わたしは ネコの ほうが すき。しずか だから。どう おもう？", [
      ["That's a good point.", "なるほど、そうだね。", "Thanks! Cats are quiet and soft.", "ありがとう！ ネコは しずかで ふわふわなの。"],
      ["I think so, too. Cats are quiet.", "わたしも そう おもう。ネコは しずか。", "Yes! They don't bark!", "そう！ ほえないもんね！"],
    ]),
    T("Haru says, \"Dogs are better because they play with you.\" What do you think?", "ハルは「いぬの ほうが いい。いっしょに あそんで くれる から」って。どう おもう？", [
      ["That's a good point. Dogs are fun!", "なるほど。いぬは たのしいね！", "Yes! Dogs love to run and play.", "そう！ いぬは はしったり あそんだり するのが だいすき。"],
      ["I think so, too!", "わたしも そう おもう！", "Yes! Playing with dogs is fun!", "そう！ いぬと あそぶのは たのしい！"],
    ]),
    T("Do you have a pet?", "ペット かってる？", [
      ["Yes! I have a dog.", "うん！ いぬを かってるよ。", "Lucky you!", "いいなあ！"],
      ["No, I don't. But I want a cat!", "ううん。でも ネコが ほしい！", "Cats are great pets!", "ネコは すてきな ペットだよ！"],
      ["Yes! I have a 〇〇.", "うん！ 〇〇 を かってるよ。", "Oh, nice!", "へえ、いいね！"],
    ]),
    T("Kiko says dogs are more playful, but cats are quieter. What do you think?", "キコは、いぬは もっと あそびずきで、ネコは もっと しずかだって。どう おもう？", [
      ["That's a good point!", "なるほど！", "Kiko is so smart!", "キコって あたまが いいね！"],
      ["I think so, too. I like both!", "わたしも そう おもう。どっちも すき！", "Yes! Both are great!", "そう！ どっちも すてき！"],
    ]),
    T("Birimo likes birds the best! Which do you like better, birds or fish?", "ビリモは とりが いちばん すき！ とりと さかな、どっちが すき？", [
      ["I like birds better because they're colorful.", "とりの ほうが すき。カラフル だから。", "Birimo will be happy!", "ビリモが よろこぶよ！"],
      ["I like fish better because they're pretty.", "さかなの ほうが すき。きれい だから。", "Fish are fun to watch!", "さかなって みて いて たのしいよね！"],
    ]),
  ], ["What a great discussion! Thanks for your ideas!", "すてきな はなしあい だったね！ かんがえを おしえて くれて ありがとう！"]),

  L(531, "kiko", [
    T("Welcome to the superpower quiz! Which can swim faster, a penguin or a duck? What do you think?", "スーパーパワー クイズへ ようこそ！ ペンギンと アヒル、どっちが はやく およげる？ どう おもう？", [
      ["A penguin can swim faster than a duck.", "ペンギンは アヒルより はやく およげるよ。", "Correct! Penguins are great swimmers!", "せいかい！ ペンギンは およぐのが じょうず！"],
      ["I think a penguin can!", "ペンギンだと おもう！", "Correct! Penguins swim so fast!", "せいかい！ ペンギンは すごく はやく およぐの！"],
    ]),
    T("Next question! Look at this little frog. Can it jump far?", "つぎの もんだい！ この ちいさな カエルを みて。とおくまで とべる？", [
      ["Yes! A frog can jump farther than you think!", "うん！ カエルは おもったより とおくまで とべるよ！", "That's right! Frogs have strong legs!", "そのとおり！ カエルは あしが つよいの！"],
      ["No, it's too small.", "ううん、ちいさすぎるよ。", "Surprise! It can jump really far!", "びっくり！ ほんとうに とおくまで とべるの！"],
    ]),
    T("A kangaroo can jump very high! Can it jump higher than a car?", "カンガルーは とても たかく とべるの！ くるまより たかく とべる？", [
      ["Yes! A kangaroo can jump higher than a car!", "うん！ カンガルーは くるまより たかく とべるよ！", "Correct! What a jump!", "せいかい！ すごい ジャンプ！"],
      ["No way!", "まさか！", "It's true! It can jump so high!", "ほんとうだよ！ すごく たかく とべるの！"],
    ]),
    T("Now you ask me a quiz question!", "こんどは きみが クイズを だして！", [
      ["Which can run faster, a cheetah or a horse?", "チーターと うま、どっちが はやく はしれる？", "A cheetah! It's the fastest!", "チーター！ いちばん はやいもん！"],
      ["Which can fly faster, a bird or a bee?", "とりと ハチ、どっちが はやく とべる？", "A bird, I think! Bees are tiny!", "とりだと おもう！ ハチは ちいさいもん！"],
    ]),
    T("You're a quiz master! Which superpower do you want?", "きみは クイズの たつじんだね！ どの スーパーパワーが ほしい？", [
      ["I want to jump higher than a kangaroo!", "カンガルーより たかく とびたい！", "Ha ha! That's so high!", "あはは！ すごく たかいね！"],
      ["I want to swim faster than a penguin!", "ペンギンより はやく およぎたい！", "Wow! Super swimmer!", "わあ！ スーパー スイマー！"],
    ]),
  ], ["Animals have amazing superpowers!", "どうぶつって すごい ちからを もってるね！"]),

  L(532, "birimo", [
    T("Here is a picture of an old castle and a new school. Which is older, the castle or the school?", "ふるい おしろと あたらしい がっこうの えだよ。おしろと がっこう、どっちが ふるい？", [
      ["The castle is older.", "おしろの ほうが ふるい。", "Right! It's very, very old.", "そうだね！ とっても ふるいんだ。"],
      ["The castle! It's so old.", "おしろ！ すごく ふるいよ。", "That's right! The school is new.", "そのとおり！ がっこうは あたらしいね。"],
    ]),
    T("Look at that stone bridge and the tower. Now you ask me!", "あの いしの はしと とうを みて。こんどは きみが きいてみて！", [
      ["Which is older, the bridge or the tower?", "はしと とう、どっちが ふるい？", "The tower is older! It's three hundred years old.", "とうの ほうが ふるい！ 300ねんまえの ものなんだ。"],
      ["Birimo, which is older, the bridge or the tower?", "ビリモ、はしと とう、どっちが ふるい？", "Good question! The tower is older.", "いい しつもん！ とうの ほうが ふるいよ。"],
    ]),
    T("Which is taller, the tower or that tree?", "とうと あの き、どっちが たかい？", [
      ["The tower is taller!", "とうの ほうが たかい！", "Good guess! Let me fly up and check.", "いい よそう！ とんで いって たしかめるね。"],
      ["The tree is taller!", "きの ほうが たかい！", "Maybe! Let me fly up and check.", "そう かも！ とんで いって たしかめるね。"],
    ]),
    T("I'm back! The tower is taller. Look at the old clock and the old door. Ask me a question!", "もどったよ！ とうの ほうが たかかった。ふるい とけいと ふるい ドアを みて。しつもん してみて！", [
      ["Which is older, the clock or the door?", "とけいと ドア、どっちが ふるい？", "The door is older! Look, it's very dusty.", "ドアの ほうが ふるい！ みて、ほこりだらけ。"],
      ["Which is taller?", "どっちが たかい？", "The door! It's taller than me!", "ドア！ ぼくより ずっと たかいよ！"],
    ]),
    T("Here's the key! Let's open the old door. Are you ready?", "かぎが あるよ！ ふるい ドアを あけよう。じゅんびは いい？", [
      ["Yes! Let's go inside!", "うん！ なかに はいろう！", "Here we go! It's opening!", "いくよ！ ひらいて いく！"],
      ["Yes, but I'm a little scared.", "うん、でも ちょっと こわい。", "Don't worry. I'm with you!", "だいじょうぶ。ぼくが いっしょだよ！"],
    ]),
  ], ["Old places are full of stories!", "ふるい ばしょって おはなしが いっぱいだね！"]),

  L(533, "haru", [
    T("Here are two pictures of a park. Can you find a difference?", "こうえんの えが 2まい あるよ。ちがいを みつけられる？", [
      ["Yes! I found a difference!", "うん！ ちがいを みつけた！", "Great! Let's look closely.", "すごい！ よく みて みよう。"],
      ["Yes! I found one!", "うん！ 1つ みつけた！", "Nice! Let's look closely.", "いいね！ よく みて みよう。"],
    ]),
    T("Look at the slide. In picture A, it's small. What about picture B?", "すべりだいを みて。Aの えでは ちいさい。Bの えは どう？", [
      ["In picture B, the slide is bigger.", "Bの えでは、すべりだいの ほうが おおきい。", "Yes! That's one difference!", "そう！ それが 1つめの ちがい！"],
      ["In picture B, it's bigger!", "Bの えでは、もっと おおきい！", "Right! One difference!", "そうだね！ 1つめの ちがい！"],
    ]),
    T("Now look at the dog. What's different?", "こんどは いぬを みて。なにが ちがう？", [
      ["In picture A, the dog is bigger.", "Aの えでは、いぬが もっと おおきい。", "Yes! That's two!", "そう！ これで 2つ！"],
      ["In picture B, the dog is sleeping.", "Bの えでは、いぬが ねてる。", "Good eyes! That's two!", "よく みてるね！ これで 2つ！"],
    ]),
    T("Look at the tree and the house in picture B. Your turn!", "Bの えの きと いえを みて。きみの ばん！", [
      ["In picture B, the tree is taller than the house.", "Bの えでは、きが いえより たかい。", "Yes! Three differences!", "そう！ ちがいが 3つ！"],
      ["I found a difference! The tree is taller.", "ちがいを みつけた！ きの ほうが たかい。", "Great! That's three!", "すごい！ これで 3つ！"],
    ]),
    T("Look, there are shoes everywhere in picture B. Who left them, do you think?", "みて、Bの えには くつが あちこちに ある。だれが おいたと おもう？", [
      ["Maybe it was Birimo!", "たぶん ビリモだよ！", "Ha ha! Maybe!", "あはは！ そう かも！"],
      ["I don't know. A cat?", "わからない。ネコ？", "Ha ha! A cat with shoes!", "あはは！ くつを はいた ネコ！"],
    ]),
  ], ["You're a great difference detective!", "きみは すごい ちがいさがしの たんていだね！"]),

  L(534, "riko", [
    T("Look at the things on your desk. Can you make a comparison sentence?", "つくえの うえの ものを みて。くらべる ぶんを つくれる？", [
      ["Sure! My book is bigger than my notebook.", "いいよ！ わたしの ほんは ノートより おおきい。", "Great sentence!", "すてきな ぶん！"],
      ["Yes! My pencil case is bigger than my eraser.", "うん！ わたしの ふでばこは けしゴムより おおきい。", "Nice! Erasers are so small!", "いいね！ けしゴムって すごく ちいさいもんね！"],
    ]),
    T("Now hold your bag and your pencil case. Which is heavier?", "こんどは かばんと ふでばこを もって みて。どっちが おもい？", [
      ["My bag is heavier than my pencil case.", "わたしの かばんは ふでばこより おもい。", "Of course! It has books in it!", "そうだよね！ ほんが はいってるもん！"],
      ["My bag is heavier. It has five books!", "かばんの ほうが おもい。ほんが 5さつ はいってる！", "Five books! So heavy!", "5さつ！ すごく おもいね！"],
    ]),
    T("Now look at your pencil case and your notebook. Which is more colorful?", "こんどは ふでばこと ノートを みて。どっちが カラフル？", [
      ["My pencil case is more colorful than my notebook.", "わたしの ふでばこは ノートより カラフル。", "Nice! I love colorful things!", "いいね！ カラフルな もの だいすき！"],
      ["My notebook is more colorful. It has stars!", "ノートの ほうが カラフル。ほしが ついてる！", "Cool! Stars are so cute!", "いいね！ ほしって かわいい！"],
    ]),
    T("Here's my sentence. My bag is lighter than Haru's bag. Now you ask me!", "わたしの ぶんだよ。わたしの かばんは ハルの かばんより かるい。こんどは きみが きいてみて！", [
      ["Is your bag more colorful than Haru's bag?", "きみの かばんは ハルの かばんより カラフル？", "Yes! My bag has stars and hearts!", "うん！ わたしの かばんには ほしと ハートが ついてるの！"],
      ["Riko, what's in your bag?", "リコ、かばんに なにが はいってるの？", "A book, a pencil case and a snack!", "ほん、ふでばこ、それに おやつ！"],
    ]),
    T("Let's say our sentences to everyone! Can you say one?", "みんなに ぶんを いおう！ 1つ いって くれる？", [
      ["Sure! My water bottle is heavier than my lunch box.", "いいよ！ わたしの すいとうは おべんとうばこより おもい。", "Clap, clap! Wonderful!", "パチパチ！ すばらしい！"],
      ["OK! My cap is more colorful than my shoes.", "いいよ！ わたしの ぼうしは くつより カラフル。", "Wonderful! What a fun sentence!", "すばらしい！ たのしい ぶんだね！"],
    ]),
  ], ["Comparison sentences are so fun!", "くらべる ぶんって すごく たのしいね！"]),

  L(535, "kiko", [
    T("I'm your quiz host! Here's a question. What is the biggest animal in the sea?", "わたしが クイズの しかいだよ！ もんだい。うみで いちばん おおきい どうぶつは なに？", [
      ["It's the blue whale!", "シロナガスクジラ！", "Correct! It's huge!", "せいかい！ すごく おおきいの！"],
      ["It's a shark!", "サメ！", "Good try! It's the blue whale!", "おしい！ シロナガスクジラ だよ！"],
    ]),
    T("Next question! What is the tallest animal?", "つぎの もんだい！ いちばん せが たかい どうぶつは なに？", [
      ["It's the giraffe!", "キリン！", "Correct! Its neck is so long!", "せいかい！ くびが すごく ながいの！"],
      ["It's the elephant!", "ゾウ！", "Nice try! It's the giraffe!", "おしい！ キリン だよ！"],
    ]),
    T("Last question! What is the fastest land animal?", "さいごの もんだい！ りくで いちばん はやい どうぶつは なに？", [
      ["It's the cheetah!", "チーター！", "Correct! You're a champion!", "せいかい！ きみは チャンピオン！"],
      ["It's the horse!", "うま！", "Good guess, but it's the cheetah!", "いい よそう だけど、チーター だよ！"],
    ]),
    T("Now you're the quiz host! Ask me a question!", "こんどは きみが しかいだよ！ もんだいを だして！", [
      ["What is the biggest planet?", "いちばん おおきい わくせいは なに？", "It's Jupiter! We saw it at the observatory!", "もくせい！ てんもんだいで みたよね！"],
      ["What is the longest river in the world?", "せかいで いちばん ながい かわは なに？", "It's the Nile River, I think!", "ナイルがわ だと おもう！"],
    ]),
    T("Am I right? Tell me!", "あってる？ おしえて！", [
      ["Correct! Great job!", "せいかい！ よく できました！", "Yay! I got it!", "やった！ あたった！"],
      ["Correct! You're so smart!", "せいかい！ あたまが いいね！", "Thank you! Your quiz was fun!", "ありがとう！ きみの クイズ、たのしかった！"],
    ]),
    T("One more! What is the smallest bird?", "もう 1もん！ いちばん ちいさい とりは なに？", [
      ["It's the hummingbird!", "ハチドリ！", "Correct! It's as small as a bee!", "せいかい！ ハチぐらい ちいさいの！"],
      ["I don't know. Tell me!", "わからない。おしえて！", "It's the hummingbird! It's so tiny!", "ハチドリ だよ！ すごく ちいさいの！"],
    ]),
  ], ["What a fun quiz show! You're a quiz champion!", "たのしい クイズショー だったね！ きみは クイズの チャンピオン！"]),

  L(536, "birimo", [
    T("The echo spirit is still unhappy. We need a plan! What can we do?", "こだまの せいは まだ げんきが ないんだ。さくせんが いるね！ なにが できる？", [
      ["Let's make the biggest echo ever!", "いままでで いちばん おおきな こだまを つくろう！", "Yes! A super big echo!", "いいね！ ものすごく おおきな こだま！"],
      ["Why don't we sing a song?", "うたを うたうのは どう？", "Singing! Yes! And a big echo, too!", "うた！ いいね！ おおきな こだまも つくろう！"],
    ]),
    T("How can we make a big echo?", "どうやったら おおきな こだまが できる？", [
      ["Why don't we shout together?", "みんなで いっしょに さけぶのは どう？", "Yes! Our voices will be louder!", "そう！ こえが もっと おおきく なるね！"],
      ["Why don't we shout from the big rock?", "おおきな いわの うえから さけぶのは どう？", "Yes! Our voices will go far!", "そう！ こえが とおくまで とどくね！"],
    ]),
    T("And let's shout kind words, not just hello!", "それに、ハロー だけじゃ なくて、やさしい ことばも さけぼう！", [
      ["Good idea!", "いい かんがえ！", "Thanks! Let's think of some.", "ありがとう！ かんがえて みよう。"],
      ["Yes! Let's say thank you!", "うん！ ありがとうって いおう！", "Yes! The echo will love that!", "うん！ こだま、きっと よろこぶよ！"],
    ]),
    T("Why don't we invite the animals, too? What do you think?", "どうぶつたちも よぼうか？ どう おもう？", [
      ["Good idea! Let's invite the birds!", "いい かんがえ！ とりたちを よぼう！", "Yes! Birds have loud voices!", "そう！ とりは こえが おおきいもんね！"],
      ["Good idea! Why don't we invite the frogs, too?", "いい かんがえ！ カエルも よぶのは どう？", "Yes! Frogs are so loud!", "そう！ カエルって こえが すごく おおきいもんね！"],
    ]),
    T("Everyone is here! Ready? Let's shout together!", "みんな そろったよ！ いい？ いっしょに さけぼう！", [
      ["Thank you, Echo! You're our friend!", "ありがとう、こだまさん！ きみは ともだちだよ！", "Listen! The echo is getting louder!", "きいて！ こだまが おおきく なって きた！"],
      ["Hello, Echo! We love you!", "ハロー、こだまさん！ だいすきだよ！", "Listen! The echo is happier now!", "きいて！ こだまが げんきに なったよ！"],
    ]),
  ], ["That was the biggest echo ever!", "いままでで いちばん おおきな こだま だったね！"]),

  L(537, "haru", [
    T("The echo is happy again! Let's say thank you. What do you want to tell the echo?", "こだまが また げんきに なった！ ありがとうを いおう。こだまに なんて いいたい？", [
      ["Thank you for playing with us!", "いっしょに あそんで くれて ありがとう！", "Listen! The echo said it back!", "きいて！ こだまが かえって きたよ！"],
      ["Thank you for helping us, Echo!", "たすけて くれて ありがとう、こだまさん！", "Listen! It sounds so happy!", "きいて！ すごく うれしそう！"],
    ]),
    T("The echo is our best friend now. What else can you say?", "こだまは もう ぼくたちの なかよしだね。ほかに なんて いえる？", [
      ["You're the best friend ever!", "きみは さいこうの ともだち！", "Yes! The echo heard you!", "そう！ こだまに きこえたよ！"],
      ["Thank you for being our friend!", "ともだちに なって くれて ありがとう！", "Listen! It's singing!", "きいて！ うたってる！"],
    ]),
    T("Look! The echo gave us a present. It's a shiny stone!", "みて！ こだまが プレゼントを くれたよ。ピカピカの いし！", [
      ["Thank you for the stone!", "いしを ありがとう！", "It's so pretty!", "すごく きれい！"],
      ["Wow! Thank you so much!", "わあ！ ほんとうに ありがとう！", "It's sparkling!", "キラキラ してる！"],
    ]),
    T("It's time to go. What can we say to the echo?", "もう いく じかんだ。こだまに なんて いおうか？", [
      ["We'll come back again!", "また くるね！", "Yes! We promise!", "うん！ やくそく！"],
      ["See you soon, Echo!", "またね、こだまさん！", "The echo says, \"Come back soon!\"", "こだまが「また きてね！」って いってる！"],
    ]),
    T("I'll miss the echo. How do you feel?", "こだまと はなれるの、さびしいな。きみは どんな きもち？", [
      ["I'm a little sad.", "ちょっと さびしい。", "Me too. But we'll come back!", "ぼくも。でも また くるもんね！"],
      ["I'm happy! The echo is happy now.", "うれしい！ こだまが げんきに なったから。", "Yes! That makes me happy, too!", "そう！ ぼくも うれしいよ！"],
    ]),
  ], ["Goodbye, Echo! You're the best!", "さようなら、こだま！ きみは さいこう！"]),

  L(538, "riko", [
    T("I'm writing a guidebook for the valley. What's your favorite place?", "たにの ガイドブックを かいて いるの。きみの すきな ばしょは どこ？", [
      ["My favorite place is the flower field.", "わたしの すきな ばしょは はなばたけ。", "The flower field! So pretty!", "はなばたけ！ すごく きれいだよね！"],
      ["I like the river the best.", "かわが いちばん すき。", "The river! Good choice!", "かわ！ いい えらびかた！"],
      ["I like the bird hut.", "とりの かんさつごやが すき。", "The bird hut! So peaceful!", "かんさつごや！ とても おだやかだよね！"],
    ]),
    T("How can we tell people about it?", "みんなに どうやって しょうかい しようか？", [
      ["This is the most beautiful place in the valley.", "ここは たにで いちばん きれいな ばしょです。", "Perfect! I'll write that!", "ばっちり！ それを かくね！"],
      ["This is the most fun place in the valley.", "ここは たにで いちばん たのしい ばしょです。", "Great! I'll write that down!", "いいね！ それを かいて おくね！"],
    ]),
    T("What can people do there?", "そこで なにが できる？", [
      ["You can see pretty flowers here.", "ここでは きれいな はなが みられます。", "Nice! Everyone loves flowers!", "いいね！ みんな はなが だいすき！"],
      ["You can see the biggest rock here!", "ここでは いちばん おおきな いわが みられます！", "Wow! People will love it!", "わあ！ みんな よろこぶよ！"],
      ["You can 〇〇 here.", "ここでは 〇〇 が できます。", "Great idea!", "いい かんがえ！"],
    ]),
    T("When is the best time to go?", "いつ いくのが いちばん いい？", [
      ["It's quieter in the morning.", "あさの ほうが しずかです。", "Good tip! Morning is nice!", "いい アドバイス！ あさって いいよね！"],
      ["It's cooler in the morning.", "あさの ほうが すずしいです。", "Good tip! Let's go early!", "いい アドバイス！ はやく いこう！"],
    ]),
    T("Let's draw a picture for the page! What should we draw?", "ページに えを かこう！ なにを かこうか？", [
      ["Let's draw the flowers!", "はなを かこう！", "Yes! Lots of colors!", "うん！ いろが いっぱい！"],
      ["Let's draw the echo bird!", "こだまの とりを かこう！", "Cute! Visitors will smile!", "かわいい！ くる ひとが にっこり するね！"],
    ]),
  ], ["More visitors will come to the valley now!", "これで たにに くる ひとが ふえるね！"]),

  L(539, "kiko", [
    T("What a beautiful hike! Look at the mountains. Which one is the tallest?", "きれいな ハイキングだね！ やまを みて。どれが いちばん たかい？", [
      ["That big one is the tallest!", "あの おおきな やまが いちばん たかい！", "Yes! It has snow on top!", "そう！ てっぺんに ゆきが あるね！"],
      ["The one with snow is the tallest.", "ゆきの ある やまが いちばん たかい。", "Yes! It touches the clouds!", "そう！ くもに とどいてる！"],
    ]),
    T("Now look at the lake. What color is it?", "こんどは みずうみを みて。なにいろ？", [
      ["It's blue. It's as blue as the sky!", "あお。そらと おなじくらい あおい！", "Yes! So pretty!", "そう！ すごく きれい！"],
      ["It's green and blue!", "みどりと あお！", "Yes! It's sparkling!", "そう！ キラキラ してる！"],
    ]),
    T("Which path is better, the river path or the forest path?", "かわの みちと もりの みち、どっちが いい？", [
      ["I like the river path better. It's more beautiful.", "かわの みちの ほうが すき。もっと きれい だから。", "Me too! I love the water sounds!", "わたしも！ みずの おとが だいすき！"],
      ["The forest path is better than the river path.", "もりの みちの ほうが かわの みちより いい。", "OK! The trees are so pretty!", "そっか！ きが すごく きれいだもんね！"],
    ]),
    T("Let's eat lunch by the lake! How is your sandwich?", "みずうみの そばで おひるに しよう！ サンドイッチは どう？", [
      ["It's better than my lunch at home!", "いえの おひるより おいしい！", "Ha ha! Food is yummy outside!", "あはは！ そとで たべると おいしいよね！"],
      ["It's as big as my face!", "わたしの かおと おなじくらい おおきい！", "Ha ha! A giant sandwich!", "あはは！ きょだい サンドイッチ！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What was the most beautiful thing today?", "きょう いちばん きれいだった ものは なに？", "The lake! It's so clear!", "みずうみ！ すごく すきとおってるの！"],
      ["Kiko, what was your favorite thing today?", "キコ、きょう いちばん すきだった ものは なに？", "The tall mountain! It's the tallest in the valley!", "たかい やま！ たにで いちばん たかいの！"],
    ]),
    T("I'll miss the valley. What did you like the best?", "たにと おわかれ するの、さびしいな。きみは なにが いちばん よかった？", [
      ["I liked the echo the best!", "こだまが いちばん よかった！", "Me too! The echo is our friend!", "わたしも！ こだまは ともだちだもんね！"],
      ["The flower field! It's more beautiful than a picture!", "はなばたけ！ えよりも きれい！", "Yes! So colorful!", "そう！ すごく カラフル！"],
    ]),
  ], ["Today is my favorite day in the valley!", "きょうは たにで いちばん すきな 1にち！"]),

  L(540, "birimo", [
    T("Welcome to the comparison show! What's your favorite place in the valley?", "くらべっこショーへ ようこそ！ たにで すきな ばしょは どこ？", [
      ["I like the river the best because it's long.", "かわが いちばん すき。ながい から。", "Great reason! It's the longest river!", "いい りゆう！ いちばん ながい かわだもんね！"],
      ["I like the flower field the best because it's pretty.", "はなばたけが いちばん すき。きれい だから。", "Yes! So many colors!", "そう！ いろが いっぱい！"],
    ]),
    T("Now tell me about your favorite animal!", "こんどは すきな どうぶつの ことを おしえて！", [
      ["I like cheetahs the best because they're faster than horses!", "チーターが いちばん すき。うまより はやい から！", "Zoom! Cheetahs are so fast!", "ビューン！ チーターって すごく はやいね！"],
      ["I like giraffes the best because they're taller than elephants!", "キリンが いちばん すき。ゾウより せが たかい から！", "Wow! Giraffes are super tall!", "わあ！ キリンって すごく せが たかいね！"],
    ]),
    T("Can you compare yourself with an animal?", "じぶんと どうぶつを くらべられる？", [
      ["Sure! I'm not as fast as a horse.", "いいよ！ わたしは うまほど はやく ない。", "Me neither! But I can fly!", "ぼくも！ でも ぼくは とべるよ！"],
      ["Yes! I'm taller than a cat.", "うん！ わたしは ネコより せが たかい。", "Ha ha! Yes, you are!", "あはは！ そうだね！"],
    ]),
    T("Now ask me about my favorite place!", "こんどは ぼくの すきな ばしょを きいて！", [
      ["What's your favorite place?", "すきな ばしょは どこ？", "I like the bird hut the best! The birds sing so beautifully.", "ぼくは かんさつごやが いちばん すき！ とりが とても きれいに うたうんだ。"],
      ["Birimo, what's your favorite place?", "ビリモ、すきな ばしょは どこ？", "The bird hut! It's quieter than the river!", "かんさつごや！ かわより しずか なんだ！"],
    ]),
    T("What do you think of Echo Valley?", "こだまの たにの こと、どう おもう？", [
      ["Echo Valley is the most wonderful place!", "こだまの たには いちばん すてきな ばしょ！", "I think so, too!", "ぼくも そう おもう！"],
      ["It's the most wonderful valley ever!", "いままでで いちばん すてきな たに！", "Yes! I love it here!", "うん！ ここ だいすき！"],
    ]),
    T("Thanks for your great show! What do you want to say to the echo?", "すてきな はっぴょう ありがとう！ こだまに なんて いいたい？", [
      ["Thank you, Echo! You're the best!", "ありがとう、こだまさん！ きみは さいこう！", "Listen! It's saying thank you, too!", "きいて！ こだまも ありがとうって いってる！"],
      ["We'll come back again!", "また くるね！", "Yes! We promise!", "うん！ やくそく！"],
    ]),
  ], ["What a wonderful comparison show! Thank you!", "すてきな くらべっこショー だったね！ ありがとう！"]),
];
