/**
 * 改善ループ 24: エマ先生の mp3（約 4.3万 こ）の 中身が おかしく ないかを データで しらべる（音は 鳴らさない）。
 *
 *   npx tsx scripts/loop24-voice-audit.ts [--limit 2000] [--since 2026-12-20T16:50] [--out .tmp/loop24/voice.json]
 *
 * ブラウザの decodeAudioData で 波形に して はかる（再生は しない）:
 *  dur ながさ・lead はじめの 無音・tail おわりの 無音・gap なかの いちばん ながい 無音・speech 声の ある 時間・rms・peak・clip 音われの 割合
 * 文の 文字数と くらべて: みじかすぎ（とちゅうで きれた）・ながすぎ（へんな 声が のこった）・無音・小さい・音われ・はじめ/おわりの ながい 無音。
 */
import { createReadStream, existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { LESSONS } from "@/lib/curriculum";
import { allTtsJobs } from "@/lib/speech/ttsPlan";
import { extraTtsLines } from "@/lib/speech/ttsExtra";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { argOf } from "./lib/checkServer";

const DIR = path.join("public", "tts", "audio");
const OUT = argOf("out", ".tmp/loop24/voice.json")!;
const LIMIT = Number(argOf("limit", "0"));

const MEASURE = `window.measure = async (ids) => {
  window.__ac = window.__ac || new OfflineAudioContext(1, 1, 22050);
  return Promise.all(ids.map(async (id) => {
    try {
      const b = await window.__ac.decodeAudioData(await (await fetch("/a/" + id)).arrayBuffer());
      const x = b.getChannelData(0), sr = b.sampleRate, w = Math.round(sr * 0.02);
      let peak = 0, clip = 0, sum = 0; const e = [];
      for (let i = 0; i < x.length; i += w) {
        let s = 0; const n = Math.min(w, x.length - i);
        for (let j = i; j < i + n; j++) { const a = Math.abs(x[j]); if (a > peak) peak = a; if (a >= 0.999) clip++; s += a * a; }
        sum += s; e.push(Math.sqrt(s / n));
      }
      const on = e.map((v) => v > 0.01);
      const first = on.indexOf(true), last = on.lastIndexOf(true);
      let gap = 0, run = 0, voiced = 0, vs = 0;
      if (first >= 0) for (let i = first; i <= last; i++) { if (on[i]) { run = 0; voiced++; vs += e[i] * e[i]; } else gap = Math.max(gap, ++run); }
      return { id, dur: b.duration, lead: first < 0 ? b.duration : first * 0.02, tail: first < 0 ? 0 : (e.length - 1 - last) * 0.02, gap: gap * 0.02, speech: voiced * 0.02, rms: Math.sqrt(vs / Math.max(1, voiced)), peak, clip: clip / x.length };
    } catch (err) { return { id, error: String(err) }; }
  }));
}`;

interface M { id: string; error?: string; dur: number; lead: number; tail: number; gap: number; speech: number; rms: number; peak: number; clip: number }

async function main() {
  let jobs = allTtsJobs(LESSONS, await extraTtsLines()).filter((j) => existsSync(path.join(DIR, `${j.hash}.mp3`)));
  if (LIMIT) jobs = jobs.filter((_, i) => i % Math.ceil(jobs.length / LIMIT) === 0);
  // 改善ループ 101: --since 2026-12-20T16:50 で その じこく いこうに つくった mp3 だけ（ぜんぶは 30 分いじょう かかる）
  const SINCE = argOf("since", "");
  if (SINCE) { const t = Date.parse(SINCE); jobs = jobs.filter((j) => statSync(path.join(DIR, `${j.hash}.mp3`)).mtimeMs >= t); }
  console.log(`mp3 の ある 文: ${jobs.length}`);
  const server = createServer((req, res) => {
    const m = /^\/a\/([0-9a-z]{22})$/.exec(req.url ?? "");
    if (!m) { res.writeHead(200, { "content-type": "text/html" }); res.end("<!doctype html>"); return; }
    const f = path.join(DIR, `${m[1]}.mp3`);
    res.writeHead(200, { "content-type": "audio/mpeg", "content-length": statSync(f).size });
    createReadStream(f).pipe(res);
  });
  await new Promise<void>((ok) => server.listen(0, "127.0.0.1", ok));
  const browser = await chromium.launch(LAUNCH_OPTS);
  const rows: (M & { text: string; lessonNo: number; kind: string })[] = [];
  try {
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${(server.address() as { port: number }).port}/`);
    await page.evaluate(MEASURE);
    const t0 = Date.now();
    for (let i = 0; i < jobs.length; i += 64) {
      const part = jobs.slice(i, i + 64);
      const r = (await page.evaluate(`window.measure(${JSON.stringify(part.map((j) => j.hash))})`)) as M[];
      r.forEach((m, k) => rows.push({ ...m, text: part[k].text, lessonNo: part[k].lessonNo, kind: part[k].kind }));
      if ((i / 64) % 50 === 0) console.log(`  ${i + part.length}/${jobs.length}（${Math.round((Date.now() - t0) / 1000)}秒）`);
    }
  } finally { await browser.close(); server.close(); }
  mkdirSync(path.dirname(OUT), { recursive: true });
  writeFileSync(OUT, JSON.stringify(rows.map((r) => ({ ...r, ...Object.fromEntries(Object.entries(r).filter(([, v]) => typeof v === "number" && !Number.isInteger(v)).map(([k, v]) => [k, Math.round((v as number) * 10000) / 10000])) }))));
  console.log(`CHECK-SUMMARY: はかった ${rows.length}・よめない ${rows.filter((r) => r.error).length} → ${OUT}`);
}
main().catch((e) => { console.error(e); process.exit(1); });
