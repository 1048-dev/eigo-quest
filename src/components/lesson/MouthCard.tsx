/**
 * 改善ループ 117（PLAN「Update Dec 20 Emma motion」D）: フォニックスの 口の カード。
 * 左: エマ先生の 口の アップ（正面）・右: よこから 見た 図（した・は・くちびる）。
 * 2 コマ（ふつうの 口 → その 音の 口）を CSS で くりかえす（globals.css の mouthcard-from / mouthcard-to）。
 * データは lib/phonics/mouthCards.ts。
 */
import { mouthCardsFor, type MouthCard as Card, type SideView } from "@/lib/phonics/mouthCards";

const SKIN = "#f3c9ad";
const SKIN_EDGE = "#c98d6e";
const CAVITY = "#5b1f24";
const TONGUE = "#e0707a";
const LIP = "#d9727a";

/** よこから 見た 口（顔は 右むき・120×120） */
export function SideMouth({ v, labels = false }: { v: SideView; labels?: boolean }) {
  const dy = v.jaw * 1.1;
  const [tx, ty] = v.tip;
  const [bx, by] = v.body;
  const r = v.round;
  // くちびる（うえは うごかない・したは あごと いっしょ）
  const lipX = 92.5 + r * 4;
  const upY = 58.2;
  const UP_RY = 3.8, LOW_RY = 4.1;
  const gap = v.closed ? 0 : (1.5 + dy) * (1 - 0.45 * r);
  const lowX = v.lipTeeth ? 88.4 : lipX;
  const lowY = v.lipTeeth ? 63 + LOW_RY - 0.4 : upY + UP_RY + gap + LOW_RY;
  const tongue = `M 26 106 C 24 ${by + 12}, ${bx - 18} ${by}, ${bx} ${by} S ${tx - (v.curl ? 2 : 7)} ${ty + (v.curl ? 6 : -2)}, ${tx} ${ty}`
    + ` Q ${tx + 1.5} ${ty + 2.5}, ${tx - 3} ${ty + 4.5} Q ${tx - 12} ${80 + dy}, 40 ${98 + dy * 0.4} Z`;
  const cavity = `M 82 57 Q 80 51 72 49 Q 52 45 38 50 Q 31 53 28 60 L 24 104 L 40 ${100 + dy * 0.4} Q 66 ${86 + dy} 81 ${72 + dy} L 84 ${66 + dy} L ${lowX - 2} ${lowY - 2} L ${lipX - 2} ${upY + 2} L 85.5 63 Z`;
  const head = `M 0 0 H 64 C 82 4 91 18 93 32 L 102 44 Q 102 50 94 51 L 93 54 L ${lipX} 56 L ${lowX + 1} ${lowY + 2} L ${94 + dy * 0.1} ${72 + dy} C 96 ${82 + dy} 92 ${94 + dy} 80 ${99 + dy} L 70 120 H 0 Z`;
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden>
      <rect width="120" height="120" fill="#e9f5f1" />
      <path d={head} fill={SKIN} stroke={SKIN_EDGE} strokeWidth={1} strokeLinejoin="round" />
      <path d={cavity} fill={CAVITY} />
      {/* うわあご（かたい ところ）の 線 */}
      <path d="M 82 57 Q 80 51 72 49 Q 52 45 38 50 Q 31 53 28 60" fill="none" stroke="#b5636b" strokeWidth={1.6} strokeLinecap="round" />
      <path d={tongue} fill={TONGUE} stroke="#b84a56" strokeWidth={0.8} />
      {/* うえの は（うごかない）・したの は（あごと いっしょ） */}
      <path d="M 80.5 51.5 L 86 52.5 L 86.6 62.8 L 84.2 63.4 L 80.8 57 Z" fill="#fffdf8" stroke="#9c8f80" strokeWidth={0.6} />
      <path d={`M 81 ${76 + dy} L 86 ${75 + dy} L 86.2 ${65.6 + dy} L 84 ${65 + dy} L 80.6 ${70 + dy} Z`} fill="#fffdf8" stroke="#9c8f80" strokeWidth={0.6} />
      <ellipse cx={lipX} cy={upY} rx={4.6 + r * 1.2} ry={UP_RY} fill={LIP} stroke="#b4535c" strokeWidth={0.6} />
      <ellipse cx={lowX} cy={lowY} rx={4.9 + r * 1} ry={LOW_RY} fill={LIP} stroke="#b4535c" strokeWidth={0.6} />
      {labels && (
        <g fontSize="11" fontWeight={800} fill="#21423a" stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" paintOrder="stroke">
          <text x={bx - 20} y={by + 17}>した</text>
          <text x="76" y="46">は</text>
          <text x="119" y={Math.min(114, lowY + 18)} textAnchor="end">くちびる</text>
        </g>
      )}
    </svg>
  );
}

export function MouthCard({ card }: { card: Card }) {
  const [f0, f1] = card.frontFrames;
  const [s0, s1] = card.sideFrames;
  // loop153: うごきを へらす 設定では 2コマめ だけ → b・p は とじた くちびるが 見えなかった（cup と おなじ 絵）。b・p は 1コマめで とめる
  return (
    <figure className={`card overflow-hidden p-3${card.key === "b" || card.key === "p" ? " mouthcard-hold-from" : ""}`} data-testid="mouth-card" data-mouth-card={card.key} aria-label={`${card.label} の くち: ${card.hintJa}`}>
      <figcaption className="mb-2 flex flex-wrap items-baseline gap-x-2">
        <span className="text-2xl font-black text-[var(--accent)]">{card.label}</span>
        <span className="text-sm font-bold text-[var(--ink-2)]">{card.example}</span>
        <span className="rounded-full bg-[var(--bg)] px-2 py-0.5 text-xs font-black">{card.voiced ? "🎵 こえを だす" : "💨 いきだけ"}</span>
      </figcaption>
      <div className="grid grid-cols-2 gap-2">
        <div className="relative aspect-square overflow-hidden rounded-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/art/phonics/mouth/${f0}.webp`} alt="" aria-hidden decoding="async" loading="lazy" className="mouthcard-from absolute inset-0 h-full w-full object-cover" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/art/phonics/mouth/${f1}.webp`} alt="" aria-hidden decoding="async" loading="lazy" className="mouthcard-to absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="relative aspect-square overflow-hidden rounded-xl">
          {/* loop154: b・p は うごきを へらす 設定で 1コマめで とまる → 1コマめにも した・は・くちびるの 字 */}
          <div className="mouthcard-from absolute inset-0"><SideMouth v={s0} labels={card.key === "b" || card.key === "p"} /></div>
          <div className="mouthcard-to absolute inset-0"><SideMouth v={s1} labels /></div>
        </div>
      </div>
      <p className="mt-2 text-sm font-bold leading-snug">👄 {card.hintJa}</p>
    </figure>
  );
}

/**
 * 改善ループ 119: フォニックスの ステップの カード ぜんぶ（えらぶ ＋ ならべる）。LessonSteps から べつの チャンクで よむ
 * （/lesson の さいしょの JS が 235 kB に なり 230 kB の よさんを こえた ため。カードは フォニックスの ステップ だけ）。
 */
export function MouthCards({ focus, sounds }: { focus: string[]; sounds?: string[] }) {
  const cards = mouthCardsFor(focus, sounds);
  if (cards.length === 0) return null;
  return (
    <div className={`mt-4 grid gap-3 ${cards.length > 1 ? "sm:grid-cols-2" : ""}`} data-testid="mouth-cards">
      {cards.map((c) => <MouthCard key={c.key} card={c} />)}
    </div>
  );
}
