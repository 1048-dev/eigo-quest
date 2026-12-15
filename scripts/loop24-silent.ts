/**
 * 改善ループ 24: 確認の ブラウザが ほんとうに 音を 出さないか（PLAN「SILENT MODE」）を データで たしかめる。
 *
 *   npx tsx scripts/loop24-silent.ts
 *
 * エンジンごとに: <audio> の ほんとうの 音量（ブラウザの もとの getter）が 再生中 0・アプリから 見える volume は そのまま・
 * 再生は すすむ（currentTime）・読み上げの 発話の 音量が 0・Chromium は 起動の 引数に --mute-audio。
 */
import { readdirSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { chromium, firefox, webkit, LAUNCH_OPTS } from "./lib/browserLaunch";

const DIR = path.join("public", "tts", "audio");
const mp3 = readFileSync(path.join(DIR, readdirSync(DIR).find((f) => f.endsWith(".mp3"))!));
const PROBE = `(async () => {
  const a = new Audio("/a.mp3"); a.volume = 0.8;
  let err = ""; try { await a.play(); } catch (e) { err = String(e); }
  await new Promise((r) => setTimeout(r, 400));
  const out = { silent: !!window.__eqSilent, appVolume: a.volume, realVolume: window.__eqSilent ? window.__eqSilent(a) : null, muted: a.muted, t: a.currentTime, err };
  a.pause();
  if ("speechSynthesis" in window) {
    const u = new SpeechSynthesisUtterance("hello"); speechSynthesis.speak(u); out.speakVolume = u.volume; speechSynthesis.cancel();
  }
  return out;
})()`;

async function main() {
  const server = createServer((req, res) => {
    if (req.url === "/a.mp3") { res.writeHead(200, { "content-type": "audio/mpeg", "content-length": mp3.length }); res.end(mp3); return; }
    res.writeHead(200, { "content-type": "text/html" }); res.end("<!doctype html><body><button>go</button></body>");
  });
  await new Promise<void>((ok) => server.listen(0, "127.0.0.1", ok));
  const base = `http://127.0.0.1:${(server.address() as { port: number }).port}/`;
  let bad = 0;
  for (const [name, type, opts] of [["chromium", chromium, LAUNCH_OPTS], ["firefox", firefox, { firefoxUserPrefs: { "media.autoplay.default": 0 } }], ["webkit", webkit, {}]] as const) {
    const browser = await type.launch({ ...opts });
    try {
      const page = await (await browser.newContext()).newPage();
      await page.goto(base);
      await page.click("button");
      const r = (await page.evaluate(PROBE)) as { silent: boolean; appVolume: number; realVolume: number | null; muted: boolean; t: number; err: string; speakVolume?: number };
      const ok = r.silent && Math.abs(r.appVolume - 0.8) < 0.01 && r.realVolume === 0 && (r.speakVolume ?? 0) === 0;
      if (!ok) bad++;
      console.log(`  ${ok ? "✓" : "✖"} ${name} ${JSON.stringify(r)}`);
    } finally { await browser.close(); }
  }
  server.close();
  console.log(`CHECK-SUMMARY: silent ${3 - bad}/3`);
  process.exit(bad ? 1 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });
