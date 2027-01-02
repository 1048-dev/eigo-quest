/**
 * run20 A: ワールド22（L631〜660・こはくの としょかん）の ロールプレイ台本。
 * 小4（4〜6 ターン）。ほとんど 5 ターン、ふりかえり・はっぴょうの L635・L640・L645・L650・L655・L659・L660 は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド1〜19 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_22: LessonRolePlay[] = [
  L(631, "kiko", [
    T("Wow, look at this place! The walls are made of amber. What do you see?", "わあ、みて！ かべが こはくで できてる。なにが みえる？", [
      ["This library has so many books!", "この としょかんには ほんが すごく たくさん あるね！", "Yes! A million books!", "うん！ 100まんさつ だって！"],
      ["There are old books on every shelf.", "どの たなにも ふるい ほんが あるね。", "Yes! This one has a gold cover!", "うん！ これは きんいろの ひょうし！"],
      ["This library has tall shelves!", "この としょかんには たかい たなが あるね！", "So tall! They go up to the ceiling!", "すごく たかい！ てんじょうまで ある！"],
    ]),
    T("I want to find picture books. Professor Quill knows everything. Can you ask him?", "えほんを さがしたいな。クイルはかせは なんでも しってるよ。きいて くれる？", [
      ["Sure! Excuse me. Where can I find picture books?", "いいよ！ すみません。えほんは どこに ありますか？", "Thanks! Look, he's pointing upstairs!", "ありがとう！ みて、うえを ゆびさしてる！"],
      ["OK! Where can I find the picture books, please?", "うん！ えほんは どこに ありますか？", "Thanks! He says they're upstairs!", "ありがとう！ うえの かいに あるって！"],
    ]),
    T("Here we are! Wow, look at all these shelves!", "ついた！ わあ、たなが こんなに いっぱい！", [
      ["There are picture books on every shelf!", "どの たなにも えほんが ある！", "So many! I want to read them all!", "こんなに たくさん！ ぜんぶ よみたいな！"],
      ["There are books about animals on every shelf!", "どの たなにも どうぶつの ほんが ある！", "Animal books! I see a bear on this one!", "どうぶつの ほん！ これには クマが いるよ！"],
    ]),
    T("There's a map of the library here! Ask me something!", "ここに としょかんの ちずが あるよ！ なにか きいて！", [
      ["Where can I find comic books?", "マンガは どこに ある？", "Comic books are next to the stairs!", "マンガは かいだんの よこだよ！"],
      ["Where can I find books about space?", "うちゅうの ほんは どこに ある？", "Space books are by the big window!", "うちゅうの ほんは おおきな まどの そばだよ！"],
      ["Where can I find 〇〇?", "〇〇 は どこに ある？", "Let me check the map. It's over there!", "ちずを みるね。あっちだよ！"],
    ]),
    T("This library is amazing! What will you tell your family about it?", "この としょかん、すごいね！ かぞくに なんて はなす？", [
      ["This library has a million books!", "この としょかんには 100まんさつの ほんが あるんだよ！", "They'll be so surprised!", "きっと すごく びっくり するね！"],
      ["This library has an owl librarian!", "この としょかんには ふくろうの としょかんいんが いるんだよ！", "Ha ha! They won't believe it!", "あはは！ しんじて くれないかも！"],
      ["This library has golden walls!", "この としょかんには きんいろの かべが あるんだよ！", "Yes! They shine like the sun!", "うん！ たいようみたいに ひかってる！"],
    ]),
  ], ["Let's come back here every day!", "まいにち ここに こようね！"]),

  L(632, "birimo", [
    T("Look! This is the New Books Corner. Pick a book and ask me!", "みて！ ここは しんかんコーナー だよ。ほんを えらんで、ぼくに きいてみて！", [
      ["What's it about?", "なんの おはなし？", "It's about a brave cat. She sails across the sea!", "ゆうかんな ネコの おはなし。うみを わたるんだ！"],
      ["This one has a cat on the cover. What's it about?", "これ、ひょうしに ネコが いるね。なんの おはなし？", "A brave cat! She sails across the sea!", "ゆうかんな ネコ！ うみを わたるんだよ！"],
    ]),
    T("Ask me one more question about it!", "その ほんの こと、もう 1つ きいてみて！", [
      ["What kind of book is it?", "どんな しゅるいの ほん？", "It's an adventure story! There's a big storm in it!", "ぼうけんの おはなし だよ！ おおきな あらしも でて くるんだ！"],
      ["Is it scary?", "こわい？", "A little! It's an adventure story with a big storm!", "ちょっとだけ！ おおきな あらしが でて くる ぼうけんの おはなし だよ！"],
    ]),
    T("It looks interesting! Do you like adventure stories?", "おもしろそう！ きみは ぼうけんの おはなしが すき？", [
      ["Yes! I love adventure stories!", "うん！ ぼうけんの おはなし だいすき！", "Me too! They're so exciting!", "ぼくも！ すごく わくわく するよね！"],
      ["No. I like funny stories.", "ううん。おもしろい おはなしが すき。", "Funny stories are great, too!", "おもしろい おはなしも いいよね！"],
    ]),
    T("Here's another new book. It has a robot on the cover. Guess what it's about!", "これも あたらしい ほん。ひょうしに ロボットが いるよ。なんの おはなしか あててみて！", [
      ["It's about a robot who cooks!", "りょうりを する ロボットの おはなし！", "Yes! But he's very bad at it!", "そう！ でも すごく へたなんだ！"],
      ["It's about a robot who goes to school!", "がっこうに いく ロボットの おはなし！", "Good guess! But he's a robot chef!", "いい よそう！ でも コックさんの ロボット なんだ！"],
      ["It's about 〇〇.", "〇〇 の おはなし。", "Nice guess! It's about a robot chef!", "いい よそう！ コックさんの ロボットの おはなし だよ！"],
    ]),
    T("Now tell me about your favorite book! What's it about?", "こんどは きみの すきな ほんを おしえて！ なんの おはなし？", [
      ["It's about a shy dragon.", "はずかしがりの ドラゴンの おはなし。", "A shy dragon! It sounds sweet!", "はずかしがりの ドラゴン！ やさしそうな おはなし！"],
      ["It's about a lost robot!", "まいごの ロボットの おはなし！", "A lost robot? I hope he finds his home!", "まいごの ロボット？ おうちが みつかると いいな！"],
      ["It's about 〇〇.", "〇〇 の おはなし。", "Oh, it sounds interesting!", "わあ、おもしろそう！"],
    ]),
  ], ["Let's borrow some books today!", "きょう ほんを かりようね！"]),

  L(633, "haru", [
    T("Look at this poster! A book signing on Saturday! The book is The Shy Dragon. Ask me about it!", "この ポスターを みて！ どようびに サインかい だって！ ほんは『はずかしがりの ドラゴン』。ぼくに きいてみて！", [
      ["Who wrote this book?", "この ほんは だれが かいたの？", "A famous writer did! Her name is Nora Bell.", "ゆうめいな さっかだよ！ ノラ・ベルって いうんだ。"],
      ["Who wrote The Shy Dragon?", "『はずかしがりの ドラゴン』は だれが かいたの？", "Nora Bell did! She's a famous writer.", "ノラ・ベルだよ！ ゆうめいな さっか なんだ。"],
    ]),
    T("There's a man in the poster, too. Ask me one more question!", "ポスターには おとこの ひとも いるよ。もう 1つ きいてみて！", [
      ["Who drew the pictures?", "えは だれが かいたの？", "Her brother did! He's an artist.", "おにいさんだよ！ がかなんだ。"],
      ["Who is that man?", "あの おとこの ひとは だれ？", "He's her brother! He drew the pictures!", "おにいさんだよ！ えを かいたんだ！"],
    ]),
    T("Now I'll ask you. Who wrote your favorite book?", "こんどは ぼくが きくね。きみの すきな ほんは だれが かいたの？", [
      ["Nora Bell did! I love The Shy Dragon.", "ノラ・ベルだよ！『はずかしがりの ドラゴン』が だいすき。", "Really? I love it, too!", "ほんと？ ぼくも だいすき！"],
      ["Tom Green did. He wrote Beep, the Lost Robot.", "トム・グリーンだよ。『まいごの ロボット ビープ』を かいたの。", "Oh, I know that book! It's exciting!", "あっ、その ほん しってる！ わくわく するよね！"],
    ]),
    T("And who drew the pictures in your book? Do you know?", "じゃあ、きみの ほんの えは だれが かいたの？ しってる？", [
      ["Yes! An artist did. The name is on the cover!", "うん！ がかが かいたんだよ。ひょうしに なまえが あるよ！", "Cool! Artists are amazing!", "すごい！ がかって すてき！"],
      ["No. Let's look at the last page!", "ううん。さいごの ページを みてみよう！", "Good idea! The names are often there!", "いい かんがえ！ なまえが よく かいて あるよね！"],
    ]),
    T("Let's go to the book signing on Saturday! What will you bring?", "どようびの サインかいに いこう！ なにを もって いく？", [
      ["I'll bring my favorite book!", "すきな ほんを もって いくよ！", "Great! Let's show it to Nora Bell!", "いいね！ ノラ・ベルに みせよう！"],
      ["I'll bring a pen and a notebook!", "ペンと ノートを もって いくよ！", "Smart! Maybe she can sign your notebook!", "かしこい！ ノートに サインして もらえるかも！"],
    ]),
  ], ["I can't wait for Saturday!", "どようびが まちきれない！"]),

  L(634, "riko", [
    T("I want a new book to read. Do you have a good one for me?", "あたらしい ほんが よみたいな。わたしに いい ほん ある？", [
      ["Yes! The Shy Dragon. You should read it.", "うん！『はずかしがりの ドラゴン』。よんで みてね。", "The Shy Dragon? I like dragons!", "『はずかしがりの ドラゴン』？ ドラゴン すき！"],
      ["Yes! Robot Chef. You should read it!", "うん！『ロボット シェフ』。よんで みてね！", "Robot Chef? That sounds funny!", "『ロボット シェフ』？ おもしろそう！"],
      ["Yes! 〇〇. You should read it.", "うん！ 〇〇。よんで みてね。", "OK! I'll look for it!", "わかった！ さがして みるね！"],
    ]),
    T("Tell me more! Why should I read it?", "もっと おしえて！ どうして よんだ ほうが いいの？", [
      ["It's really exciting!", "すごく わくわく するよ！", "Exciting books are my favorite!", "わくわく する ほん、だいすき！"],
      ["It's really funny!", "すごく おもしろいよ！", "I love funny books!", "おもしろい ほん、だいすき！"],
      ["It's really 〇〇!", "すごく 〇〇 だよ！", "Oh, it sounds great!", "わあ、よさそう！"],
    ]),
    T("Are there pictures in it?", "えは ついてる？", [
      ["Yes! The pictures are beautiful, too.", "うん！ えも きれいだよ。", "Beautiful pictures! Even better!", "きれいな え！ もっと いいね！"],
      ["Yes! The pictures are so cute, too!", "うん！ えも すごく かわいいよ！", "Cute pictures! I can't wait to see them!", "かわいい え！ はやく みたいな！"],
    ]),
    T("Is it long? I'm a slow reader.", "ながい？ わたし、よむのが ゆっくり なの。", [
      ["No, it's short! You can finish it in one day.", "ううん、みじかいよ！ 1にちで よめるよ。", "Great! I can read it this weekend!", "よかった！ こんどの しゅうまつに よめるね！"],
      ["Yes, a little. But it's really exciting!", "うん、ちょっと。でも すごく わくわく するよ！", "OK! I'll take my time!", "わかった！ ゆっくり よむね！"],
    ]),
    T("OK, I'll borrow it! Can you show me where it is?", "よし、かりるね！ どこに あるか おしえて くれる？", [
      ["Sure! It's over here.", "いいよ！ こっちだよ。", "Here it is! Thank you!", "あった！ ありがとう！"],
      ["Of course! Follow me!", "もちろん！ ついて きて！", "OK! Thanks!", "うん！ ありがとう！"],
    ]),
  ], ["I'm so excited to read it!", "よむのが すごく たのしみ！"]),

  L(635, "kiko", [
    T("Welcome to the Book Talk Corner! Show us your book!", "ブックトークコーナーへ ようこそ！ きみの ほんを みせて！", [
      ["This book is about a shy dragon.", "この ほんは はずかしがりの ドラゴンの おはなしです。", "A shy dragon! How interesting!", "はずかしがりの ドラゴン！ おもしろそう！"],
      ["This book is about a lost robot.", "この ほんは まいごの ロボットの おはなしです。", "A lost robot! I know that one!", "まいごの ロボット！ その ほん しってる！"],
      ["This book is about 〇〇.", "この ほんは 〇〇 の おはなしです。", "Oh, that sounds fun!", "わあ、たのしそう！"],
    ]),
    T("Why do you like it?", "どうして その ほんが すきなの？", [
      ["I like it because it's exciting.", "わくわく するから すきなの。", "Exciting books are the best!", "わくわく する ほんって さいこう！"],
      ["I like it because the main character is kind.", "しゅじんこうが やさしいから すきなの。", "Kind characters are so nice!", "やさしい とうじょうじんぶつって いいよね！"],
      ["I like it because 〇〇.", "〇〇 だから すきなの。", "That's a great reason!", "すてきな りゆう だね！"],
    ]),
    T("Who wrote it?", "だれが かいたの？", [
      ["A famous writer did!", "ゆうめいな さっかだよ！", "Oh, cool!", "わあ、すごい！"],
      ["I forgot! But the name is on the cover.", "わすれちゃった！ でも ひょうしに なまえが あるよ。", "That's OK! We can check it later!", "だいじょうぶ！ あとで みようね！"],
    ]),
    T("Is it long or short?", "ながい？ それとも みじかい？", [
      ["It's short! You can read it in one day.", "みじかいよ！ 1にちで よめるよ。", "Short books are great for me!", "みじかい ほんは わたしに ぴったり！"],
      ["It's long, but it's really fun!", "ながいけど、すごく おもしろいよ！", "Long and fun? Perfect!", "ながくて おもしろい？ ばっちり！"],
    ]),
    T("Why should we read it?", "どうして みんなが よんだ ほうが いいの？", [
      ["You should read it. It's really good!", "よんで みてね。すごく いいよ！", "OK! I want to read it now!", "わかった！ いますぐ よみたい！"],
      ["You should read it because it's funny!", "おもしろいから よんで みてね！", "Funny books make me happy!", "おもしろい ほんは しあわせな きもちに なる！"],
    ]),
    T("Thank you for your book talk! How do you finish?", "ブックトーク ありがとう！ さいごは どう しめくくる？", [
      ["Thank you for listening!", "きいて くれて ありがとう！", "Wow! Everyone is clapping!", "わあ！ みんな はくしゅ してるよ！"],
      ["Thank you for listening! Any questions?", "きいて くれて ありがとう！ しつもんは ありますか？", "Me! I want to read your book, too!", "はい！ わたしも その ほん よみたい！"],
    ]),
  ], ["What a great book talk!", "すてきな ブックトーク だったね！"]),

  L(636, "birimo", [
    T("This is The Shy Dragon. I want to know about it! Who's the main character?", "これは『はずかしがりの ドラゴン』。どんな おはなしか しりたいな！ しゅじんこうは だれ？", [
      ["The main character is a shy dragon.", "しゅじんこうは はずかしがりの ドラゴン だよ。", "A dragon! I love dragons!", "ドラゴン！ ぼく、ドラゴン だいすき！"],
      ["The main character is a dragon. He's very shy.", "しゅじんこうは ドラゴン。とても はずかしがりやなの。", "A shy dragon! Just like the title!", "はずかしがりの ドラゴン！ タイトルの とおりだね！"],
    ]),
    T("What's his name?", "なまえは なんて いうの？", [
      ["His name is Ember.", "なまえは エンバー だよ。", "Ember! That's a cool name!", "エンバー！ かっこいい なまえ！"],
      ["It's Ember!", "エンバー だよ！", "Ember! What a nice name!", "エンバー！ すてきな なまえ！"],
    ]),
    T("Where does he live?", "どこに すんでるの？", [
      ["He lives on a mountain.", "やまに すんでるよ。", "A mountain! So high!", "やま！ すごく たかい！"],
      ["On a mountain, all alone.", "やまの うえに、ひとりぼっちで。", "All alone? Oh, poor Ember!", "ひとりぼっち？ ああ、かわいそうな エンバー！"],
    ]),
    T("Is he scary? Dragons are scary!", "こわいの？ ドラゴンって こわいよ！", [
      ["No! He's big, but he's very gentle.", "ううん！ おおきいけど、とても やさしいよ。", "Gentle? I like him already!", "やさしいの？ もう すきに なっちゃった！"],
      ["No. He's big, but he's shy.", "ううん。おおきいけど、はずかしがりやなの。", "Big and shy? That's so cute!", "おおきくて はずかしがりや？ かわいいね！"],
    ]),
    T("Now tell me about your favorite main character!", "こんどは きみの すきな しゅじんこうを おしえて！", [
      ["The main character is a lost robot. His name is Beep.", "しゅじんこうは まいごの ロボット。なまえは ビープ。", "Beep! A robot like me!", "ビープ！ ぼくと おなじ ロボット！"],
      ["The main character is a brave girl. She's so cool!", "しゅじんこうは ゆうかんな おんなのこ。すごく かっこいいの！", "A brave girl! I like her!", "ゆうかんな おんなのこ！ すきだな！"],
      ["The main character is 〇〇.", "しゅじんこうは 〇〇。", "Oh, I want to meet that character!", "わあ、その キャラクターに あいたいな！"],
    ]),
  ], ["Main characters are so fun to talk about!", "しゅじんこうの はなしって すごく たのしいね！"]),

  L(637, "haru", [
    T("Kiko is reading The Magic Stone. The main character is a girl named Kai. Ask me about her!", "キコは『まほうの いし』を よんでるよ。しゅじんこうは カイって いう おんなのこ。カイの こと、きいてみて！", [
      ["What's Kai like?", "カイは どんな ひと？", "She's very brave! She saved an old man from the river!", "とても ゆうかん なんだ！ かわから おじいさんを たすけたんだよ！"],
      ["What's she like?", "その こは どんな ひと？", "She's small, but she's very smart!", "ちいさいけど、とても かしこいんだ！"],
    ]),
    T("Now I'll ask you. Think of a character you like. What's the character like?", "こんどは ぼくが きくね。すきな とうじょうじんぶつを おもいうかべて。どんな せいかく？", [
      ["She's brave and kind.", "ゆうかんで やさしいの。", "Brave and kind! A great friend!", "ゆうかんで やさしい！ すてきな ともだち だね！"],
      ["He's funny and smart.", "おもしろくて かしこいの。", "Funny and smart! I like that!", "おもしろくて かしこい！ いいね！"],
      ["She's 〇〇.", "〇〇 なの。", "Oh, I want to meet her!", "わあ、あって みたいな！"],
    ]),
    T("Kai has a cousin in the story. He never shares. What's he like?", "カイには いとこが いるんだ。だれにも なにも わけないんだ。どんな せいかく だと おもう？", [
      ["He's a little selfish.", "ちょっと じぶんかって だね。", "Yes! He keeps everything!", "そう！ なんでも ひとりじめ するんだ！"],
      ["He's a little mean.", "ちょっと いじわる だね。", "Yes. He's not very nice.", "うん。あんまり やさしく ないね。"],
      ["He's a little 〇〇.", "ちょっと 〇〇 だね。", "Yes, I think so, too!", "うん、ぼくも そう おもう！"],
    ]),
    T("What about you? What are you like?", "きみは？ きみは どんな せいかく？", [
      ["I'm kind, but I'm a little shy.", "やさしいけど、ちょっと はずかしがりや。", "Me too! I'm shy sometimes.", "ぼくも！ ときどき はずかしく なるよ。"],
      ["I'm funny and a little noisy!", "おもしろくて、ちょっと にぎやか！", "Ha ha! I like noisy friends!", "あはは！ にぎやかな ともだち、すきだよ！"],
    ]),
    T("And what am I like? Tell me!", "じゃあ、ぼくは どんな せいかく？ おしえて！", [
      ["You're funny and kind!", "おもしろくて やさしいよ！", "Thanks! You're so nice!", "ありがとう！ きみって やさしいね！"],
      ["You're brave and a little silly!", "ゆうかんで、ちょっと おちゃめ！", "Ha ha! That's true!", "あはは！ そのとおり！"],
    ]),
  ], ["Characters are just like real people!", "とうじょうじんぶつって ほんとうの ひと みたいだね！"]),

  L(638, "riko", [
    T("Let's sort the characters in The Magic Stone! Who's the hero?", "『まほうの いし』の とうじょうじんぶつを わけて みよう！ ヒーローは だれ？", [
      ["The hero is Kai, of course!", "ヒーローは もちろん カイ！", "Yes! She's so brave!", "そう！ すごく ゆうかん だよね！"],
      ["The hero is Kai. She protected the village!", "ヒーローは カイ。むらを まもったの！", "That's right! She saved everyone!", "そのとおり！ みんなを たすけたね！"],
    ]),
    T("Who's the villain?", "わるものは だれ？", [
      ["Lord Grim is the villain!", "グリムきょうが わるもの！", "Yes! He's so mean!", "そう！ すごく いじわる！"],
      ["It's Lord Grim!", "グリムきょう だよ！", "Right! He's a bad guy!", "そのとおり！ わるい やつ だよね！"],
    ]),
    T("What did he want?", "かれは なにが ほしかったの？", [
      ["The villain wanted the magic stone.", "わるものは まほうの いしを ほしがって いたの。", "Right! It's very powerful!", "そのとおり！ とても つよい ちからが あるの！"],
      ["He wanted the stone. It's magic!", "いしが ほしかったの。まほうの いし だから！", "Yes! He wanted to control the storms!", "そう！ あらしを あやつりたかったの！"],
    ]),
    T("What did he do at night?", "よるに なにを したの？", [
      ["He tried to steal the stone.", "いしを ぬすもうと したの。", "Yes! But Kai stopped him!", "そう！ でも カイが とめたね！"],
      ["He tried to take it from Kai!", "カイから とろうと したの！", "Yes! But Kai protected it!", "そう！ でも カイが まもったね！"],
    ]),
    T("Now let's make our own story! Who's your hero?", "こんどは じぶんたちの おはなしを つくろう！ きみの ヒーローは だれ？", [
      ["The hero is a little robot!", "ヒーローは ちいさな ロボット！", "A robot hero! So cool!", "ロボットの ヒーロー！ かっこいい！"],
      ["The hero is a brave cat!", "ヒーローは ゆうかんな ネコ！", "A brave cat! I love it!", "ゆうかんな ネコ！ すてき！"],
      ["The hero is 〇〇.", "ヒーローは 〇〇。", "What a great hero!", "すてきな ヒーロー！"],
    ]),
  ], ["Every story needs a great hero!", "どの おはなしにも すてきな ヒーローが ひつようだね！"]),

  L(639, "kiko", [
    T("Let's talk about The Magic Stone! I like the old man because he's funny. Which character do you like?", "『まほうの いし』の はなしを しよう！ わたしは おじいさんが すき。おもしろいから。きみは どの とうじょうじんぶつが すき？", [
      ["I like the fox because he's clever.", "きつねが すき。かしこいから。", "Rusty! He tricked the guards with leaves!", "ラスティ！ はっぱで みはりを だましたよね！"],
      ["I like Kai because she never gives up.", "カイが すき。ぜったいに あきらめないから。", "Kai is so brave!", "カイって すごく ゆうかんだよね！"],
    ]),
    T("Your turn! Ask me a question!", "きみの ばん！ わたしに しつもん して！", [
      ["Which character do you like the best?", "どの とうじょうじんぶつが いちばん すき？", "I like the old man the best! He's so funny!", "おじいさんが いちばん すき！ すごく おもしろいの！"],
      ["Kiko, which character do you like the best?", "キコ、どの とうじょうじんぶつが いちばん すき？", "The old man! He makes me laugh!", "おじいさん！ わらわせて くれるの！"],
    ]),
    T("And I like Lord Grim a little, too. He's a really cool villain!", "それに、グリムきょうも ちょっと すき。すごく かっこいい わるもの なの！", [
      ["Me too! He's so cool!", "わたしも！ すごく かっこいい！", "Ha ha! We both like villains!", "あはは！ ふたりとも わるものが すきだね！"],
      ["Really? He's so mean!", "ほんと？ すごく いじわる だよ！", "Ha ha! That's why he's a great villain!", "あはは！ だから すごい わるもの なの！"],
    ]),
    T("What about the old man? Do you like him?", "おじいさんは どう？ すき？", [
      ["Yes! I like him because he's funny.", "うん！ おもしろいから すき。", "He makes me laugh, too!", "わたしも わらっちゃう！"],
      ["Yes, but I like the fox more!", "うん、でも きつねの ほうが すき！", "The fox is great, too!", "きつねも すてき だよね！"],
    ]),
    T("Which character do you want to meet?", "どの とうじょうじんぶつに あいたい？", [
      ["I want to meet Kai! She's so brave!", "カイに あいたい！ すごく ゆうかん だから！", "Me too! Let's go on an adventure with her!", "わたしも！ カイと いっしょに ぼうけんに いこう！"],
      ["I want to meet the fox! He's so clever!", "きつねに あいたい！ すごく かしこい から！", "He can teach us some tricks!", "とくいの わざを おしえて もらえるね！"],
    ]),
  ], ["I love talking about books with you!", "きみと ほんの はなしを するの、だいすき！"]),

  L(640, "birimo", [
    T("Let's make character cards! Here's my card. This is Lord Grim. He's a villain! Show me your card!", "とうじょうじんぶつカードを つくろう！ これが ぼくの カード。これは グリムきょう。わるもの だよ！ きみの カードを みせて！", [
      ["This is Mira. She's an inventor.", "これは ミラ。はつめいか だよ。", "An inventor! How cool!", "はつめいか！ かっこいい！"],
      ["This is Kai. She's a brave girl.", "これは カイ。ゆうかんな おんなのこ だよ。", "Kai! The hero!", "カイ！ ヒーロー だね！"],
      ["This is my own character. She's a 〇〇.", "これは わたしが かんがえた キャラクター。〇〇 だよ。", "Your own character! Wonderful!", "じぶんで かんがえた キャラクター！ すてき！"],
    ]),
    T("What does she like?", "その こは なにが すきなの？", [
      ["She likes building machines.", "きかいを つくるのが すきなの。", "Building machines! She's so smart!", "きかいを つくるの！ すごく かしこいね！"],
      ["She likes animals.", "どうぶつが すきなの。", "Animals are so cute!", "どうぶつって かわいいよね！"],
      ["She likes 〇〇.", "〇〇 が すきなの。", "Oh, that's nice!", "わあ、いいね！"],
    ]),
    T("Who's her best friend?", "いちばんの ともだちは だれ？", [
      ["Her best friend is a robot.", "いちばんの ともだちは ロボット だよ。", "A robot? Just like me!", "ロボット？ ぼくと おなじ！"],
      ["Her best friend is a fox.", "いちばんの ともだちは キツネ だよ。", "A fox! So clever!", "キツネ！ かしこいね！"],
      ["Her best friend is 〇〇.", "いちばんの ともだちは 〇〇 だよ。", "What a nice friend!", "すてきな ともだち！"],
    ]),
    T("What's she like?", "どんな せいかく？", [
      ["She's smart and kind.", "かしこくて やさしいの。", "Smart and kind! Perfect!", "かしこくて やさしい！ ばっちり！"],
      ["She's brave and funny.", "ゆうかんで おもしろいの。", "Brave and funny! I like her!", "ゆうかんで おもしろい！ すきだな！"],
    ]),
    T("Now look at my card again. What do you want to know about Lord Grim?", "もう いちど ぼくの カードを みて。グリムきょうの なにが しりたい？", [
      ["What does he like?", "かれは なにが すきなの？", "He likes storms! He's a little scary!", "あらしが すきなんだ！ ちょっと こわいよ！"],
      ["What's he like?", "かれは どんな せいかく？", "He's clever, but he's very selfish!", "かしこいけど、とても じぶんかって なんだ！"],
    ]),
    T("Where should we put our cards?", "カードは どこに はろうか？", [
      ["On the library wall!", "としょかんの かべに！", "Great idea! Everyone can see them!", "いい かんがえ！ みんなが みられるね！"],
      ["Next to the door!", "ドアの よこに！", "OK! Everyone will see them there!", "いいよ！ そこなら みんなが みるね！"],
    ]),
  ], ["Our cards look great together!", "カードが ならぶと すてきだね！"]),

  L(641, "haru", [
    T("Let's read The Shy Dragon! What happened at the beginning?", "『はずかしがりの ドラゴン』を よもう！ はじめに なにが おこったの？", [
      ["At the beginning, the dragon was alone.", "はじめに、ドラゴンは ひとりぼっち だったの。", "Alone? Poor dragon!", "ひとりぼっち？ かわいそうな ドラゴン！"],
      ["At the beginning, Ember lived on a mountain.", "はじめに、エンバーは やまに すんで いたの。", "A big mountain! So high!", "おおきな やま！ すごく たかい！"],
    ]),
    T("What did he do every day?", "まいにち なにを して いたの？", [
      ["Every day, he looked down at the village.", "まいにち、むらを みおろして いたの。", "I think he wanted to visit it!", "むらに いきたかったんだと おもう！"],
      ["Every day, he watched the people.", "まいにち、ひとびとを ながめて いたの。", "I think he wanted friends!", "ともだちが ほしかったんだと おもう！"],
    ]),
    T("Did he go to the village?", "むらに いったの？", [
      ["Yes, but people ran away.", "うん、でも ひとびとは にげちゃったの。", "Oh no! That's so sad!", "ええっ！ すごく かなしいね！"],
      ["Yes. But everyone was scared of him.", "うん。でも みんな ドラゴンを こわがったの。", "Poor Ember! He's so gentle!", "かわいそうな エンバー！ とても やさしいのに！"],
    ]),
    T("Did anyone know his name?", "だれか かれの なまえを しってた？", [
      ["No. Nobody knew his name.", "ううん。だれも かれの なまえを しらなかったの。", "So sad. His name is Ember!", "かなしいね。なまえは エンバー なのに！"],
      ["No! Nobody knew him at all.", "ううん！ だれも かれの ことを しらなかったの。", "He was so lonely!", "すごく さびしかった だろうね！"],
    ]),
    T("Now tell me the beginning of your favorite story!", "こんどは きみの すきな おはなしの はじめを おしえて！", [
      ["At the beginning, a girl found a magic stone.", "はじめに、おんなのこが まほうの いしを みつけたの。", "A magic stone! Exciting!", "まほうの いし！ わくわく する！"],
      ["At the beginning, a robot was lost.", "はじめに、ロボットが まいごに なったの。", "A lost robot! What a start!", "まいごの ロボット！ すごい はじまり！"],
      ["At the beginning, 〇〇.", "はじめに、〇〇。", "Oh, I want to hear more!", "わあ、もっと ききたいな！"],
    ]),
  ], ["I want to read the next part!", "つづきが よみたいな！"]),

  L(642, "riko", [
    T("Let's read the middle of The Shy Dragon! What happened in the middle?", "『はずかしがりの ドラゴン』の なかごろを よもう！ なかごろで なにが おこったの？", [
      ["In the middle, he met a little girl.", "なかごろで、ドラゴンは ちいさな おんなのこに であったの。", "A little girl! Her name is Lulu!", "ちいさな おんなのこ！ なまえは ルル！"],
      ["In the middle, Ember met a girl named Lulu.", "なかごろで、エンバーは ルルって いう おんなのこに であったの。", "Yes! Lulu is so cute!", "そう！ ルルって すごく かわいいの！"],
    ]),
    T("What happened to Lulu?", "ルルは どう なったの？", [
      ["One day, she got lost in the snow.", "あるひ、ゆきの なかで まいごに なったの。", "In the snow? She must be so cold!", "ゆきの なかで？ すごく さむい だろうね！"],
      ["One day, Lulu got lost!", "あるひ、ルルが まいごに なったの！", "Lost? Oh no!", "まいご？ たいへん！"],
    ]),
    T("Then what happened?", "それから どう なったの？", [
      ["Suddenly, Ember heard a small voice.", "とつぜん、エンバーに ちいさな こえが きこえたの。", "It was Lulu! She needed help!", "ルル だったの！ たすけが ひつよう だったんだね！"],
      ["Suddenly, Lulu called for help!", "とつぜん、ルルが たすけを よんだの！", "And Ember heard her!", "それを エンバーが きいたんだね！"],
    ]),
    T("Did Ember help her? He was so shy!", "エンバーは ルルを たすけたの？ すごく はずかしがりや だったのに！", [
      ["Yes! He walked out from behind a big rock.", "うん！ おおきな いわの うしろから でて きたの。", "So brave!", "すごく ゆうかん！"],
      ["Yes! He was shy, but he helped her.", "うん！ はずかしがりや だったけど、たすけたの。", "What a good dragon!", "なんて いい ドラゴン！"],
    ]),
    T("Now make up your own story! What happens one day?", "こんどは じぶんで おはなしを つくって！ あるひ なにが おこる？", [
      ["One day, a cat found a treasure map!", "あるひ、ネコが たからの ちずを みつけたの！", "A treasure map! Exciting!", "たからの ちず！ わくわく する！"],
      ["Suddenly, a dragon came to my school!", "とつぜん、ドラゴンが がっこうに きたの！", "A dragon at school? Ha ha!", "がっこうに ドラゴン？ あはは！"],
      ["One day, 〇〇.", "あるひ、〇〇。", "Wow! What a fun story!", "わあ！ たのしい おはなし！"],
    ]),
  ], ["I can't wait to read the end!", "おわりを よむのが まちきれない！"]),

  L(643, "kiko", [
    T("I finished The Shy Dragon! Did you finish it, too?", "『はずかしがりの ドラゴン』、よみおわったよ！ きみも よみおわった？", [
      ["Yes! At the end, they became friends.", "うん！ おわりに、ふたりは ともだちに なったね。", "Yes! I was so happy!", "うん！ すごく うれしかった！"],
      ["Yes! I finished it last night!", "うん！ きのうの よるに よみおわったよ！", "Great! Now we can talk about it!", "よかった！ これで いっしょに はなせるね！"],
    ]),
    T("Was Lulu scared of Ember?", "ルルは エンバーが こわかったの？", [
      ["A little. But finally, she liked him!", "ちょっとね。でも さいごには すきに なったの！", "Yes! Lulu has a big heart!", "うん！ ルルって こころが ひろいね！"],
      ["Yes, at first. But not at the end!", "うん、はじめはね。でも おわりには ちがったよ！", "Right! They became good friends!", "そうだね！ なかよしに なったね！"],
    ]),
    T("How did Lulu get home?", "ルルは どうやって いえに かえったの？", [
      ["Finally, Ember took Lulu home on his back.", "さいごに、エンバーが ルルを せなかに のせて つれて かえったの。", "On his back! So fun!", "せなかに のって！ たのしそう！"],
      ["Ember flew her home!", "エンバーが とんで つれて かえったの！", "Yes! Flying on a dragon!", "そう！ ドラゴンに のって そらを とぶの！"],
    ]),
    T("Did the villagers run away?", "むらの ひとたちは にげたの？", [
      ["No! The children cheered.", "ううん！ こどもたちが かんせいを あげたの。", "Hooray for Ember!", "エンバー、ばんざい！"],
      ["No. Everyone was happy!", "ううん。みんな よろこんだの！", "Right! Nobody was scared!", "そう！ だれも こわがらなかったね！"],
    ]),
    T("What did you think of the ending?", "おわりかたは どう おもった？", [
      ["The ending was happy!", "しあわせな おわりかた だった！", "I think so, too!", "わたしも そう おもう！"],
      ["The ending was really sweet.", "すごく あたたかい おわりかた だった。", "Yes! It made me smile!", "うん！ にっこり しちゃった！"],
      ["The ending was 〇〇.", "おわりかたは 〇〇 だった。", "I see! I loved it!", "そっか！ わたしは だいすき だったよ！"],
    ]),
  ], ["Happy endings are the best!", "しあわせな おわりかたって さいこう！"]),

  L(644, "birimo", [
    T("Professor Quill has a new story. Let me tell you! A boy named Tom saw a tiny door!", "クイルはかせの あたらしい おはなし だよ。おしえて あげる！ トムって いう おとこのこが ちいさな ドアを みつけたんだ！", [
      ["What happened next?", "それから どう なったの？", "He found a golden handle on the door!", "ドアに きんいろの とってを みつけたんだ！"],
      ["A tiny door? Can you tell me more?", "ちいさな ドア？ もっと くわしく おしえて くれる？", "Sure! The door had a golden handle!", "いいよ！ ドアには きんいろの とってが ついてたんだ！"],
    ]),
    T("The handle was shiny! Ask me more!", "とっては ピカピカ だったよ！ もっと きいて！", [
      ["Can you tell me more?", "もっと くわしく おしえて くれる？", "A cat was waiting by the door!", "ドアの そばで ネコが まって いたんだ！"],
      ["And then?", "それで？", "Then, Tom saw a cat by the door!", "それから、トムは ドアの そばに ネコを みつけたんだ！"],
    ]),
    T("The cat looked at Tom. Then it said, \"Come in!\"", "ネコは トムを みた。そして いったんだ。「はいって！」", [
      ["And then?", "それで？", "Tom opened the door very slowly!", "トムは とても ゆっくり ドアを あけたんだ！"],
      ["A talking cat? What happened next?", "しゃべる ネコ？ それから どう なったの？", "Yes! And Tom opened the door slowly!", "そう！ そして トムは ゆっくり ドアを あけたんだ！"],
    ]),
    T("Inside, there was a big library! It was full of books!", "なかには、おおきな としょかんが あったんだ！ ほんで いっぱい だったよ！", [
      ["Can you tell me more?", "もっと くわしく おしえて くれる？", "The books were flying like birds!", "ほんが とりみたいに とんで いたんだ！"],
      ["Wow! What happened next?", "わあ！ それから どう なったの？", "The books started to fly!", "ほんが とびはじめたんだ！"],
    ]),
    T("Professor Quill stopped there! What do you think of the story?", "クイルはかせは そこで おわりに したんだ！ この おはなし、どう おもう？", [
      ["It's really exciting! I want to know more!", "すごく わくわく する！ もっと しりたい！", "Me too! I want to hear the rest!", "ぼくも！ つづきが ききたいな！"],
      ["I love it! The flying books are so cool!", "だいすき！ とぶ ほんって すごく かっこいい！", "I want a flying book, too!", "ぼくも とぶ ほんが ほしいな！"],
      ["I think it's 〇〇.", "〇〇 だと おもう。", "I see! I like it, too!", "そっか！ ぼくも すきだよ！"],
    ]),
  ], ["Let's listen to the next part together!", "つづきを いっしょに きこうね！"]),

  L(645, "haru", [
    T("Can you retell The Shy Dragon in thirty seconds?", "『はずかしがりの ドラゴン』の あらすじを 30びょうで はなせる？", [
      ["Yes! I can do it!", "うん！ できるよ！", "OK! Ready, go!", "よし！ よーい、スタート！"],
      ["Sure! Let's try!", "いいよ！ やって みよう！", "Great! Ready, go!", "いいね！ よーい、スタート！"],
    ]),
    T("What's the story about?", "なんの おはなし？", [
      ["The story is about a shy dragon and a lost girl.", "はずかしがりの ドラゴンと まいごの おんなのこの おはなし。", "Good start!", "いい はじまり！"],
      ["The story is about a dragon named Ember.", "エンバーって いう ドラゴンの おはなし。", "Nice start!", "いい はじまり だね！"],
    ]),
    T("What happens first?", "さいしょに なにが おこるの？", [
      ["First, the dragon was alone. Then, he met a girl in the snow.", "まず、ドラゴンは ひとりぼっち だった。それから、ゆきの なかで おんなのこに あったの。", "Good! Keep going!", "いいね！ つづけて！"],
      ["First, Ember lived on a mountain. Then, he met Lulu.", "まず、エンバーは やまに すんで いた。それから、ルルに あったの。", "Nice! Keep going!", "いいよ！ つづけて！"],
    ]),
    T("And at the end?", "それで、おわりは？", [
      ["At the end, they became friends.", "おわりに、ふたりは ともだちに なったの。", "Done! Twenty-five seconds!", "おわり！ 25びょう！"],
      ["At the end, Ember took Lulu home.", "おわりに、エンバーが ルルを いえに つれて かえったの。", "Done! Twenty-eight seconds!", "おわり！ 28びょう！"],
    ]),
    T("That was fast! Was it easy?", "はやかったね！ かんたん だった？", [
      ["Yes! It was easy!", "うん！ かんたん だった！", "You're a great storyteller!", "きみって おはなしが じょうずだね！"],
      ["No, it was hard! But it was fun!", "ううん、むずかしかった！ でも たのしかった！", "You still did it! Amazing!", "それでも できたね！ すごい！"],
    ]),
    T("Now it's my turn! I'll retell The Magic Stone. Are you ready?", "こんどは ぼくの ばん！『まほうの いし』の あらすじを はなすね。じゅんびは いい？", [
      ["Yes! I'm ready!", "うん！ じゅんび できた！", "OK! Start the timer!", "よし！ タイマーを スタートして！"],
      ["Yes! Go, Haru!", "うん！ がんばって、ハル！", "Here I go!", "いくよ！"],
    ]),
  ], ["Retelling stories is so much fun!", "あらすじを はなすのって すごく たのしいね！"]),

  L(646, "riko", [
    T("Remember The Magic Stone? Kai is crying. Ask me about it!", "『まほうの いし』、おぼえてる？ カイが ないてるの。きいてみて！", [
      ["Why was Kai sad?", "カイは どうして かなしかったの？", "She lost her friend, Rusty the fox.", "ともだちの キツネの ラスティが いなく なったの。"],
      ["Why was she sad?", "どうして かなしかったの？", "Rusty the fox was gone!", "キツネの ラスティが いなく なったの！"],
    ]),
    T("What happened to Rusty? Do you remember?", "ラスティに なにが あったか、おぼえてる？", [
      ["Yes! There was a big storm. After that, he was gone.", "うん！ おおきな あらしが あって、その あと いなく なったの。", "Right. It was a scary storm.", "そうだね。こわい あらし だったね。"],
      ["Yes. He got lost in the storm.", "うん。あらしで まいごに なったの。", "That's right. Poor Rusty!", "そのとおり。かわいそうな ラスティ！"],
    ]),
    T("So, why was Kai sad?", "じゃあ、カイは どうして かなしかったの？", [
      ["She was sad because she lost her friend.", "ともだちが いなく なったから かなしかったの。", "Yes. Rusty was her best friend.", "うん。ラスティは いちばんの ともだち だったの。"],
      ["She was sad because Rusty was gone.", "ラスティが いなく なったから かなしかったの。", "Right. She missed him so much.", "そうだね。すごく あいたかったんだね。"],
    ]),
    T("How do you think she felt in the big forest?", "おおきな もりの なかで、カイは どんな きもち だったと おもう？", [
      ["I think she felt lonely because she was all alone.", "ひとりぼっち だったから、さびしかったと おもう。", "Me too. The forest was so big.", "わたしも そう おもう。もりは すごく おおきかったもんね。"],
      ["I think she felt scared because it was dark.", "くらかったから、こわかったと おもう。", "Yes. I'd be scared, too.", "うん。わたしも こわく なっちゃう。"],
    ]),
    T("What do you think Kai should do now?", "カイは これから どう したら いいと おもう？", [
      ["She should look for Rusty!", "ラスティを さがした ほうが いい！", "Yes! I hope she finds him!", "うん！ みつかると いいな！"],
      ["She should ask her friends for help!", "ともだちに たすけて もらった ほうが いい！", "Good idea! Friends can help!", "いい かんがえ！ ともだちなら たすけて くれるね！"],
    ]),
  ], ["Let's read on and find Rusty!", "つづきを よんで、ラスティを さがそう！"]),

  L(647, "kiko", [
    T("Look at this page. A hunter came to Ember's mountain. How did Ember feel?", "この ページを みて。かりゅうどが エンバーの やまに きたの。エンバーは どんな きもち だった？", [
      ["He was scared, so he ran away.", "エンバーは こわかった。だから にげたの。", "Yes. Poor Ember!", "うん。かわいそうな エンバー！"],
      ["He was scared because the hunter was big.", "かりゅうどが おおきかったから、こわかったの。", "Right. So he ran away!", "そうだね。だから にげたんだね！"],
    ]),
    T("Where did he go?", "エンバーは どこへ いったの？", [
      ["He hid in a cave.", "どうくつに かくれたの。", "Right! Nobody saw him for many days.", "そのとおり！ なんにちも だれにも みられなかったの。"],
      ["In a cave on the mountain.", "やまの どうくつの なか。", "Yes! He stayed there for many days.", "そう！ なんにちも そこに いたの。"],
    ]),
    T("Later, Lulu was cold. What did Ember do?", "その あと、ルルが さむがったの。エンバーは どう した？", [
      ["Lulu was cold, so Ember made a fire.", "ルルが さむかった。だから、エンバーが ひを おこしたの。", "Yes! So kind!", "そう！ やさしいね！"],
      ["He made a fire because she was cold.", "ルルが さむかったから、ひを おこしたの。", "Right! He was so kind to her!", "そのとおり！ ルルに とても やさしかったね！"],
    ]),
    T("Now tell me about you! When you're hungry, what do you do?", "こんどは きみの こと おしえて！ おなかが すいた とき、どう する？", [
      ["I'm hungry, so I eat a snack!", "おなかが すいた。だから おやつを たべるよ！", "Me too! I love snacks!", "わたしも！ おやつ だいすき！"],
      ["I'm hungry, so I eat a big rice ball!", "おなかが すいた。だから おおきな おにぎりを たべるよ！", "Yum! Rice balls are the best!", "おいしそう！ おにぎりって さいこう！"],
    ]),
    T("And when you're happy, what do you do?", "じゃあ、うれしい とき、どう する？", [
      ["I'm happy, so I sing a song!", "うれしい。だから うたを うたうよ！", "Ha ha! I want to sing with you!", "あはは！ いっしょに うたいたいな！"],
      ["I'm happy, so I dance!", "うれしい。だから おどるよ！", "I want to see your dance!", "きみの ダンス、みて みたいな！"],
      ["I'm happy, so I 〇〇.", "うれしい。だから 〇〇。", "That sounds fun!", "たのしそう！"],
    ]),
  ], ["Now I understand Ember better! Thanks!", "エンバーの きもちが よく わかったよ！ ありがとう！"]),

  L(648, "birimo", [
    T("Listen! The library clock is ringing! Look at that wall! What happened?", "きいて！ としょかんの とけいが なってる！ あの かべを みて！ なにが おこったの？", [
      ["When the bell rang, the door opened!", "ベルが なった とき、ドアが ひらいたよ！", "Wow! A secret door!", "わあ！ ひみつの ドア！"],
      ["Look! A door opened when the bell rang!", "みて！ ベルが なった とき、ドアが ひらいたよ！", "Yes! This library is magical!", "うん！ この としょかんは まほうの としょかん だね！"],
    ]),
    T("Let's go in together! What do you see?", "いっしょに はいろう！ なにが みえる？", [
      ["I see a big book on a table!", "テーブルの うえに おおきな ほんが ある！", "A big book! It looks very old!", "おおきな ほん！ すごく ふるそう！"],
      ["When I looked inside, I saw a big book!", "なかを みたら、おおきな ほんが あった！", "Me too! It's on a table!", "ぼくも みえた！ テーブルの うえに あるね！"],
    ]),
    T("When I touched the book, it started to glow! What should we do?", "ぼくが ほんに さわったら、ひかりはじめた！ どう しよう？", [
      ["When it stops, let's open it!", "とまったら、あけて みよう！", "OK! We can wait and see!", "うん！ まって みようね！"],
      ["Let's ask the owl when it stops glowing.", "ひかるのが とまったら、ふくろうに きいて みよう。", "Good idea! Professor Quill knows everything!", "いい かんがえ！ クイルはかせは なんでも しってるよ！"],
    ]),
    T("Now we can make our own story! When the bell rang, what happened?", "こんどは じぶんたちの おはなしを つくろう！ ベルが なった とき、なにが おこった？", [
      ["When the bell rang, a dragon came in!", "ベルが なった とき、ドラゴンが はいって きた！", "A dragon? Oh my!", "ドラゴン？ たいへん！"],
      ["When the bell rang, all the books flew!", "ベルが なった とき、ほんが ぜんぶ とんだ！", "Flying books! So cool!", "とぶ ほん！ かっこいい！"],
      ["When the bell rang, 〇〇.", "ベルが なった とき、〇〇。", "Wow! What a story!", "わあ！ すごい おはなし！"],
    ]),
    T("Tell me one more! What happens when the moon comes out?", "もう 1つ おしえて！ つきが でると なにが おこる？", [
      ["When the moon comes out, the owl wakes up!", "つきが でると、ふくろうが めを さますよ！", "Ha ha! Professor Quill is an owl!", "あはは！ クイルはかせも ふくろう だね！"],
      ["The books sing when the moon comes out!", "つきが でると、ほんが うたうよ！", "Singing books! I love it!", "うたう ほん！ すてき！"],
    ]),
  ], ["What a magical story!", "まほうみたいな おはなし だね！"]),

  L(649, "haru", [
    T("This book won't open! There's a lock on it. What can we do?", "この ほん、あかない！ かぎが かかってる。どう したら いい？", [
      ["If we find the key, we can open the book.", "もし かぎを みつけたら、ほんを あけられるよ。", "Yes! Let's look for it!", "そうだね！ さがそう！"],
      ["If we find the key, we can read it!", "かぎを みつけたら、よめるよ！", "Good idea! I want to read it!", "いい かんがえ！ よんで みたいな！"],
    ]),
    T("Look, there's a note. It says, \"The key is in a place full of feelings.\" What does that mean?", "みて、メモが ある。「かぎは きもちで いっぱいの ばしょに ある」って かいて ある。どういう いみ？", [
      ["If we look carefully, we will find a clue.", "よく みれば、てがかりが みつかるよ。", "Good thinking!", "いい かんがえ！"],
      ["If we ask Professor Quill, we will find out!", "クイルはかせに きけば、わかるよ！", "Good idea! He knows a lot!", "いい かんがえ！ はかせは ものしり だもんね！"],
    ]),
    T("Now you ask me something!", "こんどは きみが なにか きいて！", [
      ["What will happen if we open it?", "あけたら どう なるのかな？", "Maybe a story will come alive!", "おはなしが ほんとうに なるかも！"],
      ["What will happen if we can't find the key?", "もし かぎが みつからなかったら、どう なるの？", "Then we'll look again tomorrow!", "そしたら あした また さがそう！"],
    ]),
    T("I think a dragon is inside the book! If a dragon comes out, what will you do?", "ほんの なかに ドラゴンが いると おもう！ もし ドラゴンが でて きたら、どう する？", [
      ["If a dragon comes out, I will say hello!", "もし ドラゴンが でて きたら、こんにちはって いうよ！", "Ha ha! I hope it's Ember!", "あはは！ エンバーだと いいな！"],
      ["If a dragon comes out, I will run away!", "もし ドラゴンが でて きたら、にげるよ！", "Ha ha! Me too!", "あはは！ ぼくも！"],
    ]),
    T("OK! Where should we look for the key?", "よし！ どこで かぎを さがそうか？", [
      ["Let's look in the Picture Book Room!", "えほんの へやで さがそう！", "Good idea! Picture books are full of feelings!", "いい かんがえ！ えほんは きもちで いっぱい だね！"],
      ["Under the big table!", "おおきな テーブルの した！", "OK! I'll check!", "わかった！ みて みるね！"],
    ]),
  ], ["If we work together, we will find it!", "いっしょに がんばれば、きっと みつかるよ！"]),

  L(650, "riko", [
    T("Let's make a feelings map for Lulu! How did she feel at first?", "ルルの きもちの ちずを つくろう！ はじめは どんな きもち だった？", [
      ["At first, she felt lonely.", "はじめは、さびしかったの。", "Yes. She was lost in the snow.", "うん。ゆきの なかで まいごに なってたもんね。"],
      ["At first, she felt scared.", "はじめは、こわかったの。", "Right. The snow was so deep.", "そうだね。ゆきが すごく ふかかったもんね。"],
    ]),
    T("And how did she feel later?", "じゃあ、あとで どんな きもちに なった？", [
      ["Later, she felt happy.", "あとで、しあわせに なったの。", "Happy! I'll draw a big smile!", "しあわせ！ おおきな えがおを かくね！"],
      ["Later, she felt safe and warm.", "あとで、あんしんして あたたかく なったの。", "Safe and warm! Nice!", "あんしんして あたたかい！ いいね！"],
    ]),
    T("Why did her feelings change?", "どうして きもちが かわったの？", [
      ["Her feelings changed because she found a friend.", "ともだちが できたから、きもちが かわったの。", "Yes! Ember was a great friend!", "そう！ エンバーは すてきな ともだち だったね！"],
      ["Her feelings changed because Ember helped her.", "エンバーが たすけて くれたから、きもちが かわったの。", "Right! Ember was so kind!", "そのとおり！ エンバーは とても やさしかったね！"],
    ]),
    T("Now let's make a map for Ember! How did he feel at first?", "こんどは エンバーの ちずを つくろう！ はじめは どんな きもち だった？", [
      ["At first, he felt shy and lonely.", "はじめは、はずかしくて さびしかったの。", "Yes. Nobody knew his name.", "うん。だれも なまえを しらなかったもんね。"],
      ["He felt sad.", "かなしかったの。", "Poor Ember.", "かわいそうな エンバー。"],
    ]),
    T("And at the end?", "それで、おわりには？", [
      ["At the end, he felt happy!", "おわりには、しあわせに なったの！", "Yes! He had a friend!", "そう！ ともだちが できたもんね！"],
      ["He felt proud!", "ほこらしい きもち だったの！", "Proud! I like that word!", "ほこらしい！ その ことば すき！"],
    ]),
    T("Look! What's that on the back of the map? It's shiny!", "みて！ ちずの うらに ある あれは なに？ ピカピカ してる！", [
      ["It's a key!", "かぎ だ！", "A key! The feelings map was the place!", "かぎ！ きもちの ちずが その ばしょ だったんだ！"],
      ["A key! Let's try it on the book!", "かぎ だ！ ほんに ためして みよう！", "Yes! Come on!", "うん！ いこう！"],
    ]),
  ], ["Our feelings map helped us find the key!", "きもちの ちずの おかげで かぎが みつかったね！"]),

  L(651, "kiko", [
    T("Look at this book. A boy is in the sea! What did he shout?", "この ほんを みて。おとこのこが うみに いるの！ なんて さけんだと おもう？", [
      ["\"Help!\" shouted the boy.", "「たすけて！」と おとこのこは さけんだ。", "Yes! He was so scared!", "そう！ すごく こわかったんだね！"],
      ["He shouted, \"Help me!\"", "「たすけて！」って さけんだの。", "Yes! He needs help!", "そう！ たすけが ひつようなの！"],
    ]),
    T("Then, a big whale came. What did the whale say?", "そこへ、おおきな クジラが きたの。クジラは なんて いった？", [
      ["\"I'm here,\" said the whale.", "「ここに いるよ」と クジラは いった。", "Yes! What a kind whale!", "そう！ なんて やさしい クジラ！"],
      ["\"Don't worry,\" said the whale.", "「しんぱい しないで」と クジラは いった。", "Nice! That's kind!", "いいね！ やさしいね！"],
    ]),
    T("The boy rode on the whale's back. Then he said thank you very quietly. How do we say that?", "おとこのこは クジラの せなかに のったの。そして とても ちいさな こえで ありがとうって いったの。どう いえば いい？", [
      ["\"Thank you,\" whispered the boy.", "「ありがとう」と おとこのこは ささやいた。", "Perfect! Whispering is very quiet!", "ばっちり！ ささやくって、しずかな こえの ことだね！"],
      ["\"Thank you, big whale,\" whispered the boy.", "「ありがとう、おおきな クジラさん」と おとこのこは ささやいた。", "Nice! Very quiet and kind!", "いいね！ とても しずかで やさしい！"],
    ]),
    T("Now we can make our own story! A little cat is up in a tree. What does she shout?", "こんどは じぶんたちの おはなしを つくろう！ ちいさな ネコが きの うえに いるの。なんて さけぶ？", [
      ["\"Help!\" shouted the cat.", "「たすけて！」と ネコは さけんだ。", "Oh no! The poor cat!", "たいへん！ かわいそうな ネコ！"],
      ["\"I can't get down!\" shouted the cat.", "「おりられない！」と ネコは さけんだ。", "Poor little cat!", "かわいそうな こねこ！"],
    ]),
    T("Then, a bird came. What did the bird say to the cat?", "そこへ、とりが きたの。とりは ネコに なんて いった？", [
      ["\"Don't be scared,\" said the bird.", "「こわがらないで」と とりは いった。", "So kind!", "やさしいね！"],
      ["\"Follow me,\" whispered the bird.", "「ついて きて」と とりは ささやいた。", "A quiet bird! Nice!", "しずかな とり！ いいね！"],
    ]),
  ], ["What a fun story! You're a real storyteller!", "たのしい おはなし！ おはなしづくりの 名人だね！"]),

  L(652, "birimo", [
    T("Let's play Who Said It! Here's line one. \"Thank you for saving me.\" Who said it?", "「だれの セリフ？」ゲームを しよう！ 1つめの セリフ だよ。「たすけて くれて ありがとう」。だれが いった？", [
      ["Lulu did! She said, \"Thank you for saving me.\"", "ルルだよ！「たすけて くれて ありがとう」って いったの。", "Right! She said it to Ember!", "せいかい！ エンバーに いったんだね！"],
      ["Lulu did!", "ルルだよ！", "That's right!", "そのとおり！"],
    ]),
    T("Next line! \"Wow! The stone is glowing!\" Who said that?", "つぎの セリフ！「わあ！ いしが ひかってる！」だれが いった？", [
      ["Lord Grim did! He wanted the stone.", "グリムきょうだよ！ いしが ほしかったの。", "Yes! Great memory!", "そう！ よく おぼえてるね！"],
      ["Was it Kai?", "カイ かな？", "Good guess! But it was Lord Grim!", "いい よそう！ でも グリムきょう だったんだ！"],
    ]),
    T("Now give me a line! Ask me!", "こんどは きみが セリフを だして！ きいてみて！", [
      ["Who said, \"Can I be your friend?\"", "「ともだちに なって くれる？」って いったのは だれ？", "Ember did! He asked Lulu!", "エンバーだよ！ ルルに きいたんだ！"],
      ["Who said, \"I'm here\"?", "「ここに いるよ」って いったのは だれ？", "The whale did! In the sea story!", "クジラだよ！ うみの おはなしの！"],
    ]),
    T("My turn again! \"Don't be scared. I'll take you home.\" Who said it?", "また ぼくの ばん！「こわがらないで。いえまで つれて いって あげる」。だれが いった？", [
      ["Ember did!", "エンバーだよ！", "Yes! He said it to Lulu!", "そう！ ルルに いったんだ！"],
      ["Ember did! He said, \"I'll take you home.\"", "エンバーだよ！「いえまで つれて いって あげる」って いったの。", "Perfect! You remember everything!", "ばっちり！ ぜんぶ おぼえてるね！"],
    ]),
    T("That was fun! Who won the game?", "たのしかった！ ゲームは だれの かち？", [
      ["We both did!", "ふたりとも だよ！", "Ha ha! Yes, we're both winners!", "あはは！ うん、ふたりとも かちだね！"],
      ["I did!", "わたしだよ！", "Yes! You were great!", "うん！ すごかったよ！"],
    ]),
  ], ["You're a Who Said It champion!", "きみは「だれの セリフ？」の チャンピオンだね！"]),

  L(653, "haru", [
    T("Let's play a feelings game! I say a feeling, and you read the line. Ready?", "きもちの ゲームを しよう！ ぼくが きもちを いうから、きみが セリフを よんでね。いい？", [
      ["Ready! Let's read it with feeling.", "いいよ！ きもちを こめて よもう。", "Great! Here we go!", "いいね！ いくよ！"],
      ["Yes! I'm ready!", "うん！ じゅんび できた！", "OK! First one!", "よし！ 1つめ！"],
    ]),
    T("Here's a sad page. Lulu lost her mom in the snow. How do we read it?", "これは かなしい ページ。ルルは ゆきの なかで ママと はぐれちゃったの。どう よむ？", [
      ["\"Oh no!\" she cried sadly.", "「ああ、どうしよう！」と かのじょは かなしそうに さけんだ。", "Wow! I feel so sad now!", "わあ！ すごく かなしく なった！"],
      ["Oh no! Where's my mom?", "どうしよう！ ママは どこ？", "So sad! You sound just like Lulu!", "かなしい！ ほんとうに ルル みたい！"],
    ]),
    T("Lulu sees Ember in this picture. Ask me about her!", "この えでは、ルルが エンバーを みてるよ。ルルの こと、きいてみて！", [
      ["How does she feel?", "ルルは どんな きもち？", "She's surprised! A dragon is here!", "びっくり してるよ！ ドラゴンが いるんだもん！"],
      ["How does Lulu feel?", "ルルは どんな きもち？", "She's a little scared! He's so big!", "ちょっと こわがってるよ！ すごく おおきいから！"],
    ]),
    T("Now say \"Oh no!\" in surprise. A dragon is at the door!", "こんどは びっくりした きもちで「Oh no!」って いって。ドアの ところに ドラゴンが いるよ！", [
      ["Oh no! A dragon is at the door!", "ええっ！ ドアの ところに ドラゴンが いる！", "Ha ha! You sound so surprised!", "あはは！ すごく びっくり してるみたい！"],
      ["Oh no! Run, run!", "うわっ！ にげて、にげて！", "Ha ha! Same words, but so different!", "あはは！ おなじ ことばなのに ぜんぜん ちがう！"],
    ]),
    T("Last one! Say it happily. \"Hooray! We fixed the robot!\"", "さいご！ うれしい きもちで いって。「ばんざい！ ロボットを なおしたよ！」", [
      ["Hooray! We fixed the robot!", "ばんざい！ ロボットを なおしたよ！", "Yes! You sound so happy!", "うん！ すごく うれしそう！"],
      ["Hooray! The robot works again!", "ばんざい！ ロボットが また うごいた！", "I can hear your big smile!", "きみの えがおが きこえるよ！"],
    ]),
  ], ["Reading with feeling is so much fun!", "きもちを こめて よむのって すごく たのしいね！"]),

  L(654, "riko", [
    T("The little children are here! Can you tell them a story?", "ちいさい 子たちが きたよ！ おはなしを して あげて くれる？", [
      ["Sure! Once upon a time, there was a little fox.", "いいよ！ むかしむかし、ちいさな きつねが いました。", "A little fox! They're listening!", "ちいさな きつね！ みんな きいてるよ！"],
      ["OK! Once upon a time, there was a big bear.", "うん！ むかしむかし、おおきな クマが いました。", "A big bear! The children love bears!", "おおきな クマ！ こどもたち、クマが だいすき！"],
      ["Sure! Once upon a time, there was 〇〇.", "いいよ！ むかしむかし、〇〇 が いました。", "Oh! The children look excited!", "わあ！ こどもたち、わくわく してる！"],
    ]),
    T("Great start! Who came next?", "いい はじまり！ つぎに だれが きたの？", [
      ["The moon! \"Hello,\" said the moon.", "おつきさま！「こんにちは」と おつきさまは いいました。", "The moon! So pretty!", "おつきさま！ きれいだね！"],
      ["A little bird! \"Hello,\" said the bird.", "ことり！「こんにちは」と ことりは いいました。", "A bird! The children are smiling!", "ことり！ こどもたち、にこにこ してる！"],
    ]),
    T("Then what happened?", "それから どう なったの？", [
      ["They played together all night!", "ひとばんじゅう いっしょに あそびました！", "How fun!", "たのしそう！"],
      ["They became good friends!", "なかよしに なりました！", "That's so sweet!", "すてきだね！"],
    ]),
    T("The children want to see the pictures! How should you hold the book?", "こどもたちが えを みたいって！ ほんは どう もったら いい？", [
      ["Like this! Then everyone can see.", "こう！ そうすれば みんなに みえるよ。", "Perfect! They can all see now!", "ばっちり！ これで みんな みえるね！"],
      ["I'll hold it this way!", "こっちむきに もつね！", "Great! Now everyone can see!", "いいね！ これで みんな みえるよ！"],
    ]),
    T("Now finish the story!", "じゃあ、おはなしを おわらせて！", [
      ["The end. Did you like the story?", "おしまい。おはなし、たのしかった？", "The children are clapping! They loved it!", "こどもたちが はくしゅ してる！ だいすき だって！"],
      ["And they lived happily ever after. The end!", "そして いつまでも しあわせに くらしました。おしまい！", "The children are smiling! So cute!", "こどもたち、にこにこ してる！ かわいい！"],
    ]),
  ], ["You're a great storyteller!", "きみって おはなしを よむのが じょうずだね！"]),

  L(655, "kiko", [
    T("Let's do a play of The Shy Dragon! I'll be the narrator. Will you be Ember?", "『はずかしがりの ドラゴン』の げきを しよう！ わたしは ナレーター。きみは エンバーに なって くれる？", [
      ["Sure! I'll be Ember!", "いいよ！ エンバーに なる！", "Great! You'll be a great dragon!", "やった！ すてきな ドラゴンに なるね！"],
      ["OK! I'll be the shy dragon!", "うん！ はずかしがりの ドラゴンに なる！", "Great! A shy, gentle dragon!", "やった！ はずかしがりで やさしい ドラゴン！"],
    ]),
    T("Birimo will be Lulu! Are you ready?", "ルルは ビリモが やるよ！ じゅんびは いい？", [
      ["Yes! Let's start from the beginning.", "うん！ はじめから やろう。", "OK! Here we go!", "よし！ はじめるよ！"],
      ["Yes! I'm ready!", "うん！ じゅんび できた！", "Great! Here we go!", "いいね！ はじめるよ！"],
    ]),
    T("One snowy day, Lulu was lost on the mountain. Ember saw her. What does Ember say?", "ある ゆきの ひ、ルルは やまで まいごに なりました。エンバーは ルルを みつけました。エンバーは なんて いう？", [
      ["\"Who are you?\" asked the dragon.", "「きみは だれ？」と ドラゴンは たずねました。", "Great line! You sound like a real dragon!", "いい セリフ！ ほんものの ドラゴン みたい！"],
      ["Who are you? Don't be scared.", "きみは だれ？ こわがらないで。", "So gentle! Nice!", "とても やさしい！ いいね！"],
    ]),
    T("Then Lulu said, \"I'm lost! I want to go home!\" What does Ember say next?", "すると ルルは いいました。「まいごなの！ おうちに かえりたい！」エンバーは つぎに なんて いう？", [
      ["Don't worry. I'll take you home.", "しんぱい しないで。おうちまで つれて いって あげる。", "So kind! Lulu is smiling!", "やさしい！ ルルが にっこり してる！"],
      ["Get on my back! Let's fly!", "せなかに のって！ とぼう！", "Wow! You're flying!", "わあ！ とんでる！"],
    ]),
    T("Ember and Lulu flew to the village. The villagers are scared! What does Ember say?", "エンバーと ルルは むらまで とんで きました。むらの ひとたちは こわがって います！ エンバーは なんて いう？", [
      ["Don't be scared! I'm a friendly dragon!", "こわがらないで！ ぼくは やさしい ドラゴンだよ！", "The villagers are cheering!", "むらの ひとたちが よろこんでる！"],
      ["Hello, everyone! I brought Lulu home!", "みなさん、こんにちは！ ルルを つれて かえったよ！", "Everyone is so happy!", "みんな すごく うれしそう！"],
    ]),
    T("The play is over! How do you feel?", "げきが おわったよ！ どんな きもち？", [
      ["I'm so happy! That was fun!", "すごく うれしい！ たのしかった！", "Me too! You were a great Ember!", "わたしも！ すてきな エンバー だったよ！"],
      ["I feel great! I want to do it again!", "さいこうの きもち！ また やりたい！", "OK! Next time, we can try another story!", "いいよ！ つぎは べつの おはなしも やって みよう！"],
    ]),
  ], ["Bravo! What a wonderful play!", "ブラボー！ すてきな げき だったね！"]),

  L(656, "birimo", [
    T("The key worked! But there's another lock. Look, three empty spaces! How do we open it?", "かぎが あいた！ でも もう 1つ かぎが かかってる。みて、あいて いる ところが 3つ！ どうやって あけるの？", [
      ["We need three words to open it!", "あけるには ことばが 3つ いるんだよ！", "Right! Let's find them!", "そうだね！ さがそう！"],
      ["We need the magic words to open it!", "あけるには まほうの ことばが いるんだよ！", "Yes! Let's think hard!", "うん！ よく かんがえよう！"],
    ]),
    T("Here's my first riddle! Ember and Lulu have it together. What's the first word?", "1つめの なぞなぞ だよ！ エンバーと ルルが いっしょに もってる もの。1つめの ことばは なに？", [
      ["I think the answer is friendship because they're friends.", "こたえは ゆうじょう だと おもう。ふたりは ともだち だから。", "That's right! Friendship!", "せいかい！ ゆうじょう！"],
      ["Can you give me a hint?", "ヒントを くれる？", "Sure! Ember and Lulu are best friends! So, it's friendship!", "いいよ！ エンバーと ルルは なかよし だよね！ だから、ゆうじょう！"],
    ]),
    T("Riddle two! Kai had it in the storm. She was scared, but she was brave. What's the second word?", "なぞなぞ 2！ カイは あらしの なかで それを もって いた。こわかったけど、ゆうかんだったよ。2つめの ことばは なに？", [
      ["I think the answer is courage because Kai was brave.", "こたえは ゆうき だと おもう。カイは ゆうかん だったから。", "Yes! Courage!", "そう！ ゆうき！"],
      ["Is it courage?", "ゆうき かな？", "Yes! Kai had so much courage!", "そう！ カイには ゆうきが たくさん あったね！"],
    ]),
    T("Last riddle! Mira has lots of it. She has so many ideas! What's the third word?", "さいごの なぞなぞ！ ミラは それを たくさん もってる。アイデアが いっぱい なんだ！ 3つめの ことばは なに？", [
      ["I think the answer is imagination because Mira has many ideas.", "こたえは そうぞうりょく だと おもう。ミラは アイデアが いっぱい だから。", "Correct! Imagination!", "せいかい！ そうぞうりょく！"],
      ["Is it imagination?", "そうぞうりょく かな？", "Yes! Great thinking!", "そう！ よく かんがえたね！"],
    ]),
    T("Now say them together! Ready?", "さあ、いっしょに いって！ いい？", [
      ["Friendship! Courage! Imagination!", "ゆうじょう！ ゆうき！ そうぞうりょく！", "Look! The book is opening!", "みて！ ほんが ひらいて いく！"],
      ["Ready! Friendship, courage, imagination!", "いいよ！ ゆうじょう、ゆうき、そうぞうりょく！", "It's opening! We did it!", "ひらいた！ やったね！"],
    ]),
  ], ["You solved the riddles! Hooray!", "なぞなぞが とけたね！ ばんざい！"]),

  L(657, "haru", [
    T("Here's a story with no ending! A little dragon named Sparky got lost in a forest. He made a wish. What happens next?", "おわりの ない おはなし だよ！ スパーキーって いう ちいさな ドラゴンが もりで まいごに なったの。ねがいごとを したんだ。それから どう なる？", [
      ["In my ending, the stars show him the way home.", "わたしの おわりかたでは、ほしが おうちへの みちを おしえて くれるの。", "The stars! What a beautiful idea!", "ほし！ すてきな アイデア！"],
      ["In my ending, a friendly giant carries him home.", "わたしの おわりかたでは、やさしい きょじんが おうちまで はこんで くれるの。", "A giant! That's fun!", "きょじん！ たのしいね！"],
      ["In my ending, 〇〇.", "わたしの おわりかたでは、〇〇。", "Oh, I like your ending!", "わあ、その おわりかた すき！"],
    ]),
    T("Who is waiting for Sparky at home?", "おうちで スパーキーを まって いるのは だれ？", [
      ["Maybe his mother is waiting for him.", "たぶん おかあさんが まって いるよ。", "Yes! She misses him so much!", "そう！ すごく あいたがって いるね！"],
      ["Maybe his friends are waiting!", "たぶん ともだちが まって いるよ！", "I hope so!", "そうだと いいな！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいて！", [
      ["What's your ending?", "きみの おわりかたは？", "In my ending, the dragon flies home. The stars show him the way!", "ぼくの おわりかたでは、ドラゴンは いえに とんで かえるんだ。ほしが みちを おしえて くれるの！"],
      ["Haru, what's your ending?", "ハル、きみの おわりかたは？", "The dragon flies home! The stars show him the way.", "ドラゴンは いえに とんで かえるんだ！ ほしが みちを おしえて くれるの。"],
    ]),
    T("Do you think Sparky will be happy?", "スパーキーは しあわせに なると おもう？", [
      ["Yes! Maybe he will have a party!", "うん！ たぶん パーティーを するよ！", "A party! Yay!", "パーティー！ やったー！"],
      ["Yes! Maybe he will hug his mom!", "うん！ たぶん ママを ぎゅっと するよ！", "That's so sweet!", "すてきだね！"],
    ]),
    T("Which ending do you like the best?", "どの おわりかたが いちばん すき？", [
      ["I like my ending the best!", "じぶんの おわりかたが いちばん すき！", "Ha ha! Every ending is special!", "あはは！ どの おわりかたも とくべつ だね！"],
      ["I like Haru's ending the best!", "ハルの おわりかたが いちばん すき！", "Thanks! Endings are so fun!", "ありがとう！ おわりかたって たのしいね！"],
    ]),
  ], ["Let's share our endings with everyone!", "じぶんたちの おわりかたを みんなに はなそう！"]),

  L(658, "riko", [
    T("Let's make a book card! What's the title of your book?", "ほんの しょうかいカードを つくろう！ きみの ほんの タイトルは？", [
      ["Title: The Shy Dragon.", "タイトル：『はずかしがりの ドラゴン』。", "Great book!", "いい ほん だよね！"],
      ["Title: Beep, the Lost Robot.", "タイトル：『まいごの ロボット ビープ』。", "Oh, I know that one!", "あっ、その ほん しってる！"],
      ["Title: 〇〇.", "タイトル：〇〇。", "Nice! Write it big!", "いいね！ おおきく かいてね！"],
    ]),
    T("What's it about?", "なんの おはなし？", [
      ["It's about friendship.", "ゆうじょうの おはなし。", "Friendship! I love stories about friends!", "ゆうじょう！ ともだちの おはなし、だいすき！"],
      ["It's about a big adventure!", "おおきな ぼうけんの おはなし！", "An adventure! Exciting!", "ぼうけん！ わくわく する！"],
      ["It's about 〇〇.", "〇〇 の おはなし。", "Oh, that sounds good!", "わあ、よさそう！"],
    ]),
    T("What's your favorite part?", "すきな ところは どこ？", [
      ["My favorite part is the ending!", "いちばん すきな ところは おわりかた！", "Endings are the best part!", "おわりかたって いちばん いい ところ だよね！"],
      ["My favorite part is the middle. It's so exciting!", "いちばん すきな ところは なかごろ。すごく わくわく するの！", "I want to read it now!", "いますぐ よみたく なった！"],
    ]),
    T("How many stars do you give it?", "ほしは いくつ つける？", [
      ["Five stars, of course!", "もちろん ほし 5つ！", "Wow, five stars!", "わあ、ほし 5つ！"],
      ["Four stars! It's really good!", "ほし 4つ！ すごく いいよ！", "Four stars! Nice!", "ほし 4つ！ いいね！"],
    ]),
    T("Last line! Why should I read it?", "さいごの 1ぎょう！ どうして わたしが よんだ ほうが いいの？", [
      ["You should read it because it's exciting.", "わくわく するから よんで みてね。", "OK! I'll borrow it today!", "わかった！ きょう かりるね！"],
      ["You should read it because the ending is happy.", "さいごが ハッピーエンド だから よんで みてね。", "I love happy endings!", "ハッピーエンド、だいすき！"],
      ["You should read it because 〇〇.", "〇〇 だから よんで みてね。", "OK! I'll read it soon!", "わかった！ すぐ よむね！"],
    ]),
  ], ["Your book card looks great!", "きみの しょうかいカード、すてきだね！"]),

  L(659, "kiko", [
    T("This is the New Books Corner. Remember the cat book? What's it about?", "ここは しんかんコーナー。ネコの ほん、おぼえてる？ なんの おはなし だった？", [
      ["It's about a brave cat. She sails across the sea.", "ゆうかんな ネコの おはなし。うみを わたるの。", "Yes! What a great memory!", "そう！ よく おぼえてるね！"],
      ["It's about a cat on a big adventure!", "おおきな ぼうけんを する ネコの おはなし！", "Right! There was a big storm, too!", "そのとおり！ おおきな あらしも あったね！"],
    ]),
    T("And here's the Picture Book Room! Who's the main character of The Shy Dragon?", "そして ここが えほんの へや！『はずかしがりの ドラゴン』の しゅじんこうは だれ？", [
      ["The main character is Ember.", "しゅじんこうは エンバー。", "Yes! The shy dragon!", "そう！ はずかしがりの ドラゴン！"],
      ["It's a shy dragon named Ember.", "エンバーって いう はずかしがりの ドラゴン。", "That's right!", "そのとおり！"],
    ]),
    T("What happened at the end?", "おわりは どう なった？", [
      ["At the end, Ember and Lulu became friends.", "おわりに、エンバーと ルルは ともだちに なったの。", "Yes! I love that ending!", "そう！ あの おわりかた だいすき！"],
      ["At the end, Ember took Lulu home.", "おわりに、エンバーが ルルを いえに つれて かえったの。", "On his back! So cute!", "せなかに のせて かえったんだよね！ かわいい！"],
    ]),
    T("Look, here's The Magic Stone! How did Kai feel after the storm?", "みて、『まほうの いし』が ある！ あらしの あと、カイは どんな きもち だった？", [
      ["I think she felt lonely because Rusty was gone.", "ラスティが いなく なったから、さびしかったと おもう。", "Yes. Poor Kai.", "うん。かわいそうな カイ。"],
      ["I think she felt sad because she lost her friend.", "ともだちが いなく なったから、かなしかったと おもう。", "Right. But she never gave up!", "そうだね。でも ぜったいに あきらめなかったね！"],
    ]),
    T("Which place in the library do you like the best?", "としょかんの なかで どこが いちばん すき？", [
      ["I like the secret room the best!", "ひみつの へやが いちばん すき！", "Me too! It was so exciting!", "わたしも！ すごく わくわく したね！"],
      ["I like the Picture Book Room!", "えほんの へやが すき！", "It's so cozy there!", "あそこは すごく いごこちが いいよね！"],
    ]),
    T("Now it's time to say goodbye to Professor Quill. What do you want to say?", "そろそろ クイルはかせに さよならを いう じかん。なんて いいたい？", [
      ["Thank you for everything, Professor Quill!", "クイルはかせ、いろいろ ありがとう！", "Look! He's waving his wings!", "みて！ はねを ふってるよ！"],
      ["Thank you! We'll come back to read more!", "ありがとう！ また ほんを よみに くるね！", "Look! He's nodding and smiling!", "みて！ うなずいて にっこり してるよ！"],
    ]),
  ], ["Goodbye, Amber Library!", "さようなら、こはくの としょかん！"]),

  L(660, "birimo", [
    T("Welcome to the Book Festival! I'm your host today! Which story will you talk about?", "ブックフェスティバルへ ようこそ！ きょうの しかいは ぼくだよ！ どの おはなしを しょうかいする？", [
      ["I'll talk about The Magic Stone!", "『まほうの いし』を しょうかいするよ！", "Great choice!", "いい えらびかた！"],
      ["The Magic Stone! It's my favorite!", "『まほうの いし』！ いちばん すきな おはなし！", "Mine too! I can't wait to hear about it!", "ぼくも！ はなしを きくのが たのしみ！"],
    ]),
    T("What's the story about?", "なんの おはなし？", [
      ["It's about a brave girl and a clever fox.", "ゆうかんな おんなのこと かしこい キツネの おはなし。", "Sounds exciting!", "わくわく するね！"],
      ["It's about a magic stone and a big storm!", "まほうの いしと おおきな あらしの おはなし！", "A storm! How exciting!", "あらし！ わくわく する！"],
    ]),
    T("Who's the main character?", "しゅじんこうは だれ？", [
      ["The main character is Kai. She's brave and kind.", "しゅじんこうは カイ。ゆうかんで やさしいの。", "Kai! Everyone loves her!", "カイ！ みんな カイが だいすき！"],
      ["The main character is a girl named Kai.", "しゅじんこうは カイって いう おんなのこ。", "Kai! What a hero!", "カイ！ すごい ヒーロー！"],
    ]),
    T("Is there a villain?", "わるものは いる？", [
      ["Yes! Lord Grim. He tried to steal the stone.", "うん！ グリムきょう。いしを ぬすもうと したの。", "Oh no! What a bad guy!", "ええっ！ わるい やつ！"],
      ["Yes! Lord Grim wanted the magic stone.", "うん！ グリムきょうは まほうの いしが ほしかったの。", "He's so greedy!", "すごく よくばり だね！"],
    ]),
    T("What happened at the end? Don't tell everything!", "さいごは どう なったの？ ぜんぶは いわないでね！", [
      ["At the end, Kai protected the stone!", "さいごに、カイが いしを まもったの！", "Hooray for Kai!", "カイ、ばんざい！"],
      ["It's a secret! You should read it!", "ひみつ！ よんで みてね！", "Ha ha! Now everyone wants to read it!", "あはは！ みんな よみたく なったよ！"],
    ]),
    T("Wonderful! Now finish your talk with a great last line!", "すばらしい！ さいごの ひとことで しめくくって！", [
      ["This story is about courage. I loved it!", "これは ゆうきの おはなしです。すごく よかったです！", "Everyone is clapping! Great talk!", "みんな はくしゅ してるよ！ すてきな はっぴょう！"],
      ["This story is about friendship. I loved it!", "これは ゆうじょうの おはなしです。すごく よかったです！", "What a great talk! Everyone loved it!", "すてきな はっぴょう！ みんな だいすき だって！"],
    ]),
  ], ["Thank you for coming to the Book Festival!", "ブックフェスティバルに きて くれて ありがとう！"]),
];
