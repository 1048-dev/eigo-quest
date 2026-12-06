# FINAL 10: Lighthouse（モバイル・低速の スマホの シミュレーション）

- 2026-12-06T07:37・Lighthouse 13.7.0・form-factor mobile（CPU 4倍 低速・低速 4G の シミュレーション）・next start（本番ビルド）・1回の 中央値
- 手元の PC で はかった ので 絶対の 数より 前後の くらべに つかう。

| ページ | 性能 | a11y | ベストプラクティス | FCP | LCP | TBT | CLS | 転送 |
|---|---|---|---|---|---|---|---|---|
| /welcome | 51 | 100 | 96 | 2.7s | 5.0s | 860ms | 0.000 | 1934 KiB |
| /map | 28 | 100 | 96 | 2.7s | 14.2s | 1066ms | 0.287 | 4037 KiB |
| /lesson/1 | 45 | 96 | 96 | 2.7s | 10.6s | 329ms | 0.284 | 2640 KiB |
| /lesson/401 | 63 | 100 | 96 | 2.7s | 2.8s | 912ms | 0.135 | 2380 KiB |
| /test/check-1 | 61 | 100 | 96 | 2.7s | 6.9s | 336ms | 0.079 | 2270 KiB |
| /library | 36 | 100 | 96 | 2.7s | 10.7s | 634ms | 0.289 | 2712 KiB |
| /gacha | 39 | 100 | 96 | 3.1s | 9.6s | 1071ms | 0.051 | 4760 KiB |
| /pricing | 64 | 100 | 96 | 2.7s | 2.7s | 986ms | 0.051 | 3057 KiB |
| /login | 52 | 100 | 96 | 2.7s | 6.2s | 585ms | 0.002 | 2358 KiB |
| /parent | 31 | 100 | 96 | 2.7s | 6.4s | 1228ms | 0.264 | 2477 KiB |

## 90点 未満の 項目

- /welcome: errors-in-console・mainthread-work-breakdown（5.1 秒）・bootup-time（1.8 秒）・unminified-css（推定される削減サイズ 9 KiB）・unused-css-rules（推定される削減サイズ 109 KiB）・unused-javascript（推定される削減サイズ 252 KiB）・image-delivery-insight（推定される削減サイズ 149 KiB）・lcp-breakdown-insight・lcp-discovery-insight・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 1,150 ミリ秒）
- /map: errors-in-console・mainthread-work-breakdown（7.4 秒）・bootup-time（2.4 秒）・layout-shifts（1 件のレイアウト シフトが見つかりました）・total-byte-weight（合計サイズは 4,037 KiB でした）・unminified-css（推定される削減サイズ 9 KiB）・unused-css-rules（推定される削減サイズ 108 KiB）・unused-javascript（推定される削減サイズ 305 KiB）・bf-cache（1 件の失敗の理由）・cls-culprits-insight・forced-reflow-insight・image-delivery-insight（推定される削減サイズ 123 KiB）・lcp-breakdown-insight・lcp-discovery-insight・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 1,310 ミリ秒）
- /lesson/1: errors-in-console・mainthread-work-breakdown（3.6 秒）・layout-shifts（2 件のレイアウト シフトが見つかりました）・target-size・unminified-css（推定される削減サイズ 9 KiB）・unused-css-rules（推定される削減サイズ 109 KiB）・unused-javascript（推定される削減サイズ 333 KiB）・bf-cache（3 件の失敗の理由）・cls-culprits-insight・image-delivery-insight（推定される削減サイズ 147 KiB）・lcp-breakdown-insight・lcp-discovery-insight・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 1,310 ミリ秒）
- /lesson/401: errors-in-console・mainthread-work-breakdown（4.2 秒）・bootup-time（2.0 秒）・layout-shifts（2 件のレイアウト シフトが見つかりました）・unminified-css（推定される削減サイズ 9 KiB）・unused-css-rules（推定される削減サイズ 111 KiB）・unused-javascript（推定される削減サイズ 371 KiB）・bf-cache（3 件の失敗の理由）・cls-culprits-insight・image-delivery-insight（推定される削減サイズ 108 KiB）・lcp-discovery-insight・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 1,260 ミリ秒）
- /test/check-1: errors-in-console・mainthread-work-breakdown（3.1 秒）・unminified-css（推定される削減サイズ 9 KiB）・unused-css-rules（推定される削減サイズ 111 KiB）・unused-javascript（推定される削減サイズ 309 KiB）・bf-cache（3 件の失敗の理由）・image-delivery-insight（推定される削減サイズ 83 KiB）・lcp-discovery-insight・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 1,330 ミリ秒）
- /library: errors-in-console・mainthread-work-breakdown（5.2 秒）・bootup-time（1.7 秒）・layout-shifts（2 件のレイアウト シフトが見つかりました）・total-byte-weight（合計サイズは 2,712 KiB でした）・unminified-css（推定される削減サイズ 9 KiB）・unused-css-rules（推定される削減サイズ 109 KiB）・unused-javascript（推定される削減サイズ 299 KiB）・cls-culprits-insight・image-delivery-insight（推定される削減サイズ 83 KiB）・lcp-breakdown-insight・lcp-discovery-insight・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 1,260 ミリ秒）
- /gacha: errors-in-console・mainthread-work-breakdown（10.6 秒）・bootup-time（2.8 秒）・total-byte-weight（合計サイズは 4,760 KiB でした）・unminified-css（推定される削減サイズ 9 KiB）・unused-css-rules（推定される削減サイズ 103 KiB）・unused-javascript（推定される削減サイズ 297 KiB）・bf-cache（1 件の失敗の理由）・image-delivery-insight（推定される削減サイズ 2,290 KiB）・lcp-breakdown-insight・lcp-discovery-insight・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 910 ミリ秒）
- /pricing: errors-in-console・mainthread-work-breakdown（6.0 秒）・bootup-time（1.8 秒）・total-byte-weight（合計サイズは 3,057 KiB でした）・unminified-css（推定される削減サイズ 9 KiB）・unused-css-rules（推定される削減サイズ 110 KiB）・unused-javascript（推定される削減サイズ 371 KiB）・bf-cache（2 件の失敗の理由）・image-delivery-insight（推定される削減サイズ 83 KiB）・lcp-breakdown-insight・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 440 ミリ秒）
- /login: errors-in-console・mainthread-work-breakdown（4.5 秒）・bootup-time（2.1 秒）・unminified-css（推定される削減サイズ 9 KiB）・unused-css-rules（推定される削減サイズ 110 KiB）・unused-javascript（推定される削減サイズ 258 KiB）・image-delivery-insight（推定される削減サイズ 83 KiB）・lcp-breakdown-insight・lcp-discovery-insight・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 990 ミリ秒）
- /parent: errors-in-console・mainthread-work-breakdown（7.4 秒）・bootup-time（2.1 秒）・layout-shifts（1 件のレイアウト シフトが見つかりました）・unminified-css（推定される削減サイズ 9 KiB）・unused-css-rules（推定される削減サイズ 109 KiB）・unused-javascript（推定される削減サイズ 244 KiB）・cls-culprits-insight・image-delivery-insight（推定される削減サイズ 83 KiB）・lcp-breakdown-insight・lcp-discovery-insight・legacy-javascript-insight（推定される削減サイズ 43 KiB）・network-dependency-tree-insight・render-blocking-insight（推定される削減時間 1,060 ミリ秒）
