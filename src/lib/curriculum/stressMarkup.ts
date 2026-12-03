/**
 * run19 P7: 強勢・間の「しるし」（toGETHer・EL-e-phant・beLIEVE・‖）を 子どもに 見せない・読み上げない。
 *
 * まえは 先生の 黒板・字幕・読み上げの テキストに「toGETHer ‖」「EL-e-phant」の ような しるしが そのまま 出て いて、
 * 黒板には へんな 文字が ならび、声は「イー・エル・ハイフン…」の ように よんで しまう ことが あった。
 *
 *  - しるし = ことばの とちゅうの 大文字（toGETHer・beLIEVE・FINish）・ハイフンで わけて 大文字が まざる（EL-e-phant・kan-ga-ROO・SEV-un）・間の ‖
 *  - ことば まるごとの 大文字（I want the RED cape・OK・TV）は ふつうの 英語の 書きかたなので しるしでは ない
 *  - フォニックスの「つよく よむ ところは どれ？」の 選択肢（EL-e-phant / el-E-phant）は 問題 そのものなので ここでは あつかわない
 *
 * 純粋な 関数だけ（ブラウザでも つかう）。データの かきかえは scripts/run19-stress.ts、見はりは check:data の「stress」と tests/run19-stress.test.ts。
 */

/** 発音の 書きかえ（あいまい母音の 回の SEV-un など）→ ほんとうの つづり */
const RESPELL: Readonly<Record<string, string>> = {
  sevun: "seven", lemun: "lemon", melun: "melon", gardun: "garden", uhbout: "about", suhthern: "southern",
  animay: "anime", carryohkey: "karaoke", celebraytion: "celebration", enerjetic: "energetic", comftable: "comfortable",
  // ことばの おわりだけ 見せて いた もの（「ic の まえが つよい。TIF-ic. GET-ic.」）→ その ことば まるごと
  tific: "scientific", getic: "energetic",
  // もとから ハイフンの ある ことば
  fortyone: "forty-one",
};

/** 大文字で はじめる ことば（地名・国名） */
const PROPER: ReadonlySet<string> = new Set([
  "africa", "america", "antarctica", "argentina", "australia", "canada", "india", "italy", "korea", "mexico", "portugal", "singapore",
  "hokkaido", "nagasaki", "osaka", "okinawa", "japan", "china", "brazil", "egypt", "kenya", "peru", "france",
]);

const TOKEN = /[A-Za-z]+(?:-[A-Za-z]+)*/g;

/** その ことば（ハイフンで つながった ひとまとまり）が 強勢の しるしか */
export function isStressToken(token: string): boolean {
  if (token.includes("-")) {
    const segs = token.split("-");
    return segs.some((s) => /^[A-Z]{2,}$/.test(s)) && segs.some((s) => /[a-z]/.test(s));
  }
  // OK・TV（ぜんぶ 大文字）・TVs・PCs（りゃくごの ふくすう）は しるしでは ない
  if (/[a-z]/.test(token) && /[A-Z]{2,}/.test(token) && !/^[A-Z]{2,}s$/.test(token)) return true;
  // moreOver（とちゅうから 大文字 1もじ）。iPad・YouTube・McDonald の ような なまえは べつ
  return /[a-z][A-Z]/.test(token) && !CAMEL_NAMES.has(token);
}

const CAMEL_NAMES: ReadonlySet<string> = new Set(["iPad", "iPhone", "YouTube", "McDonald", "PowerPoint", "LinkedIn", "JavaScript", "TikTok"]);

/** しるしの ことばを ふつうの つづりに（EL-e-phant → elephant・ToGETHer → Together・SEV-un → seven・o-ki-NA-wa → Okinawa） */
export function plainOfStressToken(token: string, sentenceStart = false): string {
  const joined = token.replace(/-/g, "").toLowerCase();
  const word = RESPELL[joined] ?? joined;
  // はじめの まとまりが「To」「Vol」の ように 大文字 1もじ ＋ 小文字なら もとの 文でも 大文字はじまり。
  // 「EL-e-phant」の ように まとまり ぜんぶが 大文字の ときは 文の はじめ だけ 大文字に する
  const firstSeg = token.split("-")[0];
  const capitalStart = sentenceStart || /^[A-Z][a-z]/.test(firstSeg);
  if (PROPER.has(word) || capitalStart) return word[0].toUpperCase() + word.slice(1);
  return word;
}

/** しるしの ことばの まとまり（to・「geth」・er）。つよい ところを「」で かこむ（日本語の せつめい用） */
export function stressHintOfToken(token: string): string {
  if (!token.includes("-") && !/[A-Z]{2,}/.test(token)) {
    // moreOver → more・「over」（とちゅうの 大文字から あとが つよい）
    const segs = token.split(/(?=[A-Z])/);
    return segs.map((s, i) => (i > 0 ? `「${s.toLowerCase()}」` : s.toLowerCase())).join("・");
  }
  const segs = token.includes("-") ? token.split("-") : token.split(/([A-Z]{2,})/).filter(Boolean);
  return segs.map((s) => (/^[A-Z]{2,}$/.test(s) ? `「${s.toLowerCase()}」` : s.toLowerCase())).join("・");
}

