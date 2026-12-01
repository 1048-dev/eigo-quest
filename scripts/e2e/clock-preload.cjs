/**
 * run10 Phase 4: テスト用の 時計（npm run check:e2e だけが つかう。アプリの コードには 入らない）。
 *
 *   NODE_OPTIONS="--require scripts/e2e/clock-preload.cjs" E2E_CLOCK_FILE=.tmp/e2e/clock.json next start
 *
 * E2E_CLOCK_FILE の JSON {"offsetMs": 86400000} を 読んで、サーバーの Date（new Date()・Date.now()）を その ぶん すすめる。
 * ファイルは 200ms ごとに 読みなおすので、サーバーを とめずに「つぎの 日」へ タイムトラベル できる。
 * E2E_CLOCK_FILE が なければ なにもしない。
 */
"use strict";
const file = process.env.E2E_CLOCK_FILE;
if (file) {
  const fs = require("node:fs");
  const RealDate = Date;
  const realNow = RealDate.now.bind(RealDate);
  const perf = typeof performance !== "undefined" ? performance : { now: () => realNow() };
  let offset = 0;
  let readAt = -Infinity;
  const off = () => {
    const t = perf.now();
    if (t - readAt > 200) {
      readAt = t;
      try {
        const v = Number(JSON.parse(fs.readFileSync(file, "utf8")).offsetMs);
        offset = Number.isFinite(v) ? v : 0;
      } catch {
        offset = 0;
      }
      readAt = perf.now(); // 読みおわった 時刻から 200ms は 読みなおさない
    }
    return offset;
  };
  // run15: さきに ファイルを 読んでから いまの 時刻を とる（realNow() + off() だと、重い ときに 読む あいだ ぶん 古い 時刻に なった）
  const fakeNow = () => { const o = off(); return realNow() + o; };
  function FakeDate(...args) {
    if (!new.target) return new RealDate(fakeNow()).toString();
    if (args.length === 0) return Reflect.construct(RealDate, [fakeNow()], new.target);
    return Reflect.construct(RealDate, args, new.target);
  }
  FakeDate.prototype = RealDate.prototype;
  Object.setPrototypeOf(FakeDate, RealDate);
  FakeDate.now = fakeNow;
  FakeDate.parse = RealDate.parse;
  FakeDate.UTC = RealDate.UTC;
  globalThis.Date = FakeDate;
}
