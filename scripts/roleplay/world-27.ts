/**
 * run20 A: ワールド27（L781〜810・いずみの さと）の ロールプレイ だいほん。
 * L781〜800 は しょう4（ステージ3）、L801〜810 は しょう5（ステージ4）。4〜6 ターン。
 * ほとんど 5 ターン、ふりかえり・はっぴょうの L785・L790・L795・L800・L805・L809・L810 と「Now let's switch!」の ある L784・L802 は 6 ターン。
 * あいての セリフの あとに こどもが こたえ、あいては その こたえに はんのう する。
 * にほんごは ひらがな・カタカナ だけ（ほかの ワールドと そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_27: LessonRolePlay[] = [
  L(781, "haru", [
    T("Let's pretend I'm Granny Capy. Hello, travelers! Can you read the sign by the gate?", "ぼくが カピーおばあちゃんって ことに しよう。こんにちは、たびの みなさん！ もんの よこの かんばん、よめる？", [
      ["Sure! Welcome to the Village of Springs!", "いいよ！ いずみの さとへ ようこそ！", "That's right! Welcome, welcome!", "そのとおり！ ようこそ、ようこそ！"],
      ["Yes! It says, “Welcome to the Village of Springs!”", "うん！「いずみの さとへ ようこそ！」って かいて あるよ！", "Yes! I painted that sign myself.", "そう！ その かんばんは わたしが かいたのよ。"],
    ]),
    T("This is our famous spring. Look at all the steam! Do you have a question for me?", "これが さとの ゆうめいな いずみ。ゆげが いっぱいでしょう！ なにか ききたい ことは ある？", [
      ["Yes! Can we put our hands in the water?", "うん！ みずに てを いれても いい？", "Of course! The water is very clean.", "もちろん！ とても きれいな みずなのよ。"],
      ["Yes! Is the water hot?", "うん！ おゆは あつい？", "No, it's not too hot. It's just right.", "ううん、あつすぎないわ。ちょうど いいのよ。"],
    ]),
    T("Here, try it! Does it feel nice?", "さあ、さわって みて！ きもちいい？", [
      ["Yes. It feels nice.", "うん。きもちいい。", "I'm so glad!", "よかったわ！"],
      ["Yes! It's like a warm bath!", "うん！ あったかい おふろ みたい！", "Ha ha! Many visitors say that.", "あはは！ そう いう おきゃくさんが おおいのよ。"],
    ]),
    T("Our spring water is famous. What will you tell your friends about it?", "さとの いずみの みずは ゆうめいなの。ともだちに どんな ふうに はなす？", [
      ["The spring water here is warm.", "ここの いずみの みずは あたたかいよって。", "Yes! It's warm all year long.", "そう！ 1ねんじゅう あたたかいのよ。"],
      ["There's lots of steam in this village!", "この さとは ゆげが いっぱい！", "Yes! It looks like clouds on the ground.", "そう！ じめんの うえの くもみたいでしょう。"],
      ["The water feels soft and nice!", "みずが やわらかくて きもちいいよ！", "Soft water is good for your skin.", "やわらかい みずは はだに いいのよ。"],
    ]),
    T("I hope you enjoy your stay. What do you want to do in our village?", "たのしんで いってね。この さとで なにが したい？", [
      ["I want to visit all the springs!", "いずみを ぜんぶ まわりたい！", "There are twelve springs. Have fun!", "いずみは 12こ あるのよ。たのしんでね！"],
      ["I want to eat the village food!", "さとの たべものが たべたい！", "The food stalls are by the bridge. Have fun!", "やたいは はしの そばよ。たのしんでね！"],
      ["I want to 〇〇.", "〇〇 が したい。", "Sounds fun! Have a good time.", "たのしそう！ ゆっくり してね。"],
    ]),
  ], ["Warm water, warm hearts! Enjoy your stay.", "あたたかい みずに、あたたかい こころ！ ゆっくり してね。"]),

  L(782, "riko", [
    T("Let's pretend I'm Granny Capy. Welcome back, dear! Oh, you look pale. What's wrong?", "わたしが カピーおばあちゃんって ことに しよう。おかえり！ あら、かおいろが わるいわね。どう したの？", [
      ["I have a headache.", "あたまが いたいの。", "Oh, that's too bad! Sit down here.", "まあ、それは たいへんね！ ここに すわって。"],
      ["I'm tired. I need some rest.", "つかれたよ。すこし やすみたい。", "Of course. The mountain path was long.", "そうよね。やまみちが ながかったものね。"],
    ]),
    T("Here's some warm herbal tea for you. How do you feel now?", "はい、あたたかい ハーブティーよ。いまは どう？", [
      ["I'm a little better. Thank you.", "すこし よく なったよ。ありがとう。", "Good! Drink it slowly.", "よかった！ ゆっくり のんでね。"],
      ["I'm still tired.", "まだ つかれてる。", "Then rest in your room for a while.", "じゃあ、しばらく へやで やすんでね。"],
    ]),
    T("Now let's switch! This time, I'm the one who feels sick. Ask me how I am!", "こんどは こうたい しよう！ いまから わたしが ぐあいの わるい ほう。わたしに ぐあいを きいて！", [
      ["What's wrong?", "どう したの？", "I have a headache. I cooked all day.", "あたまが いたいの。1にちじゅう りょうりを したから。"],
      ["Are you feeling sick?", "ぐあいが わるいの？", "Yes. I have a headache. I made soup all day.", "ええ。あたまが いたいの。1にちじゅう スープを つくって いたから。"],
    ]),
    T("Ouch, my head! What can you say to me?", "いたた、あたまが！ わたしに なんて いって くれる？", [
      ["That's too bad. Please sit down.", "それは たいへんだね。すわって。", "Thank you, dear. You're very kind.", "ありがとう。やさしいのね。"],
      ["Oh, that's too bad. Here's some tea.", "ああ、それは たいへんだね。おちゃを どうぞ。", "Tea for me? How nice!", "わたしに おちゃ？ うれしいわ！"],
    ]),
    T("I feel a little better. What should I do now?", "すこし よく なったわ。これから どう したら いい？", [
      ["You should rest in your room.", "へやで やすんだ ほうが いいよ。", "Yes, I'll lie down for a while.", "そうね、しばらく よこに なるわ。"],
      ["You should drink some water.", "みずを のんだ ほうが いいよ。", "Good idea. Water helps a lot.", "いい かんがえ。みずは だいじよね。"],
    ]),
  ], ["Thank you, dear. Let's both rest now.", "ありがとう。ふたりとも やすみましょう。"]),

  L(783, "kiko", [
    T("Let's pretend you ate too much at the food stalls. Oh, you're holding your tummy! Is your tummy OK?", "きみが やたいで たべすぎたって ことに しよう。あれ、おなかを おさえてる！ おなか、だいじょうぶ？", [
      ["Not really. My stomach hurts. I ate too much.", "あんまり。おなかが いたいの。たべすぎちゃった。", "Oh no! You poor thing.", "あらら！ かわいそうに。"],
      ["Not really. I ate too much at the food stalls.", "あんまり。やたいで たべすぎちゃった。", "Oh no! The food there is so good.", "あらら！ あそこの たべもの、すごく おいしいもんね。"],
    ]),
    T("How much did you eat?", "どのくらい たべたの？", [
      ["Five rice balls and three cakes!", "おにぎり 5こと ケーキ 3こ！", "Wow! That's a lot!", "わあ！ たくさん！"],
      ["Two big bowls of noodles and four ice creams!", "おおもりの めん 2はいと アイス 4こ！", "Four ice creams? Wow!", "アイス 4こ？ わあ！"],
    ]),
    T("Sit down and rest for a while. Now let's switch! My tummy hurts, too. Ask me something!", "すわって しばらく やすんでね。こんどは こうたい しよう！ わたしも おなかが いたいの。なにか きいて！", [
      ["Are you OK?", "だいじょうぶ？", "Not really. I ate too much, too!", "あんまり。わたしも たべすぎちゃった！"],
      ["Does your tummy hurt a lot?", "おなか、すごく いたい？", "Yes! I ate too much, too!", "うん！ わたしも たべすぎちゃった！"],
    ]),
    T("Ask me one more question!", "もう 1つ きいて！", [
      ["How much did you eat?", "どのくらい たべたの？", "Six rice balls! Too many!", "おにぎり 6こ！ たべすぎ！"],
      ["What did you eat at the food stalls?", "やたいで なにを たべたの？", "Six rice balls and some soup!", "おにぎり 6こと スープ！"],
    ]),
    T("We both ate too much! What should we do next time?", "ふたりとも たべすぎちゃったね！ つぎは どう したら いい？", [
      ["Let's eat slowly next time.", "つぎは ゆっくり たべよう。", "Yes! Slowly, slowly.", "うん！ ゆっくり、ゆっくり。"],
      ["Let's stop when we feel full.", "おなかが いっぱいに なったら やめよう。", "Good idea! No sixth rice ball next time.", "いい かんがえ！ つぎは 6こめの おにぎりは なしね。"],
    ]),
  ], ["OK! No more food today. Let's rest!", "よし！ きょうは もう たべない。やすもう！"]),

  L(784, "birimo", [
    T("Let's pretend I'm Dr. Fern. Hello! Come in and sit down. How do you feel today?", "ぼくが ファーンせんせいって ことに しよう。こんにちは！ どうぞ、すわって。きょうは ぐあいは どう？", [
      ["I'm sick. I have a cough and a sore throat.", "ぐあいが わるいです。せきが でて、のどが いたいです。", "Oh dear. Let me take a look.", "おや、それは たいへん。みて みましょう。"],
      ["I'm hot and tired. I think I have a fever.", "あつくて つかれて います。ねつが あると おもいます。", "Oh dear. Let me check.", "おや、それは たいへん。しらべて みましょう。"],
    ]),
    T("You feel warm. How long have you had a fever?", "からだが あついですね。いつから ねつが ありますか？", [
      ["Since yesterday.", "きのうから です。", "I see. Only one day.", "なるほど。まだ 1にち ですね。"],
      ["Since this morning.", "けさから です。", "Just this morning? I see.", "けさから？ なるほど。"],
    ]),
    T("Open your mouth and say ah.", "くちを あけて「あー」って いって ください。", [
      ["OK! Ah!", "はい！ あー！", "Your throat is a little red.", "のどが すこし あかいですね。"],
      ["Sure. Is it bad?", "はい。わるいですか？", "No, not too bad. It's a little red.", "いいえ、そんなに わるく ないですよ。すこし あかいだけ。"],
    ]),
    T("Drink lots of water, rest, and sleep well. Now let's switch! You be the doctor!", "みずを たくさん のんで、やすんで、よく ねて ください。こんどは こうたい しよう！ きみが おいしゃさんね！", [
      ["OK! Hello. How long have you had a fever?", "いいよ！ こんにちは。いつから ねつが ありますか？", "Since last night. I'm so hot!", "きのうの よるから。すごく あついんです！"],
      ["OK! Hello. Do you have a cough?", "いいよ！ こんにちは。せきは でますか？", "Yes. And my throat hurts.", "はい。それに のども いたいんです。"],
    ]),
    T("What should I do, Doctor?", "おいしゃさん、どう したら いいですか？", [
      ["Drink lots of water and rest.", "みずを たくさん のんで、やすんで ください。", "OK! I'll drink lots of water.", "わかりました！ みずを たくさん のみます。"],
      ["Sleep well. You'll feel better soon.", "よく ねて ください。すぐに よく なりますよ。", "Thank you, Doctor!", "ありがとう ございます、せんせい！"],
    ]),
    T("Let's switch back! I'm Dr. Fern again. So, how do you feel now?", "もとに もどろう！ ぼくは また ファーンせんせい。さて、いまは ぐあいは どう？", [
      ["I'm a little better. Thank you!", "すこし よく なりました。ありがとう ございます！", "Wonderful! Keep resting.", "よかった！ そのまま ゆっくり やすんで くださいね。"],
      ["I'm still a little tired.", "まだ すこし つかれて います。", "That's OK. Rest and sleep well tonight.", "だいじょうぶ。こんやは やすんで よく ねてね。"],
    ]),
  ], ["Take care, and come back if you need me!", "おだいじに。また なにか あったら きてね！"]),

  L(785, "kiko", [
    T("Haru is sick in bed. Let's make a get-well card for him! What should we write?", "ハルが ねこんでるの。おみまいの カードを つくろう！ なんて かこうか？", [
      ["Get well soon!", "はやく げんきに なってね！", "Perfect! I'll write it big.", "ぴったり！ おおきく かくね。"],
      ["I hope you feel better soon.", "はやく よく なると いいね。", "So kind! Let's write that.", "やさしい！ それを かこう。"],
    ]),
    T("Now let's draw a picture. What should we draw?", "つぎは えを かこう。なにを かこうか？", [
      ["Let's draw a big rice ball!", "おおきな おにぎりを かこう！", "Ha ha! Food makes everyone happy!", "あはは！ たべものは みんなを しあわせに するもんね。"],
      ["Let's draw a sunny sky!", "はれた そらを かこう！", "A sunny sky! That looks happy.", "はれた そら！ げんきが でそう。"],
      ["Let's draw 〇〇!", "〇〇 を かこう！", "Nice idea! Let's draw it.", "いい アイデア！ かこう。"],
    ]),
    T("Let's add one more message at the bottom. What else can we write?", "したに もう 1つ メッセージを たそう。ほかに なんて かける？", [
      ["Take care of yourself.", "からだを たいせつにね。", "Good! That's a kind message.", "いいね！ やさしい メッセージ。"],
      ["We miss you! Come and play soon!", "さびしいよ！ また すぐ あそぼうね！", "He'll be so happy to read that!", "それを よんだら すごく よろこぶよ！"],
    ]),
    T("The card is ready! Let's take it to his room. Knock quietly! What do you say when he opens the door?", "カードが できた！ へやに もって いこう。そっと ノックしてね！ ドアが あいたら なんて いう？", [
      ["This is for you. I hope you feel better soon.", "これ、どうぞ。はやく よく なると いいね。", "Look, he's smiling!", "みて、わらってる！"],
      ["Hi! We made a card for you. Get well soon!", "やあ！ カードを つくったよ。はやく げんきに なってね！", "Look, he's holding it close!", "みて、カードを だいじそうに もってる！"],
    ]),
    T("He says he feels better already. What do you say before we leave?", "もう げんきに なって きたって。かえる まえに なんて いう？", [
      ["Take care of yourself. See you tomorrow!", "からだを たいせつにね。また あしたね！", "He's waving! See you tomorrow!", "てを ふってる！ また あした！"],
      ["Rest well, and drink lots of water!", "よく やすんで、みずを たくさん のんでね！", "Good advice! He's nodding.", "いい アドバイス！ うなずいてる。"],
    ]),
    T("That was fun. Let's make cards for other sick friends, too. What will you write next time?", "たのしかったね。ほかの ぐあいの わるい ともだちにも カードを つくろう。つぎは なんて かく？", [
      ["I hope you feel better soon!", "はやく よく なると いいね！", "That's a perfect message for anyone.", "だれにでも ぴったりの メッセージだね。"],
      ["Get well soon! I'm thinking of you.", "はやく げんきに なってね！ きみの こと おもってるよ。", "Lovely! That will make them smile.", "すてき！ きっと にっこり するよ。"],
      ["I'll write 〇〇.", "〇〇 って かくよ。", "Nice! I'm sure they'll love it.", "いいね！ きっと よろこぶよ。"],
    ]),
  ], ["Kind words are the best medicine!", "やさしい ことばは いちばんの くすりだね！"]),

  L(786, "riko", [
    T("Let's pretend I'm Toto. Good morning! Come and join our exercises! Touch your knees!", "わたしが トトって ことに しよう。おはよう！ いっしょに たいそう しよう！ ひざを さわって！", [
      ["OK! This is fun!", "うん！ たのしい！", "Yes! Now touch your toes!", "そう！ つぎは つまさきを さわって！"],
      ["Good morning! I stretch every morning, too!", "おはよう！ わたしも まいあさ ストレッチ してるよ！", "Wow! Then you're good at this!", "わあ！ じゃあ じょうずだね！"],
    ]),
    T("You're doing great! Ask me about my exercise!", "じょうず じょうず！ わたしの うんどうの こと、きいて みて！", [
      ["How often do you exercise?", "どのくらい うんどう するの？", "Every day! I never skip it.", "まいにち！ 1にちも やすまないよ。"],
      ["Do you exercise every day?", "まいにち うんどう するの？", "Yes! Every day, rain or shine.", "うん！ あめでも はれでも まいにち！"],
    ]),
    T("How about you? How often do you exercise?", "きみは？ どのくらい うんどう する？", [
      ["Three times a week.", "しゅうに 3かい。", "Three times! That's great.", "3かい！ すごいね。"],
      ["Every day! I walk to school.", "まいにち！ がっこうまで あるいて いくの。", "Walking every day is great!", "まいにち あるくのは すごいね！"],
    ]),
    T("What kind of exercise do you do?", "どんな うんどうを するの？", [
      ["I play soccer after school.", "ほうかごに サッカーを するよ。", "Soccer! You must run a lot.", "サッカー！ たくさん はしるんだね。"],
      ["I stretch every morning.", "まいあさ ストレッチ するよ。", "Me too! It feels great.", "わたしも！ きもちいいよね。"],
      ["I do 〇〇.", "〇〇 を するよ。", "That sounds fun!", "たのしそう！"],
    ]),
    T("Exercise is more fun with friends. Will you come again tomorrow?", "うんどうは ともだちと いっしょだと もっと たのしいね。あしたも きて くれる？", [
      ["Yes! I'll come tomorrow morning!", "うん！ あしたの あさも くるよ！", "Yay! I'll wait for you.", "やった！ まってるね。"],
      ["Sure! I'll bring my friends, too.", "いいよ！ ともだちも つれて くるね。", "More friends! Even better!", "ともだちも！ もっと いいね！"],
    ]),
  ], ["See you in the square tomorrow!", "あした ひろばで あおうね！"]),

  L(787, "kiko", [
    T("Let's pretend I'm Granny Capy. It's getting late, dear. What time do you go to bed?", "わたしが カピーおばあちゃんって ことに しよう。もう おそいわね。なんじに ねるの？", [
      ["I usually go to bed at nine.", "たいてい 9じに ねるよ。", "Nine o'clock! Very good.", "9じ！ とても いいわね。"],
      ["At half past nine.", "9じはん。", "Half past nine. That's good.", "9じはんね。いいわね。"],
    ]),
    T("And how many hours do you sleep?", "それで、なんじかん ねるの？", [
      ["About ten hours.", "だいたい 10じかん。", "Ten hours! That's healthy.", "10じかん！ けんこうてきね。"],
      ["About nine hours.", "だいたい 9じかん。", "Nine hours is good for kids.", "9じかんは こどもに ちょうど いいわ。"],
    ]),
    T("Now you ask me!", "こんどは あなたが きいて！", [
      ["What time do you go to bed?", "なんじに ねるの？", "At eight o'clock! Old capybaras go to bed early.", "8じよ！ おばあちゃん カピバラは はやく ねるの。"],
      ["How many hours do you sleep?", "なんじかん ねるの？", "About ten hours! I love sleeping.", "だいたい 10じかんよ！ ねるのが だいすきなの。"],
    ]),
    T("I take a warm bath every night. What do you do before bed?", "わたしは まいばん あたたかい おふろに はいるの。あなたは ねる まえに なにを する？", [
      ["I brush my teeth and put on my pajamas.", "はを みがいて、パジャマを きるよ。", "Good habits!", "いい しゅうかんね！"],
      ["I listen to quiet music.", "しずかな おんがくを きくよ。", "Quiet music helps you sleep.", "しずかな おんがくは ねむりやすく なるわ。"],
      ["I 〇〇.", "〇〇 するよ。", "That sounds nice and calm.", "おちついて いいわね。"],
    ]),
    T("Kids need nine to twelve hours of sleep. Are you sleepy now?", "こどもは 9じかんから 12じかん ねむるのが いいのよ。いま ねむい？", [
      ["Yes! I'm ready for bed.", "うん！ もう ねられるよ。", "Then off to bed you go!", "じゃあ、おふとんへ どうぞ！"],
      ["No, not yet. But I'll go to bed soon.", "ううん、まだ。でも もうすぐ ねるよ。", "OK. Don't stay up too late.", "わかったわ。よふかし しないでね。"],
    ]),
  ], ["Good night, dear. Sweet dreams!", "おやすみ。いい ゆめを みてね！"]),

  L(788, "birimo", [
    T("Let's pretend I'm Dr. Fern. Welcome to health class! Why is breakfast important?", "ぼくが ファーンせんせいって ことに しよう。けんこう きょうしつへ ようこそ！ どうして あさごはんは だいじ なのかな？", [
      ["Because eating breakfast is good for your brain!", "あさごはんを たべるのは のうに いいから！", "Correct! Your brain needs energy.", "せいかい！ のうには エネルギーが いるんだ。"],
      ["It's good for your body. It gives you energy!", "からだに いいから。げんきが でるよ！", "Correct! Breakfast gives you power.", "せいかい！ あさごはんで ちからが でるんだ。"],
    ]),
    T("What else is important? Tell me one more habit.", "ほかに だいじな ことは なにかな？ しゅうかんを もう 1つ おしえて。", [
      ["Washing your hands is important.", "てを あらうのは だいじ。", "Yes! Soap stops germs.", "そう！ せっけんで ばいきんを とめられるね。"],
      ["Sleeping well is important.", "よく ねるのは だいじ。", "Yes! Sleep helps you grow.", "そう！ ねると おおきく なれるんだ。"],
      ["I think 〇〇 is important.", "〇〇 は だいじだと おもう。", "Good thinking!", "よく かんがえたね！"],
    ]),
    T("Now, what's good for your body?", "では、からだに いい ことは なにかな？", [
      ["Walking is good for your body.", "あるくのは からだに いい。", "Right! Walking makes your legs strong.", "そのとおり！ あるくと あしが つよく なるよ。"],
      ["Swimming is good for your body.", "およぐのは からだに いい。", "Right! Swimming uses your whole body.", "そのとおり！ およぐと からだ ぜんぶを つかうよ。"],
      ["I think 〇〇 is good for your body.", "〇〇 は からだに いいと おもう。", "Interesting idea!", "おもしろい かんがえ だね！"],
    ]),
    T("When do you wash your hands?", "きみは いつ てを あらう？", [
      ["Before I eat. Washing your hands is important!", "たべる まえ。てを あらうのは だいじ だよ！", "Before eating! Very smart.", "たべる まえ！ とても かしこいね。"],
      ["When I come home from school.", "がっこうから かえった とき。", "Good! Germs can come home with you from outside.", "いいね！ そとから ばいきんが ついて くるからね。"],
    ]),
    T("Great answers! What healthy habit will you try this week?", "すばらしい こたえ！ こんしゅう どんな けんこうな しゅうかんを やって みる？", [
      ["I'll eat breakfast every day.", "まいにち あさごはんを たべるよ。", "Your brain will thank you!", "のうが よろこぶよ！"],
      ["I'll walk to school every day.", "まいにち がっこうまで あるいて いくよ。", "Your legs will be strong!", "あしが つよく なるね！"],
      ["I'll try 〇〇.", "〇〇 を やって みるよ。", "Good luck! You can do it.", "がんばってね！ きみなら できるよ。"],
    ]),
  ], ["Small habits make a big difference. Class is over!", "ちいさな しゅうかんが おおきな ちがいに なるよ。じゅぎょうは おしまい！"]),

  L(789, "haru", [
    T("Let's pretend I'm Toto. It's raining today, so I'm inside with my tablet. Ask me about it!", "ぼくが トトって ことに しよう。きょうは あめだから、いえの なかで タブレットを つかってるんだ。それに ついて きいて！", [
      ["How much screen time do you have?", "がめんを みる じかんは どのくらい？", "About one hour a day.", "1にち だいたい 1じかん だよ。"],
      ["What do you watch on your tablet?", "タブレットで なにを みてるの？", "Funny animal videos!", "おもしろい どうぶつの どうが！"],
    ]),
    T("How about you? How much screen time do you have?", "きみは？ がめんを みる じかんは どのくらい？", [
      ["I play video games for one hour a day.", "1にち 1じかん テレビゲームを するよ。", "One hour. I have about one hour a day, too!", "1じかん。ぼくも 1にち だいたい 1じかん だよ！"],
      ["I watch videos for one hour on Sundays.", "にちようびに 1じかん どうがを みるよ。", "Only on Sundays? Not bad!", "にちようび だけ？ いいね！"],
    ]),
    T("What do you do after that?", "その あとは なにを するの？", [
      ["After one hour, I take a break and go outside.", "1じかん たったら、きゅうけいして そとに いくよ。", "Me too! Fresh air is the best.", "ぼくも！ そとの くうきは さいこう。"],
      ["I take a break and stretch.", "きゅうけいして ストレッチ するよ。", "Stretching is good for your body!", "ストレッチは からだに いいね！"],
    ]),
    T("But it's raining today, so we can't go outside. What can we do instead?", "でも きょうは あめで そとに いけないね。かわりに なにが できるかな？", [
      ["Let's stretch inside!", "なかで ストレッチ しよう！", "OK! Arms up high!", "いいよ！ うでを たかく あげて！"],
      ["Let's read some books!", "ほんを よもう！", "Good idea! I have a fun comic book.", "いいね！ おもしろい マンガが あるよ。"],
      ["Let's play a card game!", "カードゲームを しよう！", "Yes! Cards are fun, and no screens!", "うん！ カードは たのしいし、がめんも ない！"],
    ]),
    T("Is too much screen time bad for your eyes?", "がめんを みすぎると めに よく ないかな？", [
      ["Yes. Let's rest our eyes!", "うん。めを やすめよう！", "OK! Close your eyes for a minute.", "うん！ ちょっと めを とじて。"],
      ["Yes, I think so. We should take breaks.", "うん、そう おもう。きゅうけいを とった ほうが いいね。", "You're right. Breaks are important.", "そうだね。きゅうけいは だいじ。"],
    ]),
  ], ["One hour, then a break. That's our rule!", "1じかん みたら、きゅうけい。それが ぼくたちの ルール！"]),

  L(790, "riko", [
    T("Let's present our habit survey! We asked eight people. What's our first result?", "しゅうかん アンケートを はっぴょう しよう！ 8にんに きいたよ。さいしょの けっかは？", [
      ["Five people eat breakfast every day.", "5にんが まいにち あさごはんを たべます。", "Good start! Five out of eight.", "いい スタート！ 8にん ちゅう 5にん。"],
      ["Our first result is about breakfast. Five people eat breakfast every day.", "さいしょの けっかは あさごはんに ついて です。5にんが まいにち あさごはんを たべます。", "Clear and easy to understand!", "はっきりして いて わかりやすい！"],
    ]),
    T("Next, what about sleep?", "つぎは、ねる じかんは？", [
      ["Most people sleep for nine hours or more.", "ほとんどの ひとが 9じかん いじょう ねます。", "Great! That's healthy.", "いいね！ けんこうてき。"],
      ["Six people sleep for nine hours or more.", "6にんが 9じかん いじょう ねます。", "Six! That's most people.", "6にん！ ほとんどの ひとだね。"],
    ]),
    T("And exercise? Look at the chart.", "それから うんどうは？ グラフを みて。", [
      ["Only two people exercise every day.", "まいにち うんどう するのは ふたり だけ です。", "Only two! That's not many.", "ふたり だけ！ すくないね。"],
      ["Two people exercise every day. That's not many.", "まいにち うんどう するのは ふたり。すくないね。", "Right. We need more exercise!", "そうだね。もっと うんどう しなくちゃ！"],
    ]),
    T("Why do you think so few people exercise every day?", "どうして まいにち うんどう する ひとが すくないと おもう？", [
      ["I think people are busy.", "みんな いそがしいんだと おもう。", "That's a good point.", "いい ところに きが ついたね。"],
      ["Because it rains a lot here.", "ここは あめが よく ふるから。", "That's true! It's hard on rainy days.", "たしかに！ あめの ひは むずかしいね。"],
    ]),
    T("What's everyone's favorite healthy snack?", "みんなの いちばん すきな けんこうな おやつは？", [
      ["It's fruit! Most people like fruit.", "くだもの！ ほとんどの ひとが くだものが すき。", "Yum! I love fruit, too.", "おいしいよね！ わたしも くだもの だいすき。"],
      ["Fruit is everyone's favorite!", "くだものが みんなの いちばん！", "Yes! Apples and bananas!", "うん！ りんごと バナナ！"],
    ]),
    T("Our presentation is almost done. What do you want to say to the audience?", "はっぴょうは もうすぐ おわり。みんなに なにを いいたい？", [
      ["Thank you for listening!", "きいて くれて ありがとう！", "Listen! Everyone is clapping!", "きいて！ みんな はくしゅ してる！"],
      ["Let's all eat breakfast every day!", "みんなで まいにち あさごはんを たべよう！", "Great message! Everyone is nodding.", "いい メッセージ！ みんな うなずいてる。"],
    ]),
  ], ["Wonderful! Let's show our chart at the Health Festival.", "すばらしい！ けんこう まつりで グラフを みせようね。"]),

  L(791, "kiko", [
    T("Let's pretend I'm Granny Capy. Come and sit by the fire, dear. Do you have a question for me?", "わたしが カピーおばあちゃんって ことに しよう。だんろの そばに すわって。なにか ききたい ことは ある？", [
      ["Yes! How long have you lived here?", "うん！ ここに どのくらい すんでるの？", "For ten years. I love this village.", "10ねんよ。この さとが だいすきなの。"],
      ["Yes! Do you like this village?", "うん！ この さとは すき？", "Yes, I love it. I've lived here for ten years.", "ええ、だいすき。ここに 10ねん すんで いるのよ。"],
    ]),
    T("Ask me one more question!", "もう 1つ きいて！", [
      ["Where did you live before that?", "その まえは どこに すんでたの？", "Before that, I lived by the sea. I still miss the waves.", "その まえは うみの そばに すんで いたの。いまでも なみが なつかしいわ。"],
      ["Did you live by the sea before?", "まえは うみの そばに すんでたの？", "Yes, I did. I still miss the waves.", "ええ、そうよ。いまでも なみが なつかしいわ。"],
    ]),
    T("Now let's switch! You be Granny Capy, and I'll ask. How long have you lived here?", "こんどは こうたい しよう！ あなたが カピーおばあちゃんで、わたしが きくね。ここに どのくらい すんで いるの？", [
      ["I've lived here for ten years.", "ここに 10ねん すんで いるのよ。", "Ten years! That's a long time.", "10ねん！ ながいね。"],
      ["For ten years.", "10ねんよ。", "Wow, ten whole years!", "わあ、まるまる 10ねん！"],
    ]),
    T("Where did you live before that?", "その まえは どこに すんで いたの？", [
      ["Before that, I lived by the sea.", "その まえは うみの そばに すんで いたのよ。", "By the sea! You remember my story well.", "うみの そば！ わたしの はなし、よく おぼえてるね。"],
      ["I lived by the sea. I miss the waves.", "うみの そばに すんで いたの。なみが なつかしいわ。", "Perfect! You sound just like me.", "かんぺき！ わたしに そっくり。"],
    ]),
    T("Let's switch back! I'm Granny Capy again. What do you like about this village?", "もとに もどろう！ わたしは また カピーおばあちゃん。この さとの どんな ところが すき？", [
      ["I like the warm springs.", "あたたかい いずみが すき。", "Me too! They warm my heart.", "わたしも！ こころまで あたたかく なるの。"],
      ["I love the friendly people here!", "ここの やさしい ひとたちが だいすき！", "Thank you, dear. We love you, too!", "ありがとう。わたしたちも あなたが だいすきよ！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, how nice!", "まあ、すてきね！"],
    ]),
  ], ["Warm water, warm hearts! Let's drink our tea before it gets cold.", "あたたかい みずに、あたたかい こころ！ おちゃが さめない うちに のみましょう。"]),

  L(792, "birimo", [
    T("Let's pretend I'm Granny Capy. It's a rainy afternoon. Let's talk in the lobby. What's something you've done for a long time?", "ぼくが カピーおばあちゃんって ことに しよう。あめの ごごね。ロビーで おしゃべり しましょう。あなたが ずっと つづけて いる ことは なに？", [
      ["I've played the piano since I was five.", "5さいの ときから ピアノを ひいて いるよ。", "The piano! How lovely.", "ピアノ！ すてきね。"],
      ["I've done karate since I was seven.", "7さいの ときから からてを して いるよ。", "Karate! You must be strong.", "からて！ つよいのね。"],
    ]),
    T("Do you still practice every week?", "いまも まいしゅう れんしゅう して いるの？", [
      ["Yes! Every Saturday.", "うん！ まいしゅう どようび。", "Every Saturday! Wonderful.", "まいしゅう どようび！ えらいわね。"],
      ["Yes, but sometimes I skip it.", "うん、でも ときどき さぼっちゃう。", "Ha ha! Everyone takes a break sometimes.", "あはは！ だれでも ときどき あるわよ。"],
    ]),
    T("Now ask me the same question!", "こんどは わたしに おなじ ことを きいて！", [
      ["What's something you've done for a long time?", "ずっと つづけて いる ことは なに？", "Good question! I've cooked since I was little.", "いい しつもん！ ちいさい ころから りょうりを して いるのよ。"],
      ["How about you? Do you have a long-time hobby?", "あなたは？ ながく つづけて いる しゅみは ある？", "Yes! I've baked cookies since I was little.", "ええ！ ちいさい ころから クッキーを やいて いるのよ。"],
    ]),
    T("Do you like cooking, too?", "あなたも りょうりは すき？", [
      ["Yes! I make pancakes with my dad.", "うん！ おとうさんと パンケーキを つくるよ。", "Pancakes! Yummy!", "パンケーキ！ おいしそう！"],
      ["No, but I love eating!", "ううん、でも たべるのは だいすき！", "Ha ha! Eating is fun, too.", "あはは！ たべるのも たのしいわね。"],
    ]),
    T("Tonight is the Rainy Day Show! Can you practice your introduction?", "こんやは あめの ひの ショーよ！ じこしょうかいの れんしゅう、できる？", [
      ["Sure! I've played the piano since I was five.", "いいよ！ 5さいの ときから ピアノを ひいて います。", "Perfect! Everyone will love it.", "かんぺき！ みんな きっと よろこぶわ。"],
      ["OK! I've done karate since I was seven.", "うん！ 7さいの ときから からてを して います。", "Strong and clear! Great.", "げんきで はっきり！ いいわね。"],
      ["Sure! I've done 〇〇 since I was six.", "いいよ！ 6さいの ときから 〇〇 を して います。", "Very nice! I can't wait to see it.", "とても いいわ！ みるのが たのしみ。"],
    ]),
  ], ["Wonderful! See you at the show tonight.", "すばらしい！ こんやの ショーで あいましょう。"]),

  L(793, "haru", [
    T("Let's pretend I'm Toto. Look, Riko is over there by the foot bath! Ask me about her!", "ぼくが トトって ことに しよう。みて、あしゆの そばに リコが いるよ！ リコの こと、きいて みて！", [
      ["How long have you known Riko?", "リコと いつから しりあいなの？", "Since Wednesday! She came to my morning exercises.", "すいようび から！ ぼくの あさの たいそうに きて くれたんだ。"],
      ["Is Riko your friend?", "リコは ともだち？", "Yes! I met her on Wednesday at my morning exercises.", "うん！ すいようびに あさの たいそうで あったんだ。"],
    ]),
    T("Now I'll ask you. How long have you known your best friend?", "こんどは ぼくが きくね。きみの しんゆうとは いつから しりあい？", [
      ["I've known her since kindergarten.", "ようちえんの ときから しって いるよ。", "Kindergarten! That's a long time.", "ようちえん！ ながいね。"],
      ["I've known him since first grade.", "1ねんせいの ときから しって いるよ。", "First grade! That's a long time.", "1ねんせい！ ながいね。"],
    ]),
    T("So how many years is that?", "じゃあ、なんねんに なる？", [
      ["We've been friends for five years.", "5ねん ともだち だよ。", "Five years! Wow!", "5ねん！ すごい！"],
      ["We've been friends for four years.", "4ねん ともだち だよ。", "Four years! Wow!", "4ねん！ すごい！"],
    ]),
    T("What do you two do together?", "ふたりで いっしょに なにを するの？", [
      ["We play tag at the park.", "こうえんで おにごっこを するよ。", "Fun! I love tag, too.", "たのしそう！ ぼくも おにごっこ だいすき。"],
      ["We draw pictures together.", "いっしょに えを かくよ。", "That sounds fun!", "たのしそう！"],
      ["We 〇〇 together.", "いっしょに 〇〇 するよ。", "That sounds like fun!", "たのしそうだね！"],
    ]),
    T("Good friends are like warm springs! Do you know how long we've known each other?", "いい ともだちは あたたかい いずみみたい！ ぼくたちは いつから しりあいか わかる？", [
      ["Yes! Since Wednesday!", "うん！ すいようび から！", "That's right! It feels like forever.", "そのとおり！ ずっと まえから みたいだね。"],
      ["Yes! Only a few days, but it feels like forever!", "うん！ まだ 2、3にち だけど、ずっと まえから みたい！", "I think so, too!", "ぼくも そう おもう！"],
    ]),
  ], ["Warm water, warm hearts! Let's be friends forever.", "あたたかい みずに、あたたかい こころ！ ずっと ともだちで いようね。"]),

  L(794, "riko", [
    T("Let's pretend I'm Granny Capy. Look at the calendar, dear. When did you come to my inn?", "わたしが カピーおばあちゃんって ことに しよう。カレンダーを みて。いつ わたしの やどに きたかしら？", [
      ["We've been here since Monday.", "げつようびから ここに いるよ。", "Since Monday! Time goes fast.", "げつようびから！ じかんが たつのは はやいわね。"],
      ["We came on Monday!", "げつようびに きたよ！", "That's right. Monday afternoon.", "そうね。げつようびの ごご だったわ。"],
    ]),
    T("So how long have you stayed here?", "じゃあ、ここに どのくらい とまって いるの？", [
      ["We've stayed at the Spring Inn for five days.", "いずみの やどに 5かかん とまって いるよ。", "Five days already!", "もう 5かかん！"],
      ["Five days! Time goes so fast!", "5かかん！ じかんが たつのは すごく はやい！", "It really does!", "ほんとうに そうね！"],
    ]),
    T("How is your friend Haru? He was sick.", "ともだちの ハルは どう？ ぐあいが わるかったわね。", [
      ["Haru has felt much better since Wednesday.", "ハルは すいようびから ずっと げんきだよ。", "Oh, I'm so glad!", "まあ、よかったわ！"],
      ["He feels great now! Thanks to Dr. Fern.", "いまは すごく げんき！ ファーンせんせいの おかげ。", "Dr. Fern is a wonderful doctor.", "ファーンせんせいは すばらしい おいしゃさんね。"],
    ]),
    T("What do you like best about your stay?", "とまって いて いちばん すきな ことは なに？", [
      ["I like the warm springs best.", "あたたかい いずみが いちばん すき。", "The springs are our treasure.", "いずみは さとの たからものよ。"],
      ["I love your cookies!", "おばあちゃんの クッキーが だいすき！", "Ha ha! I'll bake some more.", "あはは！ もっと やくわね。"],
      ["I like 〇〇 best.", "〇〇 が いちばん すき。", "I'm happy to hear that.", "それを きいて うれしいわ。"],
    ]),
    T("Please write something in the guest book. What will you write?", "ゲストブックに なにか かいてね。なんて かく？", [
      ["We've stayed here for five days, and we love it!", "ここに 5かかん とまって、だいすきに なったよ！", "What a lovely message!", "なんて すてきな メッセージ！"],
      ["Thank you for the warm springs and cookies!", "あたたかい いずみと クッキーを ありがとう！", "Oh, how sweet!", "まあ、うれしいわ！"],
    ]),
  ], ["Thank you, dear. I'll keep it forever.", "ありがとう。ずっと だいじに するわね。"]),

  L(795, "kiko", [
    T("Let's pretend I'm Toto. Welcome to Hobby Night! What's your hobby?", "わたしが トトって ことに しよう。しゅみの よるへ ようこそ！ きみの しゅみは なに？", [
      ["My hobby is karate!", "わたしの しゅみは からて！", "Karate! Cool!", "からて！ かっこいい！"],
      ["My hobby is playing the piano!", "わたしの しゅみは ピアノを ひく こと！", "The piano! Lovely!", "ピアノ！ すてき！"],
      ["My hobby is 〇〇.", "わたしの しゅみは 〇〇。", "Oh, nice!", "わあ、いいね！"],
    ]),
    T("How long have you practiced?", "どのくらい れんしゅう して いるの？", [
      ["For three years.", "3ねん だよ。", "Three years! That's a long time.", "3ねん！ ながいね。"],
      ["For about two years.", "だいたい 2ねん だよ。", "Two years! You must be good.", "2ねん！ きっと じょうずだね。"],
    ]),
    T("Is it hard?", "むずかしい？", [
      ["It's hard, but I love it.", "むずかしいけど、だいすき。", "That's the best feeling!", "それが いちばん だね！"],
      ["Not really. It's easy and fun!", "そうでも ない。かんたんで たのしいよ！", "Lucky you!", "いいなあ！"],
    ]),
    T("Now say it all together for the audience!", "じゃあ、みんなに まとめて いって みて！", [
      ["I've practiced karate for three years.", "からてを 3ねん れんしゅう して います。", "Everyone is clapping!", "みんな はくしゅ してる！"],
      ["I've practiced the piano for two years.", "ピアノを 2ねん れんしゅう して います。", "Clear and strong! Everyone is clapping!", "はっきり げんきに いえた！ みんな はくしゅ してる！"],
      ["I've practiced 〇〇 for a long time.", "〇〇 を ながい あいだ れんしゅう して います。", "Nice speech! Everyone is listening.", "いい はっぴょう！ みんな きいてるよ。"],
    ]),
    T("Now it's my turn! My hobby is jumping rope. Ask me a question!", "こんどは わたしの ばん！ わたしの しゅみは なわとび。なにか きいて！", [
      ["How long have you practiced?", "どのくらい れんしゅう して いるの？", "For three years! Every morning.", "3ねん！ まいあさ だよ。"],
      ["Is jumping rope hard?", "なわとびは むずかしい？", "Yes! Double jumps are very hard.", "うん！ にじゅうとびは すごく むずかしいの。"],
    ]),
    T("Thank you for asking! What's your dream for your hobby?", "きいて くれて ありがとう！ きみの しゅみの ゆめは なに？", [
      ["I want to get a black belt!", "くろおびが とりたい！", "A black belt! You can do it!", "くろおび！ きみなら できるよ！"],
      ["I want to play at a big concert!", "おおきな コンサートで ひきたい！", "A big concert! I'll come and listen!", "おおきな コンサート！ ききに いくね！"],
      ["I want to 〇〇.", "〇〇 したい。", "What a great dream!", "すてきな ゆめだね！"],
    ]),
  ], ["Keep practicing! Your dream will come true.", "れんしゅう がんばってね！ ゆめは きっと かなうよ。"]),

  L(796, "birimo", [
    T("Let's pretend I'm your teacher. The sun is so strong. I'm really thirsty! What should I do?", "ぼくが きみの せんせいって ことに しよう。ひざしが すごく つよいね。のどが からから！ どう したら いい？", [
      ["You should drink more water.", "もっと みずを のんだ ほうが いいよ。", "Good idea. Small sips!", "いい かんがえ。すこしずつ のむね！"],
      ["Here, have some water!", "はい、みずを どうぞ！", "Thank you! Small sips are best.", "ありがとう！ すこしずつ のむのが いちばん。"],
    ]),
    T("Oh, my face feels hot, too. Any ideas?", "あれ、かおも あつい。なにか いい かんがえ ある？", [
      ["It's hot today. You should wear a hat.", "きょうは あついね。ぼうしを かぶった ほうが いいよ。", "You're right. I need a hat!", "そうだね。ぼうしが いる！"],
      ["You should put on a hat!", "ぼうしを かぶると いいよ！", "Good idea! I have one somewhere.", "いい かんがえ！ どこかに あるはず。"],
    ]),
    T("Oh no, my hat is at the bottom of my bag! There it is. What else can I do?", "あれれ、ぼうしが かばんの いちばん したに！ あった。ほかに なにが できる？", [
      ["You should take a short rest in the shade.", "ひかげで すこし やすんだ ほうが いいよ。", "Good idea. Let's sit under that big tree.", "いい かんがえ。あの おおきな きの したに すわろう。"],
      ["Look, a big tree! Let's sit in the shade.", "みて、おおきな き！ ひかげに すわろう。", "Yes, let's go!", "うん、いこう！"],
    ]),
    T("The shade feels nice. Are you OK, too?", "ひかげは きもちいいね。きみも だいじょうぶ？", [
      ["Yes, I'm fine. But I'm thirsty, too.", "うん、だいじょうぶ。でも わたしも のどが かわいた。", "Then drink some water, too!", "じゃあ、きみも みずを のんでね！"],
      ["I'm a little hot. I should drink water, too.", "ちょっと あつい。わたしも みずを のまなきゃ。", "Yes, let's drink together.", "うん、いっしょに のもう。"],
    ]),
    T("What should we do before we walk again?", "また あるきだす まえに なにを したら いい？", [
      ["We should put on our hats!", "ぼうしを かぶらなきゃ！", "Hats on! Ready to go.", "ぼうし よし！ じゅんび できた。"],
      ["Let's rest for five more minutes!", "あと 5ふん やすもう！", "Five more minutes. Good idea.", "あと 5ふん。いい かんがえ。"],
      ["We should 〇〇.", "〇〇 した ほうが いいね。", "OK, let's do that.", "わかった、そう しよう。"],
    ]),
  ], ["Water, a hat, and some shade. Now we're ready to walk!", "みず、ぼうし、それに ひかげ。これで あるく じゅんびは ばっちり！"]),

  L(797, "haru", [
    T("Good morning! Time for morning exercises with Toto! Oh, you look tired. How do you feel?", "おはよう！ トトと あさの たいそうの じかん だよ！ あれ、つかれた かおだね。きぶんは どう？", [
      ["I'm hungry and sleepy.", "おなかが すいて ねむい。", "Oh, me too! My legs feel heavy.", "あっ、ぼくも！ あしが おもいんだ。"],
      ["I'm OK. Just a little sleepy.", "だいじょうぶ。ちょっと ねむい だけ。", "Me too! My legs feel so heavy today.", "ぼくも！ きょうは あしが すごく おもいんだ。"],
    ]),
    T("I wonder why. Ask me about my morning!", "なんで だろう。ぼくの けさの こと、きいて みて！", [
      ["Did you eat breakfast?", "あさごはんは たべた？", "No. I got up late, so I skipped it.", "ううん。ねぼうしたから ぬいちゃった。"],
      ["What did you eat this morning?", "けさは なにを たべたの？", "Nothing! I got up late, so I skipped breakfast.", "なにも！ ねぼうしたから あさごはんを ぬいちゃった。"],
    ]),
    T("Is it OK to skip breakfast?", "あさごはんを ぬいても いいの？", [
      ["No! You shouldn't skip breakfast.", "だめ！ あさごはんを ぬいちゃ だめだよ。", "OK. I won't skip it again.", "わかった。もう ぬかないよ。"],
      ["No. Your brain needs energy, too!", "だめ。のうにも エネルギーが いるんだよ！", "I didn't know that!", "しらなかった！"],
    ]),
    T("Last night, I read my comic book until midnight. Was that OK?", "きのうの よる、まよなかまで まんがを よんで いたんだ。それって よかった？", [
      ["No. You shouldn't stay up late.", "ううん。よふかし しない ほうが いいよ。", "You're right. That's why I got up late.", "そうだね。だから ねぼうしたんだ。"],
      ["No! You need lots of sleep.", "だめ！ たくさん ねなきゃ。", "You're right. I didn't get enough sleep.", "そうだね。ねむりが たりなかったんだ。"],
    ]),
    T("So, what should I do tomorrow?", "じゃあ、あしたは どう したら いい？", [
      ["Go to bed early and eat breakfast!", "はやく ねて、あさごはんを たべてね！", "OK! I'll try it.", "わかった！ やって みるね。"],
      ["Eat a big breakfast, like rice and soup!", "ごはんと スープ みたいな しっかりした あさごはんを たべてね！", "Rice and soup! I'll ask for some.", "ごはんと スープ！ たのんで みるね。"],
    ]),
  ], ["Early to bed, and breakfast every day!", "はやく ねて、あさごはんは まいにち！"]),

  L(798, "riko", [
    T("Let's pretend I'm Granny Capy. I'm studying health words for the festival quiz. I started at nine o'clock, and now it's noon!", "わたしが カピーおばあちゃんって ことに しよう。おまつりの クイズの ために けんこうの ことばを べんきょう してるの。9じに はじめて、もう おひるよ！", [
      ["Wow! You've studied for three hours!", "わあ！ 3じかんも べんきょう してるよ！", "Yes, I have. But I want to learn every word!", "ええ、そうなの。でも ぜんぶの ことばを おぼえたいの！"],
      ["Noon? That's a long time!", "おひる？ ながいね！", "I know. But I want to learn every word!", "そうなの。でも ぜんぶの ことばを おぼえたいの！"],
    ]),
    T("But my eyes are so tired. What should I do?", "でも めが すごく つかれたわ。どう したら いい？", [
      ["Why don't you take a break?", "ひと やすみ したら？", "A break? But I'm not finished yet.", "ひと やすみ？ でも まだ おわって ないの。"],
      ["You should rest your eyes.", "めを やすめた ほうが いいよ。", "My eyes? But I'm not finished yet.", "め？ でも まだ おわって ないの。"],
    ]),
    T("Can you give me another idea?", "ほかの アイデアも くれる？", [
      ["Sure! Why don't we go for a walk?", "いいよ！ いっしょに さんぽに いかない？", "A walk? That sounds nice.", "さんぽ？ いいわね。"],
      ["Sure! Let's go and see Toto in the square.", "いいよ！ ひろばの トトに あいに いこう。", "Toto? He always makes me smile.", "トト？ いつも わらわせて くれるのよね。"],
    ]),
    T("OK! Let's have some herbal tea after that, too!", "いいわ！ その あとで ハーブティーも のみましょう！", [
      ["That's a good idea.", "それは いい かんがえ だね。", "Then let's go!", "じゃあ、いきましょう！"],
      ["Yes! Your herbal tea is the best!", "うん！ おばあちゃんの ハーブティーは さいこう！", "Thank you, dear. Let's go!", "ありがとう。いきましょう！"],
    ]),
    T("The fresh air feels great! What do you want to do next?", "そとの くうきが きもちいいわ！ つぎは なにが したい？", [
      ["Let's walk to the foot bath!", "あしゆまで あるこう！", "Yes! Warm feet, happy heart.", "ええ！ あしが あたたまると こころも ぽかぽか。"],
      ["Let's look at the flowers!", "はなを みよう！", "They're so pretty this time of year.", "いまの きせつは とても きれいなのよ。"],
      ["Let's 〇〇!", "〇〇 しよう！", "Sounds fun!", "たのしそう！"],
    ]),
  ], ["Fresh air is good for your brain. Thank you, dear!", "そとの くうきは のうにも いいのね。ありがとう！"]),

  L(799, "kiko", [
    T("Let's pretend I'm Sleepy Squirrel. I sent a letter to the Ask Birimo! column. Can you say it to Birimo for me?", "わたしが ねむい リスさんって ことに しよう。「ビリモに きいて！」コーナーに てがみを おくったの。かわりに ビリモに いって くれる？", [
      ["Sure! Dear Birimo, I can't sleep well. What should I do?", "いいよ！ ビリモへ、よく ねむれません。どう したら いいですか？", "Yes, that's my letter. I really need help!", "そう、それが わたしの てがみ。ほんとうに こまってるの！"],
      ["OK! Dear Birimo, I can't sleep well. What should I do? From Sleepy Squirrel.", "うん！ ビリモへ、よく ねむれません。どう したら いいですか？ ねむい リスより。", "Thank you for saying it. I really need help!", "いって くれて ありがとう。ほんとうに こまってるの！"],
    ]),
    T("Every night, I play games in bed. Then I can't sleep. What should I do?", "まいばん、ベッドで ゲームを するの。そう すると ねむれないの。どう したら いい？", [
      ["Don't look at screens before bed.", "ねる まえに がめんを みないで。", "No screens? OK, I'll try.", "がめんは なし？ わかった、やって みる。"],
      ["Don't play games in bed!", "ベッドで ゲームを しないで！", "No games in bed? OK, I'll try.", "ベッドで ゲームは なし？ わかった、やって みる。"],
    ]),
    T("But what can I do before bed?", "でも、ねる まえに なにを したら いいの？", [
      ["You should read a book before bed.", "ねる まえに ほんを よむと いいよ。", "A book! That sounds calm and quiet.", "ほん！ おちついて しずかで いいね。"],
      ["You should drink some warm milk.", "あたたかい ミルクを のむと いいよ。", "Warm milk! That sounds cozy.", "あたたかい ミルク！ ほっと しそう。"],
      ["You should 〇〇.", "〇〇 すると いいよ。", "I'll try that tonight!", "こんばん やって みる！"],
    ]),
    T("Thank you! What time should I go to bed?", "ありがとう！ なんじに ねたら いい？", [
      ["At nine o'clock!", "9じ！", "Nine o'clock. I'll remember that!", "9じね。おぼえて おくね！"],
      ["You should go to bed at eight thirty.", "8じはんに ねると いいよ。", "Eight thirty. That's early, but OK!", "8じはん。はやいけど、わかった！"],
    ]),
    T("Birimo says a big snack in bed is a good idea. Is that good advice?", "ビリモは ベッドで おやつを たくさん たべると いいって いうの。それって いい アドバイス？", [
      ["No! Don't eat snacks in bed.", "ううん！ ベッドで おやつを たべないで。", "Ha ha! I thought so.", "あはは！ そう おもった。"],
      ["No, but a little warm milk is OK.", "ううん、でも あたたかい ミルクを すこし なら いいよ。", "OK! Just a little milk.", "わかった！ ミルクを すこし だけね。"],
    ]),
  ], ["Thank you! Tonight, I'll sleep well.", "ありがとう！ こんやは ぐっすり ねむれそう。"]),

  L(800, "birimo", [
    T("Let's pretend I'm Toto. Welcome to the Advice Show! I always feel sleepy in class. What should I do?", "ぼくが トトって ことに しよう。アドバイス ショーへ ようこそ！ ぼく、じゅぎょう ちゅうに いつも ねむく なるんだ。どう したら いい？", [
      ["I think you should go to bed early because sleep is important.", "ねむる ことは だいじ だから、はやく ねた ほうが いいと おもう。", "Go to bed early. OK!", "はやく ねる。わかった！"],
      ["I think you should eat breakfast because it gives you energy.", "げんきが でるから、あさごはんを たべた ほうが いいと おもう。", "Breakfast for energy. OK!", "げんきの ために あさごはん。わかった！"],
    ]),
    T("Now it's your turn. Tell me your problem, and ask me for advice!", "こんどは きみの ばん。きみの なやみを はなして、アドバイスを もとめて！", [
      ["I have a headache. What should I do?", "あたまが いたいの。どう したら いい？", "I think you should rest and drink some water.", "やすんで、みずを のんだ ほうが いいと おもうよ。"],
      ["I'm nervous about tests. What should I do?", "テストが しんぱいなの。どう したら いい？", "I think you should take deep breaths.", "しんこきゅう すると いいと おもうよ。"],
    ]),
    T("Was my advice good?", "ぼくの アドバイス、よかった？", [
      ["Yes! That's good advice. Thank you!", "うん！ いい アドバイス だね。ありがとう！", "You're welcome!", "どう いたしまして！"],
      ["Yes! I'll try it tonight.", "うん！ こんや やって みる。", "Great! Tell me how it goes.", "よかった！ どう だったか おしえてね。"],
    ]),
    T("Here's a new problem! My friend and I had a fight. What should I do?", "あたらしい なやみ だよ！ ともだちと けんか しちゃった。どう したら いい？", [
      ["I think you should say sorry because friends are important.", "ともだちは だいじ だから、ごめんねって いった ほうが いいと おもう。", "Say sorry. You're right.", "ごめんねって いう。そうだね。"],
      ["I think you should talk to your friend.", "ともだちと はなした ほうが いいと おもう。", "Talk to my friend. I'll try.", "ともだちと はなす。やって みる。"],
    ]),
    T("One more problem! I always forget my homework. What should I do?", "もう 1つ なやみ！ いつも しゅくだいを わすれちゃうんだ。どう したら いい？", [
      ["I think you should check your bag every night.", "まいばん かばんを たしかめた ほうが いいと おもう。", "Every night. Got it!", "まいばんね。わかった！"],
      ["I think you should write a note because it helps you remember.", "おぼえやすく なるから、メモを かいた ほうが いいと おもう。", "A note! Good idea.", "メモ！ いい かんがえ。"],
    ]),
    T("Thank you for all your advice! Do you want to ask for one more piece of advice?", "たくさん アドバイスを ありがとう！ もう 1つ アドバイスを もとめたい？", [
      ["Yes! I can't sleep well. What should I do?", "うん！ よく ねむれないの。どう したら いい？", "I think you should read a book before bed.", "ねる まえに ほんを よむと いいと おもうよ。"],
      ["No, thank you. That was fun!", "ううん、だいじょうぶ。たのしかった！", "It was! You gave great advice.", "うん！ すてきな アドバイスを くれたね。"],
    ]),
  ], ["That's the end of the Advice Show. Thank you, everyone!", "これで アドバイス ショーは おしまい。みんな、ありがとう！"]),

  L(801, "haru", [
    T("Let's pretend I'm Granny Capy. Oh, dear, you look worried. Are you OK?", "ぼくが カピーおばあちゃんって ことに しよう。あら、しんぱいそうな かおね。だいじょうぶ？", [
      ["I'm worried about the festival speech.", "おまつりの スピーチが しんぱいなの。", "Oh, I see. The festival is next week.", "そうなのね。おまつりは らいしゅうだものね。"],
      ["Not really. I'm worried about my speech next week.", "あんまり。らいしゅうの スピーチが しんぱいなの。", "Oh, I see. Speeches can be scary.", "そうなのね。スピーチは どきどき するわよね。"],
    ]),
    T("What do you do when you're worried?", "しんぱいな とき、あなたは どう するの？", [
      ["When I'm worried, I talk to my mom.", "しんぱいな ときは、おかあさんに はなすよ。", "That's a good idea. Talking helps.", "いい かんがえね。はなすと らくに なるわ。"],
      ["When I'm worried, I take a walk.", "しんぱいな ときは、さんぽを するよ。", "A walk! That helps a lot.", "さんぽ！ それは とても いいわね。"],
      ["When I'm worried, I 〇〇.", "しんぱいな ときは、〇〇 するよ。", "I see. That's a good way.", "なるほど。いい ほうほうね。"],
    ]),
    T("Now ask me the same question!", "こんどは わたしに おなじ ことを きいて！", [
      ["What do you do when you're worried?", "しんぱいな とき、どう するの？", "When I'm worried, I drink warm tea by the fire.", "しんぱいな ときは、だんろの そばで あたたかい おちゃを のむの。"],
      ["Do you get worried, too?", "おばあちゃんも しんぱいに なる？", "Yes, sometimes! Then I drink warm tea by the fire.", "ええ、ときどきね！ そう いう ときは だんろの そばで あたたかい おちゃを のむの。"],
    ]),
    T("Remember, you're not alone here. Who can you talk to at the inn?", "わすれないで、ここでは ひとりじゃ ないのよ。やどで だれに はなせる？", [
      ["I can talk to you and my friends!", "おばあちゃんと ともだちに はなせる！", "Yes! We're always here for you.", "そうよ！ いつでも そばに いるわ。"],
      ["I can talk to our teacher.", "せんせいに はなせる。", "Yes! She's a good listener.", "そうね！ せんせいは よく きいて くれるわ。"],
    ]),
    T("And how can we help you with your speech?", "それで、スピーチの こと、どう やって てつだったら いい？", [
      ["Can you listen to my speech tomorrow?", "あした わたしの スピーチを きいて くれる？", "Of course! I'll bring some tea.", "もちろん！ おちゃを もって いくわ。"],
      ["Let's practice the speech together!", "いっしょに スピーチの れんしゅうを しよう！", "Yes, let's! Practice makes it easier.", "ええ、そうしましょう！ れんしゅうすると らくに なるわ。"],
    ]),
  ], ["Talking helps. You'll do great at the festival!", "はなすと らくに なるわね。おまつりでは きっと うまく いくわ！"]),

  L(802, "riko", [
    T("Let's pretend I'm your teacher. Your heart is beating fast. Are you nervous?", "わたしが あなたの せんせいって ことに しよう。むねが どきどき してるね。きんちょう してる？", [
      ["Yes. I'm nervous about my speech.", "うん。スピーチで きんちょう してる。", "That's OK. Everyone gets nervous.", "だいじょうぶ。だれでも きんちょう するよ。"],
      ["Yes, a little. My hands are shaking.", "うん、すこし。てが ふるえてる。", "That's OK. Let's calm down together.", "だいじょうぶ。いっしょに おちつこうね。"],
    ]),
    T("Take a deep breath. Count to five. Ready?", "ふかく いきを すって。5まで かぞえてね。いい？", [
      ["OK! One, two, three, four, five.", "うん！ 1、2、3、4、5。", "Very good!", "とても いいね！"],
      ["Yes. Can we count together?", "うん。いっしょに かぞえて くれる？", "Sure! One, two, three, four, five.", "いいよ！ 1、2、3、4、5。"],
    ]),
    T("Now breathe out slowly, like a warm wind. Better?", "こんどは ゆっくり いきを はいて。あたたかい かぜ みたいに。らくに なった？", [
      ["I feel calm now. Thank you.", "いま おちついた きもち。ありがとう。", "I'm so glad.", "よかった。"],
      ["Yes, much better. My heart is slow now.", "うん、ずっと らく。どきどきが おさまった。", "Wonderful!", "すばらしい！"],
    ]),
    T("Now let's switch! You're the teacher, and I'm nervous. Help me, please!", "こんどは こうたい しよう！ あなたが せんせいで、わたしが きんちょう してる ほう。たすけて！", [
      ["Take a deep breath. Count to five.", "ふかく いきを すって。5まで かぞえてね。", "OK. One, two, three, four, five.", "うん。1、2、3、4、5。"],
      ["Don't worry. Let's breathe together.", "しんぱい しないで。いっしょに いきを しよう。", "OK. I'll try.", "うん。やって みる。"],
    ]),
    T("What do I do next?", "つぎは どう するの？", [
      ["Breathe in through your nose.", "はなから いきを すって。", "In through my nose. Like this?", "はなから すう。こんな かんじ？"],
      ["Close your eyes and breathe in slowly.", "めを とじて、ゆっくり いきを すって。", "Eyes closed. Like this?", "めを とじて。こんな かんじ？"],
    ]),
    T("I did it! And then?", "できた！ それから？", [
      ["Breathe out slowly.", "ゆっくり いきを はいて。", "That feels nice. I feel calm now, too.", "きもちいい。わたしも いま おちついた きもち。"],
      ["Now let the air out slowly, like a warm wind.", "こんどは あたたかい かぜ みたいに、ゆっくり いきを だして。", "Like a warm wind. My heart is calm now.", "あたたかい かぜ みたいに。むねが おちついたよ。"],
    ]),
  ], ["Thank you, teacher! Deep breaths really work.", "ありがとう、せんせい！ しんこきゅうって ほんとうに きくね。"]),

  L(803, "kiko", [
    T("Look over there, in the square. How does Toto look?", "あそこの ひろばを みて。トトは どんな ようす？", [
      ["Toto looks sad.", "トトは かなしそう。", "Yes. He's sitting all alone.", "うん。ひとりぼっちで すわってる。"],
      ["He looks sad. He's sitting alone.", "かなしそう。ひとりで すわってる。", "Yes. He isn't smiling today.", "うん。きょうは わらって ないね。"],
    ]),
    T("Do you know why?", "どうしてか しってる？", [
      ["Yes. His friend moved away.", "うん。ともだちが ひっこして いったの。", "Oh, that's sad. Let's go and talk to him.", "それは かなしいね。はなしに いこう。"],
      ["I'm not sure. Let's ask him.", "わからない。きいて みよう。", "OK. Let's go and talk to him.", "うん。はなしに いこう。"],
    ]),
    T("Let's pretend I'm Toto now. My best friend Mimi moved away. I miss her so much!", "わたしが トトって ことに しよう。しんゆうの ミミが ひっこして いっちゃったの。すごく さびしい！", [
      ["It's OK to feel sad sometimes.", "ときどき かなしく なっても いいんだよ。", "Thank you. That helps a little.", "ありがとう。すこし らくに なった。"],
      ["I'm sorry. That's really sad.", "それは つらいね。ほんとうに かなしいね。", "Thank you for listening.", "きいて くれて ありがとう。"],
    ]),
    T("But what can I do?", "でも、どう したら いいの？", [
      ["You can write her a letter.", "てがみを かけるよ。", "A letter? Good idea!", "てがみ？ いい かんがえ！"],
      ["You can call her on the phone.", "でんわ できるよ。", "A phone call? Good idea!", "でんわ？ いい かんがえ！"],
      ["You can 〇〇.", "〇〇 できるよ。", "Oh, I didn't think of that!", "わあ、それは おもいつかなかった！"],
    ]),
    T("I'll do that! Will you help me?", "そう する！ てつだって くれる？", [
      ["Sure! I can help you.", "いいよ！ てつだうよ。", "Thank you! You're a good friend.", "ありがとう！ きみは いい ともだちだね。"],
      ["Of course! Let's do it together.", "もちろん！ いっしょに やろう。", "Yay! Thank you so much.", "やった！ ほんとうに ありがとう。"],
    ]),
  ], ["I feel a little better now. Let's start!", "すこし げんきに なったよ。さっそく はじめよう！"]),

  L(804, "birimo", [
    T("Let's pretend I'm Toto. I'm practicing my speech. Oh no! I forgot the next line. I can't do it!", "ぼくが トトって ことに しよう。スピーチの れんしゅうを してるんだ。あっ！ つぎの ことばを わすれちゃった。もう むり！", [
      ["Don't give up. You can do it!", "あきらめないで。きみなら できるよ！", "OK. I'll try again.", "わかった。もう いちど やって みる。"],
      ["It's OK. Take a deep breath.", "だいじょうぶ。しんこきゅう して。", "OK. In and out. I'll try again.", "うん。すって、はいて。もう いちど やって みる。"],
    ]),
    T("I said the whole speech! There! I did it!", "スピーチを ぜんぶ いえた！ ほら！ できた！", [
      ["You did your best. I'm proud of you.", "せいいっぱい やったね。きみを ほこりに おもうよ。", "Really? Thank you!", "ほんとう？ ありがとう！"],
      ["Wow! That was great!", "わあ！ すごかったよ！", "Really? Thank you!", "ほんとう？ ありがとう！"],
    ]),
    T("But I was so nervous. Was it OK?", "でも すごく きんちょう したんだ。だいじょうぶ だった？", [
      ["Yes! You spoke loud and clear.", "うん！ おおきな こえで はっきり いえてたよ。", "Loud and clear! Yay!", "おおきな こえで はっきり！ やった！"],
      ["Yes, it was great! Everyone gets nervous.", "うん、すごく よかった！ だれでも きんちょう するよ。", "That makes me feel better.", "それを きいて ほっと したよ。"],
    ]),
    T("You're so kind. You always say nice things to me!", "きみは ほんとうに やさしいね。いつも すてきな ことを いって くれる！", [
      ["Thank you. That makes me happy.", "ありがとう。うれしいな。", "I mean it!", "ほんとうだよ！"],
      ["Thanks! You're my good friend.", "ありがとう！ きみは わたしの なかよしだよ。", "You're my good friend, too!", "きみも ぼくの なかよしだよ！"],
    ]),
    T("Let's write kind words on cards for the wall! What will you write?", "かべに はる カードに やさしい ことばを かこう！ なんて かく？", [
      ["Don't give up. You can do it!", "あきらめないで。きみなら できる！", "Great words! Everyone needs those.", "すてきな ことば！ みんなに ひつよう だね。"],
      ["You did your best!", "せいいっぱい やったね！", "Those words are so warm.", "その ことば、すごく あたたかいね。"],
      ["I'll write 〇〇.", "〇〇 って かくよ。", "Nice! Let's put it on the wall.", "いいね！ かべに はろう。"],
    ]),
  ], ["Kind words make everyone strong!", "やさしい ことばは みんなを つよく するね！"]),

  L(805, "haru", [
    T("Let's pretend I'm Toto. The festival is coming. Let's share our calm-down plans! What do you do when you're angry?", "ぼくが トトって ことに しよう。もうすぐ おまつり。おちつく プランを はなそう！ おこった とき、きみは どう する？", [
      ["When I'm angry, I count to ten.", "おこった ときは、10まで かぞえるよ。", "Counting to ten! Smart.", "10まで かぞえる！ かしこいね。"],
      ["When I'm angry, I go to my room.", "おこった ときは、じぶんの へやに いくよ。", "Some quiet time! Good idea.", "しずかな じかん！ いい かんがえ。"],
      ["When I'm angry, I 〇〇.", "おこった ときは、〇〇 するよ。", "I see. That's a good plan.", "なるほど。いい プランだね。"],
    ]),
    T("And what do you do when you're sad?", "じゃあ、かなしい ときは どう する？", [
      ["When I'm sad, I hug my teddy bear.", "かなしい ときは、くまの ぬいぐるみを ぎゅっと するよ。", "A teddy bear hug! So sweet.", "くまの ぬいぐるみを ぎゅっ！ かわいいね。"],
      ["When I'm sad, I listen to music.", "かなしい ときは、おんがくを きくよ。", "Music can help a lot.", "おんがくって すごく たすけに なるよね。"],
      ["When I'm sad, I 〇〇.", "かなしい ときは、〇〇 するよ。", "That sounds like a nice way.", "それは いい ほうほう だね。"],
    ]),
    T("What about when you're nervous?", "きんちょう した ときは？", [
      ["When I'm nervous, I take deep breaths.", "きんちょう した ときは、しんこきゅう するよ。", "Deep breaths really work!", "しんこきゅうって ほんとうに きくよね！"],
      ["When I'm nervous, I drink some water.", "きんちょう した ときは、みずを のむよ。", "Water helps you relax!", "みずを のむと おちつくよね！"],
    ]),
    T("Great plans! Now ask me about my plan!", "いい プラン！ こんどは ぼくの プランを きいて！", [
      ["What do you do when you're angry?", "おこった とき、どう するの？", "When I'm angry, I run around the square!", "おこった ときは、ひろばを はしりまわるよ！"],
      ["What do you do when you're nervous?", "きんちょう した とき、どう するの？", "When I'm nervous, I sing a song.", "きんちょう した ときは、うたを うたうよ。"],
    ]),
    T("Which plan works best for you?", "きみには どの プランが いちばん きく？", [
      ["Taking deep breaths works best.", "しんこきゅうが いちばん きく。", "Me too! It's easy, too.", "ぼくも！ かんたん だしね。"],
      ["Counting to ten works best for me.", "わたしには 10まで かぞえるのが いちばん きく。", "Nice! You can do it anywhere.", "いいね！ どこでも できるね。"],
    ]),
    T("Let's share our plans at the festival! What will you tell everyone?", "おまつりで プランを はっぴょう しよう！ みんなに なんて いう？", [
      ["When I'm nervous, I take deep breaths. It really works!", "きんちょう した ときは、しんこきゅう します。ほんとうに ききます！", "Everyone will want to try it!", "みんな やって みたく なるよ！"],
      ["Everyone can make a calm-down plan!", "だれでも おちつく プランが つくれるよ！", "Yes! Great message.", "うん！ すてきな メッセージ。"],
    ]),
  ], ["Let's stay calm and have fun at the festival!", "おちついて、おまつりを たのしもう！"]),

  L(806, "riko", [
    T("Let's pretend I'm Granny Capy. Let's make a healthy plan for next week. What are you going to do on Monday?", "わたしが カピーおばあちゃんって ことに しよう。らいしゅうの けんこうな プランを つくりましょう。げつようびは なにを する？", [
      ["On Monday, I'm going to walk to school.", "げつようびは、がっこうまで あるいて いくよ。", "Walking! Good for your legs.", "あるくのね！ あしに いいわ。"],
      ["On Monday, I'm going to go to bed early.", "げつようびは、はやく ねるよ。", "Early to bed! Very good.", "はやね！ とても いいわ。"],
    ]),
    T("Good! What about Wednesday?", "いいわね！ すいようびは？", [
      ["On Wednesday, I'm going to eat more vegetables.", "すいようびは、やさいを もっと たべるよ。", "Vegetables! I'm proud of you.", "やさい！ えらいわ。"],
      ["On Wednesday, I'm going to jump rope.", "すいようびは、なわとびを するよ。", "Jump rope! That's fun exercise.", "なわとび！ たのしい うんどうね。"],
    ]),
    T("And on Saturday?", "それから どようびは？", [
      ["On Saturday, I'm going to play outside.", "どようびは、そとで あそぶよ。", "Fresh air and sunshine!", "そとの くうきと おひさま！"],
      ["On Saturday, I'm going to go swimming.", "どようびは、およぎに いくよ。", "Swimming! Your whole body will be strong.", "すいえい！ からだ ぜんぶが つよく なるわ。"],
    ]),
    T("What a healthy week! Now ask me about my plan!", "なんて けんこうな 1しゅうかん！ こんどは わたしの プランを きいて！", [
      ["What are you going to do on Sunday?", "にちようびは なにを するの？", "On Sunday, I'm going to cook vegetable soup. A big pot!", "にちようびは、やさいスープを つくるの。おおきな おなべで！"],
      ["What are you going to do next week?", "らいしゅうは なにを するの？", "I'm going to cook a big pot of vegetable soup on Sunday!", "にちようびに おおきな おなべで やさいスープを つくるの！"],
    ]),
    T("Do you want some of my soup?", "わたしの スープ、すこし ほしい？", [
      ["Yes, please! I'll bring a big bowl!", "うん、ほしい！ おおきな おわんを もって いくね！", "Ha ha! A big bowl for a healthy tummy!", "あはは！ けんこうな おなかに おおきな おわんね！"],
      ["Yes! I love vegetable soup.", "うん！ やさいスープ だいすき。", "Then I'll make a bowl for you.", "じゃあ あなたの ぶんも つくるわね。"],
    ]),
  ], ["Wonderful! A healthy week starts with a good plan.", "すばらしい！ けんこうな 1しゅうかんは いい プランから はじまるのよ。"]),

  L(807, "kiko", [
    T("Let's pretend I'm Dr. Fern. Welcome to the health quiz! Question one. How many hours should children sleep?", "わたしが ファーンせんせいって ことに しよう。けんこう クイズへ ようこそ！ だい1もん。こどもは なんじかん ねると いい？", [
      ["Nine to twelve hours.", "9じかんから 12じかん。", "Correct! Well done.", "せいかい！ よく できました。"],
      ["About six hours.", "だいたい 6じかん。", "Not quite. Kids need nine to twelve hours!", "ざんねん。こどもは 9じかんから 12じかん ひつようなの！"],
    ]),
    T("Question two. Washing your hands helps stop germs. Is it true or false?", "だい2もん。てを あらうと ばいきんを ふせげる。ほんとう かな、うそ かな？", [
      ["It's true!", "ほんとう！", "Correct! Soap and water stop germs.", "せいかい！ せっけんと みずで ばいきんを ふせげるの。"],
      ["It's false.", "うそ。", "Sorry, it's true! Soap and water stop germs.", "ざんねん、ほんとう なの！ せっけんと みずで ばいきんを ふせげるの。"],
    ]),
    T("Now you're the quiz master! Ask me a question about sleep.", "こんどは あなたが クイズの だしやくね！ ねむりに ついて しつもんして。", [
      ["How many hours should children sleep?", "こどもは なんじかん ねると いい？", "Nine to twelve hours! Easy!", "9じかんから 12じかん！ かんたん！"],
      ["What time should children go to bed?", "こどもは なんじに ねると いい？", "Around eight or nine o'clock!", "8じか 9じ くらい！"],
    ]),
    T("Next, ask me a true or false question!", "つぎは、ほんとうか うそかの クイズを だして！", [
      ["Carrots are vegetables. Is it true or false?", "にんじんは やさい。ほんとう かな、うそ かな？", "It's true! Easy!", "ほんとう！ かんたん！"],
      ["Cake is a vegetable. Is it true or false?", "ケーキは やさい。ほんとう かな、うそ かな？", "Ha ha! It's false!", "あはは！ うそ！"],
    ]),
    T("That was fun! Which question was your favorite?", "たのしかった！ どの もんだいが いちばん すき だった？", [
      ["My favorite was the sleep question.", "ねむりの もんだいが いちばん すき だった。", "Sleep is important!", "ねむりは だいじ だもんね！"],
      ["The germs question! It was a good one.", "ばいきんの もんだい！ いい もんだい だった。", "Germs are tiny, but important!", "ばいきんは ちいさいけど、だいじな ことだね！"],
    ]),
  ], ["Great quiz! Let's do it again at the festival.", "いい クイズ だったね！ おまつりでも やろう。"]),

  L(808, "birimo", [
    T("Let's pretend I'm a pen pal far away, and you're helping Kiko write to me. I feel sleepy every morning. What's the first line?", "ぼくが とおくに すむ ペンパルで、きみは キコの てがみを てつだうって ことに しよう。まいあさ ねむいんだ。さいしょの ぎょうは なんて かく？", [
      ["Dear friend, you should try a morning walk.", "ともだちへ、あさの さんぽを して みると いいよ。", "A morning walk? Sounds nice!", "あさの さんぽ？ よさそう！"],
      ["Dear friend, you should go to bed early.", "ともだちへ、はやく ねると いいよ。", "Early to bed? OK!", "はやく ねる？ わかった！"],
    ]),
    T("Why is that good for me?", "どうして それが ぼくに いいの？", [
      ["It's good for your body and your mind.", "からだにも こころにも いいから。", "My body and my mind! Both!", "からだも こころも！ りょうほう！"],
      ["Because you'll feel fresh and awake!", "すっきり めが さめるから！", "Fresh and awake! I want that.", "すっきり めが さめる！ そう なりたい。"],
    ]),
    T("Thank you! What else should I do?", "ありがとう！ ほかに なにを したら いい？", [
      ["Eat a big breakfast, like salmon and rice!", "さけと ごはん みたいな しっかりした あさごはんを たべて！", "Salmon and rice! Yum!", "さけと ごはん！ おいしそう！"],
      ["Don't look at screens before bed.", "ねる まえに がめんを みないで。", "No screens at night. Got it!", "よるは がめんなし。わかった！"],
      ["You should 〇〇.", "〇〇 すると いいよ。", "OK! I'll try that.", "わかった！ やって みるね。"],
    ]),
    T("Great ideas! How should Kiko end the letter?", "いい アイデア！ キコは てがみの さいごを どう しめくくったら いい？", [
      ["Let's write \"Your friend, Kiko\" at the end.", "さいごに「あなたの ともだち、キコより」って かこう。", "Perfect! A warm ending.", "かんぺき！ あたたかい おわりかた。"],
      ["Write \"Take care!\" and then her name.", "「げんきでね！」って かいて、それから なまえを かいて。", "Nice! Short and kind.", "いいね！ みじかくて やさしい。"],
    ]),
    T("The letter is ready to send! Will you write to me, too?", "てがみを おくる じゅんびが できた！ きみも ぼくに かいて くれる？", [
      ["Sure! I'll write to you soon.", "いいよ！ すぐ かくね。", "Yay! I'll wait for your letter.", "やった！ てがみを まってるね。"],
      ["Of course! I'll tell you about my mornings.", "もちろん！ わたしの あさの ことを かくね。", "I can't wait to read it!", "よむのが たのしみ！"],
    ]),
  ], ["Thank you! Tomorrow, I'll try your advice.", "ありがとう！ あした、きみの アドバイスを やって みるね。"]),

  L(809, "haru", [
    T("Let's pretend I'm Granny Capy. Your trip is almost over, dear. How was your stay?", "ぼくが カピーおばあちゃんって ことに しよう。たびも もうすぐ おわりね。ここでの くらしは どう だった？", [
      ["We've been here for two weeks, and I feel great!", "ここに 2しゅうかん いて、すごく げんきに なったよ！", "I'm so happy to hear that!", "それを きいて とても うれしいわ！"],
      ["It was wonderful! I love this village.", "すばらしかった！ この さとが だいすき。", "Thank you, dear!", "ありがとう！"],
    ]),
    T("We climbed so many stairs today. How do you feel?", "きょうは かいだんを たくさん のぼったわね。きぶんは どう？", [
      ["I'm a little tired.", "ちょっと つかれた。", "Me too. My old legs!", "わたしも。としを とった あしには こたえるわ！"],
      ["I'm fine! But my legs are tired.", "げんき！ でも あしが つかれた。", "Mine, too. My old legs!", "わたしもよ。としを とった あしには こたえるわ！"],
    ]),
    T("Ouch! Oh, dear!", "いたた！ あらまあ！", [
      ["What's wrong?", "どう したの？", "My knees hurt a little. I'm a little tired, too.", "ひざが すこし いたいの。それに すこし つかれたわ。"],
      ["Are you OK, Granny Capy?", "だいじょうぶ、カピーおばあちゃん？", "Not really. My knees hurt a little.", "あんまり。ひざが すこし いたいの。"],
    ]),
    T("What should I do?", "どう したら いいかしら？", [
      ["I'm a little tired. You should rest. Let's both sit down.", "わたし、ちょっと つかれた。おばあちゃんは やすんだ ほうが いいよ。ふたりで すわろう。", "Yes, let's rest together.", "そうね、いっしょに やすみましょう。"],
      ["Let's sit down here by the spring.", "いずみの そばに すわろう。", "Good idea. Thank you.", "いい かんがえ。ありがとう。"],
    ]),
    T("This is nice. Oh! Look up at the sky!", "ここは いいわね。あら！ そらを みて！", [
      ["Look! There's a rainbow over the Heart Spring!", "みて！ ハートの いずみの うえに にじが かかってる！", "How beautiful!", "なんて きれいなの！"],
      ["Wow! It's a big rainbow!", "わあ！ おおきな にじ！", "How beautiful!", "なんて きれいなの！"],
    ]),
    T("People say a rainbow is a bridge to faraway friends. Where do you think it goes?", "にじは とおくの ともだちへの はしだって いわれて いるの。どこへ つづいて いると おもう？", [
      ["I think it goes over the mountains.", "やまの むこうへ つづいて いると おもう。", "Maybe! Over the mountains and far away.", "そうかも！ やまを こえて、ずっと とおくへ。"],
      ["Maybe it goes to the Rainbow Bridge over there!", "あそこの にじの かけはしまで つづいて いるのかも！", "What a fun idea!", "たのしい かんがえね！"],
    ]),
  ], ["What a wonderful goodbye present! Come back again, dear.", "なんて すてきな おわかれの プレゼント！ また きてね。"]),

  L(810, "riko", [
    T("Let's pretend I'm Granny Capy. Welcome to the Health Festival! What's our festival motto?", "わたしが カピーおばあちゃんって ことに しよう。けんこう まつりへ ようこそ！ おまつりの あいことばは なに？", [
      ["Healthy body, happy mind!", "げんきな からだ、えがおの こころ！", "That's right!", "そのとおり！"],
      ["Our motto is Healthy body, happy mind!", "あいことばは「げんきな からだ、えがおの こころ！」だよ！", "Yes! That's it!", "そう！ それよ！"],
    ]),
    T("What did you learn in my village?", "わたしの さとで なにを まなんだ？", [
      ["I learned to take deep breaths.", "しんこきゅうの しかたを まなんだよ。", "Deep breaths help a lot.", "しんこきゅうは とても やくに たつわね。"],
      ["I learned to eat breakfast every day.", "まいにち あさごはんを たべる ことを まなんだよ。", "Breakfast gives you energy!", "あさごはんで げんきが でるわね！"],
      ["I learned 〇〇.", "〇〇 を まなんだよ。", "Wonderful!", "すばらしいわ！"],
    ]),
    T("Which part of the festival is the most fun for you?", "おまつりで いちばん たのしいのは どこ？", [
      ["I like the health quiz best!", "けんこう クイズが いちばん すき！", "The quiz is fun!", "クイズは たのしいわね！"],
      ["I like the healthy snacks!", "けんこうな おやつが すき！", "Fruit is so good!", "くだものは おいしいわね！"],
      ["I like 〇〇 best.", "〇〇 が いちばん すき。", "Oh, how nice!", "まあ、いいわね！"],
    ]),
    T("Your trip here is almost over. Is there anything you want to say to me?", "ここでの たびも もうすぐ おわりね。わたしに なにか いいたい ことは ある？", [
      ["Thank you for everything, Granny Capy!", "いろいろ ありがとう、カピーおばあちゃん！", "Oh, you're welcome, dear!", "まあ、どう いたしまして！"],
      ["Thank you for the warm tea and cookies!", "あたたかい おちゃと クッキーを ありがとう！", "Oh, you're welcome, dear!", "まあ、どう いたしまして！"],
    ]),
    T("The rainbow is back! It goes over the mountains. Look!", "にじが また でたわ！ やまの むこうへ つづいて いる。みて！", [
      ["Let's follow the rainbow!", "にじを おいかけよう！", "Yes! It's time for your next adventure.", "ええ！ つぎの ぼうけんの じかんね。"],
      ["Wow! It's so big and bright!", "わあ！ すごく おおきくて あかるい！", "It's a sign for your next adventure.", "つぎの ぼうけんの しるしよ。"],
    ]),
    T("Before you go, let's say our motto together one more time! Ready?", "でかける まえに、もう いちど いっしょに あいことばを いいましょう！ いい？", [
      ["Healthy body, happy mind!", "げんきな からだ、えがおの こころ！", "Healthy body, happy mind!", "げんきな からだ、えがおの こころ！"],
      ["Sure! One, two, three!", "いいよ！ いち、に、さん！", "Healthy body, happy mind!", "げんきな からだ、えがおの こころ！"],
    ]),
  ], ["Goodbye, dear! Follow the rainbow, and stay healthy!", "さようなら！ にじを おいかけて、げんきでね！"]),
];
