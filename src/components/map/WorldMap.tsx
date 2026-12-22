"use client";
/**
 * シネマティックなぼうけんマップ。
 * 夜のジャングルの古代遺跡を、金のルーンが光る石の参道がくねくね進む。
 * ステージ: レッスン＝金枠の宝玉 / 復習クエスト＝カットされた宝石 / まとめ＝金具の宝箱 / ボス＝神殿の門。
 * 道の両側には ワールドに 合う 木・レリーフの壁・シダ・クリスタルと、ひそむモンスター。
 * run18: 宝箱・門・木・かべ・クリスタル・シダは 3DCG 風の 絵（public/art/props/）。絵が ない ときだけ 今までの SVG。
 * かべの 文字は 絵に かかせず、アプリで 彫った 文字を 重ねる（CarvedLetters）。現在地にはスポットライトの中にパーティが立つ。
 * ノードの状態は domain/progression.ts が決め、API（/api/map）の契約どおりに受け取る。
 */
import { createContext, useContext, useEffect, useMemo, useRef, useState, type ComponentProps } from "react";
import { useRouter } from "next/navigation";
import type { MapResponse } from "@/lib/api/contracts";
import { Standing } from "@/components/characters/StandingArt";
import { MonsterArt } from "@/components/characters/MonsterArt";
import { BirimoArt } from "@/components/characters/CharacterArt";
import { pickCurrent } from "@/lib/domain/progression";
import { worldNameFor } from "@/lib/game/worlds";
import { useK } from "@/lib/kana/KanaMode";
import { worldSrc } from "@/lib/art/renderedArt";
import { scrollBehavior } from "@/lib/device/motion";
import { AncientTree, At, Crystals, Fern, Fog, Motes, TempleGate } from "@/components/scene/CinematicScenery";
import { ReliefWallArt } from "@/components/scene/CarvedLetters";
import { PropImage as PropImageNow, propHeight } from "@/components/scene/PropImage";
import type { ReliefVariant } from "@/lib/art/reliefPanels";
import { propArt } from "@/lib/art/renderedArt";
import { propsOfWorld } from "@/lib/art/worldProps";

type StageNode = MapResponse["nodes"][number];

/**
 * 改善ループ 10: マップの 絵（小物・ワールドの 入り口。3 ワールドで 約 30まい・900 KB）は、マップが 画面に ちかづくまで よまない。
 * まえは /map を ひらくと すぐ ぜんぶ よみ、スマホの よわい 電波で 上の「きょうの クエスト」の 絵・データと とりあって いた。
 * IntersectionObserver が ない ブラウザ・テストでは さいしょから 出す。
 */
