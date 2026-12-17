/**
 * 改善ループ 36: 本番の かいわで「… because I …」が 1つの 文に なって いて、かえた 文の 声（mp3）が いままでどおり とどくか（READ ONLY）。
 *
 *   npx tsx scripts/loop36-prod.ts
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

  // 1) かえた めいれい・表現の 声
  const changed = LESSONS.flatMap((l) => [...l.tpr, ...l.school.expressions].filter((x) => /“/.test(x.en) || /(want to (be|join)|dream is).* because I /.test(x.en)).map((x) => ({ no: l.lessonNo, en: x.en })));
  let voice = 0;
  for (const q of changed) {
    const r = await fetch(base + ttsAudioUrl(ttsHash(speakTtsText(q.en, "en"))), { method: "HEAD", headers });
    if (r.ok && /audio/.test(r.headers.get("content-type") ?? "")) voice++;
    else { ng++; console.log(`✖ 声 ${r.status} L${q.no} ${q.en}`); }
  }
  console.log(`${voice === changed.length && voice > 40 ? "✔" : "✖"} かえた めいれい・表現の 声 ${voice}/${changed.length}`);

  // 2) かいわ: さいしょの 候補を えらんで さいごまで すすみ、本番が 出した 文を しらべる
  for (const no of [312, 315, 320, 326]) {
    const conv = getLesson(no)!.conversation!;
    const character = pickConversationPartner(no, conv);
    const history = [{ role: "ai", text: starterLine(conv, character, no) }];
    let childText = buildSuggestions(conv, [], 3, character, no)[0];
    const seen: string[] = [];
    let bad = "";
    for (let i = 0; i < 10 && childText; i++) {
      const r = await fetch(`${base}/api/conversation`, { method: "POST", headers: { ...headers, "content-type": "application/json" }, body: JSON.stringify({ lessonNo: no, character, history, childText }) });
      const j = (await r.json().catch(() => null)) as { replyEn?: string; suggestions?: string[]; done?: boolean } | null;
      if (!r.ok || !j?.replyEn) { bad = `status ${r.status}`; break; }
      seen.push(j.replyEn, ...(j.suggestions ?? []));
      history.push({ role: "child", text: childText }, { role: "ai", text: j.replyEn });
      if (j.done) break;
      childText = j.suggestions?.[0] ?? "";
    }
    const old = seen.find((t) => /(want to (be|join)|dream is)[^.?!]*[.!] Because I /.test(t));
    const now = seen.find((t) => /(want to (be|join)|dream is)[^.?!]* because I /.test(t));
    const ok = !bad && !old && !!now;
    if (!ok) ng++;
    console.log(`${ok ? "✔" : "✖"} L${no} の かいわ ${bad || old || now || `because の 文が 出ない: ${seen.join(" / ")}`}`);
  }
  console.log(`CHECK-SUMMARY: loop36-prod NG ${ng}`);
  process.exitCode = ng ? 1 : 0;
}
void main();
