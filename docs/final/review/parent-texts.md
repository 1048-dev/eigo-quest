# おうちの方むけ 文の レビュー（parent-texts）

みた ファイル: parent/page.tsx・ChildCard・SettingsPanels・TrialCarryPanel・d/[token]/page.tsx・monthlyReport.ts・parentService.ts（画面に 出る 文は なし）・mail/templates.ts・line/messaging.ts

## なおした ところ（12）

| file | before | after | 理由 |
|---|---|---|---|
| line/messaging.ts | Eigo Quest 学習レポート | 英語クエスト 学習レポート | アプリ名を メール・画面と そろえる |
| report/monthlyReport.ts（summaryLinesJa） | 今月のレッスン: N回 | 2026年11月のレッスン: N回（monthLabelJa） | 毎月の 配信は「先月」の 分（previousMonth）。12/1 に とどく LINE で「今月」は まちがい |
| report/monthlyReport.ts（summaryLinesJa） | 覚えた ことば N語 | 覚えたことば N語 | こども むけの わかちがきが まざっていた |
| report/monthlyReport.ts（commentFor） | 1日1レッスン（10分ほど） | 1日1レッスン（25〜30分ほど） | レッスンは 約25〜30分（LessonPlayer・progression の きまり） |
| report/monthlyReport.ts（commentFor） | 今月はレッスンがありませんでした | この月はレッスンがありませんでした | レポートは 先月の もの |
| report/monthlyReport.ts（commentFor） | 同封のワークシートや復習クエストで、いっしょに声に出して | 1か月ワークブックや復習クエストで、お子さまといっしょに声に出して | よびかたを「1か月ワークブック」に そろえる・リンクで とどくので「同封」は へん |
| report/monthlyReport.ts（commentFor） | くり返すと さらに定着します | くり返すと、さらに定着します | わかちがき → 読点 |
| parent/ChildCard.tsx | 覚えた ことば / 年に1回の 力だめし…は まだ 受けていません…（年度末が おすすめ） | 覚えたことば / 年に1回の力だめし…は、まだ受けていません…（年度末がおすすめです） | おとな むけの 文に わかちがきが まざっていた・です・ます に そろえる |
| parent/TrialCarryPanel.tsx | おためしの きろくを ひきつぐ（ボタン） | おためしの記録を引き継ぐ | まわりの 文（記録・引き継ぐ）と そろえる（scripts/run5-flow-check.ts の セレクタも なおした） |
| parent/SettingsPanels.tsx | （10分に1回・1日3回まで） | （10分に1回・24時間に3回まで） | コードは「さいごの 24時間で 3回」。日づけで リセットされると おもわせない |
| parent/SettingsPanels.tsx（LinePanel） | 月ごとの学習レポートを LINE で受け取れる | 毎月の学習レポートと 1か月ワークブック（PDF）を LINE で受け取れる | ワークブックも とどく（LineMonthlyPanel の 文と そろえる） |
| d/[token]/page.tsx | 「今月のPDFを今すぐ送る」から、もう一度 LINE で受け取れます | …から、今月のここまでの分を LINE で受け取れます | 「今すぐ送る」は 今月の 分。きれた 月の レポートが もう一度 とどくわけでは ない |

テスト: tests/line-monthly.test.ts の「今月のレッスン: 1回」→「2026年11月のレッスン: 1回」＋ ヘッダーが「英語クエスト 学習レポート」の チェックを たした。tsc OK・vitest 8 ファイル 126 件 OK。

## みたけど なおさなかった もの

- 退会: 月がく（サブスク）の 解約・請求に ついての ことばが ない。コードに 支払いの しくみが みあたらない ので、ただしい 文が かけない → 支払いが はいったら「退会しても 解約されない／される」を かならず かく。
- report/pdf.ts の「今月のレッスン」「合格したテスト（今月）」: PDF には 月の タイトルが あるので のこした（でも LINE と そろえるなら「この月」が よい）。
- monthlyDeliveryService.ts の ファイル名ラベル「2026年11月の 学習レポート（1ページ）」の わかちがき（DB に はいる 文なので 今回は さわらない）。
- curriculum/stages.ts の「学校の英語: …に とうたつ」（かな）と「Lesson 30 で 小1 の内容まで修了」（L1〜200＝1年生 と ちがう めやすに みえる）。
- mail の「お心当たりのない場合は、このメールを破棄してください」が 本文の ※ と フッターで 2回 でる。
- ダウンロードページに 1・2年は「おうちの方が 答えの ページの 英語を 読む」の 案内が ない（ワークブックの 中に あるので 今回は たさない）。
