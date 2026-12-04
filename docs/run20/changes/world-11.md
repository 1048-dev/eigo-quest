# ワールド11（L301〜330）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい（なりたたない やりとり・キャラの くいちがい・文法・訳の ずれ・かなの きまり）** だけを なおした。
台本の 元: `scripts/roleplay/world-11.ts` → `npm run roleplay:merge -- 11`。
ターン数: 5ターン 24・6ターン 6（L305・L310・L320・L325・L329・L330）。小2 の はんい 4〜6。
チェック: `npx tsx scripts/roleplay-sim.ts 11` → レビューの まえ・あと とも 問題 0。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 306 | turn2 相手 | "Our class was the red team." → "I was on the red team." | A,C | おなじ クラスなのに「しろぐみ だった」が なりたたない |
| 308 | turn1 候補1 | "We had a chorus contest. It was fun!" → "It was fun! We sang together!" | A(客観) | 「どうだった？」に こたえて いない（We had ～ は turn5 で つかう） |
| 309 | turn1 相手 | "Let's tell about it!" → "Let's tell him about it!" | A,B,C | tell の あとの 目的語が ない |
| 319 | turn3 | "Look at their costumes!" ／"Can I try it?"／"Sure! Put on this hat!" → "Look at this funny hat!"／訳「かぶって みても いい？」／"Sure! Put it on!"、"They're funny!" → "It's so funny!" | A,B,C | ふくすうの いしょうに it、ぼうしが とつぜん |
| 321 | turn4 反応1 訳 | むずかしいのに！ → それは むずかしいよね！ | B(訳・客観) | 「のに」で いみが かわる |
| 322 | turn4 候補1 訳 | この はなたばは せんせいに です。→ この はなたば、せんせいに どうぞ。 | B,C | にほんごが ふしぜん |
| 323 | turn2 相手 | It says, thank you … → It says, "Thank you for being my friend." … | B(スタイルガイド・客観) | 引用の クオートと 大文字 |
| 324 | turn2 候補3 訳 | せんせいの おかげで、〇〇。→ …〇〇 が できたよ。 | B(きまり・客観) | ワールド10 で きめた「〇〇 が できるよ」と そろえる |
| 325 | turn3 反応2 | "Oh, please read it!" → "Oh, how nice!" | A,B,C | すぐ あとの 相手の「Please read it!」と 2かい つづく |
| 326 | turn4 反応2 | リコの おもいで school trip → sports day / I enjoyed the relay | A(キャラ・客観) | L302・L330 の リコと くいちがう |
| 326 | turn5 相手 | "Let's read your speech from the top!" → "Now read your dream and your reason!" | A(客観) | 候補に おもいでの ぶぶんが ない |
| 327 | turn2 相手 | "What does he want to be?" → "Guess his dream!" | A,B | 候補2「join the basketball team」は なりたい しごとの こたえで ない |
| 327 | turn2・turn4 反応 | "Two points!"/"Three points!" → "One more point!" | A(客観) | まちがえた 子にも 2てん・3てんと いって しまう |
| 328 | turn5 候補1 | "Can you show me your speech?" → "Can I hear your speech?" | A,B,C | スピーチは みせる もので ない |
| 328 | turn5 反応1・2 | キコの ゆめ writer → singer | A,C | L311・L315 の キコと くいちがう |
| 329 | turn5 反応1 | "I want to be a soccer player!" → "…a basketball player!" | C(キャラ・客観) | L316・おなじ ターンの 反応2 で ハルは バスケットボール |
| 326 | turn3 反応1 | "You gave a reason with because!"（訳に because）→ "That's a great reason!" | main(かな・客観) | 日本語に 英語が まざる |

## merge の あとで なおした もの（メイン）
- english:lint の phrasebook error 8（ステージ1 では「Do you want to」を つかわない）: L311・L312・L315 の「Do you want to be a ～?」→「Is your dream to be a ～?」、
  L316「Do you want to join the soccer team?」→「Will you join the soccer team?」、L317「Do you want to make many friends?」→「Will you make many friends?」、
  L319 turn1「Do you want to try?」→「Will you try it?」（訳も「やって みる？」など に）。
- 1文 9〜10語の warn: L306 turn3・L316 turn5・L317 turn2・L322 turn5・L323 反応・L325 turn1・L330 turn6 の 相手の セリフを 8語 いかに。
  のこした warn は 目標の 文（L314 などの「When I'm older, I want to be a ～.」）。
- L308・L310 の 「～ said, "…"」: 台本を 書いた ときは チェックが "…" を 目標と みとめなかったので ' … ' に して いた。
  エンジンの `fillTemplate`（～ の ところが " で はじまっても よい）を なおして、レッスンの 本文と おなじ "…" に もどした。

## なおさなかった もの（1人 だけの 指摘・スタイル）
- B: L302 の「It was fun」の くりかえし、L304・L313・L328 の 訳の いいまわし、L307「My heart was beating fast」、L308「proud」、L320 の「わたし」（ほかは「ぼく」）。
- C: L315 turn2 反応、L322 turn3 の だれが せんせいか。
