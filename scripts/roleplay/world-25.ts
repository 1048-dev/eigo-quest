/**
 * run20 A: ワールド25（L721〜750・なぞときの どうくつ）の ロールプレイだいほん。
 * しょう4（4〜6 ターン）。ほとんど 5 ターン、ふりかえり・はっぴょうの L725・L730・L735・L740・L745・L749・L750 と
 * こうたい（Now let's switch!）の ある L733 は 6 ターン。
 * あいての セリフの あとに こどもが こたえ、あいては その こたえに はんのう する。
 * にほんごは ひらがな・カタカナ だけ（ワールド1〜22 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_25: LessonRolePlay[] = [
  L(721, "haru", [
    T("Wow, we're inside the cave now! What do you think?", "わあ、どうくつの なかに はいったよ！ どう おもう？", [
      ["Wow! It's dark in here. Turn on your flashlight.", "わあ！ ここ、くらいね。かいちゅうでんとうを つけて。", "OK! Click! Now we can see.", "わかった！ カチッ！ これで みえるね。"],
      ["Where are we? It's so dark!", "ここ、どこ？ すごく くらい！", "Good question! Let me turn on my flashlight. Click!", "いい しつもん！ かいちゅうでんとうを つけるね。カチッ！"],
    ]),
    T("Look, there's an old sign on the wall. Can you read it?", "みて、かべに ふるい かんばんが あるよ。よめる？", [
      ["Yes! We're in the Cave of Riddles.", "うん！ ここは なぞときの どうくつ だよ。", "The Cave of Riddles! I love riddles!", "なぞときの どうくつ！ なぞなぞ だいすき！"],
      ["Sure! It says, “Cave of Riddles.”", "いいよ！「なぞときの どうくつ」って かいて ある。", "Riddles? This is exciting!", "なぞなぞ？ わくわく するね！"],
    ]),
    T("I want to look in that tunnel over there. Let's split up!", "あっちの トンネルを みて みたいな。わかれて さがそう！", [
      ["No! Stay close. Don't go alone.", "だめ！ そばに いて。ひとりで いかないで。", "You're right. I'll stay with you.", "そうだね。きみと いっしょに いるよ。"],
      ["Wait! It's dark. Let's go together!", "まって！ くらいよ。いっしょに いこう！", "OK! I'll stay with you.", "わかった！ きみと いっしょに いるよ。"],
    ]),
    T("Shine your light on the walls. What can you see?", "かべを てらして みて。なにが みえる？", [
      ["I can see big rocks!", "おおきな いわが みえる！", "Big rocks! Be careful!", "おおきな いわ！ きを つけてね！"],
      ["I can see an old painting!", "ふるい えが みえる！", "A painting? It looks very old!", "えが あるの？ すごく ふるそう！"],
      ["I can see 〇〇!", "〇〇 が みえる！", "Wow! This cave is full of surprises!", "わあ！ この どうくつは びっくりが いっぱい！"],
    ]),
    T("Oh no! My flashlight is getting weak. What should we do?", "あっ、たいへん！ ぼくの かいちゅうでんとうが くらく なって きた。どう しよう？", [
      ["Stay close. Don't go alone. I have a flashlight, too!", "そばに いて。ひとりで いかないで。わたしも かいちゅうでんとう もってるよ！", "Thanks! You're a great partner.", "ありがとう！ きみは さいこうの なかまだね。"],
      ["Let's walk slowly. Hold my hand!", "ゆっくり あるこう。てを つないで！", "OK! Step by step.", "うん！ いっぽずつ ね。"],
    ]),
  ], ["Let's find the secrets of this cave!", "この どうくつの ひみつを みつけよう！"]),

  L(722, "riko", [
    T("Wow, this hall is so big! I'm drawing a picture of it. What's on the walls?", "わあ、この ひろま、すごく ひろい！ わたし、ここの えを かいてるの。かべには なにが ある？", [
      ["There are lots of lamps on the walls.", "かべに ランプが たくさん あるよ。", "Lots of lamps! I'll draw them.", "ランプが たくさん！ かいて おくね。"],
      ["There are old paintings on the walls!", "かべに ふるい えが あるよ！", "Old paintings! I'll draw them.", "ふるい え！ かいて おくね。"],
    ]),
    T("I can't see the middle of the hall from here. Let's find out!", "ここからだと ひろまの まんなかが みえないの。しらべて みよう！", [
      ["What's in the middle?", "まんなかには なにが あるの？", "I don't know! Please go and look.", "わからない！ みに いって みて。"],
      ["Is there something in the middle?", "まんなかに なにか ある？", "Maybe! Please go and look.", "あるかも！ みに いって みて。"],
    ]),
    T("Can you see the middle now?", "まんなかが みえた？", [
      ["Yes! There's a big stone table.", "うん！ おおきな いしの テーブルが あるよ。", "A stone table! I'll draw it in the middle.", "いしの テーブル！ まんなかに かくね。"],
      ["Yes! I see a huge table made of stone!", "うん！ いしで できた とても おおきな テーブルが みえる！", "A huge stone table! I'll draw it in the middle.", "おおきな いしの テーブル！ まんなかに かくね。"],
    ]),
    T("Now walk to the back of the cave. What do you see there?", "こんどは どうくつの おくまで あるいて みて。そこには なにが みえる？", [
      ["There's a small door at the back of the cave.", "どうくつの おくに ちいさな ドアが あるよ。", "A small door? Let's go and see it!", "ちいさな ドア？ みに いこう！"],
      ["There's a small door! It's very old.", "ちいさな ドアが ある！ すごく ふるいよ。", "An old door? Let's go and see it!", "ふるい ドア？ みに いこう！"],
    ]),
    T("Oh no, the door is locked! The sign says the key is hidden in the cave. What should we do?", "あっ、ドアに かぎが かかってる！ かんばんに、かぎは どうくつの どこかに かくして あるって。どう しよう？", [
      ["Let's look for the key!", "かぎを さがそう！", "Good idea! It must be somewhere here.", "いい かんがえ！ きっと ここの どこかに あるね。"],
      ["Let's look around the hall together!", "いっしょに ひろまを みて まわろう！", "OK! Let's check every corner.", "うん！ すみずみまで しらべよう。"],
    ]),
  ], ["My drawing of the hall is done, too. Let's go key hunting!", "ひろまの えも できたよ。かぎを さがしに いこう！"]),

  L(723, "kiko", [
    T("Look at this old painting on the wall! What's in the top left corner?", "かべの この ふるい えを みて！ ひだりうえの すみには なにが ある？", [
      ["In the top left corner, there's a bat.", "ひだりうえの すみに こうもりが いるよ。", "A bat! It has big wings.", "こうもり！ おおきな はねが あるね。"],
      ["There's a little bat!", "ちいさな こうもりが いる！", "Yes, a bat! It has big wings.", "うん、こうもり！ おおきな はねが あるね。"],
    ]),
    T("In the top right corner, there's a gold crown. Now ask me about the center!", "みぎうえの すみには きんの おうかんが あるよ。こんどは まんなかの ことを きいて！", [
      ["What's in the center?", "まんなかには なにが あるの？", "Good question! Look closely.", "いい しつもん！ よく みてね。"],
      ["Is there something in the center?", "まんなかに なにか ある？", "Yes! Look closely.", "うん！ よく みてね。"],
    ]),
    T("It's round, and it shines at night. Do you see it?", "まるくて、よるに ひかるもの だよ。みえる？", [
      ["Yes! There's a big moon.", "うん！ おおきな つきが あるよ。", "Right! A big moon in the center.", "そのとおり！ まんなかに おおきな つき。"],
      ["Yes! It's the moon! It's so bright.", "うん！ つき だね！ すごく あかるい。", "Right! A big, bright moon.", "そのとおり！ おおきくて あかるい つき。"],
    ]),
    T("Now look at the bottom right corner. What can you see?", "こんどは みぎしたの すみを みて。なにが みえる？", [
      ["In the bottom right corner, there are three stars.", "みぎしたの すみに ほしが 3つ あるよ。", "Three stars! They're so pretty.", "ほしが 3つ！ とても きれいだね。"],
      ["There are three little stars!", "ちいさな ほしが 3つ ある！", "Yes! They're so pretty.", "うん！ とても きれいだね。"],
    ]),
    T("Now let's make our own painting! What's in the top left corner of your painting?", "こんどは じぶんの えを つくろう！ きみの えの ひだりうえの すみには なにが ある？", [
      ["In the top left corner, there's a rainbow.", "ひだりうえの すみに にじが あるよ。", "A rainbow! So colorful!", "にじ！ カラフルだね！"],
      ["In the top left corner, there's a cat.", "ひだりうえの すみに ネコが いるよ。", "A cat! I love cats!", "ネコ！ ネコ だいすき！"],
      ["In the top left corner, there's 〇〇.", "ひだりうえの すみに 〇〇 が あるよ。", "Nice! I can see it in my mind!", "いいね！ あたまの なかに みえるよ！"],
    ]),
  ], ["Your painting sounds beautiful! Let's draw it later.", "きみの え、すてきだね！ あとで かこうね。"]),

  L(724, "birimo", [
    T("Let's play Describe and Draw! I'll describe, and you draw. Do you have a pencil?", "「せつめいして かこう」で あそぼう！ ぼくが せつめいして、きみが かくよ。えんぴつ ある？", [
      ["Yes, I do! I'm ready.", "うん、あるよ！ じゅんび できた。", "Great! Listen carefully.", "いいね！ よく きいてね。"],
      ["Yes! Here's my pencil.", "うん！ これが わたしの えんぴつ。", "OK! Listen carefully.", "よし！ よく きいてね。"],
    ]),
    T("There's a table in the middle. There's a box on it. Ask me a question!", "まんなかに テーブルが あるよ。その うえに はこが ある。しつもんして！", [
      ["Is the box big or small?", "はこは おおきい？ ちいさい？", "It's very small.", "とても ちいさいよ。"],
      ["What color is the box?", "はこは なにいろ？", "It's brown. And it's very small.", "ちゃいろだよ。それに とても ちいさいんだ。"],
    ]),
    T("Next, there's a lamp next to the box. Can you say that back to me?", "つぎ。はこの となりに ランプが あるよ。くりかえして いって くれる？", [
      ["Sure! There's a lamp next to the box.", "いいよ！ はこの となりに ランプが ある。", "Yes! That's right.", "うん！ そのとおり。"],
      ["OK! A lamp next to the box. I'm drawing it now!", "わかった！ はこの となりに ランプ。いま かいてるよ！", "Good! Keep going.", "いいね！ その ちょうし。"],
    ]),
    T("Now let's switch! You describe, and I draw. Tell me one more thing to draw!", "こんどは こうたい しよう！ きみが せつめいして、ぼくが かくよ。もう 1つ かく ものを いって！", [
      ["Now, draw a key under the table.", "じゃあ、テーブルの したに かぎを かいて。", "A key under the table. Done!", "テーブルの したに かぎ。できた！"],
      ["Now, draw a cat under the table.", "じゃあ、テーブルの したに ネコを かいて。", "A cat under the table! Meow!", "テーブルの したに ネコ！ ニャー！"],
      ["Now, draw 〇〇 under the table.", "じゃあ、テーブルの したに 〇〇 を かいて。", "OK! I'm drawing it now.", "わかった！ いま かいてるよ。"],
    ]),
    T("I'm drawing a box on the table, too. Is the box big or small?", "テーブルの うえに はこも かくね。はこは おおきい？ ちいさい？", [
      ["It's small.", "ちいさいよ。", "Small. OK!", "ちいさい だね。わかった！"],
      ["It's very small!", "とても ちいさいよ！", "Very small. OK!", "とても ちいさい だね。わかった！"],
    ]),
  ], ["Look! Our pictures are almost the same! We make a great team.", "みて！ ふたりの え、ほとんど おなじ だよ！ ぼくたち いい チームだね。"]),

  L(725, "haru", [
    T("Let's make a map of the cave! The entrance is here, at the bottom. What's near the entrance?", "どうくつの ちずを つくろう！ いりぐちは ここ、いちばん したに あるよ。いりぐちの ちかくには なにが ある？", [
      ["There are two tunnels near the entrance.", "いりぐちの ちかくに トンネルが 2つ あるよ。", "Two tunnels. I'm drawing them now.", "トンネルが 2つ。いま かいてるよ。"],
      ["There are two tunnels. One is on the left!", "トンネルが 2つ あるよ。1つは ひだりに ある！", "Two tunnels. I'm drawing them now.", "トンネルが 2つ。いま かいてるよ。"],
    ]),
    T("Which tunnel goes to the lake?", "どっちの トンネルが みずうみに つづいてる？", [
      ["The left one, I think.", "ひだりの ほう だと おもう。", "The left one. Got it!", "ひだりの ほう だね。わかった！"],
      ["Take the left one!", "ひだりの ほうに すすんで！", "The left one. OK!", "ひだりの ほう だね。よし！"],
    ]),
    T("Then how do we get to the lake?", "それから、みずうみには どう いけば いい？", [
      ["Go straight, and turn left at the big rock.", "まっすぐ すすんで、おおきな いわの ところで ひだりに まがって。", "Straight, then left at the big rock. OK!", "まっすぐ、それから おおきな いわで ひだり。わかった！"],
      ["Go straight. Then turn left at the big rock.", "まっすぐ すすんで。それから おおきな いわの ところで ひだりに まがって。", "Left at the big rock. Got it!", "おおきな いわで ひだり だね。わかった！"],
    ]),
    T("What's at the end of the tunnel?", "トンネルの おわりには なにが ある？", [
      ["At the end of the tunnel, there's a lake.", "トンネルの おわりに みずうみが あるよ。", "A lake! Let me draw it.", "みずうみ！ かいて おくね。"],
      ["There's a lake! It's very blue.", "みずうみが ある！ すごく あおいよ。", "A lake! Let me draw it.", "みずうみ！ かいて おくね。"],
    ]),
    T("Where's the Great Hall on the map?", "ちずの どこに ひろまが ある？", [
      ["It's on the right.", "みぎがわに あるよ。", "On the right. Got it!", "みぎがわ だね。わかった！"],
      ["It's here, on the right side.", "ここ、みぎがわに あるよ。", "On the right side. OK!", "みぎがわ だね。よし！"],
    ]),
    T("Look at our map! Now tell me the way from the entrance to the lake!","ぼくたちの ちずを みて！ いりぐちから みずうみまでの いきかたを おしえて。", [
      ["Take the left tunnel. At the end of the tunnel, there's a lake.", "ひだりの トンネルに すすんで。トンネルの おわりに みずうみが あるよ。", "Perfect! Now anyone can find the way.", "かんぺき！ これで だれでも みちが わかるね。"],
      ["Go straight, and turn left at the big rock. Then you see the lake!", "まっすぐ すすんで、おおきな いわで ひだりに まがって。そうしたら みずうみが みえるよ！", "Perfect! Now anyone can find the way.", "かんぺき！ これで だれでも みちが わかるね。"],
    ]),
  ], ["What a great map! Let's show it to everyone.", "すてきな ちずが できたね！ みんなに みせよう。"]),

  L(726, "riko", [
    T("Listen! Flap, flap, flap. Do you hear that?", "きいて！ パタ、パタ、パタ。きこえる？", [
      ["Yes! What's that sound?", "うん！ あれは なんの おと？", "I don't know. It's coming from up there.", "わからない。うえの ほうから きこえるよ。"],
      ["Yes! It's coming from up there.", "うん！ うえの ほうから きこえる。", "Up there? Let's listen again.", "うえの ほう？ もう いちど きいて みよう。"],
    ]),
    T("Flap, flap, flap. What do you think it is?", "パタ、パタ、パタ。なんだと おもう？", [
      ["It might be a bat.", "こうもり かもしれない。", "A bat? Maybe! Bats live in caves.", "こうもり？ そうかも！ こうもりは どうくつに すんでるもんね。"],
      ["It might be a bird.", "とり かもしれない。", "A bird in a cave? Maybe!", "どうくつに とり？ そうかも！"],
    ]),
    T("Let's shine the flashlight up there. Look! It's a little bat!", "うえを かいちゅうでんとうで てらして みよう。みて！ ちいさな こうもり だよ！", [
      ["Hello, little bat!", "こんにちは、ちいさな こうもりさん！", "It's looking at us!", "こっちを みてるよ！"],
      ["Wow! It's so small and cute!", "わあ！ すごく ちいさくて かわいい！", "Yes! It's going back to sleep now.", "うん！ また ねむる みたい。"],
    ]),
    T("Now listen to this sound. Whoosh, whoosh. What do you think?", "こんどは この おとを きいて。ヒュー、ヒュー。どう おもう？", [
      ["I'm not sure. It might be the wind.", "よく わからない。かぜ かもしれない。", "The wind? Maybe! It's coming from the tunnel.", "かぜ？ そうかも！ トンネルから きこえるね。"],
      ["It might be a river.", "かわ かもしれない。", "A river? Maybe! It's coming from the tunnel.", "かわ？ そうかも！ トンネルから きこえるね。"],
    ]),
    T("One more! Drip, drip, drip. What's that sound? Guess!", "もう 1つ！ ポタ、ポタ、ポタ。あれは なんの おと？ あてて みて！", [
      ["It might be water. It's dripping from the ceiling.", "みず かもしれない。てんじょうから たれてるんだ。", "I think so, too! Look, the rocks are wet.", "わたしも そう おもう！ みて、いわが ぬれてる。"],
      ["It might be rain. Maybe it's raining outside!", "あめ かもしれない。そとで あめが ふってるのかも！", "Maybe! Look, the rocks are wet.", "そうかも！ みて、いわが ぬれてる。"],
    ]),
  ], ["You're a great sound detective! Let's listen for more sounds.", "きみは すごい おとの たんていだね！ もっと おとを さがそう。"]),

  L(727, "kiko", [
    T("Look! Something is shining between the rocks. Can you see it?", "みて！ いわの あいだで なにかが ひかってる。みえる？", [
      ["Yes! It's small and gold. It must be a key.", "うん！ ちいさくて きんいろ。きっと かぎだ。", "A key? Let me pick it up.", "かぎ？ ひろって みるね。"],
      ["Yes! It's small and shiny!", "うん！ ちいさくて ぴかぴか してる！", "Shiny? Let me pick it up.", "ぴかぴか？ ひろって みるね。"],
    ]),
    T("Here it is. It's small and gold. I think it must be a key!", "はい、これ。ちいさくて きんいろ。きっと かぎ だと おもう！", [
      ["Why do you think so?", "どうして そう おもうの？", "Good question! Let's look at it closely first.", "いい しつもん！ まず よく みて みよう。"],
      ["Me too! It looks like a key.", "わたしも！ かぎみたいに みえる。", "Let's look at it closely.", "よく みて みよう。"],
    ]),
    T("Why does it look like a key? Tell me!", "どうして かぎ みたいに みえる？ おしえて！", [
      ["Because it has a round top and little teeth.", "あたまが まるくて、ちいさな ぎざぎざが あるから。", "Yes, those little teeth! Keys have teeth like that.", "うん、その ちいさな ぎざぎざ！ かぎには そういう ぎざぎざが あるよね。"],
      ["Because it looks like my house key!", "うちの かぎに にてるから！", "Your house key? It does look like one!", "きみの いえの かぎ？ ほんとに にてるね！"],
    ]),
    T("So, what can this key open? Do you have an idea?", "じゃあ、この かぎで なにが あけられる？ アイデア ある？", [
      ["Yes! It must be the key to the small door.", "うん！ きっと ちいさな ドアの かぎだ。", "The small door! I think so, too!", "ちいさな ドア！ わたしも そう おもう！"],
      ["Yes! Maybe it opens a treasure box.", "うん！ たからばこが あくのかも。", "A treasure box? Maybe!", "たからばこ？ そうかも！"],
    ]),
    T("Let's keep it safe. Who should carry the key?", "なくさない ように しよう。だれが かぎを もつ？", [
      ["I can carry it in my bag!", "わたしが かばんに いれて もつよ！", "Thanks! Keep it safe.", "ありがとう！ だいじに してね。"],
      ["You can carry it in your pocket!", "きみが ポケットに いれて もって！", "OK! I'll keep it safe.", "わかった！ だいじに するね。"],
    ]),
  ], ["Great detective thinking today! Let's go and try the key.", "きょうは すごい たんていの かんがえだったね！ かぎを ためしに いこう。"]),

  L(728, "birimo", [
    T("Whoooo! What's that? I'm scared! Is it a ghost?", "ヒューー！ あれ なに？ こわいよ！ おばけ？", [
      ["No! It can't be a ghost. Ghosts aren't real!", "ちがうよ！ おばけの はずが ない。おばけは ほんとは いないよ！", "Really? But I'm still scared!", "ほんと？ でも まだ こわいよ！"],
      ["No, it isn't. Ghosts aren't real!", "ちがうよ。おばけは ほんとは いないよ！", "Really? But I'm still scared!", "ほんと？ でも まだ こわいよ！"],
    ]),
    T("Listen! Whoooo! It's coming from the tunnel. What is it?", "きいて！ ヒューー！ トンネルから きこえる。なに？", [
      ["Don't worry. It's only the wind.", "しんぱい しないで。ただの かぜだよ。", "Only the wind? Oh, OK.", "ただの かぜ？ そっか。"],
      ["It's the wind in the tunnel.", "トンネルの なかの かぜ だよ。", "The wind? Oh, OK.", "かぜ？ そっか。"],
    ]),
    T("Now listen to this! Hello! Hello! Hello! My voice is coming back! What's happening?", "こんどは これを きいて！ ハロー！ ハロー！ ハロー！ ぼくの こえが かえって くる！ どう なってるの？", [
      ["It must be an echo. It can't be a monster.", "きっと こだまだよ。かいぶつの はずが ない。", "An echo! That's fun!", "こだま！ おもしろいね！"],
      ["It's an echo! Your voice comes back.", "こだま だよ！ きみの こえが かえって くるんだ。", "An echo! That's fun!", "こだま！ おもしろいね！"],
    ]),
    T("But it's so dark here. Do you feel scared, too?", "でも ここ、すごく くらいね。きみも こわい？", [
      ["No, I don't. Don't worry. I'm here!", "ううん、こわくないよ。しんぱい しないで。わたしが いるよ！", "Thank you! I feel brave now.", "ありがとう！ ゆうきが でて きたよ。"],
      ["Yes, a little. But let's hold hands!", "うん、ちょっと。でも てを つなごう！", "OK! I feel safe with you.", "うん！ きみと いると あんしん。"],
    ]),
    T("Wait! I hear something again! Tap, tap, tap. Is it a ghost?", "まって！ また なにか きこえる！ トン、トン、トン。おばけ？", [
      ["No! Don't worry. It's only water.", "ちがうよ！ しんぱい しないで。ただの みずだよ。", "Water! Silly me!", "みず！ ぼくって おっちょこちょい！"],
      ["No. It's only my footsteps!", "ちがうよ。わたしの あしおと だよ！", "Your footsteps! Silly me!", "きみの あしおと！ ぼくって おっちょこちょい！"],
    ]),
  ], ["Thank you for your kind words. I'm not scared anymore!", "やさしい ことば、ありがとう。もう こわくないよ！"]),

  L(729, "haru", [
    T("Look at these big footprints in the mud! What made them?", "どろの なかの この おおきな あしあとを みて！ だれの かな？", [
      ["Maybe it's a big dog.", "もしかしたら おおきな いぬ かも。", "A big dog? Maybe!", "おおきな いぬ？ そうかも！"],
      ["Maybe it's a big cat!", "もしかしたら おおきな ネコ かも！", "A big cat? Maybe!", "おおきな ネコ？ そうかも！"],
    ]),
    T("Look, they're bigger than my hand! What do you think now?", "みて、ぼくの てより おおきいよ！ いまは どう おもう？", [
      ["It's probably a bear's footprint.", "たぶん クマの あしあと だよ。", "A bear? Maybe!", "クマ？ そうかも！"],
      ["It's probably a giant's footprint!", "たぶん きょじんの あしあと だよ！", "A giant? Maybe!", "きょじん？ そうかも！"],
    ]),
    T("But look. There are no claws. And there are lines, like a shoe! What do you think?", "でも みて。ツメの あとが ないよ。それに くつみたいな せんが ある！ どう おもう？", [
      ["Then it isn't an animal! Maybe it's a person.", "じゃあ どうぶつ じゃないね！ もしかしたら ひと かも。", "Good thinking! Let's find more clues.", "いい かんがえ！ もっと てがかりを さがそう。"],
      ["A shoe? Then it can't be a bear.", "くつ？ じゃあ クマの はずが ないね。", "Good thinking! Let's find more clues.", "いい かんがえ！ もっと てがかりを さがそう。"],
    ]),
    T("Look, there's fresh dirt next to the footprints. Who loves digging?", "みて、あしあとの よこに ほったばかりの つちが あるよ。あなほりが だいすきなのは だれ？", [
      ["Mr. Mole loves digging!", "モグラさんは あなほりが だいすき！", "Yes! And he wears big boots.", "そう！ それに おおきな ながぐつを はいてる。"],
      ["Moles love digging!", "モグラは あなほりが だいすき！", "Yes! And Mr. Mole wears big boots.", "そう！ それに モグラさんは おおきな ながぐつを はいてる。"],
    ]),
    T("So, whose footprints are they?", "じゃあ、これは だれの あしあと？", [
      ["It's definitely Mr. Mole's boot!", "ぜったい モグラさんの ながぐつ だよ！", "Definitely! Mystery solved.", "ぜったいに ね！ なぞが とけた。"],
      ["They're definitely Mr. Mole's!", "ぜったい モグラさんの だよ！", "I agree! Mystery solved.", "さんせい！ なぞが とけた。"],
    ]),
  ], ["We checked every clue. We're real detectives!", "てがかりを ぜんぶ たしかめたね。ぼくたち ほんものの たんていだ！"]),

  L(730, "riko", [
    T("Let's play a guessing game! There's something in my bag. Are you ready?", "なかみあて ゲームを しよう！ わたしの ふくろに なにか はいってるよ。じゅんび いい？", [
      ["Yes! I'm ready.", "うん！ じゅんび できたよ。", "OK! Here we go.", "よし！ いくよ。"],
      ["Yes! Give me a hint.", "うん！ ヒントを ちょうだい。", "OK! Here we go.", "よし！ いくよ。"],
    ]),
    T("Hint one. It's round. What do you think it is?", "ヒント 1。まるいよ。なんだと おもう？", [
      ["It might be a ball because it's round.", "まるいから、ボール かもしれない。", "A ball? Maybe!", "ボール？ そうかも！"],
      ["It might be an orange because it's round.", "まるいから、オレンジ かもしれない。", "An orange? Maybe!", "オレンジ？ そうかも！"],
    ]),
    T("Hint two. It's very soft and light. What do you think now?", "ヒント 2。とても やわらかくて かるいよ。いまは どう おもう？", [
      ["It can't be an apple. It's too soft.", "りんごの はずが ない。やわらかすぎるもん。", "That's true! Good thinking.", "そのとおり！ いい かんがえ。"],
      ["It can't be a rock. It's too light!", "いしの はずが ない。かるすぎるもん！", "That's true! Good thinking.", "そのとおり！ いい かんがえ。"],
    ]),
    T("Hint three. Birimo made it this morning with old socks!", "ヒント 3。ビリモが けさ、ふるい くつしたで つくったんだよ！", [
      ["It must be a sock ball!", "きっと くつしたの ボールだ！", "Yes! Look, here it is!", "あたり！ みて、これだよ！"],
      ["Oh! A sock ball? Really?", "えっ！ くつしたの ボール？ ほんと？", "Yes, really! Look, here it is!", "うん、ほんと！ みて、これだよ！"],
    ]),
    T("Now let's switch! You put something in the bag, and I guess. Give me a hint!", "こんどは こうたい しよう！ きみが ふくろに なにか いれて、わたしが あてるね。ヒントを ちょうだい！", [
      ["It's long and yellow.", "ながくて きいろいよ。", "Long and yellow! Let me think.", "ながくて きいろい！ かんがえさせて。"],
      ["It's red and round.", "あかくて まるいよ。", "Red and round! Let me think.", "あかくて まるい！ かんがえさせて。"],
      ["It's 〇〇.", "〇〇 だよ。", "OK! Let me think.", "わかった！ かんがえさせて。"],
    ]),
    T("One more hint, please! Is it soft or hard?", "もう 1つ ヒントを ちょうだい！ やわらかい？ かたい？", [
      ["It's soft.", "やわらかいよ。", "Soft! Then it can't be a rock.", "やわらかい！ じゃあ いしの はずが ない。"],
      ["It's hard!", "かたいよ！", "Hard! Then it can't be a sock ball.", "かたい！ じゃあ くつしたの ボールの はずが ない。"],
    ]),
  ], ["This game is so much fun! Let's play again tomorrow.", "この ゲーム、すごく たのしいね！ あしたも あそぼう。"]),

  L(731, "kiko", [
    T("It's so dark back here. What can you see?", "この おくは すごく くらいね。なにが みえる？", [
      ["Look at these footprints. Someone was here.", "この あしあとを みて。だれかが ここに いたんだ。", "Footprints! And they're wet.", "あしあと！ それに ぬれてる。"],
      ["Look! There are footprints on the floor!", "みて！ ゆかに あしあとが ある！", "Footprints! And they're wet.", "あしあと！ それに ぬれてる。"],
    ]),
    T("So they're new! Ask me a question about them!", "だから、あたらしい あしあとだね。あしあとの こと、なにか きいて！", [
      ["Whose footprints are they?", "これは だれの あしあと？", "Good question! Let's think.", "いい しつもん！ かんがえて みよう。"],
      ["Are they big or small?", "おおきい？ ちいさい？", "Look! They're tiny!", "みて！ とても ちいさいよ！"],
    ]),
    T("There's fresh dirt next to them. Whose footprints do you think they are?", "その よこに ほったばかりの つちが あるよ。だれの あしあと だと おもう？", [
      ["They might be Mr. Mole's.", "モグラさんの かもしれない。", "Maybe! Or somebody else's.", "そうかも！ それとも ほかの だれかの かな。"],
      ["They might be Mr. Mole's. He loves digging!", "モグラさんの かもしれない。あなほりが だいすき だもん！", "Maybe! Or somebody else's.", "そうかも！ それとも ほかの だれかの かな。"],
    ]),
    T("Let's look for more clues. Where should we look?", "もっと てがかりを さがそう。どこを さがす？", [
      ["Shine your flashlight here. I see a fingerprint!", "ここを かいちゅうでんとうで てらして。ゆびの あとが みえる！", "A fingerprint! Great find!", "ゆびの あと！ よく みつけたね！"],
      ["Let's look over there, by the rocks!", "あっちの いわの そばを さがそう！", "OK! Look, there's a fingerprint on that rock!", "うん！ みて、あの いわに ゆびの あとが ある！"],
    ]),
    T("Let's write the clues in our notebook. What's the first clue?", "てがかりを ノートに かこう。1つめの てがかりは なに？", [
      ["Wet footprints!", "ぬれた あしあと！", "OK! And the second clue is the fingerprint.", "よし！ 2つめの てがかりは ゆびの あと だね。"],
      ["The first clue is the small footprints.", "1つめの てがかりは ちいさな あしあと。", "OK! And the second clue is the fingerprint.", "よし！ 2つめの てがかりは ゆびの あと だね。"],
    ]),
  ], ["Good detectives write down every clue. Let's keep looking!", "いい たんていは てがかりを ぜんぶ かいて おくんだ。もっと さがそう！"]),

  L(732, "birimo", [
    T("Look! The glass box is empty! What was in it?", "みて！ ガラスの はこが からっぽ だよ！ なにが はいってたっけ？", [
      ["The crown was here yesterday. Now it's gone.", "きのうは ここに おうかんが あったのに。いまは なくなってる。", "Oh no! Luma loves that crown!", "たいへん！ ルーマは あの おうかんが だいすき なのに！"],
      ["A crystal crown! Oh no!", "クリスタルの おうかん！ たいへん！", "Oh no! Luma loves that crown!", "たいへん！ ルーマは あの おうかんが だいすき なのに！"],
    ]),
    T("Luma is coming. She looks sad. What can we ask her?", "ルーマが くるよ。かなしそう。なにを きいたら いいかな？", [
      ["What happened to the crown?", "おうかんは どう なったの？", "Good question! She says she doesn't know.", "いい しつもん！ わからないって。"],
      ["When did you last see the crown?", "さいごに おうかんを みたのは いつ？", "Good question! She saw it yesterday.", "いい しつもん！ きのう みたって。"],
    ]),
    T("Now I'm asking you. What happened to the crown?", "こんどは ぼくが きくよ。おうかんは どう なったの？", [
      ["Nobody knows.", "だれも しらないんだ。", "Oh no! Poor Luma.", "そんな！ ルーマ、かわいそう。"],
      ["Nobody knows. It's a mystery!", "だれも しらないんだ。なぞ だよ！", "Oh no! Poor Luma.", "そんな！ ルーマ、かわいそう。"],
    ]),
    T("Where can the crown be? Do you have an idea?", "おうかんは どこに あるのかな？ なにか アイデア ある？", [
      ["Yes! It must be somewhere in the cave.", "うん！ きっと どうくつの どこかに あるよ。", "In the cave? Let's look everywhere!", "どうくつの なか？ あちこち さがそう！"],
      ["Yes! Maybe it's under the bridge.", "うん！ はしの したに あるかも。", "Under the bridge? Let's look there!", "はしの した？ そこを さがそう！"],
    ]),
    T("Wait! I want to touch the glass box. Is that OK?", "まって！ ガラスの はこを さわりたいな。いい？", [
      ["No! Don't touch anything yet.", "だめ！ まだ なにも さわらないで。", "Oh, right! It might be a clue.", "あっ、そうか！ てがかり かもしれないね。"],
      ["No. It might have a clue!", "だめ。てがかりが ついてる かもしれない！", "Oh, right! I won't touch it.", "あっ、そうか！ さわらないよ。"],
    ]),
  ], ["Let's find the crown for Luma. We can do it!", "ルーマの ために おうかんを みつけよう。きっと できるよ！"]),

  L(733, "haru", [
    T("Let's pretend I'm Pip the bluebird. Ask me about three o'clock, detective!", "ぼくが あおい とりの ピップって ことに しよう。たんていさん、3じの ことを きいて！", [
      ["Where were you at three o'clock?", "3じに どこに いたの？", "At three o'clock? I was by the waterfall!", "3じ？ たきの そばに いたよ！"],
      ["Hello! Where were you at three o'clock?", "こんにちは！ 3じに どこに いたの？", "Hello! I was by the waterfall!", "こんにちは！ たきの そばに いたよ！"],
    ]),
    T("Ask me one more question!", "もう 1つ しつもんして！", [
      ["What were you doing then?", "その とき なにを してたの？", "I was singing my favorite song!", "だいすきな うたを うたってたよ！"],
      ["Were you alone?", "ひとりだった？", "No. Bella the bat was there, too. She was sleeping.", "ううん。こうもりの ベラも いたよ。ねむってたけど。"],
    ]),
    T("Now let's switch! I'm Haru again, and I'm the detective. You're a little owl. Where were you at three o'clock?", "こんどは こうたい！ ぼくは ハルに もどって たんていに なるよ。きみは ちいさな フクロウ。3じに どこに いたの？", [
      ["I was sleeping in my nest.", "すの なかで ねむってたよ。", "In your nest! Owls sleep in the daytime.", "すの なか！ フクロウは ひるま ねむるもんね。"],
      ["I was in my nest, up high.", "たかい ところの すに いたよ。", "In your nest! Owls sleep in the daytime.", "すの なか！ フクロウは ひるま ねむるもんね。"],
    ]),
    T("Did you hear anything?", "なにか きこえた？", [
      ["Yes! I heard a bird singing.", "うん！ とりが うたってるのが きこえた。", "That must be Pip!", "それは きっと ピップだね！"],
      ["No. I was asleep!", "ううん。ねむってたもん！", "OK. Thank you, little owl.", "わかった。ありがとう、ちいさな フクロウさん。"],
    ]),
    T("Now be yourself! What were you doing at three o'clock yesterday?", "こんどは きみ じしんの ことを おしえて！ きのうの 3じ、なにを してた？", [
      ["I was reading by the waterfall.", "たきの そばで ほんを よんでたよ。", "By the waterfall? That sounds nice!", "たきの そば？ すてきだね！"],
      ["I was playing by the waterfall.", "たきの そばで あそんでたよ。", "By the waterfall? Fun!", "たきの そば？ たのしそう！"],
      ["I was 〇〇.", "〇〇 してたよ。", "Oh, I see! Let me write it down.", "なるほど！ かいて おくね。"],
    ]),
    T("We have lots of answers! But nobody saw Cora the crow. Where was she?", "こたえが たくさん あつまったね！ でも カラスの コーラを みた ひとは いないんだ。どこに いたのかな？", [
      ["I don't know. Maybe she was by the lake.", "わからない。みずうみの そばに いたのかも。", "Good idea. Let's check later.", "いい かんがえ。あとで しらべよう。"],
      ["I don't know. Maybe she was in her nest.", "わからない。じぶんの すに いたのかも。", "Maybe! Let's check later.", "そうかも！ あとで しらべよう。"],
    ]),
  ], ["Great questions, detective! Let's check our notes later.", "いい しつもん だったね、たんていさん！ あとで ノートを たしかめよう。"]),

  L(734, "riko", [
    T("Let's pretend I'm Pip the bluebird. Hello, detective! Do you have a question for me?", "わたしが あおい とりの ピップって ことに しよう。こんにちは、たんていさん！ わたしに なにか しつもん ある？", [
      ["Yes. The crown is gone. Do you know who took it?", "うん。おうかんが なくなったの。だれが とったか しってる？", "Sorry, I don't know.", "ごめんね、しらないの。"],
      ["Yes! Do you know who took the crown?", "うん！ だれが おうかんを とったか しってる？", "Sorry, I don't know.", "ごめんね、しらないの。"],
    ]),
    T("But I saw something strange near the lake! Ask me about it!", "でも みずうみの ちかくで へんな ものを みたよ！ きいて みて！", [
      ["What did you see?", "なにを みたの？", "A black bird! It had something shiny.", "くろい とり！ なにか ぴかぴかの ものを もってた。"],
      ["Really? What was it?", "ほんと？ なんだったの？", "A black bird! It had something shiny.", "くろい とり！ なにか ぴかぴかの ものを もってた。"],
    ]),
    T("That black bird might be a crow! Ask me one more question!", "その くろい とりは カラス かもしれないね！ もう 1つ しつもんして！", [
      ["Do you know where Cora is?", "コーラが どこに いるか しってる？", "Sorry, I don't know. Maybe she's by the lake.", "ごめんね、しらないの。みずうみの そばかも。"],
      ["Do you know where the crow is?", "その カラスが どこに いるか しってる？", "Sorry, I don't know. Maybe she's by the lake.", "ごめんね、しらないの。みずうみの そばかも。"],
    ]),
    T("Now let's switch! You're Pip, and I'm the detective. What did you see?", "こんどは こうたい！ きみが ピップで、わたしが たんてい。なにを みたの？", [
      ["I saw a black bird near the lake.", "みずうみの ちかくで くろい とりを みたよ。", "Near the lake? That's a big clue!", "みずうみの ちかく？ おおきな てがかりだね！"],
      ["I saw a black bird. It had something shiny!", "くろい とりを みたよ。なにか ぴかぴかの ものを もってた！", "Something shiny? That's a big clue!", "ぴかぴかの もの？ おおきな てがかりだね！"],
    ]),
    T("One more question. Do you know where the crown is?", "もう 1つ しつもん。おうかんが どこに あるか しってる？", [
      ["No. Sorry, I don't know.", "ううん。ごめんね、しらないの。", "OK. Thank you for your help!", "わかった。てつだって くれて ありがとう！"],
      ["No, I don't. Maybe it's in a nest!", "ううん、しらない。すの なかに あるのかも！", "In a nest? Interesting!", "すの なか？ おもしろいね！"],
    ]),
  ], ["Let's switch back! I'm Riko again. Let's go to the lake and look!", "やくを もどそう！ わたしは リコに もどるね。みずうみに さがしに いこう！"]),

  L(735, "kiko", [
    T("Let's make a clue board! What clues do we have?", "てがかりボードを つくろう！ どんな てがかりが ある？", [
      ["Clue 1: wet footprints. Clue 2: a blue feather.", "てがかり 1：ぬれた あしあと。てがかり 2：あおい はね。", "OK! I'll put them on the board.", "よし！ ボードに はるね。"],
      ["We have wet footprints and a blue feather.", "ぬれた あしあとと あおい はねが あるよ。", "OK! I'll put them on the board.", "よし！ ボードに はるね。"],
    ]),
    T("Look at the footprints. They have three toes! What animal has three toes?", "あしあとを みて。ゆびが 3ぼん あるよ！ ゆびが 3ぼんの どうぶつって なに？", [
      ["A bird has three toes!", "とりは ゆびが 3ぼん だよ！", "Right! They're bird footprints.", "そのとおり！ とりの あしあと だね。"],
      ["Birds do!", "とり だよ！", "Right! They're bird footprints.", "そのとおり！ とりの あしあと だね。"],
    ]),
    T("Let's follow the footprints. Look! What do you see?", "あしあとを たどって みよう。みて！ なにが みえる？", [
      ["The footprints go to the lake.", "あしあとは みずうみに つづいてる。", "Yes! Let's add that to the board.", "うん！ それも ボードに たそう。"],
      ["They go to the water!", "みずの ほうに つづいてる！", "Yes! Let's add that to the board.", "うん！ それも ボードに たそう。"],
    ]),
    T("Mr. Mole has big paws. Is it Mr. Mole?", "モグラさんは おおきな てを してるよ。モグラさん かな？", [
      ["No. It might be Pip, but it can't be Mr. Mole.", "ちがう。ピップ かもしれないけど、モグラさんの はずが ない。", "Right! Mr. Mole doesn't have three toes.", "そうだね！ モグラさんの ゆびは 3ぼん じゃない。"],
      ["No! Mr. Mole has paws, not three toes.", "ちがう！ モグラさんの あしは ゆびが 3ぼん じゃないよ。", "Right! So it's not Mr. Mole.", "そうだね！ だから モグラさん じゃない。"],
    ]),
    T("Pip is blue, and the feather is blue. Is it Pip?", "ピップは あおくて、はねも あおい。ピップ かな？", [
      ["Maybe. But let's check every clue.", "かもね。でも てがかりを ぜんぶ たしかめよう。", "You're right. Let's not decide too fast.", "そうだね。いそいで きめないで おこう。"],
      ["I'm not sure. He was singing at three.", "わからない。3じには うたを うたってたって。", "You're right. Let's not decide too fast.", "そうだね。いそいで きめないで おこう。"],
    ]),
    T("Our clue board is getting big! Which clue do you like best?", "てがかりボードが おおきく なって きたね！ どの てがかりが いちばん すき？", [
      ["I like the blue feather clue.", "あおい はねの てがかりが すき。", "Me too! It's a great clue.", "わたしも！ すごい てがかり だよね。"],
      ["I like the bird footprints!", "とりの あしあとが すき！", "Me too! Three toes is a great clue.", "わたしも！ ゆびが 3ぼんって すごい てがかり だよね。"],
    ]),
  ], ["Good detectives check every clue. Let's find more tomorrow!", "いい たんていは てがかりを ぜんぶ たしかめるんだ。あしたも さがそう！"]),

  L(736, "birimo", [
    T("Look at the stone door! There's a riddle on it. Do you remember it?", "いしの とびらを みて！ なぞなぞが かいて あるよ。おぼえてる？", [
      ["Yes! It has four legs, but it can't walk.", "うん！ あしが 4ほん あるけど、あるけない。", "Four legs, but it can't walk? A sleeping cat?", "あしが 4ほん あるのに あるけない？ ねてる ネコ？"],
      ["Sure! It says, it has four legs, but it can't walk.", "いいよ！「あしが 4ほん あるけど、あるけない」って かいて ある。", "Four legs, but it can't walk? A sleeping cat?", "あしが 4ほん あるのに あるけない？ ねてる ネコ？"],
    ]),
    T("Wait, a cat can walk! What is it?", "まって、ネコは あるけるよね！ なに かな？", [
      ["It's a table!", "テーブル だよ！", "A table! Yes! Look, the door is opening!", "テーブル！ そうだ！ みて、とびらが あいて いく！"],
      ["It's a chair!", "いす だよ！", "A chair? That works, too! But the door's answer is a table. Look, the door is opening!", "いす？ それも あってる！ でも とびらの こたえは テーブル。みて、とびらが あいて いく！"],
    ]),
    T("There's one more door. You tell me a riddle, and I'll guess!", "もう 1つ とびらが あるよ。きみが なぞなぞを だして、ぼくが あてるね！", [
      ["Here's another riddle. It has keys, but it can't open a door. What is it?", "もう 1つ なぞなぞ だよ。かぎ（キー）が あるけど、ドアは あけられない。なーんだ？", "Keys, but no door? Is it a piano?", "キーが あるのに ドアが あけられない？ ピアノ？"],
      ["Here's another riddle. It has a face, but no eyes. What is it?", "もう 1つ なぞなぞ だよ。かおが あるけど、めが ない。なーんだ？", "A face, but no eyes? Is it a clock?", "かおが あるのに めが ない？ とけい？"],
    ]),
    T("Am I right? Tell me!", "あたり？ おしえて！", [
      ["Yes! That's right!", "うん！ あたり！", "Yay! I'm so happy!", "やった！ すごく うれしい！"],
      ["Yes! You're so smart!", "うん！ すごく かしこいね！", "Yay! I'm so happy!", "やった！ すごく うれしい！"],
    ]),
    T("I love riddles! Do you want to make more riddles with me?", "なぞなぞ だいすき！ ぼくと もっと なぞなぞを つくらない？", [
      ["Yes! Let's make lots of riddles!", "うん！ なぞなぞを たくさん つくろう！", "Hooray! Let's tell them to everyone!", "やったー！ みんなに だそう！"],
      ["Yes, I do! Riddles are fun!", "うん、つくりたい！ なぞなぞって たのしい！", "Hooray! Let's tell them to everyone!", "やったー！ みんなに だそう！"],
    ]),
  ], ["You're a great riddle solver! The door is open. Let's go in!", "きみは なぞときの めいじんだね！ とびらが あいたよ。はいろう！"]),

  L(737, "haru", [
    T("Here's a riddle from the door. The more you take, the more you leave behind. What am I?", "とびらの なぞなぞ だよ。とれば とるほど、うしろに のこして いく。なーんだ？", [
      ["Let me think. Give me a hint, please.", "かんがえさせて。ヒントを ちょうだい。", "OK! You make me with your feet.", "いいよ！ あしで つくるもの だよ。"],
      ["Let me think. Is it food?", "かんがえさせて。たべもの？", "No, it isn't. Here's a hint. You make me with your feet.", "ちがうよ。ヒントね。あしで つくるもの だよ。"],
    ]),
    T("Look behind us. Do you see something on the ground?", "うしろを みて。じめんに なにか みえる？", [
      ["Yes! Footsteps! The answer is footsteps!", "うん！ あしあと！ こたえは あしあと だ！", "Yes! We leave them behind us.", "そう！ うしろに のこして いくよね。"],
      ["Yes, I see our footprints!", "うん、わたしたちの あしあとが みえる！", "Yes! We leave them behind us.", "そう！ うしろに のこして いくよね。"],
    ]),
    T("Now let's switch! You tell me the riddle. Go!", "こんどは こうたい！ きみが ぼくに なぞなぞを だして。どうぞ！", [
      ["The more you take, the more you leave behind.", "とれば とるほど、うしろに のこして いく。", "That's a hard one!", "それは むずかしいね！"],
      ["The more you take, the more you leave behind. What am I?", "とれば とるほど、うしろに のこして いく。なーんだ？", "That's a hard one!", "それは むずかしいね！"],
    ]),
    T("Can I have a hint, please?", "ヒントを もらえる？", [
      ["OK! You make me with your feet.", "いいよ！ あしで つくるもの だよ。", "With my feet? Footsteps!", "あしで？ あしあと だ！"],
      ["Sure! Look behind you!", "いいよ！ うしろを みて！", "Behind me? Footsteps!", "うしろ？ あしあと だ！"],
    ]),
    T("That was fun! Do you know another riddle?", "たのしかった！ ほかの なぞなぞも しってる？", [
      ["Yes! What has four legs, but can't walk?", "うん！ あしが 4ほん あるけど、あるけないものは なーんだ？", "A table! I know that one.", "テーブル！ それ しってる。"],
      ["No, not now. Let me think about it.", "ううん、いまは ない。かんがえて みるね。", "OK! Tell me later.", "わかった！ あとで おしえてね。"],
    ]),
  ], ["Riddles are so much fun! Let's open the next door.", "なぞなぞって すごく たのしい！ つぎの とびらを あけよう。"]),

  L(738, "riko", [
    T("We're in a new room! What's in front of us?", "あたらしい へやに きたよ！ めの まえには なにが ある？", [
      ["It's a huge rock with a tiny hole.", "ちいさな あなが ある、とても おおきな いわ だよ。", "Wow! It's as tall as a house!", "わあ！ いえと おなじくらい たかいね！"],
      ["There's a huge rock!", "とても おおきな いわが ある！", "Wow! It's as tall as a house!", "わあ！ いえと おなじくらい たかいね！"],
    ]),
    T("Look around the room. What else can you see?", "へやを みまわして みて。ほかに なにが みえる？", [
      ["Look at that giant mushroom!", "あの きょだいな キノコを みて！", "A giant mushroom! Don't eat it!", "きょだいな キノコ！ たべちゃ だめだよ！"],
      ["I see tiny flowers on the wall!", "かべに とても ちいさな はなが みえる！", "Tiny flowers! They're so cute!", "ちいさな はな！ すごく かわいい！"],
    ]),
    T("There's a hole in the rock. Can you go through it?", "いわに あなが あるよ。とおりぬけられる？", [
      ["No. The hole is too small for me.", "むり。あなが わたしには ちいさすぎる。", "Too bad! Let's look closely at it.", "ざんねん！ よく みて みよう。"],
      ["No, I can't. It's too tiny!", "ううん、むり。ちいさすぎるよ！", "Too bad! Let's look closely at it.", "ざんねん！ よく みて みよう。"],
    ]),
    T("Look! The hole has a strange shape. What does it look like?", "みて！ あなが へんな かたちを してる。なにに みえる？", [
      ["It looks like a key!", "かぎみたいに みえる！", "A key! Wait, we have a gold key!", "かぎ！ まって、わたしたち きんの かぎを もってる！"],
      ["It's shaped like a key!", "かぎの かたちを してる！", "Yes! Wait, we have a gold key!", "ほんとだ！ まって、わたしたち きんの かぎを もってる！"],
    ]),
    T("Let's try it! Can you put it in the hole?", "ためして みよう！ あなに いれて くれる？", [
      ["Sure! Click! The huge rock is moving!", "いいよ！ カチッ！ おおきな いわが うごいてる！", "It's opening! Hooray!", "あいて いく！ やったー！"],
      ["OK! Wow, it fits!", "うん！ わあ、ぴったり！", "Yes! The rock is opening!", "ほんとだ！ いわが あいて いく！"],
    ]),
  ], ["Huge, tiny, giant. You used great words today!", "huge、tiny、giant。きょうは すてきな ことばを つかったね！"]),

  L(739, "kiko", [
    T("Let's practice riddles for the contest! You go first. Give me two easy hints!", "たいかいの ために なぞなぞの れんしゅうを しよう！ きみから どうぞ。かんたんな ヒントを 2つ ちょうだい！", [
      ["It's yellow. Monkeys love it.", "きいろいよ。サルが だいすき。", "Yellow? Is it a lemon?", "きいろい？ レモン かな？"],
      ["It's yellow. You peel it, and you eat it.", "きいろいよ。かわを むいて たべるよ。", "Yellow? Is it a lemon?", "きいろい？ レモン かな？"],
    ]),
    T("Am I right? What is it?", "あたり？ なに？", [
      ["No! It's a banana!", "ちがう！ バナナ だよ！", "A banana! Oh, of course!", "バナナ！ あ、そうか！"],
      ["Good try! But it's a banana.", "おしい！ でも バナナ だよ。", "A banana! Oh, of course!", "バナナ！ あ、そうか！"],
    ]),
    T("Easy riddles are fun, but contest riddles must be hard. How can we make one?", "かんたんな なぞなぞも たのしいけど、たいかいの なぞなぞは むずかしく なくちゃ。どう やって つくる？", [
      ["First, think of an answer. Then, write three hints.", "まず、こたえを きめる。それから、ヒントを 3つ かく。", "Good idea! Let's try it.", "いい かんがえ！ やって みよう。"],
      ["Make the first hint really difficult!", "さいしょの ヒントを すごく むずかしく するの！", "Good idea! Let's try it.", "いい かんがえ！ やって みよう。"],
    ]),
    T("Now make a new riddle! Tell me your hints, and then ask me.", "あたらしい なぞなぞを つくって！ ヒントを いってから、わたしに きいてね。", [
      ["It has a long nose. It's big and gray. What is it?", "はなが ながいよ。おおきくて はいいろ。なーんだ？", "An elephant! That's a fun riddle!", "ゾウ！ たのしい なぞなぞ！"],
      ["It's black and white. It eats bamboo. What is it?", "くろと しろだよ。ささを たべる。なーんだ？", "A panda! That's a fun riddle!", "パンダ！ たのしい なぞなぞ！"],
    ]),
    T("Your riddles are good! What will you say at the contest?", "きみの なぞなぞ、いいね！ たいかいでは なにを いう？", [
      ["I'll say my new riddle!", "あたらしい なぞなぞを いうよ！", "I can't wait to hear it!", "きくのが たのしみ！"],
      ["I'll make a harder one!", "もっと むずかしいのを つくるよ！", "Wow! I can't wait!", "わあ！ たのしみ！"],
    ]),
  ], ["Let's practice more. See you at the contest!", "もっと れんしゅうしよう。たいかいで あおうね！"]),

  L(740, "birimo", [
    T("Welcome to the Riddle Contest! You're first. Tell me your riddle!", "なぞなぞ たいかいへ ようこそ！ きみが いちばん。なぞなぞを だして！", [
      ["I'm round. I have a face, but no eyes.", "わたしは まるいよ。かおが あるけど、めは ない。", "Round, with a face. Let me think!", "まるくて、かおが ある。かんがえさせて！"],
      ["I'm round. I have a face, but no eyes. What am I?", "わたしは まるいよ。かおが あるけど、めは ない。なーんだ？", "Round, with a face. Let me think!", "まるくて、かおが ある。かんがえさせて！"],
    ]),
    T("Are you a giant cookie?", "きみは きょだいな クッキー？", [
      ["No, I'm not! Here's a tiny hint. You look at me in the morning.", "ちがうよ！ ちょっとだけ ヒント。あさ わたしを みるよ。", "In the morning? Let me think!", "あさ？ かんがえさせて！"],
      ["No, I'm not! Here's a tiny hint. You look at me every day.", "ちがうよ！ ちょっとだけ ヒント。まいにち わたしを みるよ。", "Every day? Let me think!", "まいにち？ かんがえさせて！"],
    ]),
    T("Are you a clock?", "きみは とけい？", [
      ["Yes, I am!", "うん、そうだよ！", "Hooray! I get a point!", "やったー！ ぼくに 1てん！"],
      ["Yes, I am! You got it!", "うん、そうだよ！ あたり！", "Hooray! I get a point!", "やったー！ ぼくに 1てん！"],
    ]),
    T("Now it's my turn! I'm very tall. I have two hands, but I can't clap. I say tick-tock. Ask me a question!", "こんどは ぼくの ばん！ ぼくは とても せが たかいよ。てが 2つ あるけど、はくしゅは できない。チクタク って いうよ。しつもんして！", [
      ["Are you a clock?", "きみは とけい？", "Yes, I am! A big, tall clock! You get a point!", "そうだよ！ おおきくて せの たかい とけい！ きみに 1てん！"],
      ["Are you a watch?", "きみは うでどけい？", "Almost! I'm a big, tall clock! Half a point for you!", "おしい！ ぼくは おおきくて せの たかい とけい だよ！ きみに 0.5てん！"],
    ]),
    T("One more! I'm white. I'm cold. Children make me in winter. What am I?", "もう 1つ！ ぼくは しろいよ。つめたいよ。ふゆに こどもが つくるよ。なーんだ？", [
      ["Are you a snowman?", "きみは ゆきだるま？", "Yes, I am! Great guess!", "そうだよ！ よく わかったね！"],
      ["You're a snowman!", "きみは ゆきだるま だね！", "That's right! Great guess!", "そのとおり！ よく わかったね！"],
    ]),
    T("That was so much fun! Do you want to play again?", "すごく たのしかった！ また あそびたい？", [
      ["Yes! Let's play again!", "うん！ また あそぼう！", "Hooray! Tomorrow, then!", "やったー！ じゃあ、あしたね！"],
      ["Yes, I do! Riddles are fun!", "うん、あそびたい！ なぞなぞって たのしい！", "Hooray! Tomorrow, then!", "やったー！ じゃあ、あしたね！"],
    ]),
  ], ["You're a riddle star! What a fun contest!", "きみは なぞなぞの スターだね！ たのしい たいかい だった！"]),

  L(741, "haru", [
    T("Let's play Twenty Questions! I'm thinking of an animal. Ask me a yes or no question!", "20の しつもん ゲームを しよう！ ぼくは どうぶつを 1ぴき おもいうかべてるよ。はい・いいえで こたえる しつもんを して！", [
      ["Is it bigger than a box?", "はこより おおきい？", "No, it isn't. It's quite small.", "ううん。けっこう ちいさいよ。"],
      ["Is it big?", "おおきい？", "No, it isn't. It's small.", "ううん。ちいさいよ。"],
    ]),
    T("Ask me another question!", "べつの しつもんを して！", [
      ["Can it fly?", "とべる？", "Yes, it can. It has big wings.", "うん、とべるよ。おおきな はねが あるんだ。"],
      ["Does it live in the sea?", "うみに すんでる？", "No, it doesn't. It lives in this cave!", "ううん。この どうくつに すんでるよ！"],
    ]),
    T("You're close! Ask me one more question!", "おしい！ もう 1つ しつもんして！", [
      ["Is it a bat?", "こうもり？", "Yes! You got it! It's a bat!", "そう！ あたり！ こうもり だよ！"],
      ["Does it sleep in the daytime?", "ひるまに ねむる？", "Yes, it does! It's a bat!", "うん、ねむるよ！ こうもり だよ！"],
    ]),
    T("Now let's switch! You think of an animal, and I'll ask. Is it bigger than a box?", "こんどは こうたい！ きみが どうぶつを おもいうかべて、ぼくが きくね。はこより おおきい？", [
      ["No, it isn't. It's smaller than a box.", "ううん。はこより ちいさいよ。", "Smaller than a box! OK.", "はこより ちいさい！ わかった。"],
      ["Yes, it is. It's much bigger!", "うん。ずっと おおきいよ！", "Bigger than a box! OK.", "はこより おおきい！ わかった。"],
    ]),
    T("Can it fly?", "とべる？", [
      ["Yes, it can.", "うん、とべるよ。", "It can fly! Let me think.", "とべるんだ！ かんがえさせて。"],
      ["No, it can't.", "ううん、とべないよ。", "It can't fly. Let me think.", "とべないんだ。かんがえさせて。"],
    ]),
  ], ["Twenty Questions is so fun! Let's play again later.", "20の しつもん ゲーム、すごく たのしいね！ あとで また あそぼう。"]),

  L(742, "riko", [
    T("Let's pretend I'm Bella the bat. I woke up and saw the thief! Ask me yes or no questions!", "わたしが こうもりの ベラって ことに しよう。おきたら どろぼうを みたの！ はい・いいえで こたえる しつもんを して！", [
      ["Was the thief tall?", "どろぼうは せが たかかった？", "No! It was very small.", "ううん！ とても ちいさかったよ。"],
      ["Was the thief a person?", "どろぼうは にんげん だった？", "No, it wasn't! It was very small.", "ううん、ちがう！ とても ちいさかったよ。"],
    ]),
    T("Ask me one more question!", "もう 1つ しつもんして！", [
      ["Did it have wings?", "はねは あった？", "Yes, it did! And it had shiny eyes.", "うん、あったよ！ それに ぴかぴかの めを してた。"],
      ["Did it have a long tail?", "ながい しっぽは あった？", "No, it didn't. But it had wings and shiny eyes.", "ううん、なかった。でも はねが あって、ぴかぴかの めを してた。"],
    ]),
    T("So, what do you think? What kind of thief is it?", "じゃあ、どう おもう？ どんな どろぼう かな？", [
      ["It's small, and it has wings. It can fly!", "ちいさくて、はねが ある。とべるんだ！", "Maybe! That's a good idea.", "そうかも！ いい かんがえ だね。"],
      ["It might be a bird!", "とり かもしれない！", "Maybe! That's a good idea.", "そうかも！ いい かんがえ だね。"],
    ]),
    T("Now let's switch! I'm the detective, and you're Bella. Was the thief tall?", "こんどは こうたい！ わたしが たんていで、きみが ベラ。どろぼうは せが たかかった？", [
      ["No, it wasn't. It was small.", "ううん。ちいさかったよ。", "Small! Thank you.", "ちいさい！ ありがとう。"],
      ["No, it wasn't. It was very small.", "ううん。とても ちいさかったよ。", "Very small! Thank you.", "とても ちいさい！ ありがとう。"],
    ]),
    T("Did it have wings?", "はねは あった？", [
      ["Yes, it did.", "うん、あったよ。", "Wings! That's a big clue.", "はね！ おおきな てがかりだね。"],
      ["Yes, it did. Black wings!", "うん、あったよ。くろい はね！", "Black wings! That's a big clue.", "くろい はね！ おおきな てがかりだね。"],
    ]),
  ], ["Let's switch back! I'm Riko again. Our list of suspects is getting shorter!", "やくを もどそう！ わたしは リコに もどるね。ようぎしゃの リストが みじかく なって きたね！"]),

  L(743, "kiko", [
    T("Let's pretend I'm Pip the bluebird. I think Haru took the crown! He touched the glass box yesterday. What do you think?", "わたしが あおい とりの ピップって ことに しよう。ハルが おうかんを とったと おもう！ きのう ガラスの はこを さわってたもん。きみは どう おもう？", [
      ["It can't be Haru. He was with me.", "ハルの はずが ない。わたしと いっしょに いたもん。", "Really?", "ほんと？"],
      ["It can't be Haru! He's our friend.", "ハルの はずが ない！ わたしたちの ともだち だもん。", "Really?", "ほんと？"],
    ]),
    T("Are you sure?", "ほんとに？", [
      ["Yes. We were at the waterfall together.", "うん。いっしょに たきに いたんだ。", "At the waterfall? Oh, I see.", "たきに？ そっか、わかった。"],
      ["Yes! He was with me at three o'clock.", "うん！ 3じには わたしと いっしょ だったよ。", "At three o'clock? Oh, I see.", "3じに？ そっか、わかった。"],
    ]),
    T("Then it must be Riko! She loves shiny things!","じゃあ、きっと リコだ！ ぴかぴかの ものが すき だもん。", [
      ["Are you sure? She was with us, too.", "ほんとに？ リコも わたしたちと いっしょ だったよ。", "Oh! Then who did it?", "えっ！ じゃあ だれが やったの？"],
      ["It can't be Riko. She was at the waterfall, too.", "リコの はずが ない。リコも たきに いたもん。", "Oh! Then who did it?", "えっ！ じゃあ だれが やったの？"],
    ]),
    T("Now let's switch! I'm the detective, and you're Pip. Where were you at three o'clock?", "こんどは こうたい！ わたしが たんていで、きみが ピップ。3じに どこに いたの？", [
      ["I was singing by the waterfall.", "たきの そばで うたってたよ。", "Then it can't be Pip, either.", "じゃあ ピップの はずも ないね。"],
      ["I was at the waterfall all afternoon.", "ごご ずっと たきに いたよ。", "Then it can't be Pip, either.", "じゃあ ピップの はずも ないね。"],
    ]),
    T("So, who did it? What do you think?", "じゃあ、だれが やったの？ どう おもう？", [
      ["I'm not sure. Let's look for more clues.", "わからない。もっと てがかりを さがそう。", "Good idea. Let's keep looking.", "いい かんがえ。さがしつづけよう。"],
      ["It might be the crow!", "カラス かもしれない！", "The crow? Maybe! Let's check.", "カラス？ そうかも！ しらべよう。"],
    ]),
  ], ["Let's switch back! I'm Kiko again. Good detectives always give reasons!", "やくを もどそう！ わたしは キコに もどるね。いい たんていは いつも りゆうを いうんだよ！"]),

  L(744, "birimo", [
    T("I have three clues! The footprints have three toes. There's a blue feather. And the thief loves shiny things. Who did it?", "てがかりが 3つ あるよ！ あしあとは ゆびが 3ぼん。あおい はねが ある。それに どろぼうは ぴかぴかの ものが すき。だれが やったと おもう？", [
      ["The thief was the crow!", "どろぼうは カラス だったんだ！", "The crow? But the feather is blue!", "カラス？ でも はねは あおいよ！"],
      ["It must be the crow!", "きっと カラス だよ！", "The crow? But the feather is blue!", "カラス？ でも はねは あおいよ！"],
    ]),
    T("Crows are black. Why is the feather blue?", "カラスは くろいよ。どうして はねが あおいの？", [
      ["Because crow feathers look blue in the lamp light.", "カラスの はねは ランプの ひかりで あおく みえるから。", "Oh, I see! That's clever!", "あっ、なるほど！ かしこいね！"],
      ["It's the lamp light! Black looks blue in it.", "ランプの ひかりの せい だよ！ くろが あおく みえるの。", "Oh, I see! That's clever!", "あっ、なるほど！ かしこいね！"],
    ]),
    T("I know something, too! The crown is in Cora's nest!", "ぼくも しってる ことが あるよ！ おうかんは コーラの すの なかに あるんだ！", [
      ["How did you know?", "どうして わかったの？", "I saw something shiny in her nest!", "コーラの すの なかに ぴかぴかの ものが みえたんだ！"],
      ["Really? Let's go and look!", "ほんと？ みに いこう！", "OK! Look, there it is!", "うん！ みて、あそこに ある！"],
    ]),
    T("Why did the crow take the crown? What do you think?", "どうして カラスは おうかんを とったのかな？ どう おもう？", [
      ["It loves shiny things.", "ぴかぴかの ものが すき なんだよ。", "That's right! The crown is very shiny.", "そのとおり！ おうかんは すごく ぴかぴか だもんね。"],
      ["Because it loves shiny things!", "ぴかぴかの ものが すき だから！", "That's right! The crown is very shiny.", "そのとおり！ おうかんは すごく ぴかぴか だもんね。"],
    ]),
    T("I'll be Cora now. I only wanted to watch it shine. I'm sorry.", "こんどは ぼくが コーラに なるね。ひかるのを みたかった だけなの。ごめんなさい。", [
      ["That's OK. But next time, please ask first.", "いいよ。でも こんどは さきに きいてね。", "I will! I'll take it to Luma now.", "そうする！ いまから ルーマに かえして くるね。"],
      ["It's OK. Please give it back to Luma.", "だいじょうぶ。ルーマに かえしてね。", "I will! I'll take it to Luma now.", "そうする！ いまから ルーマに かえして くるね。"],
    ]),
  ], ["Let's switch back! I'm Birimo again. Mystery solved!", "やくを もどそう！ ぼくは ビリモに もどるよ。なぞが とけた！"]),

  L(745, "haru", [
    T("Let's give our report about the crown! How did it start?", "おうかんの じけんの はっぴょうを しよう！ どう はじまった？", [
      ["First, we found wet footprints.", "まず、ぬれた あしあとを みつけた。", "Wet footprints! They had three toes.", "ぬれた あしあと！ ゆびが 3ぼん だったね。"],
      ["First, we found wet footprints near the box.", "まず、はこの ちかくで ぬれた あしあとを みつけた。", "Wet footprints! They had three toes.", "ぬれた あしあと！ ゆびが 3ぼん だったね。"],
    ]),
    T("What did we find next?", "つぎに なにを みつけた？", [
      ["Then, we found a blue feather.", "それから、あおい はねを みつけた。", "Yes! It was next to the glass box.", "うん！ ガラスの はこの よこに あったね。"],
      ["Then, we found a blue feather by the glass box.", "それから、ガラスの はこの そばで あおい はねを みつけた。", "Yes! That was a big clue.", "うん！ おおきな てがかり だったね。"],
    ]),
    T("Pip has blue feathers. Was it Pip?", "ピップは はねが あおいよ。ピップ だったの？", [
      ["No. It can't be Pip. He was singing by the waterfall.", "ちがう。ピップの はずが ない。たきの そばで うたってたもん。", "Right!", "そのとおり！"],
      ["No, it wasn't. He was at the waterfall.", "ちがうよ。ピップは たきに いたもん。", "Right!", "そのとおり！"],
    ]),
    T("So, who was the thief?", "じゃあ、どろぼうは だれ だった？", [
      ["So, the thief was the crow.", "だから、どろぼうは カラス だった。", "The crow! But crows are black.", "カラス！ でも カラスは くろいよ。"],
      ["So, the thief was Cora the crow!", "だから、どろぼうは カラスの コーラ だった！", "Cora! But crows are black.", "コーラ！ でも カラスは くろいよ。"],
    ]),
    T("Why was the feather blue?", "どうして はねが あおかったの？", [
      ["Because crow feathers look blue in the lamp light.", "カラスの はねは ランプの ひかりで あおく みえるから。", "Yes! Mystery solved.", "そう！ なぞが とけた。"],
      ["It's the lamp light! It makes black look blue.", "ランプの ひかりの せい だよ！ くろが あおく みえるの。", "Yes! Mystery solved.", "そう！ なぞが とけた。"],
    ]),
    T("Everyone is listening. Say the report one more time!", "みんなが きいてるよ。もう いちど はっぴょうして！", [
      ["First, we found wet footprints. Then, we found a blue feather.", "まず、ぬれた あしあとを みつけた。それから、あおい はねを みつけた。", "And so, the thief was the crow! The audience is clapping!", "だから、どろぼうは カラス！ みんなが はくしゅ してるよ！"],
      ["First, wet footprints. Then, a blue feather. So, the thief was the crow.", "まず、ぬれた あしあと。それから、あおい はね。だから、どろぼうは カラス。", "The audience is clapping!", "みんなが はくしゅ してるよ！"],
    ]),
  ], ["Clear and easy to follow. That's how detectives explain!", "わかりやすくて ききやすい。たんていは そうやって せつめい するんだね！"]),

  L(746, "riko", [
    T("I have a mini mystery from Luma's storybook. Three cookies are gone! Ask me a question!", "ルーマの えほんに みじかい ミステリーが あるの。クッキーが 3まい なくなった！ しつもんして！", [
      ["Who ate the cookies?", "だれが クッキーを たべたの？", "That's the mystery! Let's find out.", "それが なぞ なの！ しらべよう。"],
      ["Where were the cookies?", "クッキーは どこに あったの？", "On a plate in the kitchen. Now the plate is empty!", "だいどころの おさらの うえ。いまは おさらが からっぽ！"],
    ]),
    T("Ken is a little boy. He has blue paint on his hands, not crumbs. Is it Ken?", "ケンは ちいさな おとこのこ。てに ついてるのは あおい えのぐで、クッキーの くずじゃ ないの。ケン かな？", [
      ["No. It can't be Ken.", "ちがう。ケンの はずが ない。", "Right! What about the cat?", "そうだね！ ネコは どう？"],
      ["No, it isn't. He was painting!", "ちがうよ。えを かいてたんだ！", "Right! What about the cat?", "そうだね！ ネコは どう？"],
    ]),
    T("The cat was asleep all day. Was it the cat?", "ネコは 1にちじゅう ねむってたよ。ネコ だった？", [
      ["No. It can't be the cat, either.", "ちがう。ネコの はずも ない。", "Right! So, who is left?", "そうだね！ じゃあ、のこってるのは だれ？"],
      ["No, it wasn't. It was sleeping!", "ちがうよ。ねむってたもん！", "Right! So, who is left?", "そうだね！ じゃあ、のこってるのは だれ？"],
    ]),
    T("Look at this picture of the dog! What do you see?", "この いぬの えを みて！ なにが みえる？", [
      ["It must be the dog. There are crumbs on its nose.", "きっと いぬだ。はなに クッキーの くずが ついてる。", "Yes! Case solved!", "そう！ じけん かいけつ！"],
      ["There are crumbs on its nose! It's the dog!", "はなに クッキーの くずが ついてる！ いぬ だよ！", "Yes! Case solved!", "そう！ じけん かいけつ！"],
    ]),
    T("That was fun! What should our friends do with this storybook? Tell me!", "たのしかった！ ともだちは この えほんで どう したら いい？ おしえて！", [
      ["Read the story. Then, guess.", "おはなしを よんで。それから、あてて みて。", "Yes! Everyone can be a detective.", "うん！ だれでも たんていに なれるね。"],
      ["They should read it and guess the answer!", "よんで こたえを あてると いいよ！", "Yes! Everyone can be a detective.", "うん！ だれでも たんていに なれるね。"],
    ]),
  ], ["Let's find another mystery in the book!", "えほんで ほかの ミステリーも さがそう！"]),

  L(747, "kiko", [
    T("Look at Luma's new painting! Is something strange?", "ルーマの あたらしい えを みて！ なにか へんな ところ ある？", [
      ["Yes! In this picture, something is strange.", "うん！ この えには、なにか へんな ところが ある。", "Let's find all the strange things!", "へんな ところを ぜんぶ みつけよう！"],
      ["Yes, I think so. Let's look closely.", "うん、そう おもう。よく みて みよう。", "Let's find all the strange things!", "へんな ところを ぜんぶ みつけよう！"],
    ]),
    T("Look at the top right corner. What can you see?", "みぎうえの すみを みて。なにが みえる？", [
      ["In the top right corner, there's a fish in the tree!", "みぎうえの すみの きに、さかなが いる！", "A fish in a tree! So funny!", "きに さかな！ おもしろい！"],
      ["There's a fish in the tree! Fish can't climb!", "きに さかなが いる！ さかなは きに のぼれないよ！", "A fish in a tree! So funny!", "きに さかな！ おもしろい！"],
    ]),
    T("Now look at the clock next to the door. What's strange about it?", "こんどは ドアの となりの とけいを みて。なにが へん？", [
      ["The clock has no hands.", "とけいに はりが ない。", "No hands! That's two strange things.", "はりが ない！ これで へんな ところ 2つめ。"],
      ["It has no hands! I can't tell the time.", "はりが ない！ じかんが わからないよ。", "No hands! That's two strange things.", "はりが ない！ これで へんな ところ 2つめ。"],
    ]),
    T("The cat is drinking tea. Look at the cup. Is it OK?", "ネコが おちゃを のんでるよ。カップを みて。だいじょうぶ？", [
      ["No! The cup is upside down!", "ううん！ カップが さかさま！", "Upside down! That's three.", "さかさま！ これで 3つめ。"],
      ["No, it isn't. It's upside down!", "ううん。さかさま だよ！", "Upside down! That's three.", "さかさま！ これで 3つめ。"],
    ]),
    T("Look at the bottom left corner. Look at the girl's shoes!", "ひだりしたの すみを みて。おんなのこの くつを みて！", [
      ["She has two left shoes!", "ひだりの くつを 2つ はいてる！", "Yes! That's four strange things!", "そう！ これで へんな ところ 4つ！"],
      ["Her shoes are the same! Two left shoes!", "くつが おなじ！ どっちも ひだりの くつ！", "Yes! That's four strange things!", "そう！ これで へんな ところ 4つ！"],
    ]),
  ], ["You said where and what. You're a great picture detective!", "どこに なにが あるか いえたね。きみは すごい えの たんていだね！"]),

  L(748, "haru", [
    T("Let's make a mystery story together! How does it start?", "いっしょに ミステリーの おはなしを つくろう！ どう はじまる？", [
      ["One night, the museum's painting disappeared.", "ある よる、はくぶつかんの えが きえた。", "A missing painting! How exciting!", "えが なくなった！ わくわく するね！"],
      ["One night, the museum's painting disappeared! Nobody saw anything.", "ある よる、はくぶつかんの えが きえた！ だれも なにも みて いない。", "Nobody saw anything? How exciting!", "だれも なにも みて いない？ わくわく するね！"],
    ]),
    T("What happened the next morning?", "つぎの あさ、なにが あった？", [
      ["The next morning, a guard found a clue.", "つぎの あさ、けいびいんが てがかりを みつけた。", "A clue! Interesting!", "てがかり！ おもしろい！"],
      ["The next morning, a guard found a tiny key!", "つぎの あさ、けいびいんが ちいさな かぎを みつけた！", "A tiny key! Interesting!", "ちいさな かぎ！ おもしろい！"],
    ]),
    T("Was it on the floor?", "それは ゆかに あったの？", [
      ["Yes! It was on the floor by the door.", "うん！ ドアの そばの ゆかに あったよ。", "By the door! Good detail.", "ドアの そば！ くわしくて いいね。"],
      ["No. It was under a chair.", "ううん。いすの したに あったよ。", "Under a chair! Good detail.", "いすの した！ くわしくて いいね。"],
    ]),
    T("So, where was the painting? Tell me the ending!", "じゃあ、えは どこに あったの？ おわりを おしえて！", [
      ["In the end, the painting was in the storeroom.", "さいごに、えは そうこに あった。", "In the storeroom! What a surprise!", "そうこに！ びっくり！"],
      ["In the end, it was in the storeroom. A worker was cleaning it.", "さいごに、えは そうこに あった。はくぶつかんの ひとが きれいに してたんだ。", "Cleaning it! What a surprise!", "きれいに してたんだ！ びっくり！"],
    ]),
    T("Our story is done! What should we call it?", "おはなしが できたね！ なんて いう だいめいに する？", [
      ["The Missing Painting!", "『きえた え』！", "I love it! What a great title!", "いいね！ すてきな だいめい！"],
      ["The Museum Mystery!", "『はくぶつかんの なぞ』！", "I love it! What a great title!", "いいね！ すてきな だいめい！"],
    ]),
  ], ["A beginning, a clue and an ending. We made a great mystery!", "はじまり、てがかり、そして おわり。すてきな ミステリーが できたね！"]),

  L(749, "haru", [
    T("This is our last walk in the cave. Look ahead! What do you see?", "どうくつの さいごの たんけん だよ。まえを みて！ なにが みえる？", [
      ["There's a light at the end of the tunnel.", "トンネルの おわりに ひかりが ある。", "A light! Let's walk to it.", "ひかり！ そこまで あるこう。"],
      ["There's a light! It's so bright!", "ひかりが ある！ すごく あかるい！", "A light! Let's walk to it.", "ひかり！ そこまで あるこう。"],
    ]),
    T("Listen! Whoooo. What do you think it is?", "きいて！ ヒューー。なんだと おもう？", [
      ["It might be a bat.", "こうもり かもしれない。", "A bat? Maybe. But I think it's a ghost!", "こうもり？ そうかも。でも ぼくは おばけ だと おもう！"],
      ["It might be the wind.", "かぜ かもしれない。", "The wind? Maybe. But I think it's a ghost!", "かぜ？ そうかも。でも ぼくは おばけ だと おもう！"],
    ]),
    T("Whoooo! It's a ghost, right?", "ヒューー！ おばけ だよね？", [
      ["No! It can't be a ghost!", "ちがうよ！ おばけの はずが ない！", "OK, OK!", "わかった、わかった！"],
      ["It can't be a ghost! Ghosts aren't real.", "おばけの はずが ない！ おばけは ほんとは いないよ。", "OK, OK!", "わかった、わかった！"],
    ]),
    T("Let me guess again. It might be a bat!", "もう いちど あてて みるね。こうもり かもしれない！", [
      ["No, it must be the wind.", "ううん、きっと かぜだよ。", "You're right! I can feel the wind.", "ほんとだ！ かぜを かんじる。"],
      ["No, it must be the wind. Feel the air!", "ううん、きっと かぜだよ。くうきを かんじて！", "You're right! The air is moving.", "ほんとだ！ くうきが うごいてる。"],
    ]),
    T("Look! Luma gave us something. It's an invitation! What does it say?", "みて！ ルーマが なにか くれたよ。しょうたいじょう だ！ なんて かいて ある？", [
      ["Follow the echoes to the Theater of Echoes.", "こだまを たどって、ひびきの げきじょうへ。", "The Theater of Echoes! It sounds fun!", "ひびきの げきじょう！ たのしそう！"],
      ["It says, follow the echoes!", "「こだまを たどって」って かいて ある！", "Follow the echoes? It sounds fun!", "こだまを たどる？ たのしそう！"],
    ]),
    T("Listen. Hello! Hello! Hello! What do you hear?", "きいて。ハロー！ ハロー！ ハロー！ なにが きこえる？", [
      ["I hear the echoes! They're calling us.", "こだまが きこえる！ わたしたちを よんでるよ。", "Yes! The echoes are calling.", "うん！ こだまが よんでる。"],
      ["It's an echo! It can't be a ghost!", "こだま だよ！ おばけの はずが ない！", "Right! It's just an echo.", "そのとおり！ ただの こだまだ。"],
    ]),
  ], ["We described, guessed and solved. Let's follow the echoes!", "せつめいして、すいりして、なぞを といたね。こだまを たどって いこう！"]),

  L(750, "riko", [
    T("Welcome to our riddle show! Everyone is here. Can you say hello to the audience?", "なぞときショーへ ようこそ！ みんな きてるよ。おきゃくさんに あいさつ して くれる？", [
      ["Sure! Hello, everyone! Welcome to our riddle show!", "いいよ！ みなさん、こんにちは！ なぞときショーへ ようこそ！", "They're clapping! Let's start.", "はくしゅ してるよ！ はじめよう。"],
      ["Yes! Hi, everyone! Let's have fun!", "うん！ みなさん、こんにちは！ たのしもうね！", "They're clapping! Let's start.", "はくしゅ してるよ！ はじめよう。"],
    ]),
    T("Here's my riddle. It has keys, but it can't open a door. Ask me a question!", "わたしの なぞなぞ だよ。かぎ（キー）が あるけど、ドアは あけられない。しつもんして！", [
      ["Is it a piano?", "ピアノ？", "Yes! It's a piano!", "そう！ ピアノ だよ！"],
      ["Is it big?", "おおきい？", "Yes, it's big. It's a piano!", "うん、おおきいよ。ピアノ だよ！"],
    ]),
    T("Now it's your turn. Tell us your riddle!", "こんどは きみの ばん。なぞなぞを だして！", [
      ["It has four legs, but it can't walk. What is it?", "あしが 4ほん あるけど、あるけない。なーんだ？", "I know! It's a table!", "わかった！ テーブル だね！"],
      ["The more you take, the more you leave behind. What are they?", "とれば とるほど、うしろに のこして いく。なーんだ？", "I know! Footsteps!", "わかった！ あしあと だね！"],
    ]),
    T("Now, the crown mystery! Tell the audience the answer!", "つぎは おうかんの じけん！ おきゃくさんに こたえを いって！", [
      ["The thief was the crow! The case is closed!", "どろぼうは カラス だった！ じけん かいけつ！", "Yes! The crown is back with Luma.", "そう！ おうかんは ルーマの ところに もどったよ。"],
      ["So, the thief was the crow. Crow feathers look blue!", "だから、どろぼうは カラス。カラスの はねは あおく みえるんだ！", "Yes! The crown is back with Luma.", "そう！ おうかんは ルーマの ところに もどったよ。"],
    ]),
    T("The audience loved our show! What do you want to say to our team?", "おきゃくさん、ショーを すごく よろこんで くれたね！ チームの みんなに なんて いいたい？", [
      ["Great detective work!", "すばらしい たんていの しごと だったね！", "Thank you! You're a great detective, too!", "ありがとう！ きみも すごい たんてい だよ！"],
      ["Great detective work, everyone!", "みんな、すばらしい たんていの しごと だったね！", "Thank you! You're a great detective, too!", "ありがとう！ きみも すごい たんてい だよ！"],
      ["We make a great team!", "わたしたち、いい チームだね！", "Yes, we do! You're a great detective!", "うん、そうだね！ きみは すごい たんてい だよ！"],
    ]),
    T("The show is almost over. What do we say to the audience?", "ショーは もうすぐ おわり。おきゃくさんに なんて いう？", [
      ["Thank you for coming to our riddle show!", "なぞときショーに きて くれて ありがとう！", "Everyone is cheering!", "みんな かんせいを あげてるよ！"],
      ["The case is closed! Thank you, everyone!", "じけん かいけつ！ みなさん、ありがとう！", "Everyone is cheering!", "みんな かんせいを あげてるよ！"],
    ]),
  ], ["That was the best show ever! Listen, the echoes are calling!", "さいこうの ショー だったね！ きいて、こだまが よんでるよ！"]),
];
