/**
 * run20 A: ワールド28（L811〜840・にじの かけはし）の ロールプレイ だいほん。
 * しょう5（4〜6 ターン）。ほとんど 5 ターン、ふりかえり・はっぴょうの L815・L820・L825・L830・L835・L839・L840 と、
 * もくひょうの「A ― B」や ほかの ひとの セリフを こどもが いう ために「Now let's switch!」を はさんだ レッスンは 6 ターン。
 * あいての セリフの あとに こどもが こたえ、あいては その こたえに はんのう する。
 * にほんごは ひらがな・カタカナ だけ（ワールド1〜22 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_28: LessonRolePlay[] = [
  L(811, "kiko", [
    T("Let's pretend I'm Iris, the white crane. I take care of this bridge. Hello, traveler! Say hello to me!", "わたしが しろい ツルの イリスって ことに しよう。この はしを まもって いるの。こんにちは、たびの ひと！ あいさつ して！", [
      ["Hello, Iris! What a beautiful bridge!", "こんにちは、イリス！ なんて きれいな はし！", "Thank you! I'm so happy you came.", "ありがとう！ きて くれて とても うれしい。"],
      ["Hi, Iris! It's nice to meet you!", "こんにちは、イリス！ はじめまして！", "Nice to meet you, too! I'm so happy you came.", "こちらこそ、はじめまして！ きて くれて とても うれしい。"],
    ]),
    T("This bridge is very special. Ask me about it!", "この はしは とても とくべつ なの。この はしの こと、きいて みて！", [
      ["Where does it go?", "どこに つづいて いるの？", "This bridge connects many countries. Friends meet here.", "この はしは たくさんの くにを つないで いるの。ともだちが ここで であうのよ。"],
      ["How long is this bridge?", "この はしは どのくらい ながいの？", "It's very long! It connects many countries.", "とても ながいの！ たくさんの くにを つないで いるのよ。"],
    ]),
    T("But look at the colors on the bridge. Do you notice something?", "でも はしの いろを みて。なにか きが つく？", [
      ["Yes, I do. Why are the colors so pale?", "うん。どうして いろが こんなに うすいの？", "Not many friends visit now. That makes me sad.", "いまは あまり ともだちが こないの。それが かなしくて。"],
      ["Yes! The colors look weak. Why are the colors so pale?", "うん！ いろが よわく みえる。どうして いろが こんなに うすいの？", "Good question. Not many friends visit now.", "いい しつもん。いまは あまり ともだちが こないの。"],
    ]),
    T("Now let's switch! You're Iris, and I'm a new visitor. Hello!", "こんどは こうたい しよう！ きみが イリスで、わたしが はじめて きた ひと。こんにちは！", [
      ["Welcome to the Rainbow Bridge! I'm glad you came.", "にじの かけはしへ ようこそ！ きて くれて うれしいな。", "Thank you! It's a really long bridge.", "ありがとう！ ほんとうに ながい はしだね。"],
      ["Hi there! Welcome to the Rainbow Bridge!", "やあ！ にじの かけはしへ ようこそ！", "Thank you! It's a really long bridge.", "ありがとう！ ほんとうに ながい はしだね。"],
    ]),
    T("What does this bridge do?", "この はしは なんの ための はし なの？", [
      ["This bridge connects many countries.", "この はしは たくさんの くにを つないで いるの。", "Many countries? So I can meet new friends here!", "たくさんの くに？ じゃあ ここで あたらしい ともだちに あえるね！"],
      ["It helps friends meet. Kids from all over the world come here.", "ともだちが であえる はしだよ。せかいじゅうの こどもが ここに くるの。", "From all over the world? How exciting!", "せかいじゅう から？ わくわく するね！"],
    ]),
    T("But the colors are so light. Why are the colors so pale?", "でも いろが とても うすいね。どうして いろが こんなに うすいの？", [
      ["Because not many friends visit now.", "いまは あまり ともだちが こない から。", "Oh, I see. Then I'll bring my friends!", "そうなんだ。じゃあ わたしの ともだちを つれて くるね！"],
      ["Not many friends visit now, so I feel lonely.", "いまは あまり ともだちが こないから、さびしいの。", "Don't be sad. I'll bring my friends!", "かなしまないで。わたしの ともだちを つれて くるね！"],
    ]),
  ], ["Let's switch back! I'm Iris again. Let's bring the colors back together!", "もとに もどるね！ わたしは また イリス。いっしょに いろを とりもどそう！"]),

  L(812, "birimo", [
    T("Let's pretend I'm Aino. Moi! That means hi in Finland. Tell me about homes in Japan!", "ぼくが アイノって ことに しよう。モイ！ フィンランドの「やあ」だよ。にほんの いえの こと、おしえて！", [
      ["In Japan, we take off our shoes at home.", "にほんでは、いえで くつを ぬぐよ。", "Really? In my family, we take off our shoes, too!", "ほんと？ ぼくの いえでも くつを ぬぐよ！"],
      ["Moi, Aino! We take off our shoes at the front door.", "モイ、アイノ！ げんかんで くつを ぬぐんだよ。", "At the door? In my family, we take off our shoes, too!", "ドアの ところで？ ぼくの いえでも くつを ぬぐよ！"],
    ]),
    T("Let's compare our homes. Ask me a question!", "おたがいの いえを くらべよう。しつもん して！", [
      ["Is it the same or different?", "おなじ？ ちがう？", "Good question! In Finland, we take off our shoes, too!", "いい しつもん！ フィンランドでも くつを ぬぐよ！"],
      ["So, is it the same or different in Finland?", "じゃあ、フィンランドでは おなじ？ ちがう？", "In Finland? We take off our shoes, too!", "フィンランドで？ ぼくたちも くつを ぬぐよ！"],
    ]),
    T("We both take off our shoes at home. Is it the same or different?", "どっちも いえで くつを ぬぐね。おなじ？ ちがう？", [
      ["It's the same!", "おなじだね！", "Yes! We're alike!", "そう！ にてるね！"],
      ["We do the same thing! That's fun.", "おなじ ことを してるね！ おもしろい。", "Yes! We're alike!", "そう！ にてるね！"],
    ]),
    T("Now tell me about your feet at home. What do you wear?", "こんどは いえでの あしの こと おしえて。なにを はいてる？", [
      ["In my family, we wear slippers at home.", "わたしの いえでは、いえの なかで スリッパを はくよ。", "Slippers! Warm and cozy!", "スリッパ！ あったかくて きもち いいね！"],
      ["I wear socks at home. My feet stay warm.", "いえでは くつしたを はくよ。あしが あったかいの。", "Socks! Warm and cozy!", "くつした！ あったかくて きもち いいね！"],
      ["I wear 〇〇 at home.", "いえでは 〇〇 を はくよ。", "That sounds comfortable!", "きもち よさそう！"],
    ]),
    T("In my family, we wear thick socks. Winter is very cold in Finland! Is it the same or different?", "ぼくの いえでは ぶあつい くつしたを はくよ。フィンランドの ふゆは とても さむいんだ！ おなじ？ ちがう？", [
      ["It's different! But both are warm.", "ちがうね！ でも どっちも あったかい。", "Yes! Different, but both are nice.", "そう！ ちがうけど、どっちも いいね。"],
      ["It's the same! I wear socks at home, too.", "おなじ！ わたしも いえで くつしたを はくよ。", "Sock friends! Hooray!", "くつした なかま！ やったー！"],
    ]),
  ], ["Every family is different. That's what makes it fun!", "いえに よって ちがうんだね。だから たのしいんだ！"]),

  L(813, "haru", [
    T("Let's pretend I'm Amara. Jambo! I'm from Kenya. Tell me about schools in Japan!", "ぼくが アマラって ことに しよう。ジャンボ！ ケニアから きたよ。にほんの がっこうの こと、おしえて！", [
      ["In Japan, the school year starts in April. How about in your country?", "にほんでは、がっこうの 1ねんは 4がつに はじまるよ。きみの くにでは？", "In April? At my school, the school year starts in January!", "4がつ？ ぼくの がっこうでは、1ねんは 1がつに はじまるよ！"],
      ["Our school year starts in April. How about in your country?", "わたしたちの がっこうの 1ねんは 4がつに はじまるの。きみの くにでは？", "April? At my school, it starts in January!", "4がつ？ ぼくの がっこうでは 1がつに はじまるよ！"],
    ]),
    T("January and April. That's different, right? What else do you do at your school?", "1がつと 4がつ。ちがうね！ がっこうで ほかに どんな ことを するの？", [
      ["In Japan, we clean our classroom.", "にほんでは、じぶんたちで きょうしつを そうじするよ。", "You clean it yourselves? Wow!", "じぶんたちで そうじ するの？ すごい！"],
      ["We eat lunch in our classroom.", "きょうしつで きゅうしょくを たべるよ。", "In your classroom? Fun!", "きょうしつで？ たのしそう！"],
    ]),
    T("Now let's switch! You're Amara, and I'm a kid from Japan. In Japan, we clean our classroom!", "こんどは こうたい しよう！ きみが アマラで、ぼくが にほんの こども。にほんでは、じぶんたちで きょうしつを そうじ するんだ！", [
      ["That's cool! Do you clean the windows, too?", "かっこいい！ まども そうじ するの？", "Yes! The windows, the floor, and the desks.", "うん！ まども、ゆかも、つくえも。"],
      ["That's cool! At my school, the school year starts in January.", "かっこいい！ わたしの がっこうでは、1ねんは 1がつに はじまるよ。", "January? That's different from Japan!", "1がつ？ にほんと ちがうね！"],
    ]),
    T("Ask me one more thing about my school!", "ぼくの がっこうの こと、もう 1つ きいて！", [
      ["How about in your country? Do you wear uniforms?", "きみの くにでは どう？ せいふくを きるの？", "Yes, we wear uniforms at my school.", "うん、ぼくの がっこうは せいふくを きるよ。"],
      ["What time does your school start?", "がっこうは なんじに はじまるの？", "It starts at eight.", "8じに はじまるよ。"],
    ]),
    T("Let's switch back! I'm Amara again. Do you wear uniforms at your school?", "もとに もどるね！ ぼくは また アマラ。きみの がっこうでは せいふくを きる？", [
      ["Yes, we do. We wear blue uniforms.", "うん、きるよ。あおい せいふく なんだ。", "Blue! At my school, we wear green.", "あお！ ぼくの がっこうは みどりだよ。"],
      ["No, we don't. We wear our own clothes.", "ううん、きないよ。じぶんの ふくを きるの。", "Your own clothes? That's different!", "じぶんの ふく？ ちがうね！"],
    ]),
  ], ["Let's keep asking, How about in your country?", "これからも「きみの くにでは？」って きいて いこう！"]),

  L(814, "riko", [
    T("Let's pretend I'm Mateo. Hola! In Mexico, I eat tortillas with my hands!","わたしが マテオって ことに しよう。オラ！ メキシコでは、トルティーヤを てで たべるの。", [
      ["Really? Can you show me?", "ほんと？ やって みせて くれる？", "Sure! Look. I fold it like this and take a big bite.", "いいよ！ みて。こう やって おって、おおきく ぱくっ。"],
      ["That's interesting! We do it differently.", "おもしろいね！ わたしたちは ちがう やりかたを するよ。", "Differently? Oh, tell me more!", "ちがう やりかた？ もっと おしえて！"],
    ]),
    T("How do you eat rice in Japan?", "にほんでは ごはんを どう やって たべるの？", [
      ["That's interesting! We do it differently. We use chopsticks.", "おもしろいね！ わたしたちは ちがう やりかたを するよ。おはしを つかうよ。", "Chopsticks? They look so hard!", "おはし？ すごく むずかしそう！"],
      ["We use chopsticks. Here, try them!", "おはしを つかうよ。ほら、つかって みて！", "Thanks! Oh no, they look so hard!", "ありがとう！ わあ、すごく むずかしそう！"],
    ]),
    T("Let me try. Oops! My rice fell!", "やって みるね。あっ！ ごはんが おちちゃった！", [
      ["That's OK. Let's try it your way!", "だいじょうぶ。きみの やりかたで やって みよう！", "Yes! Let's eat with our hands!", "うん！ てで たべよう！"],
      ["Don't worry! Let's try it your way! Hands are easy!", "きに しないで！ きみの やりかたで やって みよう！ てなら かんたん！", "Ha ha! Yes, hands are easy!", "あはは！ うん、てなら かんたん！"],
    ]),
    T("Now let's switch! You're Mateo, and I'm a kid from Japan. How do you eat tortillas?", "こんどは こうたい しよう！ きみが マテオで、わたしが にほんの こども。トルティーヤは どう やって たべるの？", [
      ["In Mexico, I eat tortillas with my hands.", "メキシコでは、トルティーヤを てで たべるよ。", "With your hands? That's interesting!", "てで？ おもしろいね！"],
      ["With my hands! I fold them like this.", "てで たべるよ！ こう やって おるの。", "Like that? That's interesting!", "そう やって？ おもしろいね！"],
    ]),
    T("Let's switch back! I'm Mateo again. Which way do you like better?", "もとに もどるね！ わたしは また マテオ。どっちの たべかたが すき？", [
      ["I like eating with chopsticks better.", "おはしで たべる ほうが すき。", "Chopsticks! I'll practice more.", "おはし！ もっと れんしゅう するね。"],
      ["I like eating with my hands better. It's fun!", "てで たべる ほうが すき。たのしい！", "Me too! Hands are fun!", "わたしも！ てで たべるの たのしいよね！"],
      ["I like both ways!", "どっちの たべかたも すき！", "Both! Good answer.", "どっちも！ いい こたえ。"],
    ]),
  ], ["There are many good ways to eat. Let's share them!", "いい たべかたは たくさん あるね。おしえあおう！"]),

  L(815, "kiko", [
    T("Let's pretend I'm Aino. Moi! Let's make a culture chart about New Year. What do you do in Japan?", "わたしが アイノって ことに しよう。モイ！ おしょうがつの ぶんか くらべ ひょうを つくろう。にほんでは なにを するの？", [
      ["In Japan, we eat soba on New Year's Eve.", "にほんでは、おおみそかに そばを たべるよ。", "Soba noodles! I want to try them!", "そば！ たべて みたい！"],
      ["We eat soba on New Year's Eve. The noodles are long and tasty!", "おおみそかに そばを たべるの。ながくて おいしいよ！", "Yum! I want to try them!", "おいしそう！ たべて みたい！"],
    ]),
    T("In Finland, people watch fireworks. Can you write it all on our chart?", "フィンランドでは、みんな はなびを みるの。ぜんぶ ひょうに かいて くれる？", [
      ["Sure! In Japan, we eat soba on New Year's Eve. In Finland, people watch fireworks.", "いいよ！ にほんでは、おおみそかに そばを たべる。フィンランドでは、みんな はなびを みる。", "Perfect! Our chart looks great.", "かんぺき！ すてきな ひょうに なったね。"],
      ["OK! Fireworks in Finland. Got it!", "わかった！ フィンランドは はなび。かけたよ！", "Thank you! Our chart looks great.", "ありがとう！ すてきな ひょうに なったね。"],
    ]),
    T("Now ask me a question about our chart!", "こんどは ひょうに ついて しつもん して！", [
      ["What's the same?", "おなじ ところは なに？", "Good question! Let's find out.", "いい しつもん！ しらべて みよう。"],
      ["What's different?", "ちがう ところは なに？", "Soba and fireworks are different! But some things are the same.", "そばと はなびは ちがうね！ でも おなじ ところも あるよ。"],
    ]),
    T("Look at the top of the chart. What do both countries do?", "ひょうの いちばん うえを みて。どっちの くにも なにを する？", [
      ["In both countries, people celebrate New Year.", "どっちの くにでも、みんな おしょうがつを おいわい するね。", "Yes! Everyone celebrates New Year.", "そう！ みんな おしょうがつを おいわい するの。"],
      ["Both countries have fun at New Year.", "どっちの くにも おしょうがつを たのしむね。", "Yes! Fun for everyone.", "そう！ みんなで たのしむの。"],
    ]),
    T("And what about holidays? How do people feel about them?", "じゃあ、おやすみの ひは どう？ みんな どう おもってる？", [
      ["We all love holidays!", "みんな おやすみの ひが だいすき！", "That's so true!", "ほんとうに そうだね！"],
      ["Everyone loves holidays with their family.", "みんな かぞくと すごす おやすみが だいすき。", "That's so true!", "ほんとうに そうだね！"],
    ]),
    T("Which New Year would you like to try?", "どっちの おしょうがつを やって みたい？", [
      ["I'd like to watch fireworks in Finland!", "フィンランドで はなびを みたい！", "Come to Finland! It's cold, but so pretty.", "フィンランドに きてね！ さむいけど、とても きれいよ。"],
      ["I'd like to eat soba with you in Japan!", "にほんで いっしょに そばを たべたい！", "Yes! Let's eat soba together!", "うん！ いっしょに そばを たべよう！"],
    ]),
  ], ["Look! The red color is back on the bridge!", "みて！ はしに あかい いろが もどったよ！"]),

  L(816, "birimo", [
    T("Let's pretend I'm Mateo. Hola! What's that in your hand?", "ぼくが マテオって ことに しよう。オラ！ てに もってる それ、なに？", [
      ["It's onigiri. Onigiri is a kind of rice ball.", "おにぎりだよ。おにぎりは ごはんを まるめた たべものの いっしゅだよ。", "A rice ball? Cool!", "ごはんを まるめた たべもの？ かっこいい！"],
      ["It's my lunch! It's a Japanese rice ball.", "わたしの おひるごはん！ にほんの おにぎりだよ。", "A Japanese rice ball? Cool!", "にほんの おにぎり？ かっこいい！"],
    ]),
    T("Is there something inside?", "なかに なにか はいってるの？", [
      ["Yes! You can put salmon or umeboshi inside.", "うん！ なかに さけや うめぼしを いれられるよ。", "Salmon or umeboshi! Two choices!", "さけか うめぼし！ 2しゅるいも！"],
      ["Yes! This one has salmon inside.", "うん！ これは さけが はいってるよ。", "Salmon! I love fish!", "さけ！ さかな だいすき！"],
    ]),
    T("What does it taste like? Is it sweet?", "どんな あじ？ あまいの？", [
      ["No, it's salty and delicious.", "ううん、しょっぱくて とても おいしいよ。", "Salty and delicious! Let me try a bite.", "しょっぱくて おいしい！ ひとくち たべて みるね。"],
      ["No, it isn't. It's a little salty. Try one!", "ううん、あまくないよ。すこし しょっぱいの。たべて みて！", "OK! Let me try a bite.", "うん！ ひとくち たべて みるね。"],
    ]),
    T("Wow, I like it! In Mexico, we have a soup called pozole. Ask me about it!", "わあ、きにいった！ メキシコには ポソレって いう スープが あるんだ。きいて みて！", [
      ["What's it like?", "どんな かんじ なの？", "It's warm and a little spicy!", "あったかくて、すこし からいよ！"],
      ["Is it spicy?", "からいの？", "Yes, a little! And it's very warm.", "うん、すこし！ それに とても あったかいよ。"],
    ]),
    T("You should try pozole someday! What food do you want to try from other countries?", "いつか ポソレを たべて みてね！ ほかの くにの どんな たべものを たべて みたい？", [
      ["I want to try pozole!", "ポソレを たべて みたい！", "Great! I'll make it for you.", "いいね！ きみの ために つくるよ。"],
      ["I want to try tacos!", "タコスを たべて みたい！", "Tacos are my favorite!", "タコスは ぼくの だいこうぶつ！"],
      ["I want to try 〇〇.", "〇〇 を たべて みたい。", "That sounds yummy!", "おいしそう！"],
    ]),
  ], ["Let's share food and make new friends!", "たべものを わけあって、あたらしい ともだちを つくろう！"]),

  L(817, "haru", [
    T("Let's pretend I'm Amara. Jambo! What's that pretty cloth?", "ぼくが アマラって ことに しよう。ジャンボ！ その きれいな ぬのは なに？", [
      ["It's a furoshiki. A furoshiki is used for wrapping things.", "ふろしきだよ。ふろしきは ものを つつむ ための ものだよ。", "For wrapping things? Interesting!", "ものを つつむ ため？ おもしろい！"],
      ["It's a furoshiki from Japan. It's very useful.", "にほんの ふろしきだよ。とても べんりなの。", "Useful? Interesting!", "べんり？ おもしろい！"],
    ]),
    T("Is it made of paper?", "それは かみで できてるの？", [
      ["No. It's made of cloth. You can carry a lunch box in it.", "ううん。ぬので できてるよ。おべんとうばこを つつんで はこべるよ。", "A lunch box in a cloth? Cool!", "おべんとうばこを ぬので？ かっこいい！"],
      ["No, it isn't. It's made of soft cloth.", "ううん、ちがうよ。やわらかい ぬので できてるの。", "Soft cloth! Nice.", "やわらかい ぬの！ いいね。"],
    ]),
    T("What else is it used for?", "ほかに なにに つかうの？", [
      ["It's used for carrying things.", "ものを はこぶ ために つかうよ。", "For carrying things! Like a bag.", "ものを はこぶ ため！ かばん みたいだね。"],
      ["You can make a bag with it. Look!", "これで かばんが つくれるよ。みて！", "Wow, a bag! So smart!", "わあ、かばん！ すごい アイデア！"],
    ]),
    T("I have a basket from Kenya. Ask me a question about it!", "ぼくは ケニアの かごを もってるよ。かごの こと しつもん して！", [
      ["What is it used for?", "なにに つかうの？", "It's used for carrying fruit from the market.", "いちばから くだものを はこぶ ために つかうよ。"],
      ["What is it made of?", "なにで できてるの？", "It's made of strong grass.", "じょうぶな くさで できてるよ。"],
    ]),
    T("Can you wrap my basket in your furoshiki?", "ぼくの かごを きみの ふろしきで つつんで くれる？", [
      ["Sure! Let's tie it like this.", "いいよ！ こう やって むすぼう。", "Wow! It looks like a present!", "わあ！ プレゼント みたい！"],
      ["Of course! It's used for wrapping big things, too.", "もちろん！ おおきな ものを つつむ ときにも つかうんだよ。", "Even big things? Amazing!", "おおきな ものまで？ すごい！"],
    ]),
  ], ["A furoshiki is so useful! I want one, too.", "ふろしきって とても べんりだね！ ぼくも ほしいな。"]),

  L(818, "riko", [
    T("Let's pretend I'm Mateo. Hola! I want to visit Japan someday. What can I see in spring?", "わたしが マテオって ことに しよう。オラ！ いつか にほんに いきたいな。はるには なにが みられる？", [
      ["You can see cherry blossoms in spring.", "はるには さくらが みられるよ。", "Cherry blossoms! So pretty!", "さくら！ とても きれい！"],
      ["You can see pink flowers everywhere!", "どこでも ピンクの はなが みられるよ！", "Pink flowers! So pretty!", "ピンクの はな！ とても きれい！"],
    ]),
    T("And what can I do in summer?", "じゃあ、なつには なにが できる？", [
      ["In summer, you can watch fireworks.", "なつには はなびが みられるよ。", "Fireworks! I love fireworks.", "はなび！ はなび だいすき。"],
      ["In summer, you can swim in the sea.", "なつには うみで およげるよ。", "The sea! I love swimming.", "うみ！ およぐの だいすき。"],
    ]),
    T("So, which season is the best time to visit?", "じゃあ、どの きせつに いくのが いちばん いい？", [
      ["I think fall is the best. The leaves turn red.", "あきが いちばん いいと おもう。はっぱが あかく なるの。", "Red leaves! I want to see them.", "あかい はっぱ！ みて みたい。"],
      ["I think spring is the best. The flowers are pretty.", "はるが いちばん いいと おもう。はなが きれいなの。", "Spring flowers! I want to see them.", "はるの はな！ みて みたい。"],
      ["I think 〇〇 is the best.", "〇〇 が いちばん いいと おもう。", "OK! I'll remember that.", "わかった！ おぼえて おくね。"],
    ]),
    T("Now it's your turn. Ask me about Mexico!", "こんどは きみの ばん。メキシコの こと きいて！", [
      ["When is the best time to visit?", "いつ いくのが いちばん いい？", "I think winter is the best. It's warm and sunny!", "ふゆが いちばん いいと おもう。あたたかくて はれてるよ！"],
      ["What can I eat in Mexico?", "メキシコでは なにが たべられる？", "Tacos, of course! And lots of fruit.", "もちろん タコス！ それに くだものも たくさん。"],
    ]),
    T("Every season has something special. Which season do you like?", "どの きせつにも とくべつな ものが あるね。きみは どの きせつが すき？", [
      ["I like winter. You can eat hot noodles!", "ふゆが すき。あつい めんが たべられるよ！", "Hot noodles! Yum!", "あつい めん！ おいしそう！"],
      ["I like summer because of the fireworks.", "はなびが ある から なつが すき。", "Fireworks are the best!", "はなびは さいこう！"],
      ["I like 〇〇.", "〇〇 が すき。", "That's a nice season!", "すてきな きせつ だね！"],
    ]),
  ], ["Every season in Japan is special. I can't wait to visit!", "にほんは どの きせつも とくべつ。いくのが たのしみ！"]),

  L(819, "kiko", [
    T("Let's pretend I'm Amara. Jambo! I want to know about Japan. Tell me about a town you like!", "わたしが アマラって ことに しよう。ジャンボ！ にほんの ことが しりたいな。すきな まちの こと、おしえて！", [
      ["Let me tell you about my town.", "わたしの まちの こと、はなすね。", "Yes, please! I'm listening.", "うん、おねがい！ きいてるよ。"],
      ["Sure! My town is small but fun.", "いいよ！ わたしの まちは ちいさいけど たのしいよ。", "Small but fun? I'm listening.", "ちいさいけど たのしい？ きいてるよ。"],
    ]),
    T("What does your town have?", "きみの まちには なにが ある？", [
      ["My town has a big river and a famous festival.", "わたしの まちには おおきな かわと ゆうめいな おまつりが あるよ。", "A river and a festival! Fun!", "かわと おまつり！ たのしそう！"],
      ["We have a beautiful old temple.", "きれいで ふるい おてらが あるよ。", "An old temple! I want to see it.", "ふるい おてら！ みて みたい。"],
      ["My town has a big 〇〇.", "わたしの まちには おおきな 〇〇 が あるよ。", "That sounds nice!", "すてきだね！"],
    ]),
    T("What do you like to do in your town?", "まちで なにを するのが すき？", [
      ["I like to play in the park with my friends.", "ともだちと こうえんで あそぶのが すき。", "The park! That sounds fun.", "こうえん！ たのしそう。"],
      ["I like to go to the library.", "としょかんに いくのが すき。", "The library! I love books, too.", "としょかん！ わたしも ほんが すき。"],
      ["I like to 〇〇.", "〇〇 するのが すき。", "That sounds fun!", "たのしそう！"],
    ]),
    T("Now you can ask me about my town!", "こんどは わたしの まちの こと きいて いいよ！", [
      ["What's special about your town?", "きみの まちの とくべつな ところは なに？", "My town has a big market. It's very colorful!", "わたしの まちには おおきな いちばが あるの。とても カラフルよ！"],
      ["What's your town like?", "きみの まちは どんな ところ？", "It's busy and colorful! There's a big market.", "にぎやかで カラフル！ おおきな いちばが あるの。"],
    ]),
    T("Do you want to visit Kenya someday?", "いつか ケニアに きて みたい？", [
      ["Yes! I want to see the market.", "うん！ いちばを みて みたい。", "Come anytime! I'll show you around.", "いつでも きてね！ あんない するよ。"],
      ["Yes, I do! I want to see the animals, too.", "うん！ どうぶつも みて みたい。", "Giraffes and zebras! I'll show you around.", "キリンや シマウマ！ あんない するよ。"],
    ]),
  ], ["Let's show each other our towns someday!", "いつか おたがいの まちを あんない しあおうね！"]),

  L(820, "birimo", [
    T("Camera ready! Three, two, one, action! Start the video!", "カメラ じゅんび OK！ 3、2、1、アクション！ ビデオを はじめて！", [
      ["Welcome to Japan! Let me show you around.", "にほんへ ようこそ！ あんない するね。", "Great start! Let's go!", "いい スタート！ いこう！"],
      ["Hi, everyone! This is our video about Japan!", "みなさん、こんにちは！ にほんの ビデオだよ！", "Nice smile! Let's go!", "いい えがお！ いこう！"],
    ]),
    T("Look, a big red gate! What's this?", "みて、おおきな あかい もん！ これは なに？", [
      ["This is a shrine. You can make a wish here.", "ここは じんじゃだよ。ここで おねがいごとが できるよ。", "A wish? I wish for snacks!", "ねがいごと？ おかしが ほしいって おねがい しよう！"],
      ["It's a shrine. People pray here.", "じんじゃだよ。みんな ここで おいのり するの。", "Let me pray, too. I wish for snacks!", "ぼくも おいのり しよう。おかしが ほしい！"],
    ]),
    T("Oops! The camera is upside down! Can you fix it?", "あっ！ カメラが さかさま！ なおして くれる？", [
      ["Sure! There you go. It's OK now.", "いいよ！ ほら、これで よし。もう だいじょうぶ。", "Thanks! The picture looks good again.", "ありがとう！ また きれいに うつってる。"],
      ["OK! Let me fix it. Done!", "うん！ なおすね。できた！", "Thanks! The picture looks good again.", "ありがとう！ また きれいに うつってる。"],
    ]),
    T("Now let's show some food. What's on this plate?", "こんどは たべものを みせよう。この おさらには なにが ある？", [
      ["This is tempura. It's a kind of fried food.", "これは てんぷら。あげものの いっしゅだよ。", "Tempura! It looks crunchy!", "てんぷら！ サクサク してそう！"],
      ["This is sushi. It's rice with fish on top.", "これは すし。ごはんの うえに さかなが のってるよ。", "Sushi! It looks so fresh!", "すし！ とても しんせんそう！"],
      ["This is 〇〇. It's delicious!", "これは 〇〇。とても おいしいよ！", "Yum! It looks good!", "おいしそう！"],
    ]),
    T("One more place. Where should we go?", "あと 1かしょ。どこに いこうか？", [
      ["Let's go to the park near the river.", "かわの ちかくの こうえんに いこう。", "The park! The trees are so green.", "こうえん！ きの みどりが とても きれい。"],
      ["Let's go to a hot spring in the mountains.", "やまの おんせんに いこう。", "A hot spring! So warm and relaxing.", "おんせん！ あったかくて ほっと するね。"],
    ]),
    T("That's the end of our tour. Say goodbye to the viewers!", "これで ツアーは おしまい。みて くれた ひとに さよならを いって！", [
      ["Thank you for watching! See you in Japan!", "みて くれて ありがとう！ にほんで あおうね！", "Cut! What a great video!", "カット！ すばらしい ビデオ！"],
      ["Bye, everyone! Please come to Japan!", "みなさん、バイバイ！ にほんに きてね！", "Cut! What a great video!", "カット！ すばらしい ビデオ！"],
    ]),
  ], ["Look! The orange color is back on the bridge!", "みて！ はしに オレンジいろが もどったよ！"]),

  L(821, "haru", [
    T("Let's pretend I'm Aino. Moi! Which season do you like the best?", "ぼくが アイノって ことに しよう。モイ！ どの きせつが いちばん すき？", [
      ["I think summer is the best season because we can swim in the sea.", "うみで およげるから、なつが いちばん いい きせつだと おもう。", "Swimming in the sea! That sounds fun!", "うみで およぐの！ たのしそう！"],
      ["I think winter is the best because I love snow.", "ゆきが だいすき だから、ふゆが いちばん いいと おもう。", "Me too! I love snow!", "ぼくも！ ゆきが だいすき！"],
      ["I like 〇〇 the best.", "〇〇 が いちばん すき。", "Oh, that's a nice season!", "わあ、すてきな きせつ だね！"],
    ]),
    T("I think winter is the best. Now you ask me!", "ぼくは ふゆが いちばん いいと おもう。こんどは きみが きいて！", [
      ["Why do you think so?", "どうして そう おもうの？", "Because I can ski and make snowmen!", "スキーが できて、ゆきだるまも つくれる から！"],
      ["Do you make snowmen in winter?", "ふゆには ゆきだるまを つくるの？", "Yes! I make big snowmen every winter.", "うん！ まいとし ふゆに おおきな ゆきだるまを つくるよ。"],
    ]),
    T("Now I'll ask you. Why do you like your season?", "こんどは ぼくが きくね。どうして その きせつが すきなの？", [
      ["Because it's warm.", "あたたかい から。", "Warm days are nice!", "あたたかい ひは いいよね！"],
      ["Because I can eat ice cream.", "アイスが たべられる から。", "Ice cream! Good reason!", "アイス！ いい りゆう！"],
      ["Because 〇〇.", "〇〇 だから。", "That's a good reason!", "いい りゆう だね！"],
    ]),
    T("In northern Finland, summer days are very long. The sun shines at night!", "フィンランドの きたの ほうでは、なつの ひが とても ながいんだ。よるも たいようが でてるんだよ！", [
      ["Wow! The sun at night? That's amazing!", "わあ！ よるに たいよう？ すごい！", "It's true! We call it the midnight sun.", "ほんとうだよ！ ミッドナイト・サンって いうんだ。"],
      ["Really? I want to see that!", "ほんと？ みて みたい！", "Come in June! You can see it.", "6がつに きてね！ みられるよ。"],
    ]),
    T("So, which season is better for a trip to Finland?", "じゃあ、フィンランドに いくなら どの きせつが いい？", [
      ["I think summer is better. I want to see the sun at night!", "なつの ほうが いいと おもう。よるの たいようが みたい！", "Good idea! Summer is beautiful.", "いい かんがえ！ なつは きれいだよ。"],
      ["I think winter is better because I love snow.", "ゆきが だいすき だから、ふゆの ほうが いいと おもう。", "Yes! Let's play in the snow together!", "うん！ いっしょに ゆきで あそぼう！"],
    ]),
  ], ["Every season has good reasons. Thanks for sharing yours!", "どの きせつにも いい りゆうが あるね。おしえて くれて ありがとう！"]),

  L(822, "riko", [
    T("Let's pretend I'm Mateo. Hola! What's that on your tray?", "わたしが マテオって ことに しよう。オラ！ トレーの うえの それは なに？", [
      ["This is our school lunch. Rice, soup, fish, and milk.", "これは わたしたちの きゅうしょく。ごはん、スープ、さかな、ぎゅうにゅう。", "Rice, soup, fish, and milk! Wow!", "ごはん、スープ、さかな、ぎゅうにゅう！ すごい！"],
      ["It's school lunch. We eat it in our classroom.", "きゅうしょくだよ。きょうしつで たべるの。", "In your classroom? Cool!", "きょうしつで？ かっこいい！"],
    ]),
    T("What do you think about school lunch?", "きゅうしょくに ついて どう おもう？", [
      ["In my opinion, school lunch is great.", "わたしの いけんでは、きゅうしょくは すばらしい。", "Great! It looks healthy.", "すばらしい！ けんこうに よさそう。"],
      ["I love it! It's warm and healthy.", "だいすき！ あたたかくて けんこうに いいの。", "Warm and healthy! Nice.", "あたたかくて けんこうに いい！ いいね。"],
    ]),
    T("Do you have enough time to eat?", "たべる じかんは じゅうぶん ある？", [
      ["No. In my opinion, we should have more time to eat.", "ううん。わたしの いけんでは、たべる じかんを もっと ふやした ほうが いい。", "More time would be nice!", "もっと じかんが あると いいね！"],
      ["Yes, I do. I eat fast!", "うん、あるよ。わたし、たべるのが はやいの！", "Fast? Ha ha!", "はやいの？ あはは！"],
    ]),
    T("Let me try some, too. Now ask me about it!", "わたしも すこし たべて みるね。きいて みて！", [
      ["What's your opinion?", "あなたの いけんは？", "I think it's delicious! I want seconds!", "とても おいしいと おもう！ おかわり したい！"],
      ["Do you like the fish?", "さかなは すき？", "Yes! It's delicious!", "うん！ とても おいしい！"],
    ]),
    T("Now try the soup. What's your opinion?", "こんどは スープを のんで みて。きみの いけんは？", [
      ["I think it's delicious.", "とても おいしいと おもう。", "Me too! Let's finish it all.", "わたしも！ ぜんぶ たべよう。"],
      ["Wow! I think it's delicious, too.", "わあ！ わたしも とても おいしいと おもう。", "Me too! Let's finish it all.", "わたしも！ ぜんぶ たべよう。"],
      ["I think it's a little salty.", "すこし しょっぱいと おもう。", "Salty? Then drink some milk!", "しょっぱい？ じゃあ ぎゅうにゅうを のもう！"],
    ]),
  ], ["Thanks for sharing your school lunch with me!", "きゅうしょくを わけて くれて ありがとう！"]),

  L(823, "kiko", [
    T("Let's pretend I'm Aino. Moi! I think snow is the best. Snowball fights are so fun! Do you agree?", "わたしが アイノって ことに しよう。モイ！ ゆきが いちばんだと おもう。ゆきがっせんは とても たのしいの！ さんせい？", [
      ["Yes, I agree. Snowball fights are fun!", "うん、さんせい。ゆきがっせんは たのしい！", "Hooray! Let's have a snowball fight!", "やったー！ ゆきがっせん しよう！"],
      ["I'm not sure. I like the sea more.", "どうかな。うみの ほうが すき。", "The sea? That's OK!", "うみ？ それでも いいよ！"],
    ]),
    T("Now you tell me your opinion. Then ask me!", "こんどは きみの いけんを いって。それから わたしに きいて！", [
      ["I think summer is fun. Do you agree?", "なつは たのしいと おもう。さんせい？", "I see your point, but I love snow!", "いいたい ことは わかるけど、わたしは ゆきが だいすき！"],
      ["I think the sea is better than the snow. Do you agree?", "ゆきより うみの ほうが いいと おもう。さんせい？", "I'm not sure. I like winter more!", "どうかな。わたしは ふゆの ほうが すき！"],
    ]),
    T("Listen. Haru says, “The sea is better! Swimming is so much fun!” What do you say?", "きいて。ハルが「うみの ほうが いい！ およぐのは とても たのしい！」って。きみは なんて いう？", [
      ["Yes, I agree. Swimming is fun!", "うん、さんせい。およぐのは たのしい！", "Haru will be happy!", "ハルが よろこぶね！"],
      ["I'm not sure. I see your point, but I like winter better.", "どうかな。いいたい ことは わかるけど、ふゆの ほうが すき。", "Winter friends! Hooray!", "ふゆ なかま！ やったー！"],
    ]),
    T("Riko says, “I love swimming in the sea!” How about you?", "リコは「うみで およぐのが だいすき！」って。きみは どう？", [
      ["Me too!", "わたしも！", "You and Riko like the same thing!", "きみと リコは おなじ ものが すきなんだね！"],
      ["I like the mountains better.", "わたしは やまの ほうが すき。", "The mountains! That's a new idea!", "やま！ あたらしい かんがえ だね！"],
    ]),
    T("Different opinions are OK. Which do you like better, the sea or the snow?", "ちがう いけんでも だいじょうぶ。うみと ゆき、どっちが すき？", [
      ["I like the sea better.", "うみの ほうが すき。", "OK! I see your point.", "わかった！ いいたい ことは わかるよ。"],
      ["I like the snow better.", "ゆきの ほうが すき。", "Yay! We agree!", "やったー！ おなじ いけん！"],
      ["I like both!", "どっちも すき！", "Both! That's a nice answer.", "どっちも！ すてきな こたえ。"],
    ]),
  ], ["Different opinions and kind words. That's the best!", "ちがう いけんと やさしい ことば。それが いちばん！"]),

  L(824, "birimo", [
    T("Let's pretend I'm Amara. Jambo! I walk to school every day. What do you think about walking to school?", "ぼくが アマラって ことに しよう。ジャンボ！ ぼくは まいにち あるいて がっこうに いくよ。あるいて がっこうに いく こと、どう おもう？", [
      ["I think walking to school is good.", "あるいて がっこうに いくのは いいと おもう。", "Me too! I love it.", "ぼくも！ だいすき。"],
      ["I take the bus. It's faster!", "わたしは バスに のるよ。はやいもん！", "The bus? Yes, it's faster.", "バス？ うん、はやいね。"],
    ]),
    T("What's good about walking? Give me two reasons!", "あるくのは どこが いいの？ りゆうを 2つ いって！", [
      ["First, it's fun. Second, it's good for our health.", "1つめ、たのしい。2つめ、からだに いい。", "Fun and healthy! Two great reasons!", "たのしくて けんこうに いい！ いい りゆうが 2つ！"],
      ["First, I can see nature. Second, it's good exercise.", "1つめ、しぜんが みられる。2つめ、いい うんどうに なる。", "Nature and exercise! Two great reasons!", "しぜんと うんどう！ いい りゆうが 2つ！"],
    ]),
    T("Do you have another reason?", "ほかにも りゆうは ある？", [
      ["Yes. We can talk with friends.", "うん。ともだちと はなせるよ。", "Talking with friends is the best!", "ともだちと はなすのは さいこう！"],
      ["Yes! We can see birds and flowers.", "うん！ とりや はなが みられるよ。", "Birds and flowers! So nice.", "とりと はな！ いいね。"],
    ]),
    T("I have reasons, too! First, I see giraffes on the way. Ask me a question!", "ぼくにも りゆうが あるよ！ 1つめ、とちゅうで キリンが みられる。しつもん して！", [
      ["Do you have another reason?", "ほかにも りゆうは ある？", "Yes! Second, I sing with my friends on the way.", "うん！ 2つめ、とちゅうで ともだちと うたうんだ。"],
      ["Giraffes? Really?", "キリン？ ほんと？", "Yes, really! Second, I sing with my friends on the way.", "うん、ほんと！ 2つめ、とちゅうで ともだちと うたうんだ。"],
    ]),
    T("Walking is great. Do you want to walk with me tomorrow?", "あるくのって いいね。あした いっしょに あるかない？", [
      ["Yes! Let's walk together.", "うん！ いっしょに あるこう。", "OK! I'll walk to the snack shop, too!", "うん！ おかしやさんにも あるいて いくよ！"],
      ["Yes, I do! I'll bring my water bottle.", "うん！ すいとうを もって いくね。", "Good idea! Let's go together.", "いい かんがえ！ いっしょに いこう。"],
    ]),
  ], ["Two reasons make your opinion strong!", "りゆうが 2つ あると、いけんが つよく なるね！"]),

  L(825, "haru", [
    T("Let's pretend I'm Iris. Welcome to Opinion Corner! You're first. Please start!", "ぼくが イリスって ことに しよう。いけん はっぴょう コーナーへ ようこそ！ きみが さいしょ。はじめて！", [
      ["I think picnics are the best. First, the food is tasty. Second, we can play outside.", "ピクニックが いちばんだと おもう。1つめ、たべものが おいしい。2つめ、そとで あそべる。", "Two good reasons!", "いい りゆうが 2つ！"],
      ["I think picnics are the best. The food is tasty!", "ピクニックが いちばんだと おもう。たべものが おいしいの！", "Tasty food! Yes!", "おいしい たべもの！ そうだね！"],
    ]),
    T("How do you end your speech?", "スピーチの おわりは どう する？", [
      ["Thank you for listening. Do you agree?", "きいて くれて ありがとう。さんせい ですか？", "Yes, I agree! Your speech was great.", "うん、さんせい！ すばらしい スピーチ だったよ。"],
      ["That's all. Thank you!", "これで おわりです。ありがとう！", "Your speech was great!", "すばらしい スピーチ だったよ！"],
    ]),
    T("You spoke so clearly. I liked your reasons!", "とても はっきり はなせて いたね。きみの りゆう、よかったよ！", [
      ["Thank you.", "ありがとう。", "I mean it!", "ほんとうだよ！"],
      ["Thanks! I was a little nervous.", "ありがとう！ すこし きんちょう したよ。", "You looked calm!", "おちついて みえたよ！"],
    ]),
    T("Now it's my turn. I think the beach is the best. We can swim and build sand castles!", "こんどは ぼくの ばん。うみべが いちばんだと おもう。およいだり すなの おしろを つくったり できるから！", [
      ["That's a good point!", "それは いい ポイントだね！", "I'm glad you think so!", "そう いって くれて うれしい！"],
      ["I see your point, but I like the mountains.", "いいたい ことは わかるけど、わたしは やまが すき。", "The mountains are nice, too.", "やまも いいよね。"],
    ]),
    T("Thank you for listening. Do you agree?", "きいて くれて ありがとう。さんせい ですか？", [
      ["Yes, I agree! Swimming is fun.", "うん、さんせい！ およぐのは たのしい。", "Great! Let's go to the beach together!", "よかった！ いっしょに うみべに いこう！"],
      ["I'm not sure. I like picnics better.", "どうかな。わたしは ピクニックの ほうが すき。", "That's OK. Picnics are fun, too!", "だいじょうぶ。ピクニックも たのしいよね！"],
    ]),
    T("Opinion Corner is almost over. What did you like best today?", "いけん はっぴょう コーナーも もうすぐ おしまい。きょう いちばん よかったのは なに？", [
      ["I liked your speech the best.", "あなたの スピーチが いちばん よかった。", "Really? That makes me so happy!", "ほんと？ すごく うれしい！"],
      ["I liked sharing my opinion.", "じぶんの いけんを はなせたのが よかった。", "Sharing opinions is so much fun!", "いけんを わかちあうのは とても たのしいね！"],
    ]),
  ], ["Look! The yellow color is back on the bridge!", "みて！ はしに きいろが もどったよ！"]),

  L(826, "haru", [
    T("Let's pretend I'm Leo. Hi! Our video call is working!", "ぼくが レオって ことに しよう。やあ！ ビデオつうわが つながったよ！", [
      ["Hi, Leo! It's nice to finally see you!", "やあ、レオ！ やっと かおを みて はなせて うれしいよ！", "It's nice to see you, too!", "ぼくも あえて うれしいよ！"],
      ["Yes! It's nice to finally see you!", "うん！ やっと かおを みて はなせて うれしいよ！", "Me too! I'm so happy!", "ぼくも！ とても うれしい！"],
    ]),
    T("I can't hear you well. Is your microphone on?", "きみの こえが よく きこえないな。きみの マイク、ついてる？", [
      ["Yes, it's on. Can you hear me?", "うん、ついてるよ。きこえる？", "Oh, now I can! Your voice is clear.", "あ、いま きこえた！ こえが はっきり してる。"],
      ["I think so. Can you hear me now?", "たぶん。いま きこえる？", "Yes, now I can! Your voice is clear.", "うん、いま きこえる！ こえが はっきり してる。"],
    ]),
    T("Can you hear me, too?", "ぼくの こえも きこえる？", [
      ["Yes, loud and clear!", "うん、はっきり きこえるよ！", "Great! The microphone is new.", "よかった！ マイク、あたらしいんだ。"],
      ["Yes! Your voice sounds great.", "うん！ こえが よく きこえる。", "Great! The microphone is new.", "よかった！ マイク、あたらしいんだ。"],
    ]),
    T("Oh no, now there's a loud noise! I sent you a photo of my skis last week!", "あれ、いま おおきな おとが する！ せんしゅう、ぼくの スキーの しゃしんを おくったよ！", [
      ["Sorry, could you say that again?", "ごめん、もう いちど いって くれる？", "Sure! I sent you a photo of my skis!", "いいよ！ ぼくの スキーの しゃしんを おくったんだ！"],
      ["Sorry, the sound is bad. One more time, please.", "ごめん、おとが わるいの。もう いっかい おねがい。", "OK! I sent you a photo of my skis!", "わかった！ ぼくの スキーの しゃしんを おくったんだ！"],
    ]),
    T("Look, here they are! Do you ski?", "みて、これだよ！ きみは スキーを する？", [
      ["No, I don't. But I want to try!", "ううん、しない。でも やって みたい！", "Come to my town in winter! I'll teach you.", "ふゆに ぼくの まちに きてね！ おしえて あげる。"],
      ["Yes, I do! I ski every winter.", "うん、するよ！ まいとし ふゆに すべるの。", "Cool! Let's ski together someday.", "かっこいい！ いつか いっしょに すべろう。"],
    ]),
  ], ["This was fun! Let's have another video call soon!", "たのしかった！ また すぐ ビデオつうわ しようね！"]),

  L(827, "kiko", [
    T("Let's pretend I'm Amara. Jambo! What do you have in your hand?", "わたしが アマラって ことに しよう。ジャンボ！ てに なにを もってるの？", [
      ["I've made this for you. It's a paper crane.", "あなたの ために これを つくったよ。おりづるだよ。", "For me? It's so cute!", "わたしに？ とても かわいい！"],
      ["It's a paper crane. I folded it for you!", "おりづるだよ。あなたの ために おったの！", "For me? Thank you! It's so cute!", "わたしに？ ありがとう！ とても かわいい！"],
    ]),
    T("What is it made of?", "なにで できてるの？", [
      ["It's made of paper. In Japan, cranes mean long life.", "かみで できてるよ。にほんでは、つるは ながいきの しるし なの。", "Long life! What a nice meaning.", "ながいき！ すてきな いみ だね。"],
      ["It's made of paper. There's no glue.", "かみで できてるよ。のりは つかって ないの。", "No glue? Amazing!", "のりなし？ すごい！"],
    ]),
    T("Can you show me how to fold one?", "おりかたを おしえて くれる？", [
      ["Sure! First, fold the paper in half.", "いいよ！ まず、かみを はんぶんに おって。", "In half. OK, I did it!", "はんぶん。できた！"],
      ["Of course! Let's fold one together.", "もちろん！ いっしょに おろう。", "Yay! Let's start.", "やったー！ はじめよう。"],
    ]),
    T("I have something for you, too. I made this bracelet. This is for you!", "わたしも あなたに あげたい ものが あるの。この ブレスレットを つくったよ。これ、どうぞ！", [
      ["Thank you! I'll keep it forever.", "ありがとう！ ずっと たいせつに するね。", "I'm so happy you like it!", "きにいって くれて とても うれしい！"],
      ["Thank you! It's so pretty!", "ありがとう！ とても きれい！", "I'm so happy you like it!", "きにいって くれて とても うれしい！"],
    ]),
    T("I'll put your crane on my desk. Where will you keep my bracelet?", "あなたの つるは つくえの うえに かざるね。わたしの ブレスレットは どう する？", [
      ["I'll wear it on my wrist every day.", "まいにち てくびに つけるよ。", "Every day? That makes me happy!", "まいにち？ うれしいな！"],
      ["I'll keep it in my treasure box.", "たからものの はこに しまうよ。", "Your treasure box! How sweet!", "たからものの はこ！ うれしいな！"],
    ]),
  ], ["Let's keep in touch, my friend!", "これからも れんらくを とりあおうね！"]),

  L(828, "birimo", [
    T("Let's pretend I'm Aino. Oh no! My scarf is gone! Can you help me?", "ぼくが アイノって ことに しよう。たいへん！ ぼくの マフラーが ない！ てつだって くれる？", [
      ["Sure! Let's look for it together.", "いいよ！ いっしょに さがそう。", "Thank you! It's blue and soft.", "ありがとう！ あおくて やわらかいんだ。"],
      ["Of course! What color is it?", "もちろん！ なにいろ？", "It's blue and soft.", "あおくて やわらかいんだ。"],
    ]),
    T("Look over there! What's on the railing?", "あそこを みて！ てすりに なにが ある？", [
      ["A blue thread! It's a clue!", "あおい いと！ てがかりだ！", "A clue! Let's follow it!", "てがかり！ たどって みよう！"],
      ["It's a blue thread from your scarf!", "きみの マフラーの あおい いとだよ！", "From my scarf? Let's follow it!", "ぼくの マフラーの？ たどって みよう！"],
    ]),
    T("Listen! Peep, peep! What do you think it is?", "きいて！ ピヨ、ピヨ！ なんだと おもう？", [
      ["It must be a bird!", "とりに ちがいない！", "A bird? Let's go and see!", "とり？ みに いこう！"],
      ["I think it's a little bird!", "ちいさな とりだと おもう！", "A little bird? Let's go and see!", "ちいさな とり？ みに いこう！"],
    ]),
    T("Look up in the tree! What can you see?", "きの うえを みて！ なにが みえる？", [
      ["Your scarf is up there! Look! A baby bird is sleeping in it.", "きみの マフラーが あそこに ある！ みて！ ひなどりが その なかで ねてるよ。", "Oh, how cute! It's using my scarf as a bed.", "わあ、かわいい！ ぼくの マフラーを ベッドに してる。"],
      ["There's your scarf! A little bird is in it.", "きみの マフラーが あった！ なかに ちいさな とりが いるよ。", "Oh, how cute! It's using my scarf as a bed.", "わあ、かわいい！ ぼくの マフラーを ベッドに してる。"],
    ]),
    T("Now let's switch! You're a reporter on TV, and I'm watching. Start the news!", "こんどは こうたい しよう！ きみは テレビの レポーターで、ぼくは みてる ひと。ニュースを はじめて！", [
      ["Aino's scarf is gone! Where did it go?", "アイノの マフラーが ない！ どこへ いったの？", "Oh no! What happened next?", "たいへん！ それから どう なったの？"],
      ["Good evening! Today, there was a mystery on the bridge.", "こんばんは！ きょう、はしの うえで なぞの じけんが ありました。", "A mystery? What happened?", "なぞの じけん？ なにが あったの？"],
    ]),
    T("Tell the story. Use the words First and Suddenly!", "おはなしを して。First と Suddenly を つかってね！", [
      ["First, we found a clue. Suddenly, we heard a noise. It must be a bird!", "まず、てがかりを みつけました。すると とつぜん、おとが きこえました。ことりに ちがいありません！", "What a great news story!", "すばらしい ニュース！"],
      ["First, we found a blue thread. Suddenly, we heard a bird.", "まず、あおい いとを みつけました。とつぜん、とりの こえが きこえました。", "What a great news story!", "すばらしい ニュース！"],
    ]),
  ], ["Let's switch back! I'm Aino again. OK, little bird, you can keep my scarf!", "もとに もどるね！ ぼくは また アイノ。いいよ、ことりさん、マフラーは あげる！"]),

  L(829, "haru", [
    T("Let's pretend I'm Mateo. Hola! Let's talk about our experiences. Ask me a question!", "ぼくが マテオって ことに しよう。オラ！ けいけんの はなしを しよう。しつもん して！", [
      ["Have you ever made sushi?", "すしを つくった ことは ある？", "No, I haven't. But I want to try!", "ううん、ないよ。でも やって みたい！"],
      ["Hi, Mateo! Have you ever made sushi?", "やあ、マテオ！ すしを つくった ことは ある？", "No, never! But I want to try!", "ううん、いちども ない！ でも やって みたい！"],
    ]),
    T("Guess what? I've played soccer since I was six!", "きいて！ ぼくは 6さいから ずっと サッカーを してるんだ！", [
      ["Wow! Do you play every day?", "すごい！ まいにち するの？", "Almost every day!", "ほとんど まいにち！"],
      ["Since you were six? Do you play on a team?", "6さいから？ チームに はいってるの？", "Yes! I play almost every day.", "うん！ ほとんど まいにち してるよ。"],
    ]),
    T("Now I'll ask you. Have you ever seen snow?", "こんどは ぼくが きくね。ゆきを みた ことは ある？", [
      ["No, I haven't. I've never seen snow.", "ううん、ない。いちども ゆきを みた ことが ないの。", "Me neither! I want to see it someday.", "ぼくも ない！ いつか みて みたいな。"],
      ["Yes, I have. It was cold and white!", "うん、ある。つめたくて まっしろ だったよ！", "Lucky! I want to see it someday.", "いいな！ いつか みて みたいな。"],
    ]),
    T("What's something you've done for a long time?", "きみが ながい あいだ ずっと つづけて いる ことは なに？", [
      ["I've played soccer since I was six.", "6さいから ずっと サッカーを してるよ。", "Just like me! Let's play together!", "ぼくと おなじ！ いっしょに やろう！"],
      ["I've played the piano since I was seven.", "7さいから ずっと ピアノを ひいてるよ。", "The piano! That's cool!", "ピアノ！ かっこいい！"],
      ["I've done 〇〇 since I was little.", "ちいさい ころから ずっと 〇〇 を してるよ。", "Since you were little? Amazing!", "ちいさい ころから？ すごい！"],
    ]),
    T("Now let's switch! You're Aino, and I'm Amara. I've never seen snow!","こんどは こうたい しよう！ きみが アイノで、ぼくが アマラ。ぼく、ゆきを みた ことが ないんだ。", [
      ["You should come to Finland! There's snow all over in winter.", "フィンランドに おいでよ！ ふゆは ゆきで いっぱい だよ。", "Really? I want to go!", "ほんと？ いきたい！"],
      ["Never? Then you should come to Finland!", "いちども？ じゃあ フィンランドに おいでよ！", "Really? I want to go!", "ほんと？ いきたい！"],
    ]),
    T("Let's switch back! I'm Mateo again. Have you ever traveled to another country?", "もとに もどるね！ ぼくは また マテオ。ほかの くにに いった ことは ある？", [
      ["No, I haven't. But I want to visit Mexico!", "ううん、ない。でも メキシコに いって みたい！", "Come anytime! I'll show you my soccer field.", "いつでも きてね！ ぼくの サッカーじょうを みせるよ。"],
      ["Yes, I have. I've been to Korea.", "うん、ある。かんこくに いった ことが あるよ。", "Korea! That sounds fun.", "かんこく！ たのしそう。"],
    ]),
  ], ["Thanks for sharing your experiences. Great talking with you!", "けいけんを はなして くれて ありがとう。はなせて たのしかった！"]),

  L(830, "riko", [
    T("Let's pretend I'm Aino. Moi! What's that green thing? Is it a frog?", "わたしが アイノって ことに しよう。モイ！ その みどりの ものは なに？ カエル？", [
      ["Yes! It's an origami frog. It's made of paper. You should try it!", "うん！ おりがみの カエルだよ。かみで できてるの。やって みて！", "Made of paper? So cute!", "かみで？ とても かわいい！"],
      ["Yes, it is! It jumps when you push it.", "うん、そうだよ！ おすと ジャンプ するの。", "It jumps? So cute!", "ジャンプ するの？ とても かわいい！"],
    ]),
    T("Can you show me how to make it?", "つくりかたを おしえて くれる？", [
      ["Sure! Fold the paper like this.", "いいよ！ かみを こう やって おってね。", "Like this? I did it!", "こう？ できた！"],
      ["Of course! It's easy. Watch me.", "もちろん！ かんたんだよ。みててね。", "OK! I did it!", "うん！ できた！"],
    ]),
    T("Look, I made one! And what's this toy with a ball?", "みて、つくれたよ！ それと、この ボールの ついた おもちゃは なに？", [
      ["This is a kendama. It's used for playing.", "これは けんだま。あそぶ ための ものだよ。", "For playing? I want to play!", "あそぶ ため？ やって みたい！"],
      ["It's a kendama! You catch the ball on it.", "けんだまだよ！ これで ボールを うけるの。", "Catch the ball? I want to play!", "ボールを うけるの？ やって みたい！"],
    ]),
    T("Let me try. Oops! The ball fell!", "やって みるね。あっ！ ボールが おちた！", [
      ["It's a little difficult. You should practice every day.", "すこし むずかしいよね。まいにち れんしゅう すると いいよ。", "Every day? OK, I will!", "まいにち？ うん、そう する！"],
      ["That's OK! Try again!", "だいじょうぶ！ もう いちど！", "OK! One more time!", "うん！ もう いっかい！"],
    ]),
    T("Do you play kendama every day?", "きみは まいにち けんだまで あそぶの？", [
      ["Yes, I do. I practice after school.", "うん、あそぶよ。がっこうの あとに れんしゅう するの。", "After school! I'll practice, too.", "がっこうの あと！ わたしも れんしゅう する。"],
      ["No, I don't. But I'm getting better.", "ううん、まいにちは しない。でも じょうずに なって きたよ。", "Getting better is great!", "じょうずに なるのは すてき！"],
    ]),
    T("What should I try next from Japan?", "つぎは にほんの なにを やって みたら いい？", [
      ["You should try making a paper crane.", "おりづるを つくって みると いいよ。", "A paper crane! I'll try it.", "おりづる！ やって みる。"],
      ["You should try spinning a top.", "こまを まわして みると いいよ。", "A top! That sounds fun.", "こま！ たのしそう。"],
      ["You should try 〇〇.", "〇〇 を やって みると いいよ。", "OK! I'll try it.", "わかった！ やって みる。"],
    ]),
  ], ["Look! The green color is back on the bridge!", "みて！ はしに みどりいろが もどったよ！"]),

  L(831, "kiko", [
    T("Let's pretend I'm Iris. Hello, travelers! Look at your map! Tell me about your journey.", "わたしが イリスって ことに しよう。こんにちは、たびの みなさん！ ちずを みて！ たびの こと、おしえて。", [
      ["I've traveled to many places.", "わたしは たくさんの ばしょを たびして きたよ。", "Many places! How exciting!", "たくさんの ばしょ！ わくわく するね！"],
      ["It was a long trip! We saw so many things.", "ながい たび だったよ！ たくさんの ものを みたの。", "So many things! How exciting!", "たくさんの もの！ わくわく するね！"],
    ]),
    T("What places are on your map?", "ちずには どんな ばしょが ある？", [
      ["We've been to a tower, a library, a laboratory, and a cave!", "とう、としょかん、けんきゅうじょ、それに どうくつにも いったよ！", "A cave, too? What a journey!", "どうくつも？ すごい たびだね！"],
      ["We've been to a theater and a village, too.", "げきじょうと むらにも いったよ。", "A theater and a village? What a journey!", "げきじょうと むら？ すごい たびだね！"],
    ]),
    T("I fly around the world, too. Ask me something!", "わたしも せかいじゅうを とんで いるの。なにか きいて！", [
      ["Which place was your favorite?", "どの ばしょが いちばん すきだった？", "I liked the snowy mountains the best!", "ゆきの やまが いちばん よかった！"],
      ["Where did you fly last week?", "せんしゅうは どこを とんだの？", "I flew over the big blue sea!", "おおきな あおい うみの うえを とんだよ！"],
    ]),
    T("Now I'll ask you. Which place was your favorite?", "こんどは わたしが きくね。どの ばしょが いちばん すきだった？", [
      ["I liked the Theater of Echoes the best.", "ひびきの げきじょうが いちばん よかった。", "The theater! I love plays.", "げきじょう！ わたし、げきが だいすき。"],
      ["I liked the Village of Springs the best.", "いずみの さとが いちばん よかった。", "The village! I love warm springs.", "さと！ あったかい いずみ、だいすき。"],
      ["I liked 〇〇 the best.", "〇〇 が いちばん よかった。", "That sounds wonderful!", "すてきだね！"],
    ]),
    T("What made it so special?", "どうして そんなに とくべつ だったの？", [
      ["I loved our play.", "みんなの げきが だいすき だった。", "A play with friends! How fun!", "ともだちと げき！ たのしいね！"],
      ["The food was unusual and delicious.", "たべものが めずらしくて おいしかったの。", "Unusual and delicious! I want to try it.", "めずらしくて おいしい！ たべて みたい。"],
      ["Because 〇〇.", "〇〇 だから。", "That's a great reason!", "すてきな りゆう だね！"],
    ]),
  ], ["What a journey! I'm so glad you came to my bridge.", "すてきな たびだね！ わたしの はしに きて くれて とても うれしい。"]),

  L(832, "birimo", [
    T("Let's pretend I'm your teacher. Let's think. What can you do in English now?", "ぼくが きみの せんせいって ことに しよう。かんがえて みよう。いま えいごで なにが できる？", [
      ["I can make phone calls in English now.", "いまは えいごで でんわが できるよ。", "Phone calls! That's not easy.", "でんわ！ かんたんじゃ ないよね。"],
      ["I can order food in English.", "えいごで たべものを ちゅうもん できるよ。", "Ordering food! That's useful.", "ちゅうもん！ やくに たつね。"],
      ["I can 〇〇 in English.", "えいごで 〇〇 が できるよ。", "Wonderful!", "すばらしい！"],
    ]),
    T("Was it hard before?", "まえは むずかしかった？", [
      ["Yes! Before, I couldn't write emails. Now I can!", "うん！ まえは メールが かけなかった。いまは かける！", "Now you can! Great work.", "いまは できる！ よく がんばったね。"],
      ["Yes. I was so nervous before!", "うん。まえは すごく きんちょう してた！", "Nervous? But now you're brave!", "きんちょう？ でも いまは ゆうきが あるね！"],
    ]),
    T("What else can you do now?", "ほかに いま できる ことは？", [
      ["I can tell stories in English.", "えいごで おはなしが できるよ。", "Stories! Once upon a time!", "おはなし！ むかし むかし！"],
      ["I can write emails to my friends.", "ともだちに メールが かけるよ。", "Emails! Your friends will be happy.", "メール！ ともだちが よろこぶね。"],
      ["I can 〇〇.", "〇〇 が できるよ。", "That's great!", "すごいね！"],
    ]),
    T("Now ask me the same question!", "こんどは ぼくに おなじ しつもんを して！", [
      ["What can you do now?", "あなたは いま なにが できる？", "I can say some Japanese words now! Itadakimasu!", "いまは にほんごが すこし いえるよ！ いただきます！"],
      ["What's your favorite thing to say in English?", "えいごで いうのが いちばん すきな ことばは？", "Ice cream, please! Ha ha!", "アイス、ください！ あはは！"],
    ]),
    T("What do you want to do next in English?", "つぎは えいごで なにを したい？", [
      ["I want to make friends from other countries.", "ほかの くにの ともだちを つくりたい。", "You can do it!", "きみなら できるよ！"],
      ["I want to give a speech.", "スピーチが したい。", "A speech! You'll be great.", "スピーチ！ きっと うまく いくよ。"],
      ["I want to 〇〇.", "〇〇 したい。", "That's a great goal!", "すてきな もくひょう だね！"],
    ]),
  ], ["Wonderful! You've worked so hard.", "すばらしい！ ほんとうに よく がんばったね。"]),

  L(833, "haru", [
    T("Let's pretend I'm Amara. Jambo! I hear you're writing a speech. Can I listen?", "ぼくが アマラって ことに しよう。ジャンボ！ スピーチを かいてるんだって？ きいても いい？", [
      ["Sure! Friends can be different, but we can learn from each other.", "いいよ！ ともだちは ちがって いても、おたがいから まなべる。", "What a nice line!", "すてきな ことば！"],
      ["Of course! My speech is about friendship.", "もちろん！ わたしの スピーチは ゆうじょうに ついてだよ。", "Friendship! Go ahead.", "ゆうじょう！ どうぞ。"],
    ]),
    T("What did you learn from a friend?", "ともだちから なにを まなんだ？", [
      ["I learned a new word from you. Jambo!", "あなたから あたらしい ことばを おそわったよ。ジャンボ！", "Ha ha! You remembered!", "あはは！ おぼえてたね！"],
      ["I learned that kindness is the best language.", "やさしさが いちばんの ことばだって まなんだよ。", "That's beautiful!", "すてきだね！"],
    ]),
    T("Now let's switch! I'm a kid in your class. Wow, what's that new word?", "こんどは こうたい しよう！ ぼくは きみの クラスの こ。わあ、その あたらしい ことばは なに？", [
      ["It's Jambo. My friend Amara taught me Swahili. Jambo means hello!", "ジャンボだよ。ともだちの アマラが スワヒリごを おしえて くれたの。ジャンボは「こんにちは」って いみ！", "Jambo! What a fun word!", "ジャンボ！ たのしい ことば！"],
      ["It's a Swahili word. It means hello!", "スワヒリごの ことばだよ。「こんにちは」って いみなの！", "Hello in Swahili! What a fun word!", "スワヒリごの こんにちは！ たのしい ことば！"],
    ]),
    T("But your friend is from a different country. Is it hard to be friends?", "でも その ともだちは ちがう くにの ひと だよね。ともだちに なるのは むずかしい？", [
      ["No! Friends can be different, but we can learn from each other.", "ううん！ ともだちは ちがって いても、おたがいから まなべるよ。", "I like that idea!", "その かんがえ、いいね！"],
      ["Not at all. We laugh a lot together.", "ぜんぜん。いっしょに たくさん わらうよ。", "Laughing together is the best!", "いっしょに わらうのが いちばん！"],
    ]),
    T("Let's switch back! I'm Amara again. What's the last line of your speech?", "もとに もどるね！ ぼくは また アマラ。スピーチの さいごの ことばは なに？", [
      ["Kindness is the best language.", "やさしさは いちばんの ことば。", "I love it!", "だいすき！"],
      ["Thank you, my friends from around the world!", "せかいじゅうの ともだち、ありがとう！", "What a warm ending!", "あたたかい おわりかた！"],
    ]),
  ], ["Asante! That means thank you. What a beautiful speech!", "アサンテ！「ありがとう」って いみだよ。すてきな スピーチ！"]),

  L(834, "riko", [
    T("Let's pretend I'm your teacher. Let's practice your speech. Say the first line!", "わたしが きみの せんせいって ことに しよう。スピーチの れんしゅうを しよう。さいしょの ことばを いって！", [
      ["Hello, everyone. My speech is about friendship.", "みなさん、こんにちは。わたしの スピーチは ゆうじょうに ついてです。", "Good start!", "いい スタート！"],
      ["Hello, everyone! My speech is about my family.", "みなさん、こんにちは！ わたしの スピーチは かぞくに ついてです。", "Nice start!", "いい スタート！"],
    ]),
    T("Look up from your paper. Can you try again?", "かみから かおを あげて。もう いちど やって みる？", [
      ["OK, I'll try.", "うん、やって みる。", "Good! Remember to look up.", "いいね！ かおを あげるのを わすれないでね。"],
      ["Yes! Hello, everyone! My speech is about friendship.", "うん！ みなさん、こんにちは！ わたしの スピーチは ゆうじょうに ついてです。", "Much better!", "ずっと よく なった！"],
    ]),
    T("Now let's switch! You're the teacher. I'm nervous, and I talk too fast. Any advice?", "こんどは こうたい しよう！ きみが せんせい。わたしは きんちょう して、はやく しゃべっちゃうの。アドバイス ある？", [
      ["Don't hurry. Take your time.", "あわてないで。ゆっくりで いいよ。", "OK, I'll slow down.", "わかった、ゆっくり いうね。"],
      ["Take a deep breath first.", "まず しんこきゅう してね。", "OK. In and out. I feel better.", "うん。すって、はいて。おちついた。"],
    ]),
    T("And my voice is small, and my face gets stiff. What should I do?", "それに こえが ちいさいし、かおも こわばっちゃう。どう したら いい？", [
      ["Speak clearly. Smile at the audience.", "はっきり はなして。おきゃくさんに ほほえんでね。", "Clearly and with a smile. Got it!", "はっきり、えがおで。わかった！"],
      ["Speak a little louder.", "もう すこし おおきな こえで はなして。", "A little louder. Got it!", "もう すこし おおきく。わかった！"],
    ]),
    T("Hello, everyone. My speech is about friendship. Oh, I keep looking at my paper. What should I do?", "みなさん、こんにちは。わたしの スピーチは ゆうじょうに ついてです。あ、かみばかり みちゃう。どう したら いい？", [
      ["Look up from your paper.", "かみから かおを あげて。", "OK, I'll try!", "うん、やって みる！"],
      ["Look at the audience, not your paper.", "かみじゃ なくて、おきゃくさんを みて。", "OK, I'll try!", "うん、やって みる！"],
    ]),
    T("Let's switch back! I'm your teacher again. How do you feel now?", "もとに もどるね！ わたしは また きみの せんせい。いまは どんな きもち？", [
      ["I'm ready! I feel better now.", "じゅんび OK！ いまは きもちが らく。", "Great! You'll do well.", "よかった！ きっと うまく いくよ。"],
      ["I'm still a little nervous.", "まだ すこし きんちょう してる。", "That's OK. Everyone gets nervous.", "だいじょうぶ。だれでも きんちょう するよ。"],
    ]),
  ], ["You're ready! Your speech will be great.", "じゅんび ばっちり！ すてきな スピーチに なるよ。"]),

  L(835, "kiko", [
    T("Let's pretend I'm Mateo. Hola! I'm here for the festival!", "わたしが マテオって ことに しよう。オラ！ おまつりに きたよ！", [
      ["Welcome to the friendship festival!", "ゆうじょうフェスティバルへ ようこそ！", "Thank you! Look at all the colors!", "ありがとう！ いろが いっぱい！"],
      ["Hola! I'm so happy you came!", "オラ！ きて くれて とても うれしい！", "Me too! Look at all the colors!", "わたしも！ いろが いっぱい！"],
    ]),
    T("What can we do at the festival?", "フェスティバルでは なにが できるの？", [
      ["Let's share our songs, games, and food!", "うたと ゲームと たべものを わけあおう！", "Sharing is the best!", "わけあうのが いちばん！"],
      ["Let's dance and eat together!", "いっしょに おどって たべよう！", "Dancing and eating! Fun!", "おどって たべる！ たのしい！"],
    ]),
    T("I brought a piñata game! Do you want to play?", "ピニャータの ゲームを もって きたよ！ やりたい？", [
      ["Yes! Let's play!", "うん！ やろう！", "Ready? Hit it! Candy everywhere!", "いい？ たたいて！ おかしが いっぱい！"],
      ["Yes, I do! I'll hit it first!", "うん！ さいしょに たたくね！", "Go! Candy everywhere!", "いけー！ おかしが いっぱい！"],
    ]),
    T("Now let's switch! I'm a reporter. What was fun today?", "こんどは こうたい しよう！ わたしは レポーター。きょう なにが たのしかった？", [
      ["Mateo's piñata game was so much fun!", "マテオの ピニャータ ゲーム、すごく たのしかった！", "The piñata game? It sounds exciting!", "ピニャータ ゲーム？ わくわく しそう！"],
      ["The songs were so much fun!", "うたが すごく たのしかった！", "The songs? It sounds exciting!", "うた？ わくわく しそう！"],
    ]),
    T("Anything else? Tell me about the dancing!", "ほかには？ おどりの こと、おしえて！", [
      ["I loved Aino's dance.", "アイノの ダンスが だいすき だった。", "Aino's dance! I want to see it.", "アイノの ダンス！ みて みたい。"],
      ["Aino danced! Her dance was beautiful.", "アイノが おどったよ！ とても きれい だった。", "Beautiful! I want to see it.", "きれい！ みて みたい。"],
    ]),
    T("Let's switch back! I'm Mateo again. Look! The bridge is shining blue and indigo. How do you feel?", "もとに もどるね！ わたしは また マテオ。みて！ はしが あおと あいいろに ひかってる。どんな きもち？", [
      ["I'm so happy!", "とても うれしい！", "Me too! Only one color is still missing.", "わたしも！ あと 1しょくだけ たりないね。"],
      ["I'm excited! The bridge is beautiful.", "わくわく してる！ はしが きれい。", "Yes! Only one color is still missing.", "うん！ あと 1しょくだけ たりないね。"],
    ]),
  ], ["Let's dance together, my friend!", "いっしょに おどろう、ともだち！"]),

  L(836, "birimo", [
    T("Let's pretend I'm Leo. Hi! I hear you're writing letters. How do you start yours?", "ぼくが レオって ことに しよう。やあ！ てがみを かいてるんだって？ どう やって かきはじめるの？", [
      ["Dear friend, thank you for sharing your culture with me.", "ともだちへ。あなたの くにの ぶんかを おしえて くれて ありがとう。", "That's a lovely start!", "すてきな かきだしだね！"],
      ["Dear Leo, thank you for your letter.", "レオへ。てがみ ありがとう。", "What a nice start!", "いい かきだしだね！"],
    ]),
    T("What did you enjoy on the bridge?", "はしの うえで なにが たのしかった？", [
      ["I enjoyed learning about your school.", "あなたの がっこうの ことを しるのが たのしかった。", "My school? I'm happy to hear that!", "ぼくの がっこう？ そう いって もらえて うれしい！"],
      ["I enjoyed playing the piñata game.", "ピニャータの ゲームが たのしかった。", "The piñata game! That sounds fun!", "ピニャータ ゲーム！ たのしそう！"],
      ["I enjoyed 〇〇.", "〇〇 が たのしかった。", "That sounds fun!", "たのしそう！"],
    ]),
    T("How do you end a letter?", "てがみの さいごは どう かくの？", [
      ["Please write back soon.", "また すぐ へんじを ちょうだいね。", "OK! I'll write back soon.", "うん！ すぐ へんじを かくね。"],
      ["I write, Bye for now!", "「またね！」って かくよ。", "Short and friendly!", "みじかくて やさしいね！"],
    ]),
    T("Haru's letter came, too! The writing at the end is tiny. Can you help me?", "ハルの てがみも きたよ！ さいごの じが とても ちいさいんだ。てつだって くれる？", [
      ["Sure! It says, “Please write back soon. Your friend, Haru,” with a smiley face!", "いいよ！「また すぐ へんじを ちょうだいね。あなたの ともだち、ハルより」って かいて あって、にこにこマークも あるよ！", "A smiley face! That's so nice.", "にこにこマーク！ すてきだね。"],
      ["OK! It ends with his name and a big smiley face.", "いいよ！ さいごは ハルの なまえと おおきな にこにこマークだよ。", "A smiley face! That's so nice.", "にこにこマーク！ すてきだね。"],
    ]),
    T("Will you write back to me, too?", "きみも ぼくに へんじを くれる？", [
      ["Yes! I'll write back soon.", "うん！ すぐ へんじを かくね。", "Great! I'll check my mailbox every day.", "やった！ まいにち ポストを みるね。"],
      ["Of course! I'll send a photo, too.", "もちろん！ しゃしんも おくるね。", "A photo! How fun!", "しゃしん！ うれしいな。"],
    ]),
  ], ["I can't wait to get your letter!", "きみの てがみが とどくのが たのしみ！"]),

  L(837, "haru", [
    T("Let's pretend I'm Amara. Jambo! I'm from Kenya. Ask me anything!", "ぼくが アマラって ことに しよう。ジャンボ！ ケニアから きたよ。なんでも きいて！", [
      ["What do children in your country do for fun?", "あなたの くにの こどもは なにを して あそぶの？", "We play soccer and run races. I love looking at the stars, too.", "サッカーや かけっこを するよ。ぼくは ほしを みるのも だいすき。"],
      ["What time does school start in your country?", "あなたの くにでは がっこうは なんじに はじまるの？", "At my school, it starts at seven thirty.", "ぼくの がっこうでは 7じはんに はじまるよ。"],
    ]),
    T("Ask me another question!", "もう 1つ しつもん して！", [
      ["What's a popular food in your country?", "あなたの くにで にんきの たべものは なに？", "Ugali is very popular. It's made of corn.", "ウガリが とても にんき。とうもろこしで できてるんだ。"],
      ["What do you do after school?", "がっこうの あとは なにを するの？", "I help my family and play with my friends.", "かぞくの てつだいを して、ともだちと あそぶよ。"],
    ]),
    T("Now I'll ask you. Do you know a popular food in Mexico?", "こんどは ぼくが きくね。メキシコで にんきの たべもの、しってる？", [
      ["Yes! Tacos are popular in Mexico.", "うん！ メキシコでは タコスが にんき だよ。", "That's right! Mateo told me that, too.", "そのとおり！ マテオも そう いってた。"],
      ["Yes, I do. Tacos, I think!", "うん、しってる。タコス だと おもう！", "That's right! Mateo told me that, too.", "そのとおり！ マテオも そう いってた。"],
    ]),
    T("And what's a popular food in Japan?", "じゃあ、にほんで にんきの たべものは なに？", [
      ["Sushi is popular in Japan.", "にほんでは すしが にんき だよ。", "Sushi! I want to try it.", "すし！ たべて みたい。"],
      ["Ramen is popular in Japan.", "にほんでは ラーメンが にんき だよ。", "Ramen! I want to try it.", "ラーメン！ たべて みたい。"],
      ["I think 〇〇 is popular.", "〇〇 が にんき だと おもう。", "I want to try it!", "たべて みたい！"],
    ]),
    T("What do children in Japan do for fun?", "にほんの こどもは なにを して あそぶの？", [
      ["We play tag in the park.", "こうえんで おにごっこを するよ。", "Tag! We play that in Kenya, too!", "おにごっこ！ ケニアでも するよ！"],
      ["We play video games and soccer.", "テレビゲームや サッカーを するよ。", "Soccer! Just like us!", "サッカー！ ぼくたちと おなじ！"],
      ["We like 〇〇.", "〇〇 が すきだよ。", "That sounds fun!", "たのしそう！"],
    ]),
  ], ["Thanks for the great questions! Let's keep asking about the world.", "すてきな しつもんを ありがとう！ これからも せかいの こと きいて いこうね。"]),

  L(838, "riko", [
    T("Let's pretend I'm Aino. Moi! I want to know about Japan. Tell me something!", "わたしが アイノって ことに しよう。モイ！ にほんの ことが しりたいな。なにか おしえて！", [
      ["Japan has four seasons.", "にほんには きせつが 4つ あるよ。", "Four seasons! Finland has four seasons, too!", "4つの きせつ！ フィンランドにも 4つ あるよ！"],
      ["Japan has many islands.", "にほんには しまが たくさん あるよ。", "Many islands! Wow!", "しまが たくさん！ わあ！"],
    ]),
    T("What is special in your town?", "きみの まちでは なにが とくべつ？", [
      ["In my town, there is a big festival in summer.", "わたしの まちでは、なつに おおきな おまつりが あるよ。", "A summer festival! Fun!", "なつの おまつり！ たのしそう！"],
      ["In my town, there is a big park.", "わたしの まちには おおきな こうえんが あるよ。", "A big park! Nice!", "おおきな こうえん！ いいね！"],
      ["In my town, there is a 〇〇.", "わたしの まちには 〇〇 が あるよ。", "That sounds nice!", "すてきだね！"],
    ]),
    T("What do people say before meals in Japan?", "にほんでは ごはんの まえに なんて いうの？", [
      ["People in Japan say itadakimasu before meals. It means thank you for the food.", "にほんでは ごはんの まえに いただきますって いうよ。「たべものに ありがとう」って いみ。", "Thank you for the food! What a nice word.", "たべものに ありがとう！ すてきな ことば。"],
      ["We say itadakimasu!", "いただきますって いうよ！", "Itadakimasu! I like that word.", "いただきます！ その ことば すき。"],
    ]),
    T("Let's say it together and eat! What's your favorite meal?", "いっしょに いって たべよう！ きみの いちばん すきな ごはんは なに？", [
      ["My favorite meal is curry and rice.", "いちばん すきな ごはんは カレーライス。", "Curry and rice! Yum!", "カレーライス！ おいしそう！"],
      ["My favorite meal is sushi.", "いちばん すきな ごはんは すし。", "Sushi! Yum!", "すし！ おいしそう！"],
      ["My favorite meal is 〇〇.", "いちばん すきな ごはんは 〇〇。", "That sounds yummy!", "おいしそう！"],
    ]),
    T("Thank you for teaching me about Japan!", "にほんの こと おしえて くれて ありがとう！", [
      ["You're welcome! Please come to Japan someday!", "どういたしまして！ いつか にほんに きてね！", "I will! I can't wait.", "いくね！ たのしみ。"],
      ["You're welcome! Tell me about Finland, too.", "どういたしまして！ フィンランドの ことも おしえてね。", "Sure! Finland has saunas and lots of lakes.", "いいよ！ フィンランドには サウナと みずうみが たくさん あるの。"],
    ]),
  ], ["Your introduction to Japan is wonderful!", "きみの にほんしょうかい、すてきだね！"]),

  L(839, "kiko", [
    T("Let's pretend I'm Iris. Hello! What's that in the box?", "わたしが イリスって ことに しよう。こんにちは！ はこの なかの それは なに？", [
      ["It's mochi. Mochi is a kind of rice cake. I think you'll love it because it's soft and chewy.", "おもちだよ。おもちは おこめで つくる たべものの 1しゅるい。やわらかくて もちもち だから、きっと だいすきに なるよ。", "Soft and chewy? Yum!", "やわらかくて もちもち？ おいしそう！"],
      ["It's a gift for you! It's Japanese mochi.", "あなたへの プレゼント！ にほんの おもちだよ。", "A gift for me? Thank you!", "わたしに プレゼント？ ありがとう！"],
    ]),
    T("When do people eat mochi?", "おもちは いつ たべるの？", [
      ["We eat it to celebrate New Year.", "おしょうがつを おいわい する ために たべるよ。", "For New Year! How special.", "おしょうがつに！ とくべつだね。"],
      ["We eat it at New Year with soup.", "おしょうがつに おぞうにに いれて たべるよ。", "In soup! How special.", "スープに！ とくべつだね。"],
    ]),
    T("It's so soft! Tell me about another Japanese food!", "とても やわらかい！ ほかの にほんの たべものも おしえて！", [
      ["Onigiri is a kind of rice ball.", "おにぎりは ごはんの ボールの 1しゅるい。", "A rice ball! I want to try one.", "ごはんの ボール！ たべて みたい。"],
      ["Tempura is a kind of fried food.", "てんぷらは あげものの 1しゅるい。", "Fried food! I want to try it.", "あげもの！ たべて みたい。"],
      ["I like 〇〇. It's delicious!", "〇〇 が すき。とても おいしいよ！", "I want to try it!", "たべて みたい！"],
    ]),
    T("Oh, look over there! Ask me about it!", "あっ、あっちを みて！ きいて みて！", [
      ["Look! What's that light over there?", "みて！ あそこの ひかりは なに？", "It's a secret! I'll tell you soon.", "ひみつ！ あとで おしえるね。"],
      ["Wow, something is shining! What is it?", "わあ、なにか ひかってる！ あれは なに？", "It's a secret! I'll tell you soon.", "ひみつ！ あとで おしえるね。"],
    ]),
    T("Now let's switch! You're the guide. Look at that light! Is it a star?", "こんどは こうたい しよう！ きみが ガイド。あの ひかりを みて！ ほし かな？", [
      ["No. It must be a lighthouse!", "ううん。きっと とうだいだ！", "A lighthouse! You're right!", "とうだい！ そのとおり！"],
      ["Not a star. I think it's a big lamp.", "ほしじゃ ないよ。おおきな ランプだと おもう。", "A big lamp! Maybe!", "おおきな ランプ！ そうかも！"],
    ]),
    T("Let's switch back! I'm Iris again. That's the Lighthouse of Ideas. Do you want to go there?", "もとに もどるね！ わたしは また イリス。あれは かんがえる とうだいよ。いって みたい？", [
      ["Yes! But let's eat the mochi first!", "うん！ でも まず おもちを たべよう！", "Ha ha! Good idea!", "あはは！ いい かんがえ！"],
      ["Yes, I do! It looks exciting.", "うん、いきたい！ わくわく するね。", "It's a wonderful place!", "すてきな ところよ！"],
    ]),
  ], ["Have a wonderful trip, my friend!", "すてきな たびを してね、ともだち！"]),

  L(840, "birimo", [
    T("Let's pretend I'm Iris. Look! The last color is back. Violet!", "ぼくが イリスって ことに しよう。みて！ さいごの いろが もどった。むらさき！", [
      ["Wow! The bridge is shining in all seven colors!", "わあ！ はしが 7しょく ぜんぶで ひかってる！", "Yes! It's so beautiful!", "そう！ とても きれい！"],
      ["It's so beautiful! Violet is my favorite color!", "とても きれい！ むらさきは わたしの すきな いろ！", "Yes! It's so beautiful!", "そう！ とても きれい！"],
    ]),
    T("You made so many friends. What did you learn on the bridge?", "たくさん ともだちが できたね。はしの うえで なにを まなんだ？", [
      ["Our languages are different, but our hearts are the same.", "わたしたちの ことばは ちがうけど、こころは おなじだよ。", "What a wonderful thing to learn!", "なんて すてきな まなび！"],
      ["I learned Moi, Jambo, and Hola!", "モイ、ジャンボ、オラを おぼえたよ！", "Three new words! Wonderful!", "あたらしい ことばが 3つ！ すてき！"],
    ]),
    T("Can you say hello in three languages?", "3つの ことばで こんにちはって いえる？", [
      ["Sure! Moi, Jambo, Hola!", "いいよ！ モイ、ジャンボ、オラ！", "Perfect! You sound like a world traveler.", "かんぺき！ せかいを たびする ひと みたい。"],
      ["Yes! Moi is Finnish, Jambo is Swahili, and Hola is Spanish.", "うん！ モイは フィンランドご、ジャンボは スワヒリご、オラは スペインご。", "That's right! You know so much.", "そのとおり！ よく しってるね。"],
    ]),
    T("You brought back all the colors. You did it!", "きみが いろを ぜんぶ とりもどして くれた。やったね！", [
      ["Thank you, Iris! Thank you, everyone!", "ありがとう、イリス！ みんな、ありがとう！", "You're welcome! I'll miss you.", "どういたしまして！ さみしく なるな。"],
      ["We did it together! Thank you, Iris!", "みんなで いっしょに できたよ！ ありがとう、イリス！", "You're welcome! I'll miss you.", "どういたしまして！ さみしく なるな。"],
    ]),
    T("What's your next stop?", "つぎは どこに いくの？", [
      ["Next stop, the Lighthouse of Ideas!", "つぎは、かんがえる とうだい！", "The Lighthouse of Ideas! Have a great trip.", "かんがえる とうだい！ いい たびを。"],
      ["We're going to the Lighthouse of Ideas!", "かんがえる とうだいに いくよ！", "The Lighthouse of Ideas! Have a great trip.", "かんがえる とうだい！ いい たびを。"],
    ]),
    T("Before you go, what will you take with you?", "いく まえに、なにを もって いく？", [
      ["I'll take my badge and my memories.", "バッジと おもいでを もって いくよ。", "Your rainbow badge! Keep it close.", "にじの バッジ！ たいせつに してね。"],
      ["I'll take snacks, of course!", "もちろん おかし！", "Ha ha! Snacks are important!", "あはは！ おかしは だいじ！"],
      ["I'll take 〇〇.", "〇〇 を もって いく。", "Good choice!", "いい えらびかた！"],
    ]),
  ], ["Keep in touch with your new friends. Goodbye, and good luck!", "あたらしい ともだちと れんらくを とりあってね。さようなら、げんきでね！"]),
];
