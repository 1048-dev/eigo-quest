/**
 * 改善ループ 19: 本番で、えらんだ レッスンの エマ先生の 声（ElevenLabs の mp3）が ぜんぶ とどくか を たしかめる。
 *
 *   npx tsx scripts/loop19-prod-voice.ts --lessons 800,1098,1099
 *
 * 1. 本番の /tts/index.txt（ブラウザが よむ 目じるし）に その レッスンの 文が いくつ あるか
 * 2. 目じるしに ある 文の mp3 を ぜんぶ HEAD で（200・audio/mpeg）
 * 合い言葉は ひみつファイルから 読み、cookie に するだけ（画面にも ログにも 出さない）。
 */
import { existsSync, readFileSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { argOf } from "./lib/checkServer";
import { GATE_COOKIE, signGateCookie } from "../src/lib/siteGate";
import { parseTtsIndex, ttsAudioUrl, ttsIndexId, TTS_INDEX_URL } from "../src/lib/speech/ttsConfig";
import { lessonTtsJobs } from "../src/lib/speech/ttsPlan";
import { sameSoundTexts, ttsHash } from "../src/lib/speech/ttsKey";
import { LESSONS } from "../src/lib/curriculum";

const SECRETS = argOf("secrets") ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt");
function readSecrets(file: string): Record<string, string> {
  if (!existsSync(file)) throw new Error("ひみつファイルが ない");
  const out: Record<string, string> = {};
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = /^([A-Z][A-Z0-9_]*)=(.*)$/.exec(line.trim());
    if (m) out[m[1]] = m[2].trim().replace(/^"(.*)"$/, "$1");
  }
  return out;
}

async function main() {
  const S = readSecrets(SECRETS);
  const base = (S.APP_BASE_URL ?? "").replace(/\/+$/, "");
  if (!/^https:\/\//.test(base) || !S.SITE_ACCESS_PASSWORD) throw new Error("ひみつファイルに APP_BASE_URL と SITE_ACCESS_PASSWORD が ない");
  const cookie = `${GATE_COOKIE}=${(await signGateCookie(S.SITE_ACCESS_PASSWORD)).value}`;
  const nums = (argOf("lessons") ?? "800").split(",").map(Number).filter((n) => n > 0);

  const idxRes = await fetch(base + TTS_INDEX_URL, { headers: { cookie } });
  if (!idxRes.ok) throw new Error(`index.txt ${idxRes.status}`);
  const index = parseTtsIndex(await idxRes.text());
  console.log(`本番 ${TTS_INDEX_URL}: ${index.size} 文`);

  let bad = 0;
  for (const n of nums) {
    const lesson = LESSONS.find((l) => l.lessonNo === n);
    if (!lesson) { console.log(`L${n}: レッスンが ない`); bad++; continue; }
    // 画面（ttsUrlNow）と おなじ: その 文の 声が なければ、おなじ よみかたの 声を つかう
    const all = lessonTtsJobs(lesson).map((j) => ({ ...j, hash: [j.hash, ...sameSoundTexts(j.text).map(ttsHash)].find((h) => index.has(ttsIndexId(h))) ?? j.hash })); // seen なし ＝ まえの レッスンと おなじ 文も ふくめて その レッスンで ながれる 文 ぜんぶ
    // 改善ループ 31: かいわの あいての 声も できた ので、かいわの 文も ぜんぶ 見る（--no-conv で いままでどおり 数だけ）
    const noConv = process.argv.includes("--no-conv");
    const jobs = noConv ? all.filter((j) => j.kind !== "conversation") : all;
    const conv = all.filter((j) => j.kind === "conversation");
    const convIn = conv.filter((j) => index.has(ttsIndexId(j.hash))).length;
    const inIndex = jobs.filter((j) => index.has(ttsIndexId(j.hash)));
    let ok = 0;
    const fails: string[] = [];
    for (let i = 0; i < inIndex.length; i += 8) {
      await Promise.all(inIndex.slice(i, i + 8).map(async (j) => {
        const r = await fetch(base + ttsAudioUrl(j.hash), { method: "HEAD", headers: { cookie } });
        // 改善ループ 24: 200 でも 中身が 0 バイトの mp3 が 16 こ あった（L944・L945）→ 大きさも 見る（手元の ファイルと おなじか）
        let size = Number(r.headers.get("content-length") ?? NaN);
        if (r.ok && !Number.isFinite(size)) size = (await (await fetch(base + ttsAudioUrl(j.hash), { headers: { cookie } })).arrayBuffer()).byteLength;
        const local = path.join("public", "tts", "audio", `${j.hash}.mp3`);
        const want = existsSync(local) ? statSync(local).size : null;
        if (r.ok && /audio\/mpeg/.test(r.headers.get("content-type") ?? "") && size >= 500 && (want === null || want === size)) ok++;
        else fails.push(`${j.kind}:${r.status}:${size}B${want !== null && want !== size ? `（手元 ${want}B）` : ""}`);
      }));
    }
    const full = inIndex.length === jobs.length && ok === jobs.length;
    console.log(`L${n}: 文 ${jobs.length}・目じるしに ${inIndex.length}・mp3 が とどいた ${ok}${fails.length ? `・とどかない ${fails.slice(0, 5).join(" ")}` : ""} → ${full ? "ぜんぶ ほんものの 声" : "ブラウザの 声が まじる"}（かいわ: 目じるしに ${convIn}/${conv.length}）`);
    if (!full) bad++;
  }
  console.log(`CHECK-SUMMARY: ${nums.length - bad}/${nums.length}`);
}
main().catch((e) => { console.error(String(e?.message ?? e)); process.exit(1); });
