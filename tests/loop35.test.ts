/**
 * 改善ループ 35: L401〜1200 の ことばと「きいて よもう」を 読んで みつけた もの。
 *  - どちらも 正しく 見える 絵（fossil に 🦖）と 日本語（practice に「リハーサル」）を いっしょに 出さない
 *  - かいわの 引用に “ ” を つける。声（mp3 の 名前）は かわらない
 */
import { describe, expect, it } from "vitest";
import { LESSONS } from "@/lib/curriculum";
import { meaningClash, MeaningSet } from "@/lib/curriculum/choiceMeaning";
import { pictureClash } from "@/lib/curriculum/pictureClash";
import { speakTtsText, ttsHash } from "@/lib/speech/ttsKey";
import { speechSentences } from "@/lib/speech/voice";

describe("どちらも 正しく 見える 選択肢（ループ 35）", () => {
  it("絵の きまり", () => {
    for (const [w, e] of [["fossil", "🦖"], ["hike", "🏞️"], ["field", "🏞️"], ["gold", "👑"], ["emergency kit", "🔦"], ["rainwater", "💧"], ["storm", "🌨️"]]) expect(pictureClash(w, e), `${w} ${e}`).toBe(true);
    for (const [w, e] of [["king", "🪙"], ["fossil", "🐻"], ["rainwater", "🌾"]]) expect(pictureClash(w, e), `${w} ${e}`).toBe(false);
  });

  it("日本語の きまり", () => {
    for (const [a, b] of [["れんしゅう", "リハーサル"], ["ジェスチャー", "まねを する"], ["みぶり", "ジェスチャーゲーム"], ["チームメイト", "チーム"], ["ねがい", "のぞむ・たのしみに する"], ["おちついた", "やさしい・おだやかな"], ["わくわくさせる", "わくわく して いる"], ["事実", "ほんとうの"], ["みじかく した もの", "まとめ・ようやく"], ["ふきげんな", "おこって いる"], ["日の出", "夜明け"], ["進歩", "上手に なる"], ["スピーチ", "はっぴょうかい"], ["フェア・はっぴょうかい", "はっぴょう・みせる"]]) {
      expect(meaningClash(a, b), `${a} / ${b}`).not.toBeNull();
      const s = new MeaningSet();
      s.add(a);
      expect(s.clashes(b), `${a} / ${b}`).toBe(true);
    }
    // ちがいを ならう ことばは のこす
    for (const [a, b] of [["えらぶ", "きめる"], ["つかれた", "ねむい"], ["ノート", "にっき"], ["ほんとう", "うそ・まちがい"]]) expect(meaningClash(a, b), `${a} / ${b}`).toBeNull();
  });
});

describe("かいわの 引用の “ ”", () => {
  const plain = (s: string) => s.replace(/[“”]/g, "");
  const texts = LESSONS.flatMap((l) => {
    const c = l.conversation as { lines?: { en: string }[]; rolePlay?: { turns?: { partner?: { en: string }; answers?: { en: string; reply?: { en: string } }[] }[]; closing?: { en: string } } } | null | undefined;
    return [...(c?.lines ?? []), ...(c?.rolePlay?.turns ?? []).flatMap((t) => [t.partner, ...(t.answers ?? []).flatMap((a) => [a, a.reply])]), c?.rolePlay?.closing].filter((x): x is { en: string } => !!x?.en).map((x) => x.en);
  });

  it("“ と ” が そろって いて、It says, のあとの 文には かならず ある", () => {
    expect(texts.filter((t) => /“/.test(t)).length).toBeGreaterThan(100);
    for (const t of texts) {
      expect(/^[^“”]*(“[^“”]+”[^“”]*)*$/.test(t), t).toBe(true);
      // L1172 の こたえだけは、DB の 表現（We said, Hello! I'm Haru.）と おなじ 文の まま に する
      if (!t.endsWith("We said, Hello! I'm Haru.")) expect(/\b(says|said|shouted|whispered), [A-Z]/.test(t), t).toBe(false);
    }
  });

  it("声は “ ” が ない ときと おなじ（あたらしい 声を つくらない）", () => {
    for (const t of texts.filter((x) => /“/.test(x))) {
      expect(ttsHash(speakTtsText(t, "en")), t).toBe(ttsHash(speakTtsText(plain(t), "en")));
      expect(speechSentences(t, "en"), t).toEqual(speechSentences(plain(t), "en"));
    }
  });
});