const MapArtNear = createContext(true);
function PropImage(props: ComponentProps<typeof PropImageNow>) {
  return useContext(MapArtNear) ? <PropImageNow {...props} /> : null;
}
// マップの 上の はしは スマホで 約 1,440px（画面 844px）。700px だと ひらいた とき もう ちかい ことに なって いた → 250px
function useNear(margin = "250px 0px"): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(() => typeof IntersectionObserver === "undefined");
  useEffect(() => {
    if (near || !ref.current) return;
    if (typeof IntersectionObserver === "undefined") { setNear(true); return; }
    const io = new IntersectionObserver((es) => { if (!leavingMap && es.some((e) => e.isIntersecting)) setNear(true); }, { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [near, margin]);
  return [ref, near];
}

/**
 * 改善ループ 21: マップから レッスンなどへ でる とき、まだ とどいて いない マップの 絵を とめる。
 * 「しゅっぱつ！」まで スクロールすると マップの 上の 絵（約 15まい・700 KB）が よまれはじめ、Slow 3G では
 * レッスンの スクリプトと 回線を とりあって「はじめる」まで 29秒 かかって いた（scripts/loop21-lessonload.ts）。
 * もう 出て いる 絵は そのまま（見た目は かわらない）。とどいて いない 絵の href / src を はずすと ブラウザが よみこみを やめる。
 */
const mapArtLoaded = new WeakSet<Element>();
let mapArtRoot: HTMLElement | null = null;
/** でる とちゅう（リンクを おした あと）。スクロールで 絵が ちかづいても あたらしく よまない（useNear） */
let leavingMap = false;
export function stopPendingMapArt(root: ParentNode | null = mapArtRoot): number {
  leavingMap = true;
  if (!root) return 0;
  let n = 0;
  root.querySelectorAll("image, img").forEach((el) => {
    if (mapArtLoaded.has(el)) return;
    if (el.tagName.toLowerCase() === "img") {
      if ((el as HTMLImageElement).complete || !el.getAttribute("src")) return;
      el.removeAttribute("srcset");
      el.removeAttribute("src");
    } else {
      if (!el.getAttribute("href")) return;
      el.removeAttribute("href");
    }
    n++;
  });
  return n;
}
function useStopMapArtOnLeave(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    mapArtRoot = root;
    leavingMap = false;
    const onLoad = (e: Event) => { if (e.target instanceof Element) mapArtLoaded.add(e.target); };
    // この ページの なかの リンク（しゅっぱつ・下の メニュー など）を おしたら。あたらしい タブ・修飾キーは のぞく
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
      const href = a?.getAttribute("href") ?? "";
      if (!href.startsWith("/") || href.startsWith("//") || a?.getAttribute("target")) return;
      // 下の メニューの「マップ」など、いまの ページへの リンクでは でない
      if (href.split(/[?#]/)[0] === window.location.pathname) return;
      stopPendingMapArt(root);
    };
    root.addEventListener("load", onLoad, true);
    document.addEventListener("click", onClick, true);
    return () => {
      root.removeEventListener("load", onLoad, true);
      document.removeEventListener("click", onClick, true);
      if (mapArtRoot === root) mapArtRoot = null;
    };
  }, [ref]);
}

const WORLD_THEMES: Record<number, { top: string; bottom: string; fog: string; monsters: string[]; glyphs: string[][] }> = {
  1: { top: "#0e2a24", bottom: "#081814", fog: "#bfe6d6", monsters: ["mon-044", "mon-028", "mon-091", "mon-037", "mon-019", "mon-056", "mon-055"], glyphs: [["A", "B"], ["C", "D"], ["E", "F"], ["G", "H"]] },
  2: { top: "#2e1408", bottom: "#140804", fog: "#ffcf9a", monsters: ["mon-031", "mon-091", "mon-080"], glyphs: [["cat"], ["pig"], ["dog"], ["bed"], ["bus"]] },
  3: { top: "#0b2236", bottom: "#05101c", fog: "#a8e2ff", monsters: ["mon-037", "mon-089", "mon-056"], glyphs: [["sh"], ["ch"], ["th"], ["wh"], ["ck"]] },
  4: { top: "#1d1a3e", bottom: "#0c0a20", fog: "#d9ccff", monsters: ["mon-055", "mon-070"], glyphs: [["ABC"], ["st"], ["bl"], ["tr"], ["tw"]] },
  5: { top: "#2a1f0c", bottom: "#120c04", fog: "#ffe7a8", monsters: ["mon-080", "mon-089", "mon-031"], glyphs: [["-st"], ["-nd"], ["-s"], ["-ing"], ["7:00"]] },
  6: { top: "#1a2a1c", bottom: "#0a140c", fog: "#c8f5c0", monsters: ["mon-055", "mon-037", "mon-091"], glyphs: [["a_e"], ["i_e"], ["o_e"], ["u_e"], ["abc"]] },
  7: { top: "#0c2a33", bottom: "#04141a", fog: "#fff2b0", monsters: ["mon-080", "mon-056", "mon-031"], glyphs: [["ai"], ["ee"], ["ea"], ["oa"], ["ow"]] },
  8: { top: "#2e1a0e", bottom: "#140a04", fog: "#ffd2a6", monsters: ["mon-037", "mon-070", "mon-089"], glyphs: [["oo"], ["ou"], ["ow"], ["oy"], ["igh"]] },
  9: { top: "#14234a", bottom: "#080f24", fog: "#cfe4ff", monsters: ["mon-056", "mon-091", "mon-055"], glyphs: [["ar"], ["or"], ["er"], ["ir"], ["air"]] },
  10: { top: "#06303a", bottom: "#021418", fog: "#b8fff0", monsters: ["mon-031", "mon-080", "mon-070"], glyphs: [["ce"], ["ge"], ["-y"], ["-le"], ["aw"]] },
  11: { top: "#2a1640", bottom: "#120820", fog: "#ffd6f5", monsters: ["mon-091", "mon-037", "mon-055"], glyphs: [["-ed"], ["was"], ["-er"], ["-est"], ["said"]] },
  12: { top: "#3a2a08", bottom: "#181004", fog: "#ffeaa0", monsters: ["mon-044", "mon-055", "mon-091", "mon-037"], glyphs: [["who"], ["why"], ["how"], ["bas-ket"], ["360"]] },
  // FINAL 6: 1文字だけの かべ（「I」「@」「%」）は さびしく 見えた ので、となりの ことばと まとめて 2文字 いじょうに（tests/final-art.test.ts）
  // run7: ワールド13〜40（docs/curriculum-6year.md §4）。見た目（古代樹・レリーフ・霧・モンスター）は そのまま使い回し、色の組み合わせと 文字だけ かえる
  13: { top: "#3a1f12", bottom: "#170b06", fog: "#ffd9b8", monsters: ["mon-037", "mon-089", "mon-056"], glyphs: [["-s"], ["-es"], ["does"], ["tch"], ["dge"]] },
  14: { top: "#3a1630", bottom: "#170812", fog: "#ffc8e6", monsters: ["mon-031", "mon-080", "mon-091"], glyphs: [["some"], ["any"], ["-ies"], ["how"], ["much"]] },
  15: { top: "#1f3414", bottom: "#0b1606", fog: "#e2ffb8", monsters: ["mon-028", "mon-055", "mon-019"], glyphs: [["-ing"], ["kn"], ["wr"], ["is"], ["are"]] },
  16: { top: "#2c2a26", bottom: "#12110f", fog: "#e8dcc4", monsters: ["mon-070", "mon-037", "mon-044"], glyphs: [["-ed"], ["-ied"], ["was"], ["went"], ["mb"]] },
  17: { top: "#101a44", bottom: "#05081e", fog: "#d6dcff", monsters: ["mon-056", "mon-091", "mon-089"], glyphs: [["will"], ["ph"], ["gh"], ["going"], ["to"]] },
  18: { top: "#0f2e2a", bottom: "#051411", fog: "#c4fff2", monsters: ["mon-019", "mon-031", "mon-055"], glyphs: [["-er"], ["-est"], ["more"], ["most"], ["as"]] },
  19: { top: "#33240c", bottom: "#151004", fog: "#ffe0a0", monsters: ["mon-080", "mon-070", "mon-028"], glyphs: [["must"], ["un-"], ["re-"], ["-ful"], ["-less"]] },
  20: { top: "#3d0f22", bottom: "#18050d", fog: "#ffd0dc", monsters: ["mon-044", "mon-091", "mon-037", "mon-056"], glyphs: [["shall"], ["-ly"], ["to"], ["two"], ["too"]] },
  21: { top: "#1a1f3a", bottom: "#090c1a", fog: "#cfe0ff", monsters: ["mon-089", "mon-055", "mon-031"], glyphs: [["tele"], ["phone"], ["was"], ["-ing"], ["e-mail"]] },
  22: { top: "#3a2608", bottom: "#181004", fog: "#ffd98a", monsters: ["mon-037", "mon-080", "mon-091"], glyphs: [["dis-"], ["mis-"], ["-ment"], ["-ness"], ["story"]] },
  23: { top: "#0d3320", bottom: "#04160c", fog: "#b8ffd2", monsters: ["mon-028", "mon-056", "mon-070"], glyphs: [["if"], ["-able"], ["-ous"], ["graph"], ["photo"]] },
  24: { top: "#26304a", bottom: "#0e1322", fog: "#e4ecff", monsters: ["mon-091", "mon-019", "mon-089"], glyphs: [["have"], ["ever"], ["been"], ["pre-"], ["port"]] },
  25: { top: "#1c1430", bottom: "#0a0714", fog: "#d4c4ff", monsters: ["mon-070", "mon-055", "mon-037"], glyphs: [["might"], ["must"], ["-al"], ["-er"], ["-or"]] },
  26: { top: "#3a0c18", bottom: "#170409", fog: "#ffc0c8", monsters: ["mon-031", "mon-044", "mon-080"], glyphs: [["to"], ["-ing"], ["-ist"], ["act"], ["actor"]] },
  27: { top: "#0c2c34", bottom: "#041318", fog: "#c0f4ff", monsters: ["mon-056", "mon-028", "mon-019"], glyphs: [["since"], ["for"], ["over-"], ["under-"], ["im-"]] },
  28: { top: "#2a1a3c", bottom: "#100a18", fog: "#ffe6b0", monsters: ["mon-044", "mon-091", "mon-055", "mon-037"], glyphs: [["I think"], ["in-"], ["-y"], ["840"]] },
  29: { top: "#0e2236", bottom: "#050e18", fog: "#fff4c0", monsters: ["mon-089", "mon-031", "mon-070"], glyphs: [["because"], ["dict"], ["ject"], ["spect"], ["agree"]] },
  30: { top: "#132a3a", bottom: "#061118", fog: "#b8f0ff", monsters: ["mon-080", "mon-056", "mon-091"], glyphs: [["that"], ["who"], ["struct"], ["auto"], ["bio"]] },
  31: { top: "#2e2416", bottom: "#130f08", fog: "#f0dcb4", monsters: ["mon-037", "mon-070", "mon-044"], glyphs: [["was"], ["built"], ["had"], ["rupt"], ["geo"]] },
  32: { top: "#40280a", bottom: "#1a0f03", fog: "#ffe2a0", monsters: ["mon-019", "mon-080", "mon-028"], glyphs: [["-tion"], ["-sion"], ["-cian"], ["50%"], ["graph"]] },
  33: { top: "#3a1006", bottom: "#170502", fog: "#ffc49a", monsters: ["mon-070", "mon-089", "mon-031"], glyphs: [["if"], ["when"], ["-ible"], ["safe"], ["geo"]] },
  34: { top: "#183048", bottom: "#08131e", fog: "#dcefff", monsters: ["mon-091", "mon-056", "mon-055"], glyphs: [["could"], ["would"], ["mind"], ["where"], ["gate"]] },
  35: { top: "#2c2410", bottom: "#120e05", fog: "#fff0b8", monsters: ["mon-044", "mon-055", "mon-037", "mon-091"], glyphs: [["why"], ["don't"], ["we"], ["vote"], ["1050"]] },
  36: { top: "#04263e", bottom: "#010d18", fog: "#a8eaff", monsters: ["mon-031", "mon-080", "mon-056"], glyphs: [["in"], ["short"], ["research"], ["result"], ["Q&A"]] },
  37: { top: "#261040", bottom: "#0e051a", fog: "#f0c8ff", monsters: ["mon-055", "mon-070", "mon-091"], glyphs: [["if"], ["I were"], ["wish"], ["tale"]] },
  38: { top: "#183a2a", bottom: "#081a10", fog: "#d8ffe4", monsters: ["mon-019", "mon-028", "mon-037"], glyphs: [["feel"], ["must be"], ["hard"], ["heart"]] },
  39: { top: "#30200e", bottom: "#140d05", fog: "#ffe4c0", monsters: ["mon-089", "mon-044", "mon-080"], glyphs: [["however"], ["on"], ["the"], ["other"], ["hand"]] },
  40: { top: "#14123a", bottom: "#060518", fog: "#fff2c8", monsters: ["mon-044", "mon-055", "mon-091", "mon-037", "mon-056"], glyphs: [["dream"], ["future"], ["grow"], ["shine"], ["1200"]] },
};

/** いまの ワールドの まえ・あとに いくつ 見せるか（1,200 レッスン ≒ 2,700 ノードを 一度に 描かない。ボタンで ふやせる） */
const WORLD_WINDOW = 1;
const WORLD_STEP = 2;

/** ワールドの 色・モンスター・文字（知らない番号は 1〜12 を くりかえす） */
export function themeOfWorld(w: number) {
  return WORLD_THEMES[w] ?? WORLD_THEMES[((Math.max(1, w) - 1) % 12) + 1];
}

export const THEMED_WORLDS = Object.keys(WORLD_THEMES).map(Number);

const W = 360;
const STEP = 96;
const TOP = 130;

/** ワールドの 入り口の 絵（16:9 → 横 360 で 高さ 203）。マップは いくつも ならぶので 横 800 の 小さい 版 */
const BANNER_H = 203;
const banner = (w: number) => worldSrc(w, true);

/** run18: ワールドの さかいめの すきま（ボスの 門と つぎの ワールドの 絵・名前プレートが 重ならない ように） */
const WORLD_GAP = 100;

/** ステージの 位置（くねくね の x、ワールドが かわる たびに WORLD_GAP ぶん 下へ） */
export function layoutStages(list: readonly { world: number }[]): { x: number; y: number }[] {
  let breaks = 0;
  return list.map((n, i) => {
    if (i > 0 && list[i - 1].world !== n.world) breaks++;
    return { x: W / 2 + Math.sin(i * 0.85) * 100, y: TOP + i * STEP + breaks * WORLD_GAP };
  });
}

const RELIEF_W = 110;
/** 画面の ふちで 切れない ように x を おさめる */
type Box = { x0: number; x1: number; y0: number; y1: number };
const overlaps = (a: Box, b: Box) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
const clampX = (x: number, half: number) => Math.max(half + 4, Math.min(W - half - 4, x));
/** ロックの 宝箱・門は くらく（CSS の フィルター。SVG の フィルターは 重いので つかわない） */
const LOCKED_LOOK = { filter: "brightness(.45) saturate(.35)" } as const;

const GEM: Record<StageNode["status"], string> = {
  CLEARED: "url(#gem-emerald)",
  AVAILABLE: "url(#gem-sapphire)",
  WAIT_TOMORROW: "url(#gem-amethyst)",
  LOCKED: "url(#gem-obsidian)",
};

/** ふくしゅうクエストの しるし（✓ = クリアした・？ = まだ） */
export const checkMark = (status: StageNode["status"]): string => (status === "CLEARED" ? "✓" : "?");

/**
 * 改善ループ 38: ビリモと「ここ！」の 場所 ＝ いつも ステージの よこ（パーティと はんたい がわ）。
 * まえは 100 上（ワールドの さいしょだけ よこ）で、1つ まえの ステージ（96 上・もう クリアした レッスン）の よこに 見えた。
 */
export function herePosition(p: { x: number; y: number }): { birimo: { x: number; y: number }; tag: { x: number; y: number } } {
  const x = p.x > W / 2 ? p.x + 30 : p.x - 76;
  return { birimo: { x, y: p.y - 8 }, tag: { x: x + 23, y: p.y - 16 } };
}

function Node({ n }: { n: StageNode }) {
  const gem = n.type === "BOSS" && n.status === "AVAILABLE" ? "url(#gem-ruby)" : GEM[n.status];
  const lit = n.status !== "LOCKED";
  switch (n.type) {
    case "LESSON":
      return (
        <g>
          <ellipse cy={26} rx={28} ry={7} fill="url(#ao-floor)" />
          {lit && <circle r={40} fill="url(#g-magic)" opacity={n.status === "AVAILABLE" ? 0.75 : 0.3} className={n.status === "AVAILABLE" ? "pulse-glow" : undefined} />}
          <circle r={30} fill="url(#metal-gold)" />
          <circle r={27} fill="none" stroke="#2a1a03" strokeWidth={1.5} />
          <circle r={24} fill={gem} />
          <circle r={24} fill="url(#shade-sphere)" opacity={0.5} />
          <ellipse cx={-8} cy={-11} rx={9} ry={5} fill="url(#spec)" transform="rotate(-30 -8 -11)" />
          <text y={7} textAnchor="middle" fontSize={19} fontWeight={900} fill={lit ? "#fffbe6" : "#9a9a8a"} style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,.55)", strokeWidth: 3 }}>{n.lessonNo}</text>
        </g>
      );
    case "CHECK":
      return (
        <g>
          <ellipse cy={16} rx={14} ry={4} fill="url(#ao-floor)" />
          <path d="M0 -16 L14 -4 L8 14 L-8 14 L-14 -4 Z" fill={gem} stroke="url(#metal-gold)" strokeWidth={2.5} strokeLinejoin="round" />
          <path d="M0 -16 L4 -4 L-4 -4 Z M-14 -4 L-4 -4 L-8 14 Z" fill="#fff" opacity={0.3} />
          {/* 改善ループ 38: ✓ は できた もの だけ。まえは まだの ふくしゅうクエストも ✓ で「もう できた」に 見えた */}
          <text y={6} textAnchor="middle" fontSize={11} fontWeight={900} fill="#fff">{checkMark(n.status)}</text>
        </g>
      );
    case "MINI":
      return (
        <g>
          <ellipse cy={20} rx={28} ry={6} fill="url(#ao-floor)" />
          {lit && <circle r={36} fill="url(#g-magic)" opacity={0.45} className="pulse-glow" />}
          {propArt("chest-closed") ? (
            <g transform="translate(0 21)"><PropImage k="chest-closed" w={54} style={lit ? undefined : LOCKED_LOOK} /></g>
          ) : <ChestSvg lit={lit} />}
        </g>
      );
    case "BOSS":
      return (
        <g>
          {n.status === "AVAILABLE" && <circle r={60} fill="#ff4f5a" opacity={0.28} filter="url(#f-glow-soft)" className="pulse-glow" />}
          <ellipse cy={30} rx={48} ry={9} fill="url(#ao-floor)" />
          {propArt("boss-gate") ? (
            <>
              <g transform="translate(0 31)"><PropImage k="boss-gate" w={76} style={lit ? undefined : LOCKED_LOOK} /></g>
              {/* 門の とびらの 宝石の 上に ステージの 色（ひらいた＝赤 など） */}
              <circle cy={-10} r={6.5} fill={gem} stroke="url(#metal-gold)" strokeWidth={1.5} opacity={0.9} />
            </>
          ) : (
            <>
              <g transform="translate(0 30)" opacity={lit ? 1 : 0.55}><TempleGate s={0.42} glow={lit} /></g>
              <circle cy={-6} r={9} fill={gem} stroke="url(#metal-gold)" strokeWidth={2} />
            </>
          )}
          <text y={52} textAnchor="middle" fontSize={11} fontWeight={900} fill="#ffd96a" style={{ paintOrder: "stroke", stroke: "#000", strokeWidth: 3 }}>BOSS</text>
        </g>
      );
  }
}

/** 絵が ない ときの 宝箱（今までの SVG） */
function ChestSvg({ lit }: { lit: boolean }) {
  return (
        <g>
          <rect x={-22} y={-4} width={44} height={24} rx={3} fill={lit ? "#7a3a12" : "#3a2c22"} />
          <path d="M-22 -4 Q0 -26 22 -4 Z" fill={lit ? "#9a4e1c" : "#4a3a2c"} />
          <rect x={-22} y={-4} width={44} height={24} rx={3} fill="url(#shade-cyl)" />
          <path d="M-22 -4 Q0 -26 22 -4" fill="url(#shade-top)" />
          {[-14, 14].map((x) => <rect key={x} x={x - 2.5} y={-17} width={5} height={37} fill="url(#metal-gold)" />)}
          <rect x={-22} y={-1} width={44} height={4} fill="url(#metal-gold)" />
          <rect x={-5} y={-3} width={10} height={11} rx={2} fill="url(#metal-gold)" />
          <circle cy={2} r={1.6} fill="#2a1a03" />
        </g>
  );
}

/** 現在地 ＝「きょうのクエスト」と おなじ ステージ（domain/progression.ts の pickCurrent） */
function currentIndex(list: readonly StageNode[]): number {
  const cur = pickCurrent(list);
  return cur ? list.indexOf(cur) : -1;
}

/** 見せる ワールドの はんい（いまの ワールド ± WORLD_WINDOW。ボタンで まえ・あとに ふやす） */
export function visibleWorldRange(nodes: readonly StageNode[], extra: { before: number; after: number } = { before: 0, after: 0 }): { from: number; to: number; first: number; last: number } {
  if (nodes.length === 0) return { from: 1, to: 1, first: 1, last: 1 };
  const first = nodes[0].world;
  const last = nodes[nodes.length - 1].world;
  const cur = nodes[currentIndex(nodes)]?.world ?? (nodes.every((n) => n.status === "CLEARED") ? last : first);
  return { from: Math.max(first, cur - WORLD_WINDOW - extra.before), to: Math.min(last, cur + WORLD_WINDOW + extra.after), first, last };
}

/** 改善ループ 2: ステージの 名前と じょうたい（読み上げソフト用。まえは「mini-1-5 AVAILABLE」の ような 中の きごうだった） */
const STATUS_JA: Record<StageNode["status"], string> = { CLEARED: "クリアした", AVAILABLE: "あそべる", WAIT_TOMORROW: "あした ひらく", LOCKED: "まだ ひらいて いない" };
const TYPE_JA: Record<StageNode["type"], string> = { LESSON: "レッスン", CHECK: "ふくしゅうクエスト", MINI: "まとめテスト", BOSS: "BOSS ボステスト" }; // 門に 見える 文字「BOSS」も 入れる（WCAG 2.5.3）
export const stageLabelJa = (n: Pick<StageNode, "type" | "status" | "lessonNo">): string => `${TYPE_JA[n.type]} ${n.lessonNo}（${STATUS_JA[n.status]}）`;

/** あそべない ステージを おした ときの ことば（あそべる ときは null）。nextLesson: きょう まだ すすめる レッスンが あるか */
export function stageTapNote(n: Pick<StageNode, "type" | "status">, nextLesson = true, dayDone = false): string | null {
  // loop131: おうちの方の「1日の 回数」を つかいきった 日は あたらしい レッスンに 入らない（入っても「ここまで」だけの ページ）。おさらい・テストは できる
  if (dayDone && n.type === "LESSON" && n.status === "AVAILABLE") return "🌙 きょうの あたらしい レッスンは ここまで！ また あした あそぼうね（クリアした レッスンの おさらいは できるよ）";
  if (n.status === "WAIT_TOMORROW") return `🌙 この ふくしゅうクエストは あした ひらくよ！${nextLesson ? " きょうは つぎの レッスンに すすめるよ" : ""}`;
  if (n.status !== "LOCKED") return null;
  return n.type === "LESSON" ? "🔒 まだ ひらいて いないよ。「ここ！」の ステージから じゅんばんに すすもう" : "🔒 ここまでの レッスンを クリアすると ひらくよ";
}

/** dayDone: おうちの方の「1日の 回数」を つかいきった（あたらしい レッスンは あした） */
export function WorldMap({ nodes, autoScroll = true, dayDone = false }: { nodes: StageNode[]; autoScroll?: boolean; dayDone?: boolean }) {
  const allNodes = useMemo(() => nodes ?? [], [nodes]);
  const [extra, setExtra] = useState({ before: 0, after: 0 });
  const range = visibleWorldRange(allNodes, extra);
  const shown = useMemo(() => allNodes.filter((n) => n.world >= range.from && n.world <= range.to), [allNodes, range.from, range.to]);
  const more = "block w-full bg-black/60 py-2 text-sm font-black text-[var(--volt)]";
  const [nearRef, near] = useNear();
  useStopMapArtOnLeave(nearRef);
  return (
    <MapArtNear.Provider value={near}>
    <div ref={nearRef}>
      {range.from > range.first && (
        <button type="button" className={more} onClick={() => setExtra((e) => ({ ...e, before: e.before + WORLD_STEP }))}>
          ▲ まえの ワールドも みる（ワールド{Math.max(range.first, range.from - WORLD_STEP)}〜）
        </button>
      )}
      <MapSvg nodes={shown} current={pickCurrent(allNodes)} scrollKey={allNodes} autoScroll={autoScroll} nextLesson={!dayDone && allNodes.some((n) => n.type === "LESSON" && n.status === "AVAILABLE")} dayDone={dayDone} />
      {range.to < range.last && (
        <button type="button" className={more} onClick={() => setExtra((e) => ({ ...e, after: e.after + WORLD_STEP }))}>
          ▼ さきの ワールドを のぞく（〜ワールド{Math.min(range.last, range.to + WORLD_STEP)}）
        </button>
      )}
    </div>
    </MapArtNear.Provider>
  );
}

function MapSvg({ nodes: safeNodes, current, scrollKey, autoScroll, nextLesson, dayDone = false }: { nodes: StageNode[]; current: StageNode | null; scrollKey: unknown; autoScroll: boolean; nextLesson: boolean; dayDone?: boolean }) {
  const router = useRouter();
  const k = useK();
  const artNear = useContext(MapArtNear);
  const currentRef = useRef<SVGGElement>(null);
  // おした ステージの ことばは 下の メニューの 上に 4秒 出す（ブラウザの alert は サイトの URL が 出て こわい）
  const [note, setNote] = useState<{ text: string } | null>(null);
  useEffect(() => {
    if (!note) return;
    const id = setTimeout(() => setNote(null), 4000);
    return () => clearTimeout(id);
  }, [note]);
  const pts = layoutStages(safeNodes);
  const height = pts.length ? pts[pts.length - 1].y + 90 + STEP : TOP + 90;

  // 現在地へ スクロールするのは マップの データが かわったときだけ（「まえの ワールドも みる」で もどされないように）
  useEffect(() => {
    if (autoScroll) currentRef.current?.scrollIntoView({ block: "center", behavior: scrollBehavior() });
  }, [scrollKey, autoScroll]);

  const path = pts.map((p, i) => (i === 0 ? `M${p.x},${p.y}` : `Q${(pts[i - 1].x + p.x) / 2 + (i % 2 ? 30 : -30)},${(pts[i - 1].y + p.y) / 2} ${p.x},${p.y}`)).join(" ");

  const open = (n: StageNode) => {
    const why = stageTapNote(n, nextLesson, dayDone);
    if (why) return setNote({ text: why });
    stopPendingMapArt();
    if (n.type === "LESSON") return router.push(`/lesson/${n.lessonNo}`);
    if (n.assessmentId) router.push(`/test/${encodeURIComponent(n.assessmentId)}`);
  };

  const curIdx = current ? safeNodes.indexOf(current) : -1;

  // run18: レリーフの かべの 場所（4 ステージに 1 つ）。モンスター・クリスタルは かべに 重なる ときは おかない
  const reliefs = new Map<number, { x: number; y: number; variant: ReliefVariant; box: Box }>();
  pts.forEach((p, i) => {
    if (i % 4 !== 2) return;
    const side = p.x > W / 2 ? -1 : 1;
    const x = clampX(W / 2 + side * (120 + ((i * 29) % 30)), RELIEF_W / 2);
    const y = p.y + 52;
    const variant: ReliefVariant = i % 8 === 2 ? "relief-wall-a" : "relief-wall-b";
    const h = propHeight(variant, RELIEF_W) ?? RELIEF_W * 0.66;
    reliefs.set(i, { x, y, variant, box: { x0: x - RELIEF_W / 2, x1: x + RELIEF_W / 2, y0: y - h, y1: y } });
  });
  const hitsRelief = (b: Box) => [...reliefs.values()].some((r) => overlaps(r.box, b));

  return (
    <>
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-40 flex justify-center px-4">
      {note && <p className="card max-w-sm px-4 py-3 text-center text-base font-black leading-snug" data-testid="stage-note">{note.text}</p>}
    </div>
    <svg viewBox={`0 0 ${W} ${height}`} className="w-full" role="list" aria-label="ぼうけんマップ">
      <defs>
        <linearGradient id="world-banner-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity={0.95} /><stop offset="55%" stopColor="#fff" stopOpacity={0.85} /><stop offset="100%" stopColor="#fff" stopOpacity={0} />
        </linearGradient>
        <mask id="world-banner-fade" maskContentUnits="objectBoundingBox"><rect width={1} height={1} fill="url(#world-banner-grad)" /></mask>
      </defs>
      {/* ワールドごとの地形 */}
      {[...new Set(safeNodes.map((n) => n.world))].map((w) => {
        const idx = safeNodes.map((n, i) => (n.world === w ? i : -1)).filter((i) => i >= 0);
        if (idx.length === 0) return null;
        const y0 = pts[idx[0]].y - 110;
        // つぎの ワールドの 色と すきまが できない ように、さかいめの すきまの ぶんまで のばす
        const y1 = pts[idx[idx.length - 1]].y + (idx[idx.length - 1] === pts.length - 1 ? 80 : STEP + WORLD_GAP - 110);
        const wp = propsOfWorld(w);
        const t = themeOfWorld(w);
        return (
          <g key={w}>
            <linearGradient id={`world-${w}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={t.top} /><stop offset="100%" stopColor={t.bottom} />
            </linearGradient>
            <rect x={0} y={y0} width={W} height={y1 - y0} fill={`url(#world-${w})`} />
            {/* run17: ワールドの 入り口に その 場所の 3DCG 風の 絵（下は ワールドの 色に とける） */}
            {banner(w) && artNear && (
              <image href={banner(w)} x={0} y={y0} width={W} height={BANNER_H} preserveAspectRatio="xMidYMid slice" mask="url(#world-banner-fade)" />
            )}
            {/* 奥の木（ワールドに 合う 木・少し くらく）とレリーフ壁・霧を交互に */}
            {idx.map((i) => {
              const p = pts[i];
              const side = p.x > W / 2 ? -1 : 1;
              const x = W / 2 + side * (120 + ((i * 29) % 30));
              if (i % 4 === 0) {
                return (
                  <At key={`t${i}`} x={clampX(x, 30)} y={p.y + 62}>
                    <PropImage k={wp.trees[0]} w={70} flip={i % 8 === 4} opacity={0.9} style={{ filter: "brightness(.72) saturate(.9)" }}
                      fallback={<g opacity={0.75}><AncientTree s={0.75} depth="far" seed={i} /></g>} />
                  </At>
                );
              }
              const r = reliefs.get(i);
              if (r) {
                if (!artNear) return null;
                // 文字は ワールドの 文字を じゅんばんに（4 ステージに 1 つ なので i / 4 で かぞえる）
                return (
                  <At key={`r${i}`} x={r.x} y={r.y}>
                    <ReliefWallArt w={RELIEF_W} variant={r.variant} glyphs={t.glyphs[Math.floor(i / 4) % t.glyphs.length]} glow={i % 8 === 2} />
                  </At>
                );
              }
              // 道と同じ側の画面のふち: 手前の大きな木（半分 画面の そと）
              return (
                <At key={`n${i}`} x={side < 0 ? W - 8 : 8} y={p.y + 118}>
                  <PropImage k={wp.trees[1]} w={104} flip={side < 0} style={{ filter: "brightness(.85)" }}
                    fallback={<At x={side < 0 ? 26 : -26} y={2} opacity={0.85}><AncientTree s={0.7} depth="near" seed={i + 3} /></At>} />
                </At>
              );
            })}
            {/* 霧は うすく（帯が 線に 見えない ように） */}
            {idx.filter((i) => i % 3 === 0).map((i) => <Fog key={`f${i}`} y={pts[i].y + 40} w={W} opacity={0.08} />)}
          </g>
        );
      })}

      {/* 石の参道（影→石→金のルーンの光） */}
      <path d={path} fill="none" stroke="#000" strokeOpacity={0.5} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" transform="translate(0 4)" />
      <path d={path} fill="none" stroke="#2f5a34" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
      <path d={path} fill="none" stroke="#6e5f45" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
      <path d={path} fill="none" stroke="#a8946c" strokeWidth={20} strokeLinejoin="round" strokeDasharray="18 3" />
      <path d={path} fill="none" stroke="#fff1c9" strokeOpacity={0.18} strokeWidth={6} strokeLinejoin="round" transform="translate(-2 -2)" />
      <path d={path} fill="none" stroke="#ffd96a" strokeOpacity={0.35} strokeWidth={3} strokeLinecap="round" filter="url(#f-bloom-gold)" />

      {/* ワールド名のメタルプレート（run18: 参道の 上に 出す。参道に 文字が かくれない ように） */}
      {[...new Set(safeNodes.map((n) => n.world))].map((w) => {
        const first = safeNodes.findIndex((n) => n.world === w);
        return (
          <g key={`plate${w}`} transform={`translate(${W / 2} ${pts[first].y - 70})`}>
            <rect x={-132} y={-19} width={264} height={36} rx={10} fill="url(#metal-gold)" />
            <rect x={-129} y={-16} width={258} height={30} rx={8} fill="#08150f" opacity={0.92} />
            <text y={5} textAnchor="middle" fontSize={14} fontWeight={900} fill="#f2cf6a" letterSpacing={1}>WORLD {w}・{worldNameFor(w, k)}</text>
          </g>
        );
      })}

      {/* 道ばたにひそむモンスターと手前のシダ */}
      <g filter="url(#f-rim)">
        {safeNodes.map((n, i) => {
          if (i % 3 !== 1 || !artNear) return null;
          const t = themeOfWorld(n.world);
          const p = pts[i];
          const side = p.x > W / 2 ? -1 : 1;
          const x = Math.max(40, Math.min(W - 40, W / 2 + side * (86 + ((i * 37) % 40))));
          const s = 0.44 + ((i * 13) % 10) / 100;
          if (hitsRelief({ x0: x - 50 * s, x1: x + 50 * s, y0: p.y + 30 - 100 * s, y1: p.y + 30 })) return null;
          return (
            <g key={`m${i}`} transform={`translate(${x - 50 * s} ${p.y + 30 - 100 * s})`}>
              <g transform={`scale(${s})${side < 0 ? " translate(100 0) scale(-1 1)" : ""}`}><MonsterArt id={t.monsters[i % t.monsters.length]} flip={side < 0} small /></g>
            </g>
          );
        })}
      </g>
      {safeNodes.map((_, i) => {
        if (i % 3 !== 2) return null;
        const p = pts[i];
        const side = p.x > W / 2 ? -1 : 1;
        const gems = ["sapphire", "amethyst", "emerald", "topaz"] as const;
        const gem = gems[i % 4];
        const cx = Math.max(34, Math.min(W - 34, W / 2 + side * 72));
        if (hitsRelief({ x0: cx - 17, x1: cx + 17, y0: p.y + 6, y1: p.y + 46 })) return null;
        return (
          <At key={`cr${i}`} x={cx} y={p.y + 46}>
            <PropImage k={`crystal-${gem}`} w={34} flip={i % 2 === 0} fallback={<Crystals s={0.55} gem={gem} />} />
          </At>
        );
      })}
      {safeNodes.map((n, i) => {
        if (i % 5 !== 3) return null;
        const p = pts[i];
        const left = p.x > W / 2;
        const fallback = <Fern s={0.55} flip={!left} />;
        // 海・砂漠・空などの ワールドには 草を おかない（絵が ない ときは 今までどおり SVG の シダ）
        const ground = propsOfWorld(n.world).ground;
        if (!ground && propArt("fern-a")) return null;
        return (
          <At key={`fern${i}`} x={left ? 14 : W - 14} y={p.y + 62} opacity={0.95}>
            <PropImage k={ground ?? "fern-a"} w={66} flip={!left} fallback={fallback} />
          </At>
        );
      })}

      {/* ステージ */}
      {safeNodes.map((n, i) => {
        const p = pts[i];
        const isCurrent = i === curIdx;
        return (
          <g
            key={n.key}
            ref={isCurrent ? currentRef : undefined}
            role="listitem"
            data-stage={`${n.type === "LESSON" ? `レッスン${n.lessonNo}` : n.assessmentId ?? "テスト"} ${n.status}`}
            transform={`translate(${p.x} ${p.y})`}
          >
            {/* まだの ステージは Tab で とまらない（200 こ くらい ある ため） */}
            <g
              role="button"
              aria-label={stageLabelJa(n)}
              aria-current={isCurrent ? "step" : undefined}
              tabIndex={n.status === "LOCKED" ? -1 : 0}
              onClick={() => open(n)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(n); } }}
              className={n.status === "LOCKED" ? "cursor-not-allowed" : "cursor-pointer"}
            >
              <circle r={42} fill="transparent" />
              <Node n={n} />
              {n.status === "LOCKED" && n.type !== "BOSS" && <text x={18} y={-16} fontSize={12}>🔒</text>}
              {n.status === "WAIT_TOMORROW" && <text x={20} y={-18} fontSize={15}>🌙</text>}
            </g>
          </g>
        );
      })}

      {/* 現在地: スポットライトの中に立つパーティ */}
      {curIdx >= 0 && (() => {
        const p = pts[curIdx];
        const left = p.x > W / 2;
        const bx = left ? p.x - 150 : p.x + 38;
        const curNode = safeNodes[curIdx];
        const sleepy = curNode?.status === "WAIT_TOMORROW" || (dayDone && curNode?.type === "LESSON" && curNode.status === "AVAILABLE");
        const { birimo, tag } = herePosition(p);
        return (
          <g pointerEvents="none">
            <path d={`M${bx + 30} ${p.y - 170} L${bx + 70} ${p.y - 170} L${bx + 112} ${p.y + 30} L${bx - 12} ${p.y + 30} Z`} fill="#fff1c2" opacity={0.12} filter="url(#f-dof-2)" />
            <ellipse cx={bx + 50} cy={p.y + 28} rx={62} ry={9} fill="url(#g-magic)" opacity={0.5} />
            <g filter="url(#f-rim)">
              {([["riko", 0, 0.42], ["kiko", 66, 0.4], ["haru", 26, 0.5]] as const).map(([id, dx, s]) => (
                <g key={id} transform={`translate(${bx + dx} ${p.y + 30 - 170 * s})`}><g transform={`scale(${s})`}><Standing id={id} pose={id === "haru" ? "point" : "wave"} /></g></g>
              ))}
              <g transform={`translate(${birimo.x} ${birimo.y}) scale(0.46)`}><g className="bob"><BirimoArt mood={sleepy ? "sleepy" : "excited"} /></g></g>
            </g>
            <g transform={`translate(${tag.x} ${tag.y})`}>
              <rect x={-26} y={-14} width={52} height={20} rx={10} fill="#08150f" stroke="#e9b949" strokeWidth={1.5} />
              <text y={1} textAnchor="middle" fontSize={11} fontWeight={900} fill="#f2cf6a">{sleepy ? k("また明日", "また あした") : "ここ！"}</text>
            </g>
          </g>
        );
      })()}
      <Motes w={W} h={height} n={Math.min(60, 8 + safeNodes.length)} seed={5} />
    </svg>
    </>
  );
}
