/**
 * 改善ループ 24: 本番への デプロイ（check:all が とおった あと だけ）。
 *
 *   npm run deploy:prod              # 声を パックに → Vercel に 送る（きれたら つづきから・さいだい 8回）
 *   npm run deploy:prod -- --pack    # パックを つくる だけ（送らない）
 *   npm run deploy:prod -- --verify  # パックを .tmp に ひらいて public/tts/audio と くらべる（送らない）
 *   npm run deploy:prod -- --slim    # パック 2.4 GB を 手元から けす（つくりなおせる ものだけ・送らない）。デプロイが できた あとは じどうで する
 *
 * tgz は つかわない: ファイルは 約 2,700 こ（声は tts-packs/ の 約 900 こ）なので、Vercel は もう ある ファイルを 送りなおさない。
 * vercel の ログインの きれ（Not authorized）・ネットワークの きれ だけ やりなおす。ビルドの 失敗は やりなおさない。トークンは 出さない。
 */
import { spawn, spawnSync } from "node:child_process";
import { cpSync, existsSync, readFileSync, readdirSync, rmSync } from "node:fs";
import path from "node:path";
import { AUDIO_DIR, PACK_DIR, linkTtsCopies, packTts, restorePacks, slimPacks, unpackTts } from "./lib/ttsPack.mjs";

const has = (f) => process.argv.includes(`--${f}`);
const mb = (n) => `${Math.round(n / 1e6)} MB`;
const RETRY = /not authorized|token is not valid|fetch failed|ECONNRESET|ETIMEDOUT|ENOTFOUND|EAI_AGAIN|EPIPE|socket hang up|network|upload aborted/i;
const BUILD_FAILED = /Command "[^"]*" exited with|Build failed|Deployment failed|BUILD_FAILED/i;

function run(args) {
  return new Promise((ok) => {
    let out = "";
    const p = spawn(`npx ${args.join(" ")}`, { shell: true, windowsHide: true });
    // vercel が「Error: fetch failed」と 書いた あと おわらない ことが あった（14分 まって いた）→ 30秒で とめて つぎへ
    let ended;
    const giveUp = () => { if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(p.pid), "/T", "/F"]); else p.kill("SIGKILL"); };
    for (const s of [p.stdout, p.stderr]) s.on("data", (b) => {
      out += b; process.stdout.write(b);
      if (!ended && /^Error: |"status": "error"/m.test(out)) ended = setTimeout(giveUp, 30_000);
    });
    p.on("close", (code) => { clearTimeout(ended); ok({ code: code ?? 1, out }); });
  });
}

const t0 = Date.now();
const min = () => `${((Date.now() - t0) / 60_000).toFixed(1)}分`;
function slim() {
  const r = slimPacks();
  console.log(`パックを けした: ${r.removed} こ（${mb(r.freed)}）・のこした ${r.kept}（${min()}）。つぎの デプロイで おなじ ものを つくりなおす`);
}
if (has("slim")) { slim(); process.exit(0); }

const l = linkTtsCopies();
console.log(`声の 写し: ハードリンクに した ${l.linked}（${mb(l.freed)}）・もう リンク ${l.already}・そのまま ${l.skipped}`);
const back = restorePacks();
if (back.restored || back.lost) console.log(`けして いた パックを もどした: ${back.restored}・つくりなおす ${back.lost}（${min()}）`);
const r = packTts();
console.log(`声の パック: ${r.packs} こ（あたらしい ${r.made}）・mp3 ${r.files}・${mb(r.bytes)}（${min()}）`);

if (has("verify")) {
  const root = path.join(".tmp", "tts-unpack");
  rmSync(root, { recursive: true, force: true });
  let same = 0, bad = 0;
  // ディスクが すくないので 1 パックずつ ひらく
  const index = JSON.parse(readFileSync(path.join(PACK_DIR, "index.json"), "utf8"));
  const { mkdirSync, writeFileSync } = await import("node:fs");
  for (const p of index.packs) {
    mkdirSync(path.join(root, PACK_DIR), { recursive: true });
    cpSync(path.join(PACK_DIR, p.file), path.join(root, PACK_DIR, p.file));
    writeFileSync(path.join(root, PACK_DIR, "index.json"), JSON.stringify({ packs: [p] }));
    unpackTts(root, { remove: true });
    for (const f of readdirSync(path.join(root, AUDIO_DIR))) readFileSync(path.join(root, AUDIO_DIR, f)).equals(readFileSync(path.join(AUDIO_DIR, f))) ? same++ : bad++;
    rmSync(root, { recursive: true, force: true });
  }
  const all = readdirSync(AUDIO_DIR).length;
  console.log(`CHECK-SUMMARY: パック ${index.packs.length}・おなじ ${same}/${all}・ちがう ${bad}（${min()}）`);
  process.exit(bad || same !== all ? 1 : 0);
}
if (has("pack")) process.exit(0);

if (!existsSync(".vercel/project.json")) { console.error("✖ .vercel/project.json が ない（vercel link）"); process.exit(1); }
for (let i = 1; i <= 8; i++) {
  const who = await run(["vercel", "whoami"]);
  if (who.code !== 0) { console.error("✖ vercel に ログインして いない"); process.exit(1); }
  console.log(`▶ デプロイ ${i} 回め（${min()}）`);
  const d = await run(["vercel", "deploy", "--prod", "--yes"]);
  if (d.code === 0) { console.log(`✔ デプロイ できた（${min()}）`); slim(); process.exit(0); }
  if (BUILD_FAILED.test(d.out) || !RETRY.test(d.out)) { console.error(`✖ デプロイ 失敗（やりなおさない・${min()}）`); process.exit(1); }
  console.log("… きれたので つづきから やりなおす（送れた パックは 送らない）");
}
console.error("✖ 8回とも きれた");
process.exit(1);
