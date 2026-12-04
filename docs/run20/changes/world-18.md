# ワールド18（L511〜540）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした（ワールド17 と おなじ きじゅん）。
台本の 元: `scripts/roleplay/world-18.ts` → `npm run roleplay:merge -- 18`。
ターン数: 5ターン 23・6ターン 7（L515・L520・L525・L530・L535・L539・L540）。小3。
チェック: `npx tsx scripts/roleplay-sim.ts 18` → レビューの まえ 問題 0、なおしの あとも 0。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 513 | turn4 反応1 日本語 | 「そこが みえない」→「みずの そこが みえない」 | A(客観) | かな だけだと「そこ＝あそこ」と よめる |
| 515 | turn5 相手・候補1 | "Which animal is the tallest, a giraffe or an elephant?" → "Which is taller, a giraffe or an elephant?"、"The giraffe is the tallest!" → "The giraffe! It's the tallest animal!" | A,B,C | 2つを くらべるのに the tallest |
| 515 | turn6 候補1 | "I like the cheetah card the best!" → "I like your ostrich card the best!" | A,B | だれも チーターの カードを つくって いない |
| 516 | turn3 相手・候補 日本語 | "There's one flower I really love." → "Look at the yellow flower and the pink flower."、「どの はなが いちばん」→「どっちの はなが」 | A,B,C | more は 2つの ときの ことば。日本語が いちばん で ずれて いる |
| 520 | turn4 相手 | "Three friends chose soccer! Which…" → "So, which sport is the most popular?" | B(客観) | 反応「They all said soccer!」の くりかえし |
| 521 | turn3 相手 | "Was it as tall as a giraffe?" → "Was the dinosaur as tall as a giraffe?" | A(客観) | は の はなしの あとで it が は に なる |
| 522 | おわり | "Let's never give up, like the turtle!" → "Let's do our best, like the turtle!" | A,C | 「カメは あきらめない」は 1つの えらびかたでしか でない |
| 529 | turn4 相手 | "Why do you think?" → "Why do they like it, do you think?" | B,C | 文法・不自然 |
| 530 | turn3 反応2・turn5 相手・反応2 | "Me too! Playing with dogs…" → "Yes! …"、"Kiko likes both. … more relaxing." → "Kiko says dogs are more playful, but cats are quieter."、"Me too! Both are great!" → "Yes! Both are great!" | A,C／A,B／C(客観) | リコは ネコの ほうが すきと いった ばかり。L519 では キコも ネコ。relaxing は レベルが たかい |
| 533 | turn5 相手 | "Wow, you found three! Look, …" → "Look, …" | A,B | 反応の three と 2かい |
| 534 | turn4 反応2 日本語 | 「ほんと ふでばこと おやつ！」→「ほん、ふでばこ、それに おやつ！」 | C(客観) | 「ほんと」が「ほんとう」に よめる |
| 536 | turn1 反応2・turn2 候補2・turn4 反応2 日本語 | "Singing! Yes!" → "Singing! Yes! And a big echo, too!"、"Let's ask the animals to help!" → "Why don't we shout from the big rock?"、「うるさい」→「こえが すごく おおきい」 | A,B,C／A,B,C／A | うたの えらびかたの あとに「おおきな こだま」が とつぜん。turn4 で どうぶつを よぶのが あたらしい アイデアに なって いる。うるさい は わるい いみ |
| 537 | turn2 候補1 | "You're the best friend!" → "You're the best friend ever!" | A,B,C | 不自然な 英語（目標の 形は のこした） |
| 539 | turn3 反応2 日本語・turn5 候補 | 「いいよ！」→「そっか！」、"What is the most beautiful thing today?" → "What was …?"（候補2 も was） | B,C／A,B | いいよ は きょかの いみ。日本語は かこ |

なおさなかった もの（1人だけ・このみ）: L514 turn1 の ながさ、L520 turn1「Swimming! Me too!」、L521 turn1「Yes! … as big as a bus」（「Was it ～?」の あとは Yes/No で はじめる チェックが ある）、
L524「One is … One is …」、L533「picture A」の TTS、L537〜540 で おわかれが はやい（目標「We'll come back again.」の ため）。
