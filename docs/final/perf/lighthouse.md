# FINAL 10: Lighthouse（モバイル・低速の スマホの シミュレーション）

- 2026-12-06T10:11・Lighthouse 13.7.0・form-factor mobile（CPU 4倍 低速・低速 4G の シミュレーション）・next start（本番ビルド）・1回の 中央値
- 手元の PC で はかった ので 絶対の 数より 前後の くらべに つかう。手元では JS・CSS・HTML が 圧縮されない 大きさで 数えられる（本番の Vercel は br で 圧縮）→ 転送・FCP は 本番より わるく 出る。

| ページ | 性能 | a11y | ベストプラクティス | FCP | LCP | TBT | CLS | 転送 |
|---|---|---|---|---|---|---|---|---|
| /welcome | 49 | 100 | 100 | 3.4s | 8.0s | 572ms | 0.006 | 1802 KiB |
| /map | 31 | 100 | 100 | 3.4s | 13.5s | 3495ms | 0.061 | 3307 KiB |
| /lesson/1 | 36 | 96 | 100 | 3.4s | 11.0s | 1605ms | 0.013 | 2388 KiB |
| /lesson/401 | 48 | 100 | 96 | 3.3s | 9.4s | 675ms | 0.015 | 1948 KiB |
| /test/check-1 | 52 | 100 | 96 | 3.3s | 11.7s | 565ms | 0.004 | 1837 KiB |
| /library | 40 | 100 | 100 | 3.3s | 9.1s | 1187ms | 0.001 | 1863 KiB |
| /gacha | 50 | 100 | 100 | 3.9s | 11.2s | 524ms | 0.000 | 2698 KiB |
| /pricing | 61 | 100 | 100 | 3.4s | 3.4s | 775ms | 0.015 | 2393 KiB |
| /login | 64 | 100 | 100 | 3.4s | 3.4s | 782ms | 0.000 | 1931 KiB |
| /parent | 38 | 100 | 100 | 3.4s | 15.3s | 1517ms | 0.001 | 2325 KiB |

## 90点 未満の 項目

- /welcome: mainthread-work-breakdown（4.6 秒）・bootup-time（1.8 秒）・unused-css-rules（推定される削減サイズ 299 KiB）・unused-javascript（推定される削減サイズ 252 KiB）・image-delivery-insight（推定される削減サイズ 67 KiB）・lcp-breakdown-insight・lcp-discovery-insight・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 1,730 ミリ秒）
- /map: mainthread-work-breakdown（11.9 秒）・bootup-time（3.5 秒）・total-byte-weight（合計サイズは 3,307 KiB でした）・unused-css-rules（推定される削減サイズ 298 KiB）・unused-javascript（推定される削減サイズ 304 KiB）・bf-cache（1 件の失敗の理由）・forced-reflow-insight・image-delivery-insight（推定される削減サイズ 41 KiB）・lcp-breakdown-insight・lcp-discovery-insight・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 1,840 ミリ秒）
- /lesson/1: mainthread-work-breakdown（8.0 秒）・bootup-time（2.6 秒）・target-size・unused-css-rules（推定される削減サイズ 299 KiB）・unused-javascript（推定される削減サイズ 334 KiB）・bf-cache（3 件の失敗の理由）・image-delivery-insight（推定される削減サイズ 64 KiB）・lcp-breakdown-insight・lcp-discovery-insight・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 1,600 ミリ秒）
- /lesson/401: errors-in-console・mainthread-work-breakdown（4.0 秒）・bootup-time（1.7 秒）・unused-css-rules（推定される削減サイズ 300 KiB）・unused-javascript（推定される削減サイズ 371 KiB）・bf-cache（3 件の失敗の理由）・image-delivery-insight（推定される削減サイズ 25 KiB）・lcp-breakdown-insight・lcp-discovery-insight・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 1,830 ミリ秒）
- /test/check-1: errors-in-console・mainthread-work-breakdown（2.8 秒）・unused-css-rules（推定される削減サイズ 301 KiB）・unused-javascript（推定される削減サイズ 309 KiB）・bf-cache（3 件の失敗の理由）・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 1,950 ミリ秒）
- /library: mainthread-work-breakdown（6.3 秒）・bootup-time（2.0 秒）・unused-css-rules（推定される削減サイズ 298 KiB）・unused-javascript（推定される削減サイズ 244 KiB）・lcp-breakdown-insight・lcp-discovery-insight・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 1,810 ミリ秒）
- /gacha: mainthread-work-breakdown（8.3 秒）・bootup-time（1.9 秒）・total-byte-weight（合計サイズは 2,698 KiB でした）・unused-css-rules（推定される削減サイズ 292 KiB）・unused-javascript（推定される削減サイズ 274 KiB）・image-delivery-insight（推定される削減サイズ 580 KiB）・lcp-breakdown-insight・lcp-discovery-insight・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 2,130 ミリ秒）
- /pricing: mainthread-work-breakdown（6.1 秒）・bootup-time（2.3 秒）・unused-css-rules（推定される削減サイズ 299 KiB）・unused-javascript（推定される削減サイズ 313 KiB）・bf-cache（2 件の失敗の理由）・lcp-breakdown-insight・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 1,270 ミリ秒）
- /login: mainthread-work-breakdown（5.6 秒）・bootup-time（2.3 秒）・unused-css-rules（推定される削減サイズ 299 KiB）・unused-javascript（推定される削減サイズ 257 KiB）・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 2,140 ミリ秒）
- /parent: mainthread-work-breakdown（6.8 秒）・bootup-time（1.6 秒）・unused-css-rules（推定される削減サイズ 298 KiB）・unused-javascript（推定される削減サイズ 246 KiB）・lcp-breakdown-insight・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 1,950 ミリ秒）
