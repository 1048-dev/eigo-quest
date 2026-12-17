/**
 * 改善ループ 38: 本番の かいわで、なおした 4 この 返事が そのまま 出るか。その 声も とどくか（READ ONLY）。
 *
 *   npx tsx scripts/loop38-prod.ts
 *
 * 合い言葉は ひみつファイルから 読み、cookie に するだけ（画面にも ログにも 出さない）。
 */
import { readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { argOf } from "./lib/checkServer";
import { GATE_COOKIE, signGateCookie } from "../src/lib/siteGate";
import { getLesson } from "../src/lib/curriculum";
import { buildSuggestions, pickConversationPartner, starterLine } from "../src/lib/conversation/engine";
import { ttsAudioUrl } from "../src/lib/speech/ttsConfig";
import { speakTtsText, ttsHash } from "../src/lib/speech/ttsKey";

/** [レッスン, 子どもの こたえ, 本番が 返す はずの はじまり] */
const FIXED: [number, string, string][] = [
  [177, "I like P.E. best!", "Cool! Running is fun!"],
  [341, "I get up at seven.", "That's a nice time!"],
  [358, "My best memory is camp.", "Yes! Camp was so fun!"],
  [496, "My dream is to make many friends.", "Wonderful! Let's be friends forever!"],
];

async function main() {
  const text = readFileSync(argOf("secrets") ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt"), "utf8");
  const get = (k: string) => new RegExp(`^${k}=(.*)$`, "m").exec(text)?.[1].trim().replace(/^"(.*)"$/, "$1") ?? "";
  const base = get("APP_BASE_URL").replace(/\/+$/, "");
  if (!/^https:\/\//.test(base) || !get("SITE_ACCESS_PASSWORD")) throw new Error("ひみつファイルに APP_BASE_URL と SITE_ACCESS_PASSWORD が ない");
  const headers = { cookie: `${GATE_COOKIE}=${(await signGateCookie(get("SITE_ACCESS_PASSWORD"))).value}` };
  let ng = 0;
  for (const [no, say, want] of FIXED) {
    const conv = getLesson(no)!.conversation!;
    const character = pickConversationPartner(no, conv);
    const history = [{ role: "ai", text: starterLine(conv, character, no) }];
    let options = buildSuggestions(conv, [], 3, character, no);
    let got = "";
    for (let i = 0; i < 10 && options.length && !got; i++) {
      const childText = options.find((x) => x === say) ?? options[0];
      const r = await fetch(`${base}/api/conversation`, { method: "POST", headers: { ...headers, "content-type": "application/json" }, body: JSON.stringify({ lessonNo: no, character, history, childText }) });
      const j = (await r.json().catch(() => null)) as { replyEn?: string; suggestions?: string[]; done?: boolean } | null;
      if (!r.ok || !j?.replyEn) { got = `status ${r.status}`; break; }
      if (childText === say) got = j.replyEn;
      history.push({ role: "child", text: childText }, { role: "ai", text: j.replyEn });
      if (j.done) break;
      options = j.suggestions ?? [];
    }
    const ok = got.startsWith(want);
    if (!ok) ng++;
    console.log(`${ok ? "✔" : "✖"} L${no} ${say} → ${got || "（この こたえの 候補が 出なかった）"}`);
  }
  // 声は 文ごとの mp3
  for (const en of new Set(FIXED.flatMap(([, , w]) => w.match(/[^.!?]+[.!?]+/g)!.map((s) => s.trim())))) {
    const r = await fetch(base + ttsAudioUrl(ttsHash(speakTtsText(en, "en"))), { method: "HEAD", headers });
    const ok = r.ok && /audio/.test(r.headers.get("content-type") ?? "");
    if (!ok) ng++;
    console.log(`${ok ? "✔" : "✖"} 声 ${en} ${r.status}`);
  }
  console.log(`CHECK-SUMMARY: loop38-prod NG ${ng}`);
  process.exitCode = ng ? 1 : 0;
}
void main();
