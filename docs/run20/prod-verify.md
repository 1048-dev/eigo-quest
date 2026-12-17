# run20 本番の 確認（scripts/run20-prod-verify.ts）

- 日時: 2026-12-17T05:59:34.384Z／スマホ 390×844／おためし／ANTHROPIC_API_KEY なし（台本の かいわ）
- けっか: **run20-prod-verify OK 10/10（43 秒）**

- ✅ 合い言葉 なしでは /welcome 401
- ✅ /api/health ok・DB つながる
- ✅ 合い言葉で 入る（cookie eq_site_gate）
- ✅ おためしで あそぶ → マップ
- ✅ レッスン1 ステップ 9/9
- ✅ クリア画面「Lesson 1 クリア！」
- ✅ レッスン1 の かいわ（ハル・子ども 3 ターン）の 筋が とおる
- ✅ レッスン900 の かいわ（Birimo・子ども 6 ターン・script）が さいごまで いく
- ✅ レッスン900 の かいわの 筋が とおる（こたえが あう・なまえ・とちゅうで さよならしない）
- ✅ 画面の エラー・5xx なし

## レッスン1 の かいわ（本番の 画面）

- 相手: ハル
- めあて: 🎯 ハルと、Hello! と あいさつして、I'm ～. で なまえを いおう（ニックネームでも OK）

| だれ | セリフ |
|---|---|
| ハル | Hello! I'm Haru. What's your name? |
| 子ども | Hello! I'm Ken.こんにちは！ Kenです。 |
| ハル | What a nice name! Nice to meet you! |
| 子ども | Nice to meet you, too! |
| ハル | Hooray! Let's be friends! Look! A little bird! Say hello! |
| 子ども | Hello, bird! |
| ハル | Tweet tweet! The bird says hello! You're a great friend. Bye for now! |

ターンごとの 候補:

- ターン1: 「Hello! I'm 〇〇.こんにちは！ 〇〇です。」 「Hi! I'm 〇〇.やあ！ 〇〇です。」
- ターン2: 「Nice to meet you, too!こちらこそ、はじめまして！」 「Nice to meet you, Haru!はじめまして、ハル！」
- ターン3: 「Hello, bird!こんにちは、とりさん！」 「Hi, bird!やあ、とりさん！」

## レッスン900 の かいわ（本番の /api/conversation・候補の 1つめを えらぶ 子）

- 相手: Birimo
- めあて: ビリモが ノバの やくを するよ。ノバに はくらんかいの かんそうを きかれたら The future is something that we create together. を つかって こたえよう。Why? と きかれたら りゆうも いおう

| だれ | セリフ |
|---|---|
| Birimo | Let's pretend I'm Nova. Beep! Welcome to the Invention Expo! Look, Mr. Shell has the Follow-Me Bag. How is it working? |
| 子ども | It's working perfectly! |
| Birimo | Hooray! Mr. Shell is smiling! Look at that lunch box! It sings! Which invention do you like best? |
| 子ども | I like the singing lunch box best! |
| Birimo | Yay! Beep, beep! Guess what? Today is our nine hundredth lesson together! |
| 子ども | Wow! Congratulations on 900 lessons! |
| Birimo | Thank you! Congratulations to you, too! Beep! What did you learn in the City of Tomorrow? |
| 子ども | The future is something that we create together. I learned that here. |
| Birimo | Beep! That's a big lesson! Why do you think so? |
| 子ども | Because we all worked together on the Follow-Me Bag. |
| Birimo | Yes! Everyone helped! Beep! Listen! Tick, tock, tick, tock! |
| 子ども | Look! The clock door is opening! |
| Birimo | Wow! I see a long, shiny hallway! Let's go in together! |

ターンごとの 候補:

- ターン1: 「It's working perfectly!」 「It's following him everywhere!」
- ターン2: 「I like the singing lunch box best!」 「I like all the inventions. They all help someone.」 「I like 〇〇 best.」
- ターン3: 「Wow! Congratulations on 900 lessons!」 「That's amazing! Let's clap for everyone!」
- ターン4: 「The future is something that we create together. I learned that here.」 「I learned that mistakes help us make things better.」 「I learned that 〇〇.」
- ターン5: 「Because we all worked together on the Follow-Me Bag.」 「Because our first test went wrong, but the second one worked.」 「Because 〇〇.」
- ターン6: 「Look! The clock door is opening!」 「The door is open! It's the Corridor of Time!」

