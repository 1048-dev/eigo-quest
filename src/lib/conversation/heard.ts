/**
 * 改善ループ 8: かいわで 🎤 から きこえた 文 → どの 候補を いったか（純粋関数）。
 *
 * まえは「6わり にて いる 候補」を とちゅうの 結果で えらんで いたので、
 *  - "I want to go to" まで いうと、まだ 国を いって いないのに「I want to go to Australia.」を おくる
 *  - 自分の こたえ "I want to go to Canada" も「… Australia.」に かわる
 *  - "Hello! I'm" で おわり、なまえを いえない
 * いまは なかみの ことば（Australia）を ぜんぶ いった ときだけ その 候補。ちがえば 子どもが いった とおりに おくる。
 */
import { heardFor, isLightWord, matchOne, speechWords } from "@/lib/speech/speechMatch";
import { NAME_SLOT } from "./roleplay";

export interface HeardPick {
  /** 候補の どれかを いった */
  ok: boolean;
  score: number;
  /** おくる 文（候補の 文。〇〇 の 候補・どれでも ない ときは きこえた とおり） */
  heard: string;
  /** 「I'm 〇〇.」の 〇〇 を まだ いって いない */
  incomplete: boolean;
}

/** なまえは 認識が よく まちがえるので、候補を えらぶ 手がかりに しない */
const NAMES = new Set(["haru", "riko", "kiko", "birimo", "emma"]);
const NEGATIVE = new Set(["not", "no", "never"]);
const negative = (w: readonly string[]) => w.some((x) => NEGATIVE.has(x));
// 改善ループ 10:「I'm 〇〇ing.」は 〇〇ing ぜんぶが 子どもの ことば（swimming）。「ing」だけ のこすと「I'm swimming」が どの 候補にも ならなかった
const SLOT_WORD = new RegExp(`${NAME_SLOT}[A-Za-z'’]*`, "g");
const withoutSlot = (s: string) => s.replace(SLOT_WORD, " ").replace(/\s+([.!?,])/g, "$1");

/**
 * 改善ループ 85: 🎤 で きこえた とおりの 文を ふきだしに 出す ときの 見た目だけ ととのえる。
 * 認識は「hello i'm ken」の ように 小文字・おわりの 「.」なしで かえる ことが ある → 文の はじめと I を 大文字・おわりに「.」。
 * ことばは かえない（英字 だけの 文。日本語が まざる ときは そのまま）。
 */
export function tidySpoken(raw: string): string {
  const s = raw.trim().replace(/\s+/g, " ");
  if (!s || !/^[A-Za-z0-9 '’,.!?-]+$/.test(s)) return s;
  const t = s
    .replace(/\bi(?=$|[\s,.!?]|['’](?:m|ll|ve|d)\b)/g, "I")
    .replace(/^[a-z]/, (c) => c.toUpperCase());
  if (/[.!?]$/.test(t)) return t;
  return /^(?:what|where|when|who|whose|which|why|how|do|does|did|are|can|could|will|would|may|shall|have|has)\b/i.test(t) ? `${t}?` : `${t}.`;
}

export function pickHeard(options: readonly string[], transcripts: readonly string[]): HeardPick {
  const first = transcripts.find((t) => t.trim()) ?? "";
  const words = options.map((o) => speechWords(withoutSlot(o)));
  let best = null as HeardPick | null;
  let bestExact = 0;
  let incomplete = false;
  for (const tr of transcripts) {
    options.forEach((o, i) => {
      const heard = speechWords(heardFor(o, tr));
      if (heard.length === 0) return;
      const m = matchOne(withoutSlot(o), tr);
      if (!m.ok) return;
      const slot = o.includes(NAME_SLOT);
      if (slot && heard.length <= words[i].length) { incomplete = true; return; }
      if (negative(words[i]) !== negative(heard) && !slot) return;
      // なかみの ことばが 1つでも ちがえば、その 子の こたえ（いった とおりに おくる。相手の 返事は サーバーが にた 候補から えらぶ）
      if (!slot && words[i].some((w, k) => !m.said[k] && !isLightWord(w) && !NAMES.has(w))) return;
      // いった ことばと 候補の ことばが どれだけ かさなるか（みじかい 候補・ながい 候補の どちらにも かたよらない）
      const hit = m.said.filter(Boolean).length;
      const score = Math.min(1, (2 * hit) / (words[i].length + heard.length));
      // 候補より ずっと ながく 話した（It's over there, by the big …）→ 子どもの 文を そのまま
      if (!slot && score < 0.75) return;
      // 改善ループ 9: 候補に ない なかみの ことばを 足して いった（It's windy and pineapple）→ その 子の こたえ（いった とおり）
      if (!slot && heard.some((w) => !isLightWord(w) && !NAMES.has(w) && !words[i].includes(w) && w.length > 2)) return;
      // おなじ くらいなら、つづりまで おなじ ことばが おおい ほう（snowy と sunny は 音の かぎが おなじ）
      const exact = words[i].filter((w) => heard.includes(w)).length;
      if (best && (score < best.score || (score === best.score && exact <= bestExact))) return;
      bestExact = exact;
      best = { ok: true, score, heard: slot ? tr.trim() : o, incomplete: false };
    });
  }
  return best ?? { ok: false, score: 0, heard: first.trim(), incomplete };
}
