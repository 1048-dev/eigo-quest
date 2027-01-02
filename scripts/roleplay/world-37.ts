/**
 * run20 A: ワールド37（L1081〜1110・おとぎの めいきゅう）の ロールプレイ台本。
 * 小6（ステージ4・4〜6 ターン）。ほとんど 5 ターン、
 * ふりかえり・はっぴょう・ワールドの おわりの L1085・L1090・L1095・L1100・L1105・L1109・L1110 は 6 ターン。
 * L1081 は 目標の「A ― B」が 2くみ あり、goalJa の「And then what happened?」も ある ため 6 ターン。
 * 相手の セリフの あとに こどもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド1〜22 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_37: LessonRolePlay[] = [
  L(1081, "haru", [
    T("Let's pretend I'm Nib, a little mouse in a red cape. I'm waving at you. Hi there!", "ぼくは あかい マントの ちいさな ネズミ、ニブって ことに しよう。きみに てを ふってるよ。やあ！", [
      ["Hello! Who are you?", "こんにちは！ きみは だれ？", "Squeak! I'm Nib. I guide travelers here. Welcome!", "チュー！ ぼくは ニブ。ここで りょこうしゃを あんない して いるんだ。ようこそ！"],
      ["Wow, a mouse in a cape! Who are you?", "わあ、マントの ネズミだ！ きみは だれ？", "Squeak! I'm Nib, and this maze is my home. Welcome!", "チュー！ ぼくは ニブ。この めいろが ぼくの いえ なんだ。ようこそ！"],
    ]),
    T("Look around. The walls are bookshelves, and the hedges have paper leaves! Do you know why this maze is special?", "まわりを みて。かべは ほんだなで、いけがきには かみの はっぱが ついてる！ この めいろが どうして とくべつか しってる？", [
      ["Yes! Every path in this maze tells a story.", "うん！ この めいろの どの みちも、ものがたりを かたって いるんだ。", "That's right! Each path is a different tale.", "そのとおり！ みちごとに ちがう おはなしが あるんだ。"],
      ["Yes! I think the paths are made of stories!", "うん！ みちが おはなしで できて いるんだと おもう！", "Almost! Each path tells a different tale.", "おしい！ みちごとに ちがう おはなしを かたるんだよ。"],
    ]),
    T("Here's my Storybook. Look at the end. Do you have a question?", "これが ぼくの ものがたりの ほん。さいごの ほうを みて。なにか しつもんは ある？", [
      ["Yes. Why are the last six pages blank?", "うん。どうして さいごの 6ページは まっしろ なの？", "They're waiting for the secrets of stories. Will you help me find them?", "ものがたりの ひみつを まって いるんだ。いっしょに さがして くれる？"],
      ["Yes! Why are the last six pages blank? Are they empty?", "うん！ どうして さいごの 6ページは まっしろ なの？ からっぽ なの？", "Yes, for now! We'll fill them with the secrets of stories.", "いまは ね！ ものがたりの ひみつで うめて いくんだ。"],
    ]),
    T("There are so many paths. Which path do you want to take first? Why?", "みちが たくさん あるね。さいしょに どの みちへ いきたい？ どうして？", [
      ["I want to take the lantern path, because the lanterns lead to the middle.", "ランタンの みちへ いきたい。ランタンが まんなかへ つれて いって くれるから。", "Good thinking! Let's follow the lanterns.", "よく かんがえたね！ ランタンに ついて いこう。"],
      ["I want to take the dragon path, because I love dragons.", "ドラゴンの みちへ いきたい。ドラゴンが だいすき だから。", "Brave choice! A dragon story is waiting for us.", "ゆうかんだね！ ドラゴンの おはなしが まって いるよ。"],
    ]),
    T("We walked down your path and found a tiny wooden door. It opened! And then what happened?", "きみの えらんだ みちを あるくと、ちいさな きの とびらが あったよ。とびらが ひらいた！ それから どう なったの？", [
      ["A little bird flew out and sang a song!", "ちいさな とりが とびだして、うたを うたったの！", "A singing bird! What a sweet story!", "うたう とり！ すてきな おはなしだね！"],
      ["We saw a room full of shining books!", "ひかる ほんで いっぱいの へやが あったの！", "Shining books! I want to read them all!", "ひかる ほん！ ぜんぶ よみたいな！"],
      ["Then 〇〇 came out and said hello!", "そうしたら 〇〇 が でて きて、こんにちはって いったの！", "What a surprise! That's a great start to a story.", "びっくり！ おはなしの すてきな はじまりだね。"],
    ]),
    T("Now let's switch! You're Nib, and I'm a new traveler. Hello, little mouse! Who are you? And why are the last pages of your book blank?", "こんどは こうたい！ きみが ニブで、ぼくが あたらしい りょこうしゃ。こんにちは、ちいさな ネズミさん！ きみは だれ？ それに、どうして ほんの さいごの ページは まっしろ なの？", [
      ["I'm Nib, the guide of this maze. They're waiting for the secrets of stories.", "ぼくは ニブ。この めいろの あんないがかり だよ。ページは ものがたりの ひみつを まって いるんだ。", "Nice to meet you, Nib! Can I help you find them?", "よろしくね、ニブ！ さがすのを てつだっても いい？"],
      ["I'm Nib! They're waiting for the secrets of stories. Every path in this maze tells a story.", "ぼくは ニブ！ ページは ものがたりの ひみつを まって いるんだ。この めいろの どの みちも、ものがたりを かたって いるんだよ。", "Wow! Then I want to walk every path!", "わあ！ じゃあ ぜんぶの みちを あるきたいな！"],
    ]),
  ], ["Let's switch back! I'm Nib again. Stay close, and let's follow the lanterns together!", "また こうたい！ ぼくは また ニブ。はなれないでね。いっしょに ランタンに ついて いこう！"]),

  L(1082, "riko", [
    T("Let's pretend I'm Nib. Did you like the story of the clever rabbit and the grumpy tiger?", "わたしは ニブって ことに しよう。かしこい ウサギと きげんの わるい トラの おはなし、きに いった？", [
      ["Yes! The rabbit tricked the tiger with a smart idea.", "うん！ ウサギは かしこい アイデアで トラを だしぬいたの。", "That's right! She was tiny, but so smart.", "そのとおり！ ちいさいけど、とっても かしこかったね。"],
      ["Yes, I loved it! The rabbit tricked the tiger with a smart idea. It was so funny!", "うん、だいすき！ ウサギは かしこい アイデアで トラを だしぬいたの。すごく おもしろかった！", "Ha ha! The tiger counted all the way to one thousand!", "あはは！ トラは 1000まで ずっと かぞえて いたね！"],
    ]),
    T("At the start, the tiger saw the rabbit's basket and growled. Do you have a question about that?", "はじめに、トラは ウサギの かごを みて うなったの。 なにか しつもんは ある？", [
      ["Yes. Why did the tiger want the basket?", "うん。どうして トラは かごを ほしがったの？", "Good question! Let's look at the picture together.", "いい しつもん！ いっしょに えを みて みよう。"],
      ["Yes! Why did the tiger want the basket? Was it full of carrots?", "うん！ どうして トラは かごを ほしがったの？ にんじんが いっぱい だったの？", "Yes, it was! Let's look at the picture together.", "そうなの！ いっしょに えを みて みよう。"],
    ]),
    T("Look, his tummy is rumbling, and he's frowning. So why did he want it?", "みて、おなかが グーグー なって、まゆを ひそめて いるわ。じゃあ どうして ほしかったの？", [
      ["Because he was hungry and grumpy.", "おなかが すいて いて、きげんが わるかったから。", "Yes! But he didn't ask nicely.", "そう！ でも ていねいに たのまなかったのよね。"],
      ["I think it's because he was hungry and grumpy. He wanted the carrots!", "おなかが すいて いて、きげんが わるかったからだと おもう。にんじんが ほしかったんだね！", "Right! But he didn't ask nicely.", "そうね！ でも ていねいに たのまなかったのよね。"],
    ]),
    T("The rabbit's legs were trembling. But she didn't run away. Why do you think she was clever?", "ウサギの あしは ふるえて いたの。でも にげなかった。どうして ウサギは かしこかったと おもう？", [
      ["I think the rabbit was clever because she stayed calm.", "ウサギは おちついて いたから かしこかったと おもう。", "Yes! She was scared, but she stayed calm.", "そう！ こわかったけど、おちついて いたのよね。"],
      ["I think she was clever because she used her head.", "あたまを つかったから かしこかったと おもう。", "Right! Brains, not muscles!", "そうね！ きんにく じゃ なくて あたまよ！"],
    ]),
    T("Was it OK for the rabbit to trick the tiger? Why?", "ウサギが トラを だしぬいたのは よかったと おもう？ どうして？", [
      ["Yes, I think so, because she didn't hurt him.", "うん、いいと おもう。トラを きずつけて いないから。", "Good point. She just wanted to get home safely.", "いい ところに きが ついたね。ぶじに いえに かえりたかった だけ なのよ。"],
      ["Yes, because she just wanted to get home safely.", "うん。ぶじに いえに かえりたかった だけ だから。", "That's true. And the next day, the tiger asked nicely!", "そうね。それに つぎの ひ、トラは ていねいに たのんだのよ！"],
    ]),
  ], ["What a clever rabbit! Let's find the next story in the maze!", "かしこい ウサギ だったね！ めいろで つぎの おはなしを さがそう！"]),

  L(1083, "kiko", [
    T("Let's pretend I'm Nib. Welcome to the Moon Room! In this old picture, the moon gives her light to a scared little deer. Why do you think people made this story?", "わたしは ニブって ことに しよう。つきの へやへ ようこそ！ この むかしの えでは、つきが こわがって いる こじかに ひかりを わけて あげて いるの。どうして ひとは この おはなしを つくったと おもう？", [
      ["I think long ago, people told stories to explain the moon.", "むかしの ひとは、つきの ことを せつめい するために おはなしを したんだと おもう。", "That's right! The stories helped them understand the sky.", "そのとおり！ おはなしで そらの ことを わかろうと したのね。"],
      ["Because it's a kind story. The moon helps the scared animals.", "やさしい おはなし だから。つきが こわがって いる どうぶつを たすけるの。", "Yes! It's such a sweet story.", "そうね！ とても すてきな おはなしよね。"],
    ]),
    T("But the real moon is a little different. Do you have a question about it?", "でも ほんとうの つきは ちょっと ちがうの。なにか しつもんは ある？", [
      ["Yes. Why does the moon change shape?", "うん。どうして つきは かたちが かわるの？", "Great question! Let's find out together.", "いい しつもんね！ いっしょに しらべよう。"],
      ["Yes! Does the moon really change shape? How long does it take?", "うん！ つきは ほんとうに かたちが かわるの？ どのくらい かかるの？", "Great question! Let's find out together.", "いい しつもんね！ いっしょに しらべよう。"],
    ]),
    T("Now let's switch! You're Nib, and I'm a curious traveler. Why does the moon change shape?", "こんどは こうたい！ きみが ニブで、わたしが しりたがりの りょこうしゃ。どうして つきは かたちが かわるの？", [
      ["I'll tell you! It doesn't really change. We see different amounts of the bright half.", "おしえて あげる！ ほんとうは かわって いないの。あかるい はんぶんの みえかたが ちがうんだよ。", "Oh, I see! The bright half stays the same.", "そっか！ あかるい はんぶんは おなじ なのね。"],
      ["Because the sun lights half of the moon. We see more or less of it.", "たいようが つきの はんぶんを てらして いるから。それが おおく みえたり すくなく みえたり するの。", "Wow! You explained it like a scientist.", "わあ！ かがくしゃ みたいに せつめい できたね。"],
    ]),
    T("Cool! How long does it take?", "すごい！ どのくらい かかるの？", [
      ["About a month.", "だいたい 1かげつ。", "About a month! That's a long time.", "だいたい 1かげつ！ ながいのね。"],
      ["About a month. About 29 and a half days.", "だいたい 1かげつ。だいたい 29にちはん。", "29 and a half days! You know so much, Nib!", "29にちはん！ ニブは なんでも しってるのね！"],
    ]),
    T("Let's switch back! I'm Nib again. The old story or the real reason. Which do you like better? Why?", "また こうたい！ わたしは また ニブ。むかしの おはなしと ほんとうの りゆう。どっちが すき？ どうして？", [
      ["I like the old story better, because it's kind and sweet.", "むかしの おはなしの ほうが すき。やさしくて すてき だから。", "Me too! Stories make the moon feel like a friend.", "わたしも！ おはなしが あると つきが ともだち みたいに かんじるわ。"],
      ["I like the real reason better, because it's true!", "ほんとうの りゆうの ほうが すき。ほんとう だから！", "Good point! Science is amazing, too.", "いい ところに きが ついたね！ かがくも すごいわ。"],
      ["I like both, because they're both interesting.", "どっちも すき。どっちも おもしろい から。", "I agree! The story and the science are both wonderful.", "わかる！ おはなしも かがくも どっちも すてきね。"],
    ]),
  ], ["Goodnight, Moon Room! Let's see where the lanterns take us next!", "おやすみ、つきの へや！ つぎは ランタンが どこへ つれて いって くれるかな！"]),

  L(1084, "birimo", [
    T("Let's pretend I'm Nib. Welcome to the Hall of Many Lands! These books come from all over the world. What kind of story do you like best? Why?", "ぼくは ニブって ことに しよう。せかいの ものがたりの ひろまへ ようこそ！ この ほんは せかいじゅうから あつまって いるんだ。どんな おはなしが いちばん すき？ どうして？", [
      ["Many countries have stories about brave children. I like them because the kids never give up.", "いろんな くにに ゆうかんな こどもの おはなしが あるよ。こどもが ぜったい あきらめないから すきなんだ。", "Me too! Brave kids make me feel brave, too.", "ぼくも！ ゆうかんな こどもの おはなしを よむと、ぼくも ゆうきが でるよ。"],
      ["I like stories about clever animals, because you don't have to be big to win.", "かしこい どうぶつの おはなしが すき。おおきく なくても かてるから。", "Like me! I'm a small, clever mouse!", "ぼく みたいに！ ぼくは ちいさくて かしこい ネズミ だからね！"],
      ["I like stories about 〇〇, because they're fun.", "〇〇 の おはなしが すき。たのしい から。", "Great choice! You can find stories like that everywhere.", "いいね！ そういう おはなしは どこにでも あるよ。"],
    ]),
    T("Look at these stories. The hero knocks on three doors and makes three wishes. What do you notice?", "この おはなしを みて。しゅじんこうは 3つの とびらを ノックして、ねがいごとを 3つ するんだ。なにか きが つく？", [
      ["Things often happen three times in stories.", "おはなしでは よく 3かい おなじ ことが おこるね。", "Yes! Three doors, three wishes, three tries!", "そう！ とびらも 3つ、ねがいも 3つ、ちょうせんも 3かい！"],
      ["Everything happens three times! Like the three little pigs.", "ぜんぶ 3かい おきる！ 3びきの こぶた みたい。", "Ha ha! And the three bears, too!", "あはは！ 3びきの くまも そうだね！"],
    ]),
    T("But why three? Is the third time special?", "でも どうして 3かい なの？ 3かいめは とくべつ なのかな？", [
      ["Yes! The third time is special.", "うん！ 3かいめは とくべつ なんだ。", "I think so, too. Listeners know a surprise is coming!", "ぼくも そう おもう。きいて いる ひとは びっくりが くるって わかるんだ！"],
      ["Yes! The third time is special, because a surprise always comes.", "うん！ 3かいめは とくべつ。いつも びっくりが くるから。", "Exactly! The third door always has a surprise.", "そのとおり！ 3つめの とびらには いつも びっくりが あるんだ。"],
    ]),
    T("Now look at these pictures. A spoon, a hat and a pair of shoes! Ask me about them!", "こんどは この えを みて。スプーンと ぼうしと くつ！ ぼくに しつもん して みて！", [
      ["What do these stories have in common?", "これらの おはなしの きょうつうてんは なに？", "Good question! Look closely at the pictures.", "いい しつもん！ えを よく みて ごらん。"],
      ["What do these stories have in common? Are the things all magic?", "これらの おはなしの きょうつうてんは なに？ ぜんぶ まほうの どうぐ なの？", "Ooh, good guess! Look closely at the pictures.", "おっ、いい よそう！ えを よく みて ごらん。"],
    ]),
    T("See? The spoon, the hat and the shoes all glow when the hero needs help. So, what do the stories have in common?", "ほらね？ スプーンも ぼうしも くつも、しゅじんこうが こまった ときに ひかるんだ。じゃあ、おはなしの きょうつうてんは なに？", [
      ["They all have a magic object.", "どれにも まほうの どうぐが でて くるね。", "That's right! A magic spoon, a magic hat and magic shoes!", "そのとおり！ まほうの スプーン、まほうの ぼうし、まほうの くつ！"],
      ["They all have a magic object, like a hat that makes you invisible!", "どれにも まほうの どうぐが でて くるね。すがたが きえる ぼうし みたいな！", "Ooh, I want that hat! You found the pattern!", "その ぼうし、ほしい！ パターンを みつけたね！"],
    ]),
  ], ["Stories from every land are full of patterns. Let's find more together!", "どの くにの おはなしにも パターンが いっぱい。もっと いっしょに さがそう！"]),

  L(1085, "haru", [
    T("Let's pretend I'm Nib. Remember Pip, the little bird? Pip's nest fell down two times, but Pip kept building. What does that story teach us?", "ぼくは ニブって ことに しよう。ちいさな とりの ピップを おぼえてる？ ピップの すは 2かい おちたけど、ピップは つくりつづけたんだ。この おはなしは なにを おしえて くれる？", [
      ["The lesson of this story is: Don't give up.", "この おはなしの おしえは「あきらめないで」だよ。", "That's right! Pip never stopped trying.", "そのとおり！ ピップは ずっと がんばりつづけたね。"],
      ["Don't give up! Pip kept trying, and the nest stayed up.", "あきらめないで！ ピップが がんばったから、さいごの すは おちなかったよ。", "Yes! Pip's last nest stayed up in the tree.", "そう！ ピップの さいごの すは きの うえに のこったね。"],
    ]),
    T("And what about the clever rabbit? What does that story teach us?", "それから かしこい ウサギは？ あの おはなしは なにを おしえて くれる？", [
      ["Brains beat strength.", "ちえは ちからに かつ。", "Yes! The rabbit was tiny, but she used her head.", "そう！ ウサギは ちいさかったけど、あたまを つかったんだ。"],
      ["Brains beat strength! The rabbit was small, but smart.", "ちえは ちからに かつ！ ウサギは ちいさいけど かしこかった。", "Exactly! She didn't need big muscles.", "そのとおり！ おおきな きんにくは いらなかったね。"],
    ]),
    T("Now let's switch! You're Nib. Quiz me about the stories!", "こんどは こうたい！ きみが ニブ。ぼくに おはなしの クイズを だして！", [
      ["What's the lesson of the rabbit story?", "ウサギの おはなしの おしえは なに？", "Brains beat strength! Am I right?", "ちえは ちからに かつ！ あってる？"],
      ["What's the lesson of Pip's story?", "ピップの おはなしの おしえは なに？", "Don't give up! Pip kept trying.", "あきらめないで！ ピップは がんばりつづけたよ。"],
    ]),
    T("Let's switch back! I'm Nib again. I have a favorite lesson, too. Ask me about it!", "また こうたい！ ぼくは また ニブ。ぼくにも すきな おしえが あるんだ。きいて みて！", [
      ["Which lesson do you like best?", "どの おしえが いちばん すき？", "My favorite is Don't give up. It helps me when things are hard.", "ぼくは「あきらめないで」が すき。たいへんな ときに たすけて くれるんだ。"],
      ["Nib, which lesson do you like best?", "ニブ、どの おしえが いちばん すき？", "Don't give up! It helps me when my map is hard to draw.", "「あきらめないで」！ ちずを かくのが むずかしい ときに たすけて くれるんだ。"],
    ]),
    T("Now it's your turn. Which one do you like best? Why?", "こんどは きみの ばん。きみは どれが いちばん すき？ どうして？", [
      ["Be kind to strangers, because anyone might need help.", "しらない ひとにも やさしく。だれだって たすけが ひつような ときが あるから。", "I see your point. Like the kind woman at the third door!", "なるほど。3つめの とびらの やさしい おんなの ひと みたいに！"],
      ["Brains beat strength, because you don't have to be big.", "ちえは ちからに かつ。おおきく なくても いいから。", "I see your point. Small heroes can win, too!", "なるほど。ちいさな ヒーローも かてるんだね！"],
      ["Don't give up, because it helps me when my homework is hard.", "あきらめないで。しゅくだいが むずかしい ときに たすけて くれるから。", "Same here! We both like that one.", "ぼくも おなじ！ ふたりとも それが すきだね。"],
    ]),
    T("Wait, look! The Storybook is sparkling! What's happening?", "まって、みて！ ものがたりの ほんが キラキラ してる！ なにが おきてるの？", [
      ["A blank page is filling with shining words!", "まっしろな ページが ひかる ことばで うまって いく！", "It's our first golden page!", "ぼくたちの 1まいめの きんの ページだ！"],
      ["Wow! It's our first golden page!", "わあ！ 1まいめの きんの ページだ！", "Yes! The first secret of stories!", "そう！ おはなしの 1つめの ひみつだ！"],
    ]),
  ], ["One golden page! Let's find the next secret of stories!", "きんの ページが 1まい！ つぎの おはなしの ひみつを さがそう！"]),

  L(1086, "riko", [
    T("Let's pretend I'm Nib. Welcome to my Story Workshop! Every drawer has a secret. Open the first drawer. What does it say?", "わたしは ニブって ことに しよう。わたしの ものがたり こうぼうへ ようこそ！ どの ひきだしにも ひみつが あるの。1つめの ひきだしを あけて。なんて かいて ある？", [
      ["It's the setting! The story takes place in a frozen kingdom.", "ぶたいだ！ おはなしは こおりの おうこくで おきるんだ。", "So cold! Everything is covered in ice.", "さむそう！ なにもかも こおりで おおわれて いるのね。"],
      ["It says setting. It's a cold, icy place!", "ぶたいって かいて ある。さむくて こおりだらけの ところ！", "Yes! A frozen kingdom. So cold!", "そう！ こおりの おうこく。さむそう！"],
    ]),
    T("Now open the second drawer. There's a picture of a boy with a lot of sheep. Who is the main character?", "つぎは 2つめの ひきだしを あけて。ひつじが たくさん いる おとこのこの えが あるわ。しゅじんこうは だれ？", [
      ["A shepherd boy named Oren.", "オレンと いう ひつじかいの おとこのこ。", "That's right! He lives with his grandmother in the snowy mountains.", "そのとおり！ ゆきの やまで おばあさんと くらして いるの。"],
      ["It's a shepherd boy named Oren. He takes care of sheep.", "オレンと いう ひつじかいの おとこのこ。ひつじの せわを して いるんだ。", "Yes! And he's very brave.", "そう！ それに とても ゆうかんなの。"],
    ]),
    T("Now the third drawer. It says problem. What's the problem in this story?", "こんどは 3つめの ひきだし。もんだいって かいて あるわ。この おはなしの もんだいは なに？", [
      ["The Sun Bird lost her golden feathers, so everything froze.", "たいようの とりが きんの はねを なくして、なにもかも こおって しまったの。", "Oh no! That's why the kingdom is frozen.", "たいへん！ だから おうこくが こおって いるのね。"],
      ["The Sun Bird lost her feathers! Now it's cold everywhere.", "たいようの とりが はねを なくしたの！ だから どこも さむいんだ。", "Right! Without her feathers, there's no warm sunshine.", "そうね！ はねが ないと あたたかい ひざしが ないの。"],
    ]),
    T("Now let's switch! You're Nib, and I'm a new writer. Ask me about the drawers!", "こんどは こうたい！ きみが ニブで、わたしが あたらしい かきて。ひきだしの ことを きいて みて！", [
      ["Who is the main character?", "しゅじんこうは だれ？", "A shepherd boy named Oren! Did I get it right?", "オレンと いう ひつじかいの おとこのこ！ あってる？"],
      ["What's the problem?", "もんだいは なに？", "The Sun Bird lost her golden feathers! Did I get it right?", "たいようの とりが きんの はねを なくしたの！ あってる？"],
    ]),
    T("Let's switch back! I'm Nib again. Setting, characters, problem. Which is the most important? Why?", "また こうたい！ わたしは また ニブ。ぶたい、とうじょうじんぶつ、もんだい。どれが いちばん たいせつ？ どうして？", [
      ["I think the problem is the most important, because without a problem, nothing happens.", "もんだいが いちばん たいせつ だと おもう。もんだいが ないと、なにも おきないから。", "Good point! No problem, no story!", "いい ところに きが ついたね！ もんだいが なければ おはなしも ないわ！"],
      ["I think the characters are the most important, because we care about the hero.", "とうじょうじんぶつが いちばん たいせつ だと おもう。しゅじんこうを おうえん したく なるから。", "I see your point! A great story needs all three.", "なるほど！ すてきな おはなしには 3つ ぜんぶ ひつようね。"],
    ]),
  ], ["Setting, characters and problem. Now you know the secret of my drawers!", "ぶたい、とうじょうじんぶつ、もんだい。これで わたしの ひきだしの ひみつが わかったね！"]),

  L(1087, "kiko", [
    T("Let's pretend I'm Nib. Listen to this sentence. The girl was scared. Can you show it, not tell it?", "わたしは ニブって ことに しよう。この ぶんを きいて。おんなのこは こわかった。いうんじゃ なくて、みせて くれる？", [
      ["Sure! Her hands were shaking.", "いいよ！ おんなのこの てが ふるえて いた。", "Wow, I can see her now!", "わあ、その こが みえるわ！"],
      ["OK! Her knees were shaking, and she held her breath.", "うん！ ひざが ふるえて、いきを とめた。", "Ooh, now I'm scared, too!", "わあ、わたしも こわく なって きた！"],
    ]),
    T("Great! How else can you show it?", "すてき！ ほかには どう やって みせられる？", [
      ["Her face turned white, and she couldn't move.", "かおが まっさおに なって、うごけなく なった。", "Ooh! That's a strong picture.", "わあ！ はっきり めに うかぶわ。"],
      ["She hid behind a tree and closed her eyes.", "きの うしろに かくれて、めを つぶった。", "Oh, poor girl! I can see her hiding.", "かわいそうに！ かくれて いるのが みえるわ。"],
    ]),
    T("Now look at this picture of Oren in the snow. Can you ask me a question about him?", "こんどは ゆきの なかの オレンの えを みて。オレンに ついて わたしに しつもん できる？", [
      ["Sure! How do we know Oren is cold?", "いいよ！ オレンが さむいって どうして わかるの？", "Good question! Look at his mouth.", "いい しつもん！ オレンの くちを みて。"],
      ["Yes! How do we know Oren is cold? He isn't saying it.", "うん！ オレンが さむいって どうして わかるの？ じぶんでは いって いないよ。", "That's right! Look at his mouth.", "そうなの！ オレンの くちを みて。"],
    ]),
    T("Click, click, click! His mouth is making that sound. So how do we know?", "カチカチカチ！ オレンの くちから その おとが して いるの。じゃあ どうして わかる？", [
      ["His teeth are chattering.", "はが ガチガチ なって いるから。", "Yes! That shows he's cold.", "そう！ それで さむいって わかるのね。"],
      ["His teeth are chattering, and he's hugging himself.", "はが ガチガチ なって いて、じぶんを だきしめて いるから。", "Perfect! I feel cold just listening.", "ばっちり！ きいて いる だけで さむく なるわ。"],
    ]),
    T("Here's the last one. She was happy. How can we make it better?", "さいごの もんだい。その こは うれしかった。どう したら もっと よく なる？", [
      ["Don't say she was happy. Show it! She jumped up and laughed.", "うれしかったって いわないで。みせて！ その こは とびあがって わらった。", "Yes! I can see her jumping!", "そう！ とびはねて いるのが みえるわ！"],
      ["She jumped up and laughed.", "その こは とびあがって わらった。", "Wonderful! Now I'm smiling, too.", "すてき！ わたしも にこにこ しちゃう。"],
      ["She danced around the room and sang!", "へやの なかを おどりまわって うたった！", "Ha ha! She's so happy!", "あはは！ とっても うれしそう！"],
    ]),
  ], ["Show, don't tell! Your sentences make pictures in my head!", "いわないで、みせよう！ きみの ぶんは あたまの なかに えが うかぶわ！"]),

  L(1088, "birimo", [
    T("Let's pretend I'm Nib. Oren didn't run away from the big snake. How can we describe him with a simile?", "ぼくは ニブって ことに しよう。オレンは おおきな ヘビから にげなかったんだ。たとえを つかって オレンを どう あらわせる？", [
      ["He was as brave as a lion.", "オレンは ライオンの ように ゆうかん だった。", "I love it! A lion is strong and brave.", "いいね！ ライオンは つよくて ゆうかん だもんね。"],
      ["He was as brave as a snow leopard!", "オレンは ユキヒョウの ように ゆうかん だった！", "A snow leopard! That fits the snowy mountains!", "ユキヒョウ！ ゆきの やまに ぴったり だね！"],
    ]),
    T("Why that animal?", "どうして その どうぶつ なの？", [
      ["Because it's strong, and Oren was strong inside.", "つよいから。オレンも こころが つよかったから。", "Nice! Strong on the inside, too.", "いいね！ こころの なかも つよいんだね。"],
      ["Because it's not afraid of anything, just like Oren.", "なにも こわがらないから。オレンと おなじ。", "That's a great reason!", "すてきな りゆう だね！"],
    ]),
    T("Now the Sun Bird gets her feathers back. Whoosh! She flies across the sky. How can we describe that?", "こんどは たいようの とりが はねを とりもどすよ。ビューン！ そらを とんで いく。どう あらわせる？", [
      ["The Sun Bird flew like a shooting star.", "たいようの とりは ながれぼしの ように とんだ。", "Beautiful! I can see her shining tail.", "きれい！ ひかる しっぽが みえるよ。"],
      ["She flew like a golden arrow!", "きんの やの ように とんだ！", "So fast! What a great simile.", "はやい！ すてきな たとえ だね。"],
    ]),
    T("Next, the dark cave. It's cold and shiny inside. Ask me a question!", "つぎは くらい どうくつ。なかは つめたくて ピカピカ。しつもん して みて！", [
      ["What can we compare the cave to?", "どうくつは なにに たとえられる？", "Let's think together! Touch the walls.", "いっしょに かんがえよう！ かべを さわって みて。"],
      ["What can we compare the cave to? A fridge?", "どうくつは なにに たとえられる？ れいぞうこ？", "Ha ha! Maybe! Touch the walls.", "あはは！ そうかも！ かべを さわって みて。"],
    ]),
    T("The walls were cold, smooth and shiny. What did they look like?", "かべは つめたくて、つるつるで、ピカピカ だった。なにに みえた？", [
      ["The walls looked like glass.", "かべは ガラスの ように みえた。", "Yes! Cold, shiny glass!", "そう！ つめたくて ピカピカの ガラス！"],
      ["The walls looked like a big mirror.", "かべは おおきな かがみの ように みえた。", "Ooh! I can see myself in the walls!", "わあ！ かべに じぶんが うつって みえるよ！"],
    ]),
  ], ["Similes make stories shine! Let's use them in our own stories!", "たとえを つかうと おはなしが かがやくね！ じぶんの おはなしでも つかおう！"]),

  L(1089, "haru", [
    T("Let's pretend I'm Nib. This is the Creaking Corridor. Quiet! Listen! Creak, creak!", "ぼくは ニブって ことに しよう。ここは きしむ ろうか だよ。しずかに！ きいて！ ギシッ、ギシッ！", [
      ["What's that sound?", "あの おとは なに？", "Don't worry! It's just the old floor.", "しんぱい ないよ！ ふるい ゆかが きしむ おと だよ。"],
      ["I'm scared! What's that sound?", "こわい！ あの おとは なに？", "Ha ha! Don't worry. It's only the old floor.", "あはは！ だいじょうぶ。ふるい ゆか なだけ だよ。"],
    ]),
    T("Look, there's an old door at the end. Let's start a scene with a sound word!", "みて、つきあたりに ふるい とびらが あるよ。おとの ことばで ばめんを はじめよう！", [
      ["Creak! The old door slowly opened.", "ギィー！ ふるい とびらが ゆっくり ひらいた。", "Ooh, spooky! I'm shivering!", "わあ、こわい！ ぞくぞく するよ！"],
      ["Creak! The old door slowly opened, and a cold wind came out.", "ギィー！ ふるい とびらが ゆっくり ひらいて、つめたい かぜが ふいて きた。", "Ooh! What a spooky start!", "うわあ！ こわい はじまりだね！"],
    ]),
    T("And then what happened?", "それから どう なったの？", [
      ["A sleepy cat came out and yawned!", "ねむそうな ねこが でて きて、あくびを した！", "Phew! Just a cat! Ha ha!", "ふう！ ねこ だったんだ！ あはは！"],
      ["A tiny mouse ran out with a lantern!", "ちいさな ネズミが ランタンを もって はしって きた！", "A mouse like me? Ha ha!", "ぼく みたいな ネズミ？ あはは！"],
    ]),
    T("Now let's switch! You're Nib, and I'm a scared traveler. Creak, creak! Oh no! What's that sound?", "こんどは こうたい！ きみが ニブで、ぼくが こわがりの りょこうしゃ。ギシッ、ギシッ！ ひゃっ！ あの おとは なに？", [
      ["It's the floor creaking under our feet.", "わたしたちの あしの したで ゆかが きしんで いる おと だよ。", "Phew! Thanks, Nib. I feel better now.", "ふう！ ありがとう、ニブ。あんしん したよ。"],
      ["Don't worry! It's the floor creaking under our feet.", "しんぱい ないよ！ わたしたちの あしの したで ゆかが きしんで いる おと だよ。", "Oh, just the floor! Thank you, Nib.", "なんだ、ゆか だったのか！ ありがとう、ニブ。"],
    ]),
    T("Let's switch back! I'm Nib again. Now let's write a new scene. The ice on the river breaks, and the fish jump. Something is missing!", "また こうたい！ ぼくは また ニブ。こんどは あたらしい ばめんを かこう。かわの こおりが われて、さかなが はねる。なにか たりないね！", [
      ["Let's add a sound word here. How about Splash?", "ここに おとの ことばを たそう。バシャン！は どう？", "Splash! Perfect! I can hear the fish.", "バシャン！ ぴったり！ さかなの おとが きこえるよ。"],
      ["Let's add a sound word here. How about Crash?", "ここに おとの ことばを たそう。ガシャン！は どう？", "Crash! Now I can hear the ice breaking!", "ガシャン！ こおりが われる おとが きこえるよ！"],
    ]),
  ], ["Creak, crash, splash! Sound words make every scene come alive!", "ギィー、ガシャン、バシャン！ おとの ことばで ばめんが いきいき するね！"]),

  L(1090, "riko", [
    T("Let's pretend I'm Nib. Welcome to the Story Lab! Would you like to read first?", "わたしは ニブって ことに しよう。ストーリー・ラボへ ようこそ！ さいしょに よんで みる？", [
      ["Sure. The forest was so quiet that she could hear her heartbeat.", "うん。もりは とても しずかで、じぶんの しんぞうの おとが きこえる ほど だった。", "Wow! I can almost hear it, too.", "わあ！ わたしにも きこえそう。"],
      ["Yes! The forest was so quiet that she could hear her heartbeat. Thump, thump!", "うん！ もりは とても しずかで、じぶんの しんぞうの おとが きこえる ほど だった。ドキン、ドキン！", "Ooh, I got goosebumps!", "わあ、とりはだが たった！"],
    ]),
    T("What a great sentence! What did you use in your paragraph?", "すてきな ぶん！ きみの ぶんしょうでは なにを つかったの？", [
      ["I used a simile and a sound word.", "たとえと おとの ことばを つかったよ。", "Smart! Those make a paragraph come alive.", "かしこい！ それで ぶんしょうが いきいき するのね。"],
      ["I used a simile and a sound word. Wait for the sound word!", "たとえと おとの ことばを つかったよ。おとの ことばを まってて！", "Ooh, I'm waiting for it!", "わあ、たのしみに まってる！"],
    ]),
    T("Now it's my turn to read. The ice was as cold as a ghost's hand. Crack! The river froze. How was it?", "こんどは わたしが よむ ばん。こおりは おばけの ての ように つめたかった。ピキッ！ かわが こおった。どう だった？", [
      ["Your paragraph made me shiver!", "きみの ぶんしょうで ぞくっと したよ！", "Yay! That's what I was hoping for.", "やった！ それを ねらって いたの。"],
      ["I loved the crack! What did you use in your paragraph?", "ピキッ！が よかった！ ぶんしょうで なにを つかったの？", "I used a simile and a sound word, just like you!", "わたしも きみと おなじ、たとえと おとの ことばを つかったの！"],
    ]),
    T("Can you read me the rest of your paragraph?", "きみの ぶんしょうの つづきを よんで くれる？", [
      ["Sure! The snow fell like feathers. Crunch, crunch! She walked all alone.", "いいよ！ ゆきが はねの ように ふって きた。ザク、ザク！ その こは ひとりで あるいた。", "Ooh, I can hear her footsteps!", "わあ、あしおとが きこえる！"],
      ["OK! The wind howled like a wolf. Whoosh! The trees shook.", "うん！ かぜが オオカミの ように ほえた。ビューッ！ きが ゆれた。", "Ooh, the wind sounds so strong!", "わあ、かぜが すごく つよそう！"],
    ]),
    T("So cold! Your paragraph gave me goosebumps!", "さむい！ きみの ぶんしょうで とりはだが たったわ！", [
      ["Thank you! I wanted it to feel cold.", "ありがとう！ さむい かんじに したかったの。", "It worked! I need a blanket now!", "だいせいこう！ もうふが ほしく なったわ！"],
      ["Thank you! I wanted it to feel cold and lonely.", "ありがとう！ さむくて さびしい かんじに したかったの。", "It really does! What a strong paragraph.", "ほんとうに そう かんじる！ すごい ぶんしょうね。"],
    ]),
    T("Wait, look! The Storybook is glowing! What do you see?", "まって、みて！ ものがたりの ほんが ひかってる！ なにが みえる？", [
      ["A blank page is filling with shining words!", "まっしろな ページが ひかる ことばで うまって いく！", "It's our second golden page!", "2まいめの きんの ページよ！"],
      ["Wow! It's our second golden page!", "わあ！ 2まいめの きんの ページだ！", "Yes! Two golden pages now!", "そう！ これで きんの ページが 2まい！"],
    ]),
  ], ["Two golden pages! You're a real writer!", "きんの ページが 2まい！ きみは ほんものの さっか だね！"]),

  L(1091, "kiko", [
    T("Let's pretend I'm Saffron, the old golden dragon. Welcome, little travelers! If you were a dragon, where would you fly?", "わたしは としを とった きんいろの りゅう、サフランって ことに しよう。ようこそ、ちいさな りょこうしゃたち！ もし きみが りゅう だったら、どこへ とんで いく？", [
      ["If I were a dragon, I would fly over the ocean.", "もし わたしが りゅう だったら、うみの うえを とぶよ。", "The ocean! How wonderful!", "うみ！ すてきね！"],
      ["To the highest mountain! The view up there would be amazing!", "いちばん たかい やまへ！ そこからの ながめは すごいと おもう！", "The highest mountain! What a view!", "いちばん たかい やま！ すごい ながめね！"],
      ["If I were a dragon, I would fly over 〇〇.", "もし わたしが りゅう だったら、〇〇 の うえを とぶよ。", "What a great place to fly!", "とぶのに すてきな ところね！"],
    ]),
    T("Why there, little one?", "どうして そこ なの、ちいさな りょこうしゃさん？", [
      ["Because I want to see the whole world from the sky.", "そらから せかいじゅうを みて みたいから。", "Ah, the world looks so different from up high.", "ああ、たかい ところから みる せかいは まるで ちがうのよ。"],
      ["Because then I could tell you what I saw.", "そう したら、みた ものを あなたに おはなし できるから。", "Oh, how kind! My old wings can't fly far now.", "まあ、なんて やさしいの！ わたしの ふるい つばさでは もう とおくへ とべないの。"],
    ]),
    T("Now let's switch! You're Saffron, and I'm a little traveler. Ask me the dragon question!", "こんどは こうたい！ きみが サフランで、わたしが ちいさな りょこうしゃ。りゅうの しつもんを して みて！", [
      ["If you were a dragon, where would you fly?", "もし あなたが りゅう だったら、どこへ とんで いく？", "I would fly to the top of a volcano. It's warm there!", "かざんの てっぺんへ とんで いくわ。あたたかいから！"],
      ["Welcome, little traveler! If you were a dragon, where would you fly?", "ようこそ、ちいさな りょこうしゃさん！ もし あなたが りゅう だったら、どこへ とんで いく？", "I would fly over the clouds and sleep on them!", "くもの うえを とんで、くもの うえで ねるわ！"],
    ]),
    T("Let's switch back! I'm Saffron again. Here's a riddle for you. I have many pages, and I am full of stories. What am I?", "また こうたい！ わたしは また サフラン。なぞなぞを だすわね。ページが たくさん あって、おはなしで いっぱい。わたしは なあに？", [
      ["Hmm, let me think. Is it a book?", "うーん、かんがえさせて。ほん かな？", "Yes! You're so clever!", "せいかい！ かしこいわね！"],
      ["Is it a notebook?", "ノート かな？", "Very close! It's a book!", "おしい！ こたえは ほんよ！"],
    ]),
    T("Now it's your turn. Do you have a riddle for me?", "こんどは きみの ばん。わたしに なぞなぞは ある？", [
      ["Yes! Here's a riddle for you. I have a face and two hands, but no arms. What am I?", "うん！ なぞなぞを だすね。かおと 2ほんの はりが あるけど、うでは ない。わたしは なあに？", "Let me think. A clock! Am I right?", "かんがえさせて。とけい！ あってる？"],
      ["Yes! Here's a riddle for you. I'm full of holes, but I can hold water. What am I?", "うん！ なぞなぞを だすね。あなだらけ なのに、みずを ためられる。わたしは なあに？", "A sponge! Ha ha, I love it!", "スポンジ！ あはは、おもしろいわ！"],
    ]),
  ], ["What fun! Come back and tell me more riddles, little travelers!", "たのしかったわ！ また なぞなぞを もって きてね、ちいさな りょこうしゃたち！"]),

  L(1092, "birimo", [
    T("Let's pretend I'm the Well of Wishes. Splash! Hello, traveler! What do you wish you could do?", "ぼくは ねがいの いどって ことに しよう。パシャッ！ こんにちは、りょこうしゃさん！ きみは なにが できたら いいと おもう？", [
      ["I wish I could talk to animals.", "どうぶつと はなせたら いいのに。", "Talk to animals? What a lovely wish!", "どうぶつと はなす？ すてきな ねがいだね！"],
      ["I wish I could talk to animals, like dogs and cats!", "いぬや ねこみたいな どうぶつと はなせたら いいのに！", "Dogs and cats! I'd love to hear them talk!", "いぬや ねこ！ どんな おはなしを するのか ききたいな！"],
    ]),
    T("Why do you wish that?", "どうして そう ねがうの？", [
      ["Because animals can't tell us when they're hurt.", "どうぶつは けがを しても わたしたちに いえないから。", "Oh, I see. You want to help them.", "そうか。たすけて あげたいんだね。"],
      ["Because I want to know what my pets are thinking.", "ペットが なにを かんがえて いるか しりたいから。", "Ha ha! Maybe they're thinking about snacks!", "あはは！ おやつの ことを かんがえて いるかもね！"],
    ]),
    T("Splash! That's a kind wish!", "パシャッ！ やさしい ねがいだね！", [
      ["Thanks. It could help a lot of animals.", "ありがとう。たくさんの どうぶつを たすけられるかも。", "Yes, it could! Look, the water is sparkling!", "きっと たすけられるよ！ みて、みずが キラキラ してる！"],
      ["Thanks. It could help a lot of animals. I hope it comes true!", "ありがとう。たくさんの どうぶつを たすけられるかも。かなうと いいな！", "I hope so, too! Look, the water is sparkling!", "ぼくも そう ねがってるよ！ みて、みずが キラキラ してる！"],
    ]),
    T("I'm a well, but I have wishes, too. Ask me about mine!", "ぼくは いど だけど、ぼくにも ねがいが あるんだ。きいて みて！", [
      ["What do you wish you could do?", "あなたは なにが できたら いいと おもう？", "I wish I could walk! Then I could visit the whole labyrinth.", "あるけたら いいのに！ そう したら めいきゅうを ぜんぶ まわれるのに。"],
      ["I wish I could fly like a bird! What do you wish you could do?", "わたしは とりの ように とべたら いいのに！ あなたは なにが できたら いいと おもう？", "Fly like a bird? Me too! But wells can't fly. Ha ha!", "とりの ように とぶ？ ぼくも！ でも いどは とべないや。あはは！"],
    ]),
    T("Now let's switch! You're the Well, and I'm a traveler. Hello, Well! I wish I could help sick animals!", "こんどは こうたい！ きみが いどで、ぼくが りょこうしゃ。こんにちは、いどさん！ びょうきの どうぶつを たすけられたら いいのに！", [
      ["That's a kind wish!", "やさしい ねがいだね！", "Thanks! I want to be an animal doctor someday.", "ありがとう！ いつか じゅういさんに なりたいんだ。"],
      ["That's a kind wish! I hope it comes true.", "やさしい ねがいだね！ かなうと いいね。", "Thank you, Well! I'll work hard.", "ありがとう、いどさん！ がんばるね。"],
    ]),
  ], ["Let's switch back! I'm the Well again. Splash! I hope all your kind wishes come true!", "また こうたい！ ぼくは また いど。パシャッ！ きみの やさしい ねがいが ぜんぶ かないますように！"]),

  L(1093, "haru", [
    T("Let's pretend I'm Nib. Let's play my game, What Would You Do? Here's my card. What would you do if you found a magic key?", "ぼくは ニブって ことに しよう。ぼくの ゲーム「きみなら どうする？」で あそぼう。これが ぼくの カード。もし まほうの かぎを みつけたら、どう する？", [
      ["If I found a magic key, I would open the door to a secret garden.", "もし まほうの かぎを みつけたら、ひみつの にわへの とびらを あけるよ。", "A secret garden! Ooh!", "ひみつの にわ！ わあ！"],
      ["If I found a magic key, I would open an old treasure box.", "もし まほうの かぎを みつけたら、ふるい たからばこを あけるよ。", "A treasure box! What's inside?", "たからばこ！ なにが はいってるのかな？"],
      ["If I found a magic key, I would open 〇〇.", "もし まほうの かぎを みつけたら、〇〇 を あけるよ。", "Ooh, that sounds exciting!", "わあ、わくわく するね！"],
    ]),
    T("Why would you do that?", "どうして そう するの？", [
      ["Because I've always wanted to see one.", "ずっと みて みたかったから。", "Me too! I'd love to see one.", "ぼくも！ みて みたいな。"],
      ["Because I want to find something amazing inside.", "なかで すごい ものを みつけたいから。", "Ooh, I want to see it, too!", "わあ、ぼくも みたい！"],
    ]),
    T("Here's another card. What would you do if you had an invisible cape?", "べつの カードだよ。もし すがたが きえる マントを もって いたら、どう する？", [
      ["I would help people quietly, and nobody would know it was me.", "こっそり ひとを たすけるよ。だれにも わたしだって わからないの。", "You'd be like a secret hero!", "ひみつの ヒーロー みたいだね！"],
      ["I would sneak into the kitchen and taste the cake!", "こっそり だいどころに いって、ケーキを あじみ する！", "Ha ha! But remember, a good hero uses it kindly!", "あはは！ でも いい ヒーローは やさしく つかうんだよ！"],
    ]),
    T("Now it's your turn to read a card. Ask me!", "こんどは きみが カードを よむ ばん。ぼくに きいて！", [
      ["What would you do if you found a magic key?", "もし まほうの かぎを みつけたら、どう する？", "If I found a magic key, I would open the biggest library in the world!", "もし まほうの かぎを みつけたら、せかいで いちばん おおきな としょかんを あけるよ！"],
      ["What would you do if you could fly?", "もし そらを とべたら、どう する？", "I would fly over this maze and draw a map!", "この めいろの うえを とんで、ちずを かくよ！"],
    ]),
    T("Now ask me why!", "こんどは「どうして？」って きいて！", [
      ["Why would you do that?", "どうして そう するの？", "Because I want to share it with everyone!", "みんなと わけあいたい からだよ！"],
      ["Why? Tell me more!", "どうして？ もっと おしえて！", "Because it would make everyone happy!", "みんなが よろこぶ からだよ！"],
    ]),
  ], ["That was fun! You give great answers and great reasons!", "たのしかった！ こたえも りゆうも すてき だったよ！"]),

  L(1094, "riko", [
    T("Let's pretend I'm Pell. I grew up in a little mountain village. Tell my story like a storyteller!", "わたしは ペルって ことに しよう。わたしは ちいさな やまの むらで そだったの。わたしの おはなしを かたりべ みたいに かたって！", [
      ["She had never seen the sea before.", "その こは それまで うみを みた ことが なかった。", "That's right. I only heard about it from Grandma.", "そうなの。おばあちゃんから きいた だけ だったの。"],
      ["Once there was a girl in a mountain village. She had never seen the sea before.", "むかし、やまの むらに おんなのこが いました。その こは それまで うみを みた ことが なかった。", "What a beautiful start! You sound like a real storyteller.", "すてきな はじまり！ ほんものの かたりべ みたい。"],
    ]),
    T("Grandma gave me a seashell. She said it sings the song of the sea. What happened next?", "おばあちゃんが わたしに かいがらを くれたの。うみの うたを うたうって いったわ。それから どう なった？", [
      ["She rode in a wagon to the sea. Before that day, she had never heard real waves.", "その こは にぐるまで うみへ いった。その ひ までは、ほんものの なみの おとを きいた ことが なかった。", "Yes! The waves were so loud!", "そう！ なみの おとが とても おおきかったの！"],
      ["She rode in a wagon all the way to the sea!", "その こは にぐるまに のって、うみまで ずっと いった！", "Yes! It was a long, bumpy ride.", "そう！ ながくて ガタガタの みちだったわ。"],
    ]),
    T("Now let's switch! You're the storyteller, and I'm a traveler. I just heard Pell's story. Ask me about it!", "こんどは こうたい！ きみが かたりべで、わたしが りょこうしゃ。いま ペルの おはなしを きいた ところ。しつもん して！", [
      ["How did Pell feel?", "ペルは どんな きもち だった？", "Well, I think she felt nervous. The sea is so big!", "うーん、どきどき して いたと おもう。うみは とても おおきいもの！"],
      ["How did Pell feel when she saw the sea?", "ペルは うみを みた とき、どんな きもち だった？", "I think she felt a little scared!", "ちょっと こわかったと おもうわ！"],
    ]),
    T("What do you think? How did she feel?", "きみは どう おもう？ ペルは どんな きもち だった？", [
      ["I think she felt excited because everything was new.", "ぜんぶ はじめて だったから、わくわく したと おもう。", "Oh, I see your point! Everything was new to her.", "なるほど！ ぜんぶ はじめて だったものね。"],
      ["I think she felt brave because she held up the shell right away.", "すぐに かいがらを かかげたから、ゆうきが あったと おもう。", "Good point! That was a brave thing to do.", "いい ところに きが ついたね！ ゆうきの いる ことだわ。"],
    ]),
    T("Let's switch back! I'm Pell again. Grandma, look! My shell sang the same song as the sea! Why do you think it sang the same song?", "また こうたい！ わたしは また ペル。おばあちゃん、みて！ かいがらが うみと おなじ うたを うたったの！ どうして おなじ うたを うたったと おもう？", [
      ["Because your grandmother's stories were true.", "あなたの おばあちゃんの おはなしが ほんとう だったから。", "Yes! They were true all along.", "そう！ ずっと ほんとう だったのね。"],
      ["I think it's because the shell came from the sea.", "かいがらが うみから きたから だと おもう。", "That's right! It remembered its home.", "そのとおり！ かいがらは ふるさとを おぼえて いたのね。"],
    ]),
  ], ["Thank you for telling my story so well!", "わたしの おはなしを じょうずに かたって くれて ありがとう！"]),

  L(1095, "kiko", [
    T("Let's pretend I'm Saffron. Welcome back, little travelers! If you had three wishes, what would you ask for?", "わたしは サフランって ことに しよう。おかえり、ちいさな りょこうしゃたち！ もし ねがいが 3つ かなうと したら、なにを ねがう？", [
      ["If I had three wishes, I would ask for a flying bike, a library in my room and a sunny day for everyone.", "もし ねがいが 3つ かなうなら、そらとぶ じてんしゃと、じぶんの へやの としょかんと、みんなの ための はれの ひを ねがうよ。", "What wonderful wishes!", "なんて すてきな ねがいなの！"],
      ["If I had three wishes, I would ask for a puppy, a big cake and a rainbow every day.", "もし ねがいが 3つ かなうなら、こいぬと、おおきな ケーキと、まいにちの にじを ねがうよ。", "A puppy, a cake and a rainbow! How fun!", "こいぬに ケーキに にじ！ たのしそう！"],
      ["If I had three wishes, I would ask for 〇〇.", "もし ねがいが 3つ かなうなら、〇〇 を ねがうよ。", "Lovely wishes, little one!", "すてきな ねがいね！"],
    ]),
    T("Now let's switch! You're Saffron, and I'm a traveler. Here's my wish list. A flying bike, a library in my room and a sunny day for everyone!", "こんどは こうたい！ きみが サフランで、わたしが りょこうしゃ。これが わたしの ねがいの リスト。そらとぶ じてんしゃ、じぶんの へやの としょかん、そして みんなの ための はれの ひ！", [
      ["Which wish helps other people?", "どの ねがいが ほかの ひとを たすけるの？", "Good question! Let me look at my list again.", "いい しつもんね！ もう いちど リストを みて みるわ。"],
      ["What a list! Which wish helps other people?", "すごい リスト！ どの ねがいが ほかの ひとを たすけるの？", "Ooh, good question! Let me look at my list again.", "わあ、いい しつもん！ もう いちど リストを みて みるわ。"],
    ]),
    T("Well, I'm not sure. Can you guess which one?", "うーん、わからないわ。どれか あてられる？", [
      ["Sure! The sunny day, because everyone can play outside.", "うん！ はれの ひ。みんなが そとで あそべるから。", "That's right! Nobody's picnic gets rained on!", "そのとおり！ だれの ピクニックも あめに ふられないわね！"],
      ["Yes! The sunny day, because nobody gets wet at a picnic.", "うん！ はれの ひ。ピクニックで だれも ぬれないから。", "Yes! Everyone can have fun outside!", "そう！ みんな そとで たのしめるわね！"],
    ]),
    T("Oh, wait! I want to change my last wish. New wings for you, Saffron! Then you can fly to the ocean again!", "あっ、まって！ さいごの ねがいを かえるわ。サフランに あたらしい つばさを！ そう したら また うみへ とんで いけるわ！", [
      ["That's a great wish! I'd wish for that, too.", "すてきな ねがいね！ わたしも それを ねがうわ。", "Then let's wish for it together!", "じゃあ いっしょに ねがいましょう！"],
      ["Oh, thank you! That's a great wish! I'd wish for that, too.", "まあ、ありがとう！ すてきな ねがいね！ わたしも それを ねがうわ。", "You're welcome! I want you to see the ocean again.", "どういたしまして！ また うみを みて ほしいの。"],
    ]),
    T("Let's switch back! I'm Saffron again. Wishes that help others are special. Who would you like to help with a wish? Why?", "また こうたい！ わたしは また サフラン。ほかの ひとを たすける ねがいは とくべつよ。ねがいで だれを たすけたい？ どうして？", [
      ["I'd like to help my friends, because they always help me.", "ともだちを たすけたい。いつも わたしを たすけて くれるから。", "What a warm heart you have!", "なんて あたたかい こころなの！"],
      ["I'd like to help you, because you can't fly far now.", "あなたを たすけたい。いまは とおくへ とべないから。", "Oh, little one. You make my old heart so happy.", "まあ、ちいさな りょこうしゃさん。わたしの ふるい こころが とても うれしく なるわ。"],
    ]),
    T("Look! The Storybook is glowing! It's the third golden page. What does it say?", "みて！ ものがたりの ほんが ひかってる！ 3まいめの きんの ページよ。なんて かいて ある？", [
      ["It says, “A wish is strongest when it is shared.”", "「ねがいは わけあうと いちばん つよく なる」って かいて ある。", "Yes! The third secret of stories!", "そう！ おはなしの 3つめの ひみつよ！"],
      ["The third secret of stories! A wish is strongest when it is shared.", "おはなしの 3つめの ひみつ！ ねがいは わけあうと いちばん つよく なる。", "How true! Thank you for sharing your wishes.", "ほんとうね！ ねがいを わけて くれて ありがとう。"],
    ]),
  ], ["Thank you for your kind wishes, little travelers. My heart feels warm!", "やさしい ねがいを ありがとう、ちいさな りょこうしゃたち。こころが ぽかぽか するわ！"]),

  L(1096, "birimo", [
    T("Let's pretend I'm Nib. Welcome back to my Story Workshop! Let's plan your own story. Who's your hero?", "ぼくは ニブって ことに しよう。ぼくの ものがたり こうぼうへ おかえり！ きみの おはなしの けいかくを たてよう。しゅじんこうは だれ？", [
      ["My hero is a girl who can talk to the wind.", "わたしの しゅじんこうは かぜと はなせる おんなのこ。", "Ooh, I love that!", "わあ、すてき！"],
      ["My hero is a girl who can talk to the wind. Her name is Aria.", "わたしの しゅじんこうは かぜと はなせる おんなのこ。なまえは アリア。", "Aria! What a beautiful name.", "アリア！ きれいな なまえ だね。"],
    ]),
    T("Where does your story take place?", "きみの おはなしの ぶたいは どこ？", [
      ["It takes place in a village above the clouds.", "くもの うえの むらが ぶたい だよ。", "Above the clouds! How magical!", "くもの うえ！ まほう みたい！"],
      ["It takes place in a village above the clouds. The houses are soft and white.", "くもの うえの むらが ぶたい だよ。いえは ふわふわで まっしろ なの。", "Soft, white houses! I want to live there!", "ふわふわで まっしろな いえ！ すんで みたいな！"],
    ]),
    T("Every story needs a problem. What's her problem?", "どの おはなしにも もんだいが ひつようだよ。その こには どんな もんだいが あるの？", [
      ["A strange wind carries her far away from home.", "ふしぎな かぜが その こを いえから とおくへ はこんで しまうの。", "Oh no! She must be scared.", "たいへん！ きっと こわいだろうね。"],
      ["A strange wind carries her far away from home, and she gets lost.", "ふしぎな かぜが その こを いえから とおくへ はこんで、まいごに なって しまうの。", "Oh no! How will she get home?", "たいへん！ どう やって かえるんだろう？"],
    ]),
    T("Why does a story need a problem?", "どうして おはなしには もんだいが ひつよう なの？", [
      ["Because without a problem, the story is boring.", "もんだいが ないと、おはなしが つまらないから。", "I agree! Problems make stories exciting.", "そうだね！ もんだいが あると おはなしが わくわく するよ。"],
      ["I think a story needs a big problem, or nothing happens.", "おはなしには おおきな もんだいが いると おもう。じゃないと なにも おきないから。", "That's true! Nothing happens without a problem.", "そのとおり！ もんだいが ないと なにも おきないね。"],
    ]),
    T("Now let's switch! You're Nib, and I'm a writer. My hero is a girl who can talk to fish! Ask me about my story!", "こんどは こうたい！ きみが ニブで、ぼくが かきて。ぼくの しゅじんこうは さかなと はなせる おんなのこ！ ぼくの おはなしに ついて きいて！", [
      ["Where does your story take place?", "あなたの おはなしの ぶたいは どこ？", "It takes place in a castle under the sea!", "うみの そこの おしろが ぶたい だよ！"],
      ["What's her problem?", "その こには どんな もんだいが あるの？", "She sneezes bubbles all over the king! Ha ha!", "おうさまに あわを くしゃみで かけちゃうんだ！ あはは！"],
    ]),
  ], ["Let's switch back! I'm Nib again. What a great story map! I can't wait to read your story!", "また こうたい！ ぼくは また ニブ。すてきな けいかくずだね！ きみの おはなしを よむのが たのしみ！"]),

  L(1097, "haru", [
    T("Let's pretend I'm Nib. I have two first lines for your story about Aria. Can you read the second card?", "ぼくは ニブって ことに しよう。きみの アリアの おはなしの かきだしが 2つ あるよ。2まいめの カードを よんで くれる？", [
      ["Sure! On the coldest night of the year, a strange wind knocked on her window.", "いいよ！ いちねんで いちばん さむい よる、ふしぎな かぜが その この まどを ノック した。", "Ooh, I got goosebumps!", "わあ、とりはだが たったよ！"],
      ["OK! On the coldest night of the year, a strange wind knocked on her window. Knock, knock!", "うん！ いちねんで いちばん さむい よる、ふしぎな かぜが その この まどを ノック した。コン、コン！", "Knock, knock! Who's there? I want to know!", "コン、コン！ だれ？ しりたい！"],
    ]),
    T("The first card says, “Once there was a girl named Aria. She was nice.” Which beginning is better? Why?", "1まいめの カードは「むかし、アリアと いう おんなのこが いました。やさしい こ でした。」どっちの かきだしが いい？ どうして？", [
      ["The second one, because it makes me want to read more.", "2まいめ。もっと よみたく なるから。", "Me too! The first one is a little boring.", "ぼくも！ 1まいめは ちょっと たいくつ だね。"],
      ["The second one, because something happens right away.", "2まいめ。すぐに なにかが おきるから。", "Yes! In the first one, nothing happens.", "そう！ 1まいめは なにも おきないね。"],
    ]),
    T("So why does the second card grab the reader?", "じゃあ、どうして 2まいめの カードは よむ ひとを ひきこむの？", [
      ["Because we want to know who's knocking!", "だれが ノック して いるか しりたく なるから！", "Yes! I want to know, too!", "そう！ ぼくも しりたい！"],
      ["Because it's cold and spooky, and something is happening!", "さむくて ちょっと こわくて、なにかが おきて いるから！", "Right! I can feel the cold night.", "そうだね！ さむい よるが かんじられるよ。"],
    ]),
    T("Now let's switch! You're Nib, and I'm the reader. Show me the two cards!", "こんどは こうたい！ きみが ニブで、ぼくが よむ ひと。2まいの カードを みせて！", [
      ["Which beginning is better?", "どっちの かきだしが いい？", "The second one! I want to know who's knocking!", "2まいめ！ だれが ノック して いるか しりたい！"],
      ["Here you are! Which beginning is better?", "はい、どうぞ！ どっちの かきだしが いい？", "Thanks! The second one is way more exciting!", "ありがとう！ 2まいめの ほうが ずっと わくわく するよ！"],
    ]),
    T("Now help me with my own story. My first line is, “There was a boy. He was tall.” Can you give me some advice?", "こんどは ぼくの おはなしを てつだって。ぼくの かきだしは「おとこのこが いました。せが たかかったです。」なにか アドバイス できる？", [
      ["Sure! Try starting with a sound or a surprise!", "いいよ！ おとか びっくりで はじめて みて！", "A surprise? OK! The ground began to shake!", "びっくり？ よし！ じめんが ゆれはじめた！"],
      ["Sure! It's OK, but nothing happens. Try starting with a sound or a surprise!", "いいよ！ わるく ないけど、なにも おきないね。おとか びっくりで はじめて みて！", "A sound? Boom! The mountain opened one sleepy eye!", "おと？ ドーン！ やまが ねむそうな めを ひとつ あけた！"],
    ]),
  ], ["Great first lines make great stories. Readers will follow you anywhere!", "いい かきだしが いい おはなしを つくるね。よむ ひとは どこまでも ついて くるよ！"]),

  L(1098, "riko", [
    T("Let's pretend I'm Nib. Let's make the turning point of your story. Aria is lost and all alone. Then something changes! Start with Just then!", "わたしは ニブって ことに しよう。きみの おはなしの やまばを つくろう。アリアは まいごで ひとりぼっち。そこで なにかが かわるの！「ちょうど そのとき」で はじめて！", [
      ["Just then, she heard a voice behind her.", "ちょうど そのとき、うしろから こえが きこえた。", "Whoa! I got goosebumps!", "わあ！ とりはだが たったわ！"],
      ["Just then, she heard a voice behind her. Someone said, “Hello!”", "ちょうど そのとき、うしろから こえが きこえた。だれかが「こんにちは！」と いった。", "Whoa! Someone is there!", "わあ！ だれか いるのね！"],
    ]),
    T("Whose voice was it?", "だれの こえ だったの？", [
      ["It was the youngest wind. It wanted a friend.", "いちばん わかい かぜ だった。ともだちが ほしかったの。", "That's a great twist!", "すごい てんかい！"],
      ["It was a tiny breeze. It carried her away because it was lonely.", "ちいさな そよかぜ だった。さびしかったから、その こを はこんだの。", "Oh! So it wasn't a bad wind.", "まあ！ わるい かぜ じゃ なかったのね。"],
    ]),
    T("So, what changes at the turning point of your story?", "じゃあ、きみの おはなしの やまばで なにが かわるの？", [
      ["Aria finds out who carried her away.", "アリアは だれが じぶんを はこんだのか しるの。", "Yes! Now she knows the truth.", "そう！ ほんとうの ことが わかったのね。"],
      ["Aria finds out who carried her away, and she isn't scared anymore.", "アリアは だれが じぶんを はこんだのか しって、もう こわく なくなるの。", "Yes! The story changes from scary to sweet.", "そう！ こわい おはなしから やさしい おはなしに かわるのね。"],
    ]),
    T("Now let's switch! You're Nib, and I'm a storyteller. My dragon sneezes glitter all over the castle. And the king, oh, I'll stop right here!", "こんどは こうたい！ きみが ニブで、わたしが かたりて。わたしの ドラゴンが おしろじゅうに キラキラを くしゃみで まきちらすの。そして おうさまは、あ、ここで とめて おくわ！", [
      ["Wait, what happened next?", "まって、それから どう なったの？", "Ha ha! I'm not telling yet!", "あはは！ まだ ないしょ！"],
      ["What changes at the turning point?", "やまばで なにが かわるの？", "The grumpy king starts to love glitter!", "きげんの わるい おうさまが キラキラを すきに なるの！"],
    ]),
    T("Let's switch back! I'm Nib again. Aria and the youngest wind are friends now. Wait, what happened next?", "また こうたい！ わたしは また ニブ。アリアと いちばん わかい かぜは ともだちに なったのね。まって、それから どう なったの？", [
      ["You'll have to wait and see!", "それは おたのしみ！", "Oh, no fair! Now I really want to know!", "えー、ずるい！ ほんとうに しりたく なっちゃった！"],
      ["You'll have to wait and see! It's a surprise.", "それは おたのしみ！ ひみつ だよ。", "That little pause made me lean in!", "ちょっと まを とったから、ついつい みを のりだしちゃった！"],
    ]),
  ], ["What a turning point! I can't wait to hear the ending!", "すてきな やまば！ おわりを きくのが たのしみ！"]),

  L(1099, "kiko", [
    T("Let's pretend I'm Nib. Aria is far from home, but she has a new friend, the youngest wind. How does your story end?", "わたしは ニブって ことに しよう。アリアは いえから とおくに いるけど、あたらしい ともだちが いるの。いちばん わかい かぜよ。きみの おはなしは どう おわるの？", [
      ["In the end, the wind carried her home.", "さいごに、かぜが その こを いえまで はこんだ。", "Oh! What a sweet ending!", "まあ！ すてきな おわりかた！"],
      ["In the end, the wind carried her home, and they waved goodbye.", "さいごに、かぜが その こを いえまで はこんで、ふたりは てを ふって おわかれ したの。", "Oh! A happy goodbye!", "まあ！ しあわせな おわかれね！"],
    ]),
    T("Does the ending solve the problem?", "その おわりかたで もんだいは かいけつ する？", [
      ["Yes. Aria gets home and makes a new friend.", "うん。アリアは いえに かえれて、あたらしい ともだちも できるの。", "Two happy things! Perfect.", "うれしい ことが 2つも！ かんぺき。"],
      ["Yes! She isn't lost anymore.", "うん！ もう まいごじゃ ないの。", "That's right. The problem is solved!", "そうね。もんだいは かいけつ！"],
    ]),
    T("Now, how does the hero change?", "じゃあ、しゅじんこうは どう かわるの？", [
      ["She learns to listen carefully.", "よく きく ことを まなぶの。", "That's a great change!", "すてきな かわりかたね！"],
      ["She learns to listen carefully. At first, she didn't really listen.", "よく きく ことを まなぶの。はじめは あまり きいて いなかったんだ。", "So she grows during the story. Nice!", "おはなしの なかで せいちょう するのね。いいわ！"],
    ]),
    T("Now let's switch! You're Nib, and I'm a writer. In my story, a little boat gets home safely. Ask me about my ending!", "こんどは こうたい！ きみが ニブで、わたしが かきて。わたしの おはなしでは ちいさな ボートが ぶじに かえって くるの。わたしの おわりかたに ついて きいて！", [
      ["Does the ending solve the problem?", "その おわりかたで もんだいは かいけつ する？", "Yes! The boat was lost, and now it's home.", "うん！ ボートは まいごだったけど、いまは かえって きたの。"],
      ["How does the hero change?", "しゅじんこうは どう かわるの？", "My hero, the lighthouse cat, learns to be brave!", "しゅじんこうの とうだいの ねこが、ゆうきを もつ ことを まなぶの！"],
    ]),
    T("Let's switch back! I'm Nib again. What makes an ending satisfying, do you think?", "また こうたい！ わたしは また ニブ。まんぞくの いく おわりかたって どんな ものだと おもう？", [
      ["The problem is solved, and the hero learns something.", "もんだいが かいけつ して、しゅじんこうが なにかを まなぶ こと。", "Exactly! That's the secret.", "そのとおり！ それが ひみつよ。"],
      ["I think a happy ending makes readers smile.", "しあわせな おわりかたは よむ ひとを えがおに すると おもう。", "Yes! A warm ending stays in your heart.", "そう！ あたたかい おわりかたは こころに のこるわ。"],
    ]),
  ], ["Your story has a wonderful ending. Aria would be proud!", "きみの おはなしは すてきな おわりかたね。アリアも きっと よろこぶわ！"]),

  L(1100, "birimo", [
    T("Let's pretend I'm Nib. Look at this table! Lemonade, paper lanterns and a big cake! What's the party for?", "ぼくは ニブって ことに しよう。この テーブルを みて！ レモネードに、かみの ちょうちんに、おおきな ケーキ！ なんの パーティー だろう？", [
      ["Happy 1,100th lesson!", "1100かい きねん おめでとう！", "Hooray! So many lessons together!", "ばんざい！ いっしょに たくさん がくしゅう したね！"],
      ["It's a party for our 1,100th lesson!", "1100かいめの レッスンの パーティー だよ！", "That's right! What a big number!", "そのとおり！ すごい かず だね！"],
    ]),
    T("The cake has a chocolate mouse on top. That's me! What should we do now?", "ケーキの うえに チョコの ネズミが のってる。ぼく だよ！ さあ、なにを しよう？", [
      ["Let's cut the cake!", "ケーキを きろう！", "Yay! But save the chocolate mouse for me!", "やった！ でも チョコの ネズミは ぼくに とって おいてね！"],
      ["Let's cut the cake! Can I have a big piece?", "ケーキを きろう！ おおきい のを もらって いい？", "Sure! Here's a big piece with a candle on it.", "もちろん！ ろうそくが のった おおきい のを どうぞ。"],
    ]),
    T("Yum, delicious! Now, what's the best thing to do at a story party?", "うーん、おいしい！ さて、おはなしの パーティーで いちばん いい ことって なに？", [
      ["Let's share our story ideas!", "おはなしの アイデアを みんなで はなそう！", "Yes! You go first!", "いいね！ きみから どうぞ！"],
      ["Drink lemonade! And let's share our story ideas!", "レモネードを のむ こと！ それから おはなしの アイデアを みんなで はなそう！", "Ha ha! Good plan! You go first!", "あはは！ いい けいかく！ きみから どうぞ！"],
    ]),
    T("Tell me your idea. Who's your hero, and what's her problem?", "きみの アイデアを おしえて。しゅじんこうは だれで、どんな もんだいが あるの？", [
      ["My hero is Aria. The youngest wind carries her far away.", "しゅじんこうは アリア。いちばん わかい かぜが その こを とおくへ はこぶの。", "Ooh, I remember! She's so brave.", "わあ、おぼえてる！ とても ゆうかんな こ だよね。"],
      ["A girl named Aria is carried away by the youngest wind.", "アリアと いう おんなのこが、いちばん わかい かぜに はこばれて しまうの。", "Oh no! What will she do?", "たいへん！ どう するんだろう？"],
    ]),
    T("Every hero needs a helper. Who helps the hero?", "どの しゅじんこうにも たすけて くれる ひとが ひつよう。だれが しゅじんこうを たすけるの？", [
      ["A tiny breeze becomes her friend.", "ちいさな そよかぜが その この ともだちに なるの。", "A tiny breeze! How sweet!", "ちいさな そよかぜ！ かわいい！"],
      ["A tiny breeze becomes her friend and helps her get home.", "ちいさな そよかぜが その この ともだちに なって、いえに かえる てつだいを するの。", "A friend who helps her home! I love it!", "いえまで てつだって くれる ともだち！ すてき！"],
    ]),
    T("Now let's switch! You're Nib, and I'm a writer. My hero is a dragon who sneezes glitter!", "こんどは こうたい！ きみが ニブで、ぼくが かきて。ぼくの しゅじんこうは キラキラの くしゃみを する ドラゴン！", [
      ["Who helps the hero?", "だれが しゅじんこうを たすけるの？", "His friend, a little mouse! Squeak!", "ともだちの ちいさな ネズミ！ チュー！"],
      ["Ha ha! Who helps the hero?", "あはは！ だれが しゅじんこうを たすけるの？", "A little mouse with a red cape! Squeak!", "あかい マントの ちいさな ネズミ！ チュー！"],
    ]),
  ], ["Look, the Storybook is glowing! It's the fourth golden page!", "みて、ものがたりの ほんが ひかってる！ 4まいめの きんの ページだ！"]),

  L(1101, "haru", [
    T("Let's pretend I'm Granny Willa. Come sit by the fire, my dears. The cave was dark, and something was moving inside. Listen!", "ぼくは ウィラおばあさんって ことに しよう。だんろの そばに おすわり、みんな。どうくつは まっくらで、なかで なにかが うごいて いたんだよ。きいて ごらん！", [
      ["Why did you stop there?", "どうして そこで とめたの？", "To make you wait, dear! Then, BOO! It was a tiny puppy!", "まって もらう ためさ！ そして、ワッ！ ちいさな こいぬ だったんだよ！"],
      ["Ooh! What was it?", "わあ！ なに だったの？", "BOO! It was a tiny puppy!", "ワッ！ ちいさな こいぬ だったんだよ！"],
    ]),
    T("Did you jump? That's my secret trick. Do you remember how I did it?", "びっくり したかい？ それが わたしの ひみつの わざ なんだよ。どう やったか おぼえて いるかい？", [
      ["Yes! Pause. Lower your voice. Then, BOO!", "うん！ まを とる。こえを ちいさく する。そして、ワッ！", "That's right! You were listening carefully.", "そのとおり！ よく きいて いたね。"],
      ["Yes! You stopped and talked very quietly. Then, BOO!", "うん！ いちど とまって、とても しずかに はなした。そして、ワッ！", "Yes, dear! The quiet makes the BOO bigger.", "そうだよ！ しずかに すると ワッ！が もっと おおきく なるのさ。"],
    ]),
    T("Now you try! Tell me a short story with a surprise!", "こんどは おまえさんの ばん！ びっくりの ある みじかい おはなしを して ごらん！", [
      ["The forest was dark, and something moved behind a tree. Then, BOO! It was a bunny!", "もりは まっくらで、きの うしろで なにかが うごいた。そして、ワッ！ うさぎ だった！", "Oh my! You got me!", "おやまあ！ びっくり したよ！"],
      ["A big box was shaking. I opened it slowly. Then, BOO! It was my cat!", "おおきな はこが ゆれて いた。ゆっくり あけた。そして、ワッ！ わたしの ねこ だった！", "Ha ha! What a funny surprise!", "あはは！ おもしろい びっくりだね！"],
    ]),
    T("You stopped before the BOO. Why did you stop there?", "ワッ！の まえで とまったね。どうして そこで とめたんだい？", [
      ["I stopped there to make you wait!", "まって もらう ために そこで とめたの！", "It worked! I leaned in to hear.", "うまく いったよ！ ききたくて みを のりだしたもの。"],
      ["Because when it's quiet, you start to imagine things.", "しずかだと、いろいろ そうぞう しはじめるから。", "Wise words! Your brain does half the work.", "かしこいね！ あたまが はんぶん はたらいて くれるのさ。"],
    ]),
    T("Now let's switch! You're Granny Willa, and I'm the storyteller. The cave was dark, something moved, then BOO, a puppy! How was my story?", "こんどは こうたい！ きみが ウィラおばあさんで、ぼくが かたりて。どうくつが くらくて、なにかが うごいて、ワッ、こいぬ！ ぼくの おはなし、どう だった？", [
      ["Slow down so your listeners can see the pictures.", "きいて いる ひとが ばめんを おもいうかべられる ように、ゆっくり はなしてね。", "Oh! I'll try again, slowly this time.", "そっか！ こんどは ゆっくり やって みるよ。"],
      ["It was fun, but too fast. Slow down so your listeners can see the pictures.", "たのしかったけど、はやすぎるよ。きいて いる ひとが ばめんを おもいうかべられる ように、ゆっくり はなしてね。", "Too fast? You're right! Thank you, Granny Willa!", "はやすぎた？ そうだね！ ありがとう、ウィラおばあさん！"],
    ]),
  ], ["Let's switch back! I'm Granny Willa again. What a fine storyteller you are, my dear! Have some warm cocoa.", "また こうたい！ ぼくは また ウィラおばあさん。おまえさんは りっぱな かたりて だね！ あたたかい ココアを おのみ。"]),

  L(1102, "riko", [
    T("Let's pretend I'm Granny Willa. Once, there was a cat who lived in a lighthouse. One stormy night, the big light went out. Can you guess what happened next?", "わたしは ウィラおばあさんって ことに しよう。むかし、とうだいに すむ ねこが いたんだよ。あらしの よる、おおきな あかりが きえて しまった。つぎに なにが おきたか、わかるかい？", [
      ["Yes! I think she climbed the stairs and fixed the light.", "うん！ かいだんを のぼって、あかりを なおしたと おもう。", "Good guess, dear! She was very brave.", "いい よそう だね！ ねこは とても ゆうかん だったのさ。"],
      ["Sure! The cat ate a sandwich and went to bed!", "うん！ ねこは サンドイッチを たべて ねちゃった！", "Ha ha! Not this cat. She climbed up and fixed the light!", "あはは！ この ねこは ちがうよ。のぼって いって あかりを なおしたのさ！"],
    ]),
    T("Why do you think she was brave enough to go up?", "どうして ねこは のぼって いく ゆうきが あったと おもう？", [
      ["Because a little boat was out at sea.", "ちいさな ボートが うみに でて いたから。", "Yes! The boat needed the light to get home.", "そう！ ボートが かえるには あかりが ひつよう だったのさ。"],
      ["Because she wanted to help someone.", "だれかを たすけたかったから。", "That's right. A little boat was out at sea.", "そのとおり。ちいさな ボートが うみに でて いたんだよ。"],
    ]),
    T("Here's another story. A rabbit, a turtle and a bear tried to climb a tall mountain. Only one got to the top. Who do you think climbed up the mountain?", "もう 1つ おはなしを しようね。うさぎと かめと くまが たかい やまに のぼろうと したんだ。てっぺんまで いけたのは 1ぴき だけ。だれが やまを のぼりきったと おもう？", [
      ["The bear!", "くま！", "Yes! The big bear climbed all the way up!", "そう！ おおきな くまが てっぺんまで のぼったのさ！"],
      ["The bear! Bears are good climbers.", "くま！ くまは のぼるのが じょうず だから。", "Clever guess! The bear got to the top.", "かしこい よそうだね！ くまが てっぺんに ついたのさ。"],
    ]),
    T("Now let's switch! You're Granny Willa, and I'm the listener. Tell me a story with a question!", "こんどは こうたい！ きみが ウィラおばあさんで、わたしが きく ひと。しつもんの ある おはなしを して ごらん！", [
      ["A dog found a map under a rock. Can you guess what happened next?", "いぬが いわの したで ちずを みつけたの。つぎに なにが おきたか、わかる？", "Ooh! I think he found a treasure! What a fun story!", "わあ！ たからものを みつけたと おもう！ たのしい おはなし！"],
      ["Three friends saw a big mountain. Who do you think climbed up the mountain?", "3にんの ともだちが おおきな やまを みたの。だれが やまを のぼりきったと おもう？", "I think the smallest friend did!", "いちばん ちいさな ともだちだと おもう！"],
    ]),
    T("Let's switch back! I'm Granny Willa again. You told it well, dear. What's your best tip for a storyteller?", "また こうたい！ わたしは また ウィラおばあさん。じょうずに かたれたね。かたりての ための いちばんの コツは なんだい？", [
      ["Look at your listeners, not at your notes.", "メモじゃ なくて、きいて いる ひとを みる こと。", "Wise words! Then they feel like part of the story.", "かしこいね！ そうすると みんな おはなしの なかに いる きもちに なるんだよ。"],
      ["Talk slowly, and ask your listeners questions.", "ゆっくり はなして、きいて いる ひとに しつもん する こと。", "Yes, dear! Questions make them lean in.", "そうだよ！ しつもん すると みんな みを のりだすのさ。"],
    ]),
  ], ["You're a wonderful storyteller, my dear. Your listeners will love you!", "おまえさんは すばらしい かたりて だよ。きく ひとは みんな だいすきに なるよ！"]),

  L(1103, "kiko", [
    T("Let's pretend I'm Nib. Here's my short story. A little dragon sneezed glitter all over the castle. Achoo! Even the cat turned pink! The end. What do you think? Be honest!", "わたしは ニブって ことに しよう。わたしの みじかい おはなしよ。ちいさな ドラゴンが おしろじゅうに キラキラを くしゃみで まきちらしたの。ハクション！ ねこまで ピンクに なっちゃった！ おしまい。どう おもう？ しょうじきに いってね！", [
      ["I loved the part where the dragon sneezed. Maybe you could tell us more about the castle.", "ドラゴンが くしゃみを した ところが だいすき。おしろの ことを もっと おしえて くれても いいかも。", "Ooh, the castle! I'll think about it.", "おしろ！ かんがえて みるわ。"],
      ["I loved it! The glitter was so funny!", "だいすき！ キラキラが すごく おもしろかった！", "Ha ha! Glitter everywhere!", "あはは！ どこもかしこも キラキラ！"],
    ]),
    T("What was your favorite part?", "どこが いちばん すきだった？", [
      ["The part where the cat turned pink!", "ねこが ピンクに なった ところ！", "Ha ha! I love that part, too!", "あはは！ わたしも そこ だいすき！"],
      ["The part where the cat turned pink! I think it's the funniest part.", "ねこが ピンクに なった ところ！ いちばん おもしろい ところだと おもう。", "I'm so glad you laughed!", "わらって くれて うれしいわ！"],
    ]),
    T("Why is that part so funny?", "どうして そこが そんなに おもしろいの？", [
      ["Because the cat looks so surprised!", "ねこが すごく びっくり して いるから！", "Ha ha! Her eyes are so big!", "あはは！ めが まんまる だもんね！"],
      ["Because cats don't usually turn pink!", "ねこは ふつう ピンクに ならないから！", "That's true! It's a big surprise.", "そうね！ おおきな びっくりだわ。"],
    ]),
    T("Now let's switch! You're the writer, and I'm the listener. I just heard your story about Aria. I loved the part where the wind knocked! Maybe you could add a sound word, like whoosh!", "こんどは こうたい！ きみが かきてで、わたしが きく ひと。わたしは きみの アリアの おはなしを きいたの。かぜが ノック した ところが だいすき！ ビューッ！ みたいな おとの ことばを たしても いいかも！", [
      ["Thanks! That's a great idea. I'll try it.", "ありがとう！ いい アイデア だね。やって みる。", "You're welcome! I can't wait to hear it.", "どういたしまして！ きくのが たのしみ。"],
      ["Thanks! That's a great idea. I'll try it. Whoosh!", "ありがとう！ いい アイデア だね。やって みる。ビューッ！", "Ha ha! I can feel the wind already!", "あはは！ もう かぜを かんじるわ！"],
    ]),
    T("Do you have a question for me about your story?", "きみの おはなしに ついて、わたしに しつもんは ある？", [
      ["Yes. What was your favorite part?", "うん。どこが いちばん すきだった？", "The part where the wind knocked! It gave me goosebumps.", "かぜが ノック した ところ！ とりはだが たったわ。"],
      ["Yes! Was my ending OK?", "うん！ わたしの おわりかた、よかった？", "Yes! It was warm and happy.", "うん！ あたたかくて しあわせ だったわ。"],
    ]),
  ], ["Kind words first, then one gentle idea. That's great feedback!", "まず やさしい ことば、それから アイデアを 1つ。すてきな かんそうね！"]),

  L(1104, "birimo", [
    T("Let's pretend I'm Granny Willa. Here's a plain sentence, dear. The cat said, “I'm scared.” Can you make it better?", "ぼくは ウィラおばあさんって ことに しよう。ふつうの ぶんだよ。ねこは「こわい」と いった。もっと よく できるかい？", [
      ["Sure! The cat whispered, “I'm scared.” I changed 'said' to 'whispered.'", "いいよ！ ねこは「こわい」と ささやいた。「いった」を「ささやいた」に かえたよ。", "Ooh, I can almost hear her!", "おや、ねこの こえが きこえそう だよ！"],
      ["Yes! The cat shouted, “I'm scared!” I changed 'said' to 'shouted.'", "うん！ ねこは「こわい！」と さけんだ！「いった」を「さけんだ」に かえたよ。", "Now I can feel how scared she is!", "これで どんなに こわいか つたわるね！"],
    ]),
    T("Why did you change it?", "どうして かえたんだい？", [
      ["Because said doesn't show any feeling.", "「いった」だと きもちが ぜんぜん つたわらないから。", "That's right. A new word shows the feeling.", "そのとおり。あたらしい ことばで きもちが つたわるね。"],
      ["I think a new word shows how she feels.", "あたらしい ことばの ほうが ねこの きもちが わかると おもう。", "Clever! Words can carry feelings.", "かしこいね！ ことばは きもちを はこべるんだよ。"],
    ]),
    T("Your story looks shorter now, dear. What else did you change?", "おまえさんの おはなし、みじかく なったね。ほかに なにを かえたんだい？", [
      ["I cut some extra words.", "いらない ことばを けずったよ。", "Good! Fewer words, stronger story.", "いいね！ ことばが すくないほど おはなしが つよく なるよ。"],
      ["I cut some extra words, and I added a sound word.", "いらない ことばを けずって、おとの ことばを たしたよ。", "Wonderful! Now it's short and lively.", "すばらしい！ みじかくて いきいき してるね。"],
    ]),
    T("Now look at my story. Before: The dragon sneezed. Now: The dragon sneezed like a volcano! What do you think?", "こんどは わたしの おはなしを みて。まえは「ドラゴンが くしゃみを した。」いまは「ドラゴンが かざんの ように くしゃみを した！」どう おもう？", [
      ["Your new version is much better! It feels like a movie.", "あたらしい ほうが ずっと いいね！ えいが みたい。", "Thank you, dear! I'm so glad.", "ありがとうね！ うれしいよ。"],
      ["Wow! Your new version is much better! It feels like a movie. I love the simile!", "わあ！ あたらしい ほうが ずっと いいね！ えいが みたい。たとえが だいすき！", "Ho ho! Thank you, dear!", "ほっほっ！ ありがとうね！"],
    ]),
    T("I changed one more thing in my story. Ask me about it!", "わたしの おはなしで もう 1つ かえた ところが あるんだよ。きいて ごらん！", [
      ["What else did you change?", "ほかに なにを かえたの？", "I added a sound word. Boom! Now it's even louder.", "おとの ことばを たしたよ。ドカーン！ これで もっと にぎやかに なったね。"],
      ["What else did you change? Did you cut some words?", "ほかに なにを かえたの？ ことばを けずったの？", "Yes! I cut three words. Short is strong!", "そうだよ！ ことばを 3つ けずったんだ。みじかい ほうが つよいのさ！"],
    ]),
  ], ["Rewriting makes every story shine, my dear!", "かきなおすと、どの おはなしも かがやくんだよ！"]),

  L(1105, "haru", [
    T("Let's pretend I'm Nib. Welcome to Storytelling Night! Grab a blanket and some cocoa. Are you ready?", "ぼくは ニブって ことに しよう。かたりの よるへ ようこそ！ もうふと ココアを どうぞ。じゅんびは いい？", [
      ["Yes! I can't wait!", "うん！ まちきれない！", "Me neither! The fire is so warm.", "ぼくも！ だんろが あたたかいね。"],
      ["Yes, I'm ready! This cocoa is so good.", "うん、じゅんび できたよ！ この ココア、すごく おいしい。", "I'm glad! Sit by the fire.", "よかった！ だんろの そばに すわってね。"],
    ]),
    T("The lights are going down, but everyone is still talking. What should we say?", "あかりが くらく なって きたけど、みんな まだ おしゃべり してる。なんて いえば いいかな？", [
      ["Shh, the story is starting!", "シーッ、おはなしが はじまるよ！", "Thanks! Now everyone is quiet.", "ありがとう！ みんな しずかに なったよ。"],
      ["Shh, the story is starting! Listen!", "シーッ、おはなしが はじまるよ！ きいて！", "Perfect! Now everyone is listening.", "ばっちり！ みんな きいて いるよ。"],
    ]),
    T("You're the first storyteller tonight. Start your story!", "こんやの さいしょの かたりては きみ だよ。おはなしを はじめて！", [
      ["Once, in a land beyond the clouds, there lived a girl who could talk to the wind.", "むかし、くもの むこうの くにに、かぜと はなせる おんなのこが すんで いました。", "Ooh, I love that first line! It sounds like a real storybook.", "わあ、その かきだし だいすき！ ほんものの えほん みたい。"],
      ["Once, in a land beyond the clouds, there lived a girl who could talk to the wind. Her name was Aria.", "むかし、くもの むこうの くにに、かぜと はなせる おんなのこが すんで いました。なまえは アリア。", "Aria! I want to know more about her.", "アリア！ もっと しりたいな。"],
    ]),
    T("And then what happened?", "それから どう なったの？", [
      ["One night, a strange wind carried her far away.", "ある よる、ふしぎな かぜが その こを とおくへ はこんで しまったの。", "Oh no! I'm holding my breath!", "たいへん！ いきを のんじゃうよ！"],
      ["One night, a strange wind knocked on her window.", "ある よる、ふしぎな かぜが その この まどを ノック したの。", "Knock, knock! Who's there? I'm shivering!", "コン、コン！ だれ？ ぞくぞく する！"],
    ]),
    T("Wait, look at the Storybook! Something is shining!", "まって、ものがたりの ほんを みて！ なにかが ひかってる！", [
      ["Look! A golden page!", "みて！ きんの ページ！", "Wow! A new golden page!", "わあ！ あたらしい きんの ページ だね！"],
      ["It's glowing! Look! A golden page!", "ひかってる！ みて！ きんの ページ！", "Yes! It's shining so brightly!", "うん！ すごく ピカピカ だね！"],
    ]),
    T("Which golden page is this?", "これは なんまいめの きんの ページ？", [
      ["It's the fifth one!", "5まいめ だよ！", "Yes! Just one blank page left!", "そう！ まっしろな ページは あと 1まい だけ！"],
      ["It's the fifth one! Only one more to go!", "5まいめ だよ！ あと 1まい だけ！", "That's right! We're almost there!", "そのとおり！ もう すこし だね！"],
    ]),
  ], ["What a wonderful night. Every story was brave!", "すてきな よる だったね。どの おはなしも ゆうきが あったよ！"]),

  L(1106, "riko", [
    T("Let's pretend I'm Nib. Here's a tale about a grumpy king and a girl named Tess. He made a rule: No singing! But at the end, he changed his mind. Do you have a question?", "わたしは ニブって ことに しよう。おこりんぼの おうさまと、テスと いう おんなのこの おはなしよ。おうさまは「うたっては いけない！」と いう きまりを つくったの。でも さいごに きが かわったの。なにか しつもんは ある？", [
      ["Yes. Why did he change his mind?", "うん。どうして きが かわったの？", "Good question! Read the tale and find out.", "いい しつもん！ おはなしを よんで たしかめてね。"],
      ["Yes! Why did he change his mind? Did someone sing?", "うん！ どうして きが かわったの？ だれかが うたったの？", "Ooh, good guess! Read the tale and find out.", "おっ、いい よそう！ おはなしを よんで たしかめてね。"],
    ]),
    T("Did you read it? So why did the king change his mind?", "よんだ？ じゃあ どうして おうさまは きが かわったの？", [
      ["Because the song made him feel peaceful.", "うたで こころが おだやかに なったから。", "Yes! He hadn't felt like that for years.", "そう！ なんねんも そんな きもちに なって いなかったの。"],
      ["Because Tess sang a gentle song to her goat.", "テスが ヤギに やさしい うたを うたったから。", "Right! The song was so gentle.", "そうね！ とても やさしい うた だったわ。"],
    ]),
    T("Well, I think he was just a mean king. What do you think?", "うーん。わたしは ただの いじわるな おうさま だったと おもうな。きみは どう おもう？", [
      ["I see your point, but I think he was just tired.", "いいたい ことは わかるけど、おうさまは ただ つかれて いたんだと おもう。", "Tired? Oh, from all that noise!", "つかれて いた？ ああ、さわがしい おとの せいで！"],
      ["I don't think so. He had headaches from all the noise.", "そうは おもわない。うるさくて ずつうが して いたんだよ。", "Oh, headaches! Poor king.", "ずつう！ かわいそうな おうさま。"],
    ]),
    T("I see your point, but he stopped everyone from singing. That's a grumpy rule!", "いいたい ことは わかるけど、みんなが うたうのを やめさせたのよ。おこりんぼの きまりだわ！", [
      ["That's true, but I still think he was tired from all the noise.", "それは そうだけど、やっぱり さわがしくて つかれて いたんだと おもう。", "OK, you changed my mind a little!", "わかった、ちょっと きが かわったわ！"],
      ["I agree. But in the end, he let everyone sing again.", "そうだね。でも さいごには、また みんなに うたわせて あげたよ。", "That's true. He changed for the better.", "そうね。いい ほうに かわったのね。"],
    ]),
    T("Now let's switch! You're Nib, and I'm a new reader. Give me the tale and ask me the big question!", "こんどは こうたい！ きみが ニブで、わたしが あたらしい よみて。おはなしを わたして、だいじな しつもんを して！", [
      ["Read the tale. Why did the king change his mind?", "おはなしを よんでね。どうして おうさまは きが かわったの？", "Let me read. Oh! He heard a beautiful song!", "よんで みるね。あっ！ きれいな うたを きいたからね！"],
      ["Read the tale. What would you do if you were the king?", "おはなしを よんでね。もし あなたが おうさま だったら、どう する？", "I'd make a quiet room for me and a singing room for everyone!", "じぶんには しずかな へや、みんなには うたの へやを つくるわ！"],
    ]),
  ], ["Great talk! Different points of view make stories even more fun.", "すてきな はなしあい！ いろんな みかたが あると おはなしが もっと たのしく なるね。"]),

  L(1107, "kiko", [
    T("Let's pretend I'm the wolf. Everyone thinks I'm bad. But they only heard the lamb's side! Do you want to hear my side?", "わたしは オオカミって ことに しよう。みんな わたしを わるものだと おもってる。でも こひつじの はなし しか きいて いないの！ わたしの はなしも ききたい？", [
      ["Yes! What if the story were told by the wolf?", "うん！ もし オオカミが おはなしを かたったら どう なるの？", "Then you'd hear the truth! I was only trying to help that lamb!", "そう したら ほんとうの ことが わかるわ！ わたしは あの こひつじを たすけようと した だけ なの！"],
      ["Sure! I want to hear your side.", "いいよ！ あなたの はなしが ききたい。", "Thank you! I was only trying to help that lamb!", "ありがとう！ わたしは あの こひつじを たすけようと した だけ なの！"],
    ]),
    T("The lamb was stuck in a bush. I pulled her out! But she screamed and ran. Why do you think she screamed?", "こひつじは やぶに ひっかかって いたの。わたしが ひっぱりだしたのよ！ でも こひつじは さけんで にげたの。どうして さけんだと おもう？", [
      ["Because she was scared of your big teeth.", "あなたの おおきな はが こわかったから。", "My teeth? Oh no. It was a misunderstanding!", "わたしの は？ そんな。ごかい だったのね！"],
      ["I think she didn't know you wanted to help.", "あなたが たすけたいって しらなかったんだと おもう。", "Exactly! It was all a misunderstanding.", "そのとおり！ ぜんぶ ごかい だったの。"],
    ]),
    T("Then the next day, the lamb gave me a basket of apples. Now let's switch! I'm a traveler, and I just heard the wolf's story. Ask me what I think!", "そして つぎの ひ、こひつじは わたしに りんごの かごを くれたの。こんどは こうたい！ わたしは オオカミの はなしを きいた ばかりの たびびと。わたしが どう おもうか きいて！", [
      ["Do you believe the wolf?", "オオカミを しんじる？", "Well, I'm not sure. His teeth are so big!", "うーん、わからないわ。はが とても おおきいもの！"],
      ["Do you think the wolf is bad?", "オオカミは わるものだと おもう？", "Maybe not. But I'm not sure!", "ちがうかも。でも わからないわ！"],
    ]),
    T("What about you? Do you believe the wolf?", "きみは どう？ オオカミを しんじる？", [
      ["Yes, because the lamb thanked him.", "うん。こひつじが オオカミに おれいを したから。", "Oh, the basket of apples! Good point.", "ああ、りんごの かご！ いい ところに きが ついたね。"],
      ["Yes, because he pulled the lamb out of the bush.", "うん。オオカミは こひつじを やぶから ひっぱりだしたから。", "That's true. A bad wolf wouldn't help.", "そうね。わるい オオカミなら たすけないわね。"],
    ]),
    T("So, what do you think about the wolf now?", "じゃあ、いまは オオカミの こと どう おもう？", [
      ["From the wolf's point of view, he was a hero.", "オオカミの めから みると、オオカミは ヒーロー だったんだ。", "Wow! When we change the storyteller, the whole story changes!", "わあ！ かたる ひとが かわると、おはなしが まるごと かわるのね！"],
      ["I think he's a good wolf. It was all a misunderstanding.", "いい オオカミだと おもう。ぜんぶ ごかい だったんだよ。", "I think so, too. Poor wolf!", "わたしも そう おもう。かわいそうな オオカミ！"],
    ]),
  ], ["Let's switch back! I'm the wolf again. Thank you for listening to my side!", "また こうたい！ わたしは また オオカミ。わたしの はなしを きいて くれて ありがとう！"]),

  L(1108, "birimo", [
    T("Let's pretend I'm Nib. Wow, your cover is beautiful! What's the title?", "ぼくは ニブって ことに しよう。わあ、きみの ひょうし、とても きれい！ タイトルは なに？", [
      ["My story is called The Girl Who Talked to the Wind.", "わたしの おはなしの タイトルは「かぜと はなした おんなのこ」。", "What a great title!", "すてきな タイトル だね！"],
      ["My story is called The Girl Who Talked to the Wind. Do you like it?", "わたしの おはなしの タイトルは「かぜと はなした おんなのこ」。きに いった？", "I love it! It makes me want to read it.", "だいすき！ よみたく なるよ。"],
    ]),
    T("What's your story about?", "どんな おはなし なの？", [
      ["It's about friendship and listening.", "ゆうじょうと、ひとの はなしを よく きく ことに ついての おはなし。", "Friendship and listening. That's beautiful.", "ゆうじょうと きく こと。すてきだね。"],
      ["It's about friendship and listening. Aria helps a lost little wind.", "ゆうじょうと、ひとの はなしを よく きく ことに ついての おはなし。アリアが まいごの ちいさな かぜを たすけるの。", "I think that's the best kind of hero!", "それが いちばん すてきな ヒーローだと おもうな！"],
    ]),
    T("Which part are you most proud of? Why?", "どこが いちばん じまん？ どうして？", [
      ["I'm proud of my ending. It's warm and happy.", "おわりかたが じまん。あたたかくて しあわせ だから。", "I agree! The ending made me smile.", "わかる！ おわりかたで にこにこ しちゃった。"],
      ["I'm proud of my first line, because it makes you want to read more.", "かきだしが じまん。もっと よみたく なるから。", "Yes! The cold night and the knock!", "そう！ さむい よると ノックの おと！"],
    ]),
    T("Now let's switch! You're Nib, and I'm a writer. Here's my cover! It has a dragon on it!", "こんどは こうたい！ きみが ニブで、ぼくが かきて。これが ぼくの ひょうし！ ドラゴンが かいて あるんだ。", [
      ["What's your story about?", "どんな おはなし なの？", "It's about a dragon who sneezes glitter!", "キラキラの くしゃみを する ドラゴンの おはなし だよ！"],
      ["Cool! What's the title?", "かっこいい！ タイトルは なに？", "My story is called The Dragon Who Sneezed Glitter!", "ぼくの おはなしの タイトルは「キラキラを くしゃみした ドラゴン」！"],
    ]),
    T("Ask me one more question!", "もう 1つ しつもん して！", [
      ["Which part are you most proud of?", "どこが いちばん じまん？", "I'm proud of the big sneeze! Achoo!", "おおきな くしゃみが じまん！ ハクション！"],
      ["Why did you choose a dragon?", "どうして ドラゴンに したの？", "Because dragons are big, and glitter is tiny. It's funny!", "ドラゴンは おおきくて、キラキラは ちいさいから。おもしろいでしょ！"],
    ]),
  ], ["Let's switch back! I'm Nib again. Your story is ready for the Storybook!", "また こうたい！ ぼくは また ニブ。きみの おはなしは ものがたりの ほんに いれる じゅんびが できたよ！"]),

  L(1109, "haru", [
    T("Let's pretend I'm Nib. This is our goodbye tour of the labyrinth. What was your favorite room? Why?", "ぼくは ニブって ことに しよう。めいきゅうの さよなら ツアー だよ。どの へやが いちばん すきだった？ どうして？", [
      ["The Dragon Room, because Saffron told us riddles.", "りゅうの へや。サフランが なぞなぞを だして くれたから。", "Saffron loves riddles! I still can't solve the hard one.", "サフランは なぞなぞが だいすき だもんね！ むずかしい のは まだ とけないや。"],
      ["The Hearth Room, because Granny Willa made me feel brave.", "だんろの へや。ウィラおばあさんが ゆうきを くれたから。", "Granny Willa is so kind. Her stories are the best!", "ウィラおばあさんは やさしいよね。おはなしも さいこう！"],
    ]),
    T("Granny Willa asked me to ask you something. If you could be anything at all, what would you be?", "ウィラおばあさんに たのまれた しつもんが あるんだ。もし なんにでも なれるなら、なにに なる？", [
      ["If I were a storyteller, I would tell stories as bright as the stars.", "もし わたしが かたりべ だったら、ほしの ように かがやく おはなしを かたるよ。", "That's beautiful!", "すてきだね！"],
      ["If I were a dragon, I would fly over the whole labyrinth.", "もし わたしが りゅう だったら、めいきゅうの うえを ぜんぶ とんで まわるよ。", "Wow! You could see every path!", "わあ！ ぜんぶの みちが みえるね！"],
    ]),
    T("Why would you do that?", "どうして そう するの？", [
      ["Because I want to make people smile.", "みんなを えがおに したいから。", "You already make me smile!", "きみは もう ぼくを えがおに して いるよ！"],
      ["Because it would be so much fun!", "すごく たのしそう だから！", "Ha ha! I'd love to join you!", "あはは！ ぼくも いっしょに したいな！"],
    ]),
    T("Look out the round window! There are green hills, and the wind smells like flowers!", "まるい まどの そとを みて！ みどりの おかが あって、かぜが はなの においが するよ！", [
      ["Wow! What's that place?", "わあ！ あそこは どこ？", "Let me check my map. Oh! I know! But you tell me first!", "ちずを みて みるね。あっ！ わかった！ でも さきに きみが いって！"],
      ["What's that place? It's so pretty!", "あそこは どこ？ すごく きれい！", "It is! Let me check my map.", "ほんとだね！ ちずを みて みるね。"],
    ]),
    T("Now let's switch! You're Nib, and I'm a traveler. Look at those hills! What's that place?", "こんどは こうたい！ きみが ニブで、ぼくが たびびと。あの おかを みて！ あそこは どこ？", [
      ["That's the Highlands of the Heart.", "あれは こころの こうげん だよ。", "The Highlands of the Heart! It sounds lovely.", "こころの こうげん！ すてきな なまえ だね。"],
      ["That's the Highlands of the Heart. I wonder what stories are waiting there.", "あれは こころの こうげん だよ。どんな おはなしが まって いるのかな。", "Ooh, I want to find out!", "わあ、しりたいな！"],
    ]),
    T("Thank you, Nib! I'll miss this labyrinth. Ask me about my visit!", "ありがとう、ニブ！ この めいきゅうと おわかれ するのは さみしいな。ぼくの たびの ことを きいて！", [
      ["What was your favorite room?", "どの へやが いちばん すきだった？", "The Moon Room, because the old story was so sweet!", "つきの へや。むかしの おはなしが とても すてき だったから！"],
      ["What was your favorite room? Mine was the Dragon Room!", "どの へやが いちばん すきだった？ わたしは りゅうの へや！", "Mine was the Story Lab, because I wrote my own paragraph!", "ぼくは ストーリー・ラボ。じぶんの ぶんしょうを かいたから！"],
    ]),
  ], ["Let's switch back! I'm Nib again. Goodbye, labyrinth! Hello, green hills!", "また こうたい！ ぼくは また ニブ。さようなら、めいきゅう！ こんにちは、みどりの おか！"]),

  L(1110, "riko", [
    T("Let's pretend I'm Nib. Welcome to the Storytelling Festival! You're the last storyteller. Tell us the end of your story!", "わたしは ニブって ことに しよう。ものがたり フェスティバルへ ようこそ！ きみが さいごの かたりて。おはなしの おわりを きかせて！", [
      ["Aria helped the youngest wind find its way, and they became friends.", "アリアは いちばん わかい かぜが みちを みつけるのを てつだって、ふたりは ともだちに なったの。", "Oh! They became friends!", "まあ！ ともだちに なったのね！"],
      ["Aria and the youngest wind became best friends.", "アリアと いちばん わかい かぜは、なかよしに なったの。", "Best friends! How sweet!", "なかよし！ すてき！"],
    ]),
    T("And then what happened?", "それから どう なったの？", [
      ["The wind carried her home!", "かぜが その こを いえまで はこんだの！", "Hooray! She's home at last!", "ばんざい！ やっと いえに かえれたのね！"],
      ["The wind carried her home! And every night, a warm breeze sang outside her window.", "かぜが その こを いえまで はこんだの！ そして まいばん、まどの そとで あたたかい そよかぜが うたったの。", "What a beautiful ending! I got goosebumps.", "なんて すてきな おわりかた！ とりはだが たったわ。"],
    ]),
    T("What was your favorite part of the Labyrinth? Why?", "めいきゅうで いちばん すきだった ところは どこ？ どうして？", [
      ["The Dragon Room, because I loved the riddles.", "りゅうの へや。なぞなぞが だいすき だったから。", "Me too! Saffron's riddles were so fun.", "わたしも！ サフランの なぞなぞ、とても たのしかったわ。"],
      ["The Hearth Room, because I learned to tell stories.", "だんろの へや。おはなしの かたりかたを ならったから。", "And now you're a great storyteller!", "そして いまでは すてきな かたりてね！"],
      ["The Story Lab, because I wrote my own paragraph.", "ストーリー・ラボ。じぶんの ぶんしょうを かいたから。", "Your paragraph made everyone shiver!", "きみの ぶんしょうで みんな ぞくっと したわね！"],
    ]),
    T("Now let's switch! You're Nib, and I'm the storyteller. Aria helped the youngest wind, and they became friends. Your turn to ask!", "こんどは こうたい！ きみが ニブで、わたしが かたりて。アリアは いちばん わかい かぜを たすけて、ふたりは ともだちに なったの。きみが きく ばんよ！", [
      ["And then what happened?", "それから どう なったの？", "The wind took her home, and they stayed friends forever!", "かぜが その こを いえに つれて かえって、ふたりは ずっと ともだちで いたの！"],
      ["Wow! And then what happened? Tell us!", "わあ！ それから どう なったの？ おしえて！", "Every night, a warm breeze sang outside her window!", "まいばん、まどの そとで あたたかい そよかぜが うたったの！"],
    ]),
    T("Let's switch back! I'm Nib again. Look! The sixth golden page! The Storybook is complete! How do you feel?", "また こうたい！ わたしは また ニブ。みて！ 6まいめの きんの ページ！ ものがたりの ほんが かんせい したわ！ どんな きもち？", [
      ["I'm so happy! Every one of us has a story to tell.", "すごく うれしい！ わたしたち ひとり ひとりに、かたる おはなしが あるんだね。", "That's the last secret of stories!", "それが おはなしの さいごの ひみつね！"],
      ["I'm proud! We worked hard together.", "じまんに おもう！ みんなで いっしょに がんばったから。", "Yes, we did! What a team!", "そうね！ さいこうの チーム！"],
    ]),
    T("Wait! Something is falling out of the Storybook!", "まって！ ものがたりの ほんから なにかが おちて くるわ！", [
      ["Look! A purple flower! There's a note with it!", "みて！ むらさきの はな！ てがみが ついてる！", "It says, “Come to the Highlands of the Heart!”", "「こころの こうげんへ おいで」って かいて あるわ！"],
      ["Look! A purple flower!", "みて！ むらさきの はな！", "So pretty! And there's a little note on it!", "きれい！ それに ちいさな てがみが ついてる！"],
    ]),
  ], ["It says, “Come to the Highlands of the Heart!” That's the green hills from the round window! A new story is waiting for us there!", "「こころの こうげんへ おいで」って かいて ある！ まるい まどから みえた みどりの おかだわ！ そこで あたらしい おはなしが まって いるわ！"]),
];
