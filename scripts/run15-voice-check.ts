/**
 * run15 D: エマ先生の 声（ElevenLabs の 音声）が ほんとうに つかわれるか、手元で たしかめる。
 * DB なしで next start（置き場所は 本番の Vercel Blob を 読むだけ）→ Playwright で レッスン 1 の 先生の ステップ。
 *
 *   npx next build
 *   npx tsx scripts/run15-voice-check.ts [--port 3473] [--secrets <ひみつの ファイル>]
 *
 * しらべる こと: manifest に 音声が ある / mp3 が Range（206）で とれる / 先生が 話す とき mp3 を とりに いき ならす /
 * 黒板の ことばを タップ → mp3 / 音声が ない 文は ブラウザの 読み上げ（エラーに ならない）/ コンソールの エラーが ない。
 * ひみつ（トークン）は 子プロセスの 環境変数に わたすだけで 表示しない。
 */
import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium } from "./lib/browserLaunch";

const arg = (name: string, d: string) => {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : d;
};
const PORT = Number(arg("port", "3473"));
const BASE = `http://localhost:${PORT}`;
const isWin = process.platform === "win32";
/** ぜんたいの 時間制限（秒） */
const TIMEOUT_SEC = 360;

function secrets(): Record<string, string> {
  const file = arg("secrets", process.env.EQ_SECRETS_FILE ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt"));
  const out: Record<string, string> = {};
  if (!existsSync(file)) return out;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*(BLOB_READ_WRITE_TOKEN|BLOB_PREFIX)\s*[=:]\s*(.*?)\s*$/);
    if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return out;
}

let failures = 0;
const check = (label: string, ok: boolean) => { console.log(`${ok ? "✔" : "✖"} ${label}`); if (!ok) failures++; };
function stop(s: ChildProcess) {
  if (isWin && s.pid) spawnSync("taskkill", ["/pid", String(s.pid), "/T", "/F"], { stdio: "ignore" });
  else s.kill();
}

async function main() {
  const sec = secrets();
  if (!sec.BLOB_READ_WRITE_TOKEN) { console.error("BLOB_READ_WRITE_TOKEN が ありません"); process.exit(2); }
  const env = {
    ...process.env, ...sec, STORAGE_DRIVER: "vercel-blob", SITE_ACCESS_PASSWORD: "",
    DATABASE_URL: "postgresql://eigo:eigo@127.0.0.1:5999/eigo_quest?schema=public&connect_timeout=2", NODE_ENV: "production" as const,
  };
  const server = spawn("npx", ["next", "start", "-p", String(PORT)], { env, stdio: ["ignore", "ignore", "inherit"], shell: isWin });
  const timer = setTimeout(() => { console.error(`⏱ ${TIMEOUT_SEC} 秒を こえたので 中止`); stop(server); process.exit(1); }, TIMEOUT_SEC * 1000);
  try {
    for (let i = 0; ; i++) {
      if (i > 90) throw new Error("server did not start");
      try { if ((await fetch(`${BASE}/api/health`)).status < 600) break; } catch { /* まだ */ }
      await new Promise((r) => setTimeout(r, 1000));
    }
    const man = await fetch(`${BASE}/tts/manifest.json`);
    const { hashes } = (await man.json()) as { hashes: string[] };
    check(`manifest: ${hashes.length} 文の 音声`, man.ok && hashes.length > 0);
    const r206 = await fetch(`${BASE}/tts/audio/${hashes[0]}.mp3`, { headers: { range: "bytes=0-1" } });
    check(`mp3 を Range で とれる（${r206.status} ${r206.headers.get("content-range")}）`, r206.status === 206 && (await r206.arrayBuffer()).byteLength === 2);
    const full = await fetch(`${BASE}/tts/audio/${hashes[0]}.mp3`);
    const buf = new Uint8Array(await full.arrayBuffer());
    check(`mp3 ぜんぶ（${buf.length} バイト・${full.headers.get("content-type")}）`, full.ok && buf.length > 1000 && full.headers.get("content-type") === "audio/mpeg");
    check("ない 音声は 404", (await fetch(`${BASE}/tts/audio/${"0".repeat(22)}.mp3`)).status === 404);
    check("おかしな 名前は 404", (await fetch(`${BASE}/tts/audio/..%2Fsecret.mp3`)).status === 404);

    const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
    const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, locale: "ja-JP" });
    const page = await ctx.newPage();
    const errors: string[] = [];
    const mp3: { url: string; status: number }[] = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|ERR_CONNECTION|500 \(Internal/.test(m.text())) errors.push(m.text()); });
    page.on("response", (res) => { if (/\/tts\/audio\/[0-9a-z]{22}\.mp3/.test(res.url())) mp3.push({ url: res.url(), status: res.status() }); });
    // 音声が ほんとうに ならされたか（HTMLMediaElement.play を 数える）
    await page.addInitScript("(() => { const p = HTMLMediaElement.prototype.play; window.__plays = []; HTMLMediaElement.prototype.play = function () { if (this.src && this.src.indexOf('/tts/audio/') >= 0) window.__plays.push(this.src); return p.apply(this, arguments); }; })()");
    await page.goto(`${BASE}/lesson/1`, { waitUntil: "domcontentloaded" });
    await page.waitForSelector("[data-testid=virtual-classroom]", { timeout: 45_000 });
    await page.waitForTimeout(1500);
    await page.click("[data-testid=teacher-start]");
    await page.waitForTimeout(6000);
    const plays = (await page.evaluate("window.__plays")) as string[];
    check(`先生が 話す とき mp3 を ならす（play ${plays.length} 回・とりに いった ${mp3.length}）`, plays.length >= 1 && mp3.some((m) => m.status === 200 || m.status === 206));
    const state = (await page.evaluate("(() => { const a = [...document.querySelectorAll('audio')]; return a.length; })()")) as number;
    console.log(`    （DOM の audio 要素: ${state}・音声は メモリ上の 1 つを つかいまわす）`);
    // listen-first の「いってみよう」まで すすむ（音声で セグメントが おわって つぎへ）
    const got = await page.locator("[data-testid=virtual-classroom] [data-testid=speak-check]").first().waitFor({ timeout: 60_000 }).then(() => true).catch(() => false);
    check("音声が おわって つぎの セグメントへ すすみ「いってみよう」に なる", got);
    const before = ((await page.evaluate("window.__plays")) as string[]).length;
    const wordBtn = page.locator("[data-testid=virtual-classroom] button[aria-label*='きく']").first();
    if (await wordBtn.count()) {
      await wordBtn.click();
      await page.waitForTimeout(1500);
      const after = ((await page.evaluate("window.__plays")) as string[]).length;
      check(`黒板の ことばを タップ → mp3（play ${before} → ${after}）`, after > before);
    } else {
      console.log("    （タップできる ことばの ボタンが 見つからない ので とばした）");
    }
    check("コンソールの エラーが ない", errors.length === 0);
    if (errors.length) console.log(errors.slice(0, 5).join("\n"));
    await browser.close();
  } finally {
    clearTimeout(timer);
    stop(server);
  }
  console.log(failures ? `✖ ${failures} 件 NG` : "✔ ぜんぶ OK");
  process.exit(failures ? 1 : 0);
}

main().catch((e) => { console.error(e instanceof Error ? e.message : "error"); process.exit(1); });
