"use client";
/**
 * プレミアムなモンスターカード。
 * レア度で額縁が変わる: ブロンズ（通常種）/ ゴールド（希少種）/ プラチナ（英雄級・ホロ）/ ダークエピック（神話級・ホロ＋プリズムのオーラ）
 *  - 額縁: メタルの帯＋内側の面取り線。ゴールド以上は 四隅に 属性の色の宝石
 *  - 絵の窓: 属性の色の光（英雄級以上は 後光の すじ）。左下に 属性の 漢字バッジ
 *  - 名前の札: 「・」の位置で 改行する（単語の途中で 切れない）
 * owned=false のときはシルエットと「？？？」だけ見せて、手に入れたくなる演出にする。
 * run20 D: 小1・小2（かなモード）は 二つ名・ランク・属性・ことばを かなで（属性の 漢字バッジは 絵文字）。
 */
import { Fragment } from "react";
import { MonsterArt } from "@/components/characters/MonsterArt";
import { monsterSrc, SMALL_MONSTER_MAX_PX } from "@/lib/art/renderedArt";
import { archetypeOf, elementOf, RARITY_STYLE, resolveMonster, type ElementId } from "@/lib/game/monsters";
import { useK } from "@/lib/kana/KanaMode";
import { speakItem } from "@/lib/speech/tts";

/** かなモードの 属性バッジ（1もじの 漢字の かわり） */
const ELEMENT_EMOJI: Record<ElementId, string> = { flame: "🔥", tide: "💧", thunder: "⚡", verdant: "🌲", radiant: "✨", umbra: "🌑", frost: "❄️", terra: "⛰️", gale: "🍃", crystal: "💎" };

export function MonsterCard({ id, owned = true, count = 0, size = "md", isNew = false }: { id: string; owned?: boolean; count?: number; size?: "sm" | "md" | "lg"; isNew?: boolean }) {
  const m = resolveMonster(id);
  // 改善ループ 127: 3〜6年は 学校で ならった 漢字だけ（まえは 3年にも「炎」「闇」の バッジ・「神話級」・二つ名の 漢字）
  const k = useK();
  const st = RARITY_STYLE[m.rarity] ?? RARITY_STYLE.COMMON;
  const el = elementOf(m);
  const ar = archetypeOf(m);
  const art = size === "lg" ? 210 : size === "md" ? 120 : 86;
  const name = owned ? m.nameJa : "？？？";
  const parts = name.split("・");
  // FINAL 10: sm・md（86・120px）は 256×256 の 絵で たりる
  const src = monsterSrc(m.id, art <= SMALL_MONSTER_MAX_PX);
  return (
    <div className={`mcard mcard-${st.frame} mcard-${size} ${st.holo && owned ? "mcard-holo" : ""}`} style={{ ["--el" as string]: el.glow }}>
      {st.stars >= 2 && (["tl", "tr", "bl", "br"] as const).map((c) => <span key={c} className={`mcard-gem mcard-gem-${c}`} aria-hidden />)}
      <div className="mcard-inner">
        <div className="mcard-head">
          <span className="mcard-no">{size === "sm" ? "" : "No."}{String(m.no).padStart(3, "0")}</span>
          <span className="mcard-stars" aria-label={k(`${st.stars}つ星`, `ほし ${st.stars}つ`)}>{"★".repeat(st.stars)}</span>
        </div>
        <div className="mcard-art mcard-window" style={{ height: art }}>
          {owned && <div className="mcard-glow" />}
          {owned && st.aura && <div className="mcard-rays" />}
          {src ? (
            // run17: 3DCG 風の 絵。図鑑は 100 まい ならぶので 見える ところだけ 読みこむ
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt="" aria-hidden width={art} height={art} loading="lazy" decoding="async" className={`relative object-contain ${owned ? "drop-shadow-[0_6px_8px_rgba(0,0,0,.55)]" : "mcard-silhouette"}`} />
          ) : (
            <svg viewBox="-6 -8 112 110" width={art} height={art} aria-hidden overflow="visible" className={owned ? "" : "mcard-silhouette"}>
              <g filter={owned ? "url(#f-rim)" : undefined}><MonsterArt id={m.id} /></g>
            </svg>
          )}
          {!owned && <span className="mcard-unknown" aria-hidden>?</span>}
          {owned && <span className="mcard-el" aria-label={k(`${el.ja}属性`, `${el.kana}の ぞくせい`)}>{k(el.kanji, ELEMENT_EMOJI[el.id])}</span>}
          {isNew && <span className="mcard-new">NEW!</span>}
          {owned && count > 1 && <span className="mcard-count">×{count}</span>}
        </div>
        <div className="mcard-plate">
          <p className="mcard-grade">{size === "sm" ? k(st.gradeJa, st.gradeKana) : `${st.frameJa}・${k(st.gradeJa, st.gradeKana)}`}</p>
          <p className="mcard-name font-title">
            {parts.map((s, i) => <Fragment key={i}>{i > 0 && <>・<wbr /></>}{s}</Fragment>)}
          </p>
          {size !== "sm" ? <p className="mcard-title">{owned ? `「${k(m.titleJa, m.titleKana)}」` : k("まだ出会っていない", "まだ であって いない")}</p> : !owned && <span className="sr-only">{k("まだ出会っていない", "まだ であって いない")}</span>}
          {size === "lg" && owned && (
            <div className="mt-2 grid grid-cols-3 gap-1 text-[11px] font-black">
              <span className="mcard-chip">{el.ja}</span>
              <span className="mcard-chip">{ar.ja}</span>
              <span className="mcard-chip">ちから {m.power}</span>
            </div>
          )}
          {size === "lg" && owned && (
            // 改善ループ 32: 「えいたんごも おぼえる」と 書いて あるのに、英語を 読めない 1・2年は きく ことが できなかった → おすと きこえる
            <div className="mt-2 text-[11px] font-bold text-[var(--ink-2)]">
              <p>{k("おぼえる英単語", "おぼえる えいたんご")}</p>
              <div className="mt-1 flex flex-wrap justify-center gap-1.5">
                {m.words.map((w) => (
                  <button key={w.en} type="button" data-hear className="min-h-10 rounded-xl border-2 border-[#ffd96a]/60 px-2 text-sm font-black" onClick={() => void speakItem(w.en)}>
                    🔊 <span lang="en">{w.en}</span>（{k(w.ja, w.jaKana)}）
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
