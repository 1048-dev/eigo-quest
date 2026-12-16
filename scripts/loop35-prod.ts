/**
 * 改善ループ 35: 本番の かいわに 引用の “ ” が 出て、その 文の 声（mp3）が いままでどおり とどくか（READ ONLY）。
 *
 *   npx tsx scripts/loop35-prod.ts
 *
 * 合い言葉は ひみつファイルから 読み、cookie に するだけ（画面にも ログにも 出さない）。
 */
import { readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { argOf } from "./lib/checkServer";
import { GATE_COOKIE, signGateCookie } from "../src/lib/siteGate";
import { LESSONS, getLesson } from "../src/lib/curriculum";
import { buildSuggestions, pickConversationPartner, starterLine } from "../src/lib/conversation/engine";
import { ttsAudioUrl } from "../src/lib/speech/ttsConfig";
import { speakTtsText, ttsHash } from "../src/lib/speech/ttsKey";

async function main() {
  const text = readFileSync(argOf("secrets") ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt"), "utf8");
  const get = (k: string) => new RegExp(`^${k}=(.*)$`, "m").exec(text)?.[1].trim().replace(/^"(.*)"$/, "$1") ?? "";
  const base = get("APP_BASE_URL").replace(/\/+$/, "");
  if (!/^https:\/\//.test(base) || !get("SITE_ACCESS_PASSWORD")) throw new Error("ひみつファイルに APP_BASE_URL と SITE_ACCESS_PASSWORD が ない");
  const headers = { cookie: `${GATE_COOKIE}=${(await signGateCookie(get("SITE_ACCESS_PASSWORD"))).value}` };
  let ng = 0;
  const quoted = LESSONS.flatMap((l) => (l.conversation?.lines ?? []).filter((x) => /“/.test(x.en)).map((x) => ({ no: l.lessonNo, en: x.en })));
  let voice = 0;
  for (const q of quoted) {
    const r = await fetch(base + ttsAudioUrl(ttsHash(speakTtsText(q.en, "en"))), { method: "HEAD", headers });
    if (r.ok && /audio/.test(r.headers.get("content-type") ?? "")) voice++;
    else { ng++; console.log(`✖ 声 ${r.status} L${q.no} ${q.en}`); }
  }
  console.log(`${voice === quoted.length ? "✔" : "✖"} 引用の ある かいわの 行の 声 ${voice}/${quoted.length}`);
  // L769 の かいわの 1ターンめの 返事: It says, “The knight enters from the left.”（まだ ひらいて いない レッスンの GET は 403 なので かいわの API で）
  const conv = getLesson(769)!.conversation!;
  const character = pickConversationPartner(769, conv);
  const childText = buildSuggestions(conv, [], 3, character, 769)[0];
  const r = await fetch(`${base}/api/conversation`, { method: "POST", headers: { ...headers, "content-type": "application/json" }, body: JSON.stringify({ lessonNo: 769, character, history: [{ role: "ai", text: starterLine(conv, character, 769) }], childText }) });
  const j = (await r.json().catch(() => null)) as { replyEn?: string; suggestions?: string[] } | null;
  const all = [j?.replyEn ?? "", ...(j?.suggestions ?? [])];
  const ok = r.ok && all.some((t) => /says, “[^“”]+”/.test(t));
  if (!ok) ng++;
  console.log(`${ok ? "✔" : "✖"} L769 の かいわに “ ”（${r.status}）${all.join(" / ")}`);
  console.log(`CHECK-SUMMARY: loop35-prod NG ${ng}`);
  process.exitCode = ng ? 1 : 0;
}
void main();