const atSentenceStart = (text: string, index: number) => {
  const before = text.slice(0, index).replace(/["'“‘(（\s]+$/, "");
  return before === "" || /[.!?。！？]$/.test(before);
};

/** 間の しるし ‖ を とる。英語の 文の なかの「ことば ‖」は「ことば…」（ひと休みの 点）、日本語の「（‖）」は けす */
function stripPauseBars(text: string): string {
  return text
    .replace(/（\s*‖\s*）/g, "")
    .replace(/\(\s*‖\s*\)/g, "")
    .replace(/\s*‖\s*(?=[、。,.!?！？）)]|$)/g, "…")
    .replace(/\s*‖\s*/g, "… ")
    .replace(/…(\s*)…/g, "…$1")
    .replace(/…\s*([、。,.!?！？])/g, "$1")
    .replace(/…\s+（/g, "…（")
    .replace(/\s+$/g, "");
}

/**
 * 読み上げ・英語の 字幕・黒板の 文字: しるしを ぜんぶ とって ふつうの 英語に。
 * しるしが ない 文は そのまま かえす（おなじ 文字列）
 */
export function stripStressMarkup(text: string): string {
  if (!hasStressMarkup(text)) return text;
  const made = new Set<string>();
  const words = text.replace(TOKEN, (t, offset: number) => {
    if (!isStressToken(t)) return t;
    const w = plainOfStressToken(t, atSentenceStart(text, offset));
    made.add(w.toLowerCase());
    return w;
  });
  // 「Lemon. LEM-un.」「Karaoke, carry-OH-key.」は しるしを とると おなじ ことばが 2回 つづくので 1回に
  // （「gi. Allergy.」の ように まえの 組に とられない よう、2つめを 先読みで みる）
  //  2つめ（しるしから 作った ほう）を けして、1つめの 大文字・小文字を のこす。「Karaoke, karaoke.」→「Karaoke.」
  //  （けした ところに しるし \u0000 ＋ 2つめの 句読点を おき、「Karaoke,␀.」→「Karaoke.」・「Lemon.␀.」→「Lemon.」に）
  const deduped = words
    .replace(/(?<=\b([A-Za-z]+)[.,!?])\s+([A-Za-z]+)([.,!?])/g, (m, a: string, c: string, p: string) =>
      a.toLowerCase() === c.toLowerCase() && made.has(c.toLowerCase()) ? `\u0000${p}` : m)
    .replace(/,\u0000([.!?])/g, "$1")
    .replace(/([.!?])\u0000[.,!?]/g, "$1")
    .replace(/\u0000/g, "");
  return stripPauseBars(deduped);
}

/**
 * 日本語の せつめい（字幕・こつ・テストの ポイント・まとめ）: ことばは ふつうの つづりに して、つよい ところを
 * うしろの（ ）に「」で 見せる。toGETHer ‖（いっしょに）→ together…（to・「geth」・er／いっしょに）
 */
export function stressMarkupToJa(text: string): string {
  if (!hasStressMarkup(text)) return text;
  const out = text.replace(new RegExp(`${TOKEN.source}(\\s*‖)?(（[^（）]*）)?`, "g"), (m: string) => {
    const t = m.match(/^[A-Za-z]+(?:-[A-Za-z]+)*/)![0];
    const tail = m.slice(t.length);
    // ふつうの ことばの うしろの（ ）の なかに しるしが ある ことも ある（biologist（… bi-OL-o-gist））
    if (!isStressToken(t)) return t + (hasStressMarkup(tail) ? stressMarkupToJa(tail) : tail);
    const pause = /‖/.test(tail) ? "…" : "";
    const paren = tail.match(/（([^（）]*)）/)?.[1];
    const hint = stressHintOfToken(t);
    // 日本語の 文の なかでは「。」の あとでも 小文字の まま（地名・国名と「To」の ように もとから 大文字の ときだけ 大文字）
    return `${plainOfStressToken(t, false)}${pause}（${hint}${paren ? `／${paren}` : ""}）`;
  });
  // 「volunteer は vol-un-TEER」→「volunteer は volunteer（vol・un・「teer」）」に ならない ように「volunteer は vol・un・「teer」」
  // 「compare（com-PARE。…）」→「compare（com・「pare」。…）」（compare（compare（…） に しない）
  const deduped = out
    .replace(/\b([A-Za-z]+) は \1（([^（）／]*)）/g, "$1 は $2")
    .replace(/\b([A-Za-z]+)（\1（([^（）／]*)）/g, "$1（$2");
  return stripPauseBars(deduped);
}

/** 強勢・間の しるしが ある か */
export function hasStressMarkup(text: string): boolean {
  if (text.includes("‖")) return true;
  for (const m of text.matchAll(TOKEN)) if (isStressToken(m[0])) return true;
  return false;
}

/** 見つけた しるし（チェックの 表示用） */
export function findStressMarkup(text: string): string[] {
  const out: string[] = [];
  if (text.includes("‖")) out.push("‖");
  for (const m of text.matchAll(TOKEN)) if (isStressToken(m[0])) out.push(m[0]);
  return out;
}
