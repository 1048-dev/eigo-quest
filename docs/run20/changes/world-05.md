# ワールド5（L121〜150）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優）を それぞれ べつに おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい（なりたたない やりとり・訳の ずれ・TTS が へんに よむ）** だけを なおした。
台本の 元: `scripts/roleplay/world-05.ts` → `npm run roleplay:merge -- 5` で world-05.json に 入れる。
ターン数: 4ターン 30・3ターン 0（小1 の はんい 3〜4。QA の「みじかい」に あわせて ぜんぶ 4ターン）。

## チェック（roleplay-check）に あわせて なおした ところ（レビューの まえ）
| L | 場所 | before → after | 理由 |
|---|---|---|---|
| 125 | turn2 候補1 | "I'm 〇〇." → "Hello! I'm 〇〇." | 「Hi! I'm 〇〇.」と いっても 1ばんめの 候補に なって しまう（〇〇 の まえの ことばで きめる） |
| 136 | turn2 候補2 | "Ten! It's ten o'clock!" → "Wow! Ten o'clock!" | 「It's ten o'clock.」と いうと 2ばんめに なって しまう |
| 141・145 | turn3／turn2 相手 | "Now you ask me! You need a ruler." → "You need a ruler. Now you ask me!"（blue pencil も おなじ） | さいごの 文が しつもんでも よびかけでも ない |

## レビューで なおした ところ
| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 127 | turn2・turn3 相手 | "Run, run! Ha ha! Catch me!" → "Ha ha! This is fun! Are you tired?"（候補 "No, I'm not! This is fun!" / "Yes, I am. Whew!"）、turn3 "Whew! I'm tired. Let's play jump rope!" → "Now let's play jump rope!" | A,B(客観) | ドッジボールや 〇〇 を えらんだ 子にも「にげろ、つかまえて」に なり、やりとりが なりたたない |
| 128 | turn1 反応2・3、turn2 相手 | "Yes, let's! Let's build a tower!" / "Good idea!" → "Yes, let's! And cards, too!" / "Good idea! And cards, too!"、"Cards! I go first." → "Card time! I go first." | A,B(客観) | つみきを えらんだ のに いきなり カードに なる |
| 130 | turn3 反応2 | "Oh no! No tag today." → "Oh no! We can't play outside." | A,B(客観) | サッカーや 〇〇 を えらんだ 子には「おにごっこ なし」が あわない |
| 134 | turn2 反応1 | "Sorry. I have piano on Monday." → "… Sunday is good!" | A,B | ことわられた まま turn4 で「カレンダーに かこう」と なり、ひが きまって いない |
| 140 | turn2 相手 | "Three o'clock is snack time or bath time?" → "Is three o'clock snack time or bath time?" | A,B,C | ぎもん文の 語順が まちがい |
| 140 | turn1 反応2 | "Right! Fast answer!" → "Right! You're fast!" | A,B | Fast answer! が 不自然 |
| 145 | turn3 反応2 | "A magnet? Ha ha! Let's put the poster up!" → "A magnet? Ha ha! It can hold our poster!" | A,B | じしゃくの 話と ポスターが つながらない |
| 146 | turn1 反応2 | "Good morning! Nice start!" → "Good morning! Let's start the video!" | A,B | Nice start! が 子どもむけに わかりにくい |
| 139 | turn3 反応1 | "Shh! People are sleeping!" → "Quiet! …" | C(客観) | TTS が S-H-H と よむ おそれ（Grr・Brr と おなじ） |

## english:lint で なおした ところ
- L136・137・140 の「lunch time」7 か所 → 「lunchtime」（phrasebook error・house style）。L137 turn2 は 目標「It's ～ time.」に あたらなく なるが、ほかの 3ターンで つかって いる。
- L122 turn2 反応2「I'm great! Thank you!」→「I'm great, thank you!」（yearly との 書きかたの ゆれ warn）。

## なおさなかった もの（1人 だけの 指摘・スタイル）
- 「Sleep tight!」(L121・138)・「sleep in」(L132) が 慣用句で むずかしい(B)。アメリカの 子どもには ふつうの いいかたなので そのまま。
- L124 の「Now I'm in Spain!」が たびの 話に きこえる(A)。ワールド・レッスンの 移動では なく ごっこあそび なので そのまま。
- L142「What's your puppet?」が すこし くだけすぎ(A)、L137「Bubbles! Fun!」が みじかすぎ(C)。
- lets-overuse（info）: L127・128・130・134・135・142・150 など。目標が「Let's play ～.」「Let's ～ on ～.」の レッスンが おおく、さそう ことが 目標なので そのまま。

## まとめの あとの なおし（客観: 3人称の 動詞を まだ つかわない）
- L136「Now it says three. What time is it?」→「What time is it now?」、L140「The clock says twelve.」→「Look at the clock.」（ワールド6 と おなじく 小1 では 3人称の 動詞を つかわない）
