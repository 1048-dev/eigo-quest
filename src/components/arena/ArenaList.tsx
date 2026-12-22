"use client";
/**
 * ふくしゅうアリーナの 一覧（/arena が データを 読んだ あとに 描く。改善ループ 55 で ページから 分けた: テストで 描いて たしかめる ため）。
 */
import { Fragment, useState } from "react";
import Link from "next/link";
import { HeroScene } from "@/components/scene/HeroScene";
import { PeekMonster } from "@/components/scene/Peek";
import { OfflineNote } from "@/components/common/OfflineNote";
import { CompanionBubble } from "@/components/game/CompanionBubble";
import { MonsterFigure } from "@/components/characters/MonsterArt";
import { Portrait } from "@/components/characters/CharacterArt";
import type { MapResponse } from "@/lib/api/contracts";
import { COIN_RULES } from "@/lib/domain/config";
import type { CharacterId } from "@/lib/game/characters";
import { gradeBand } from "@/lib/curriculum/stages";
import { useK, useKanaMode } from "@/lib/kana/KanaMode";

const MODES: { mode: string; label: string; buddy: CharacterId }[] = [
  { mode: "MIXED", label: "ミックス", buddy: "haru" },
  { mode: "LISTENING", label: "リスニング", buddy: "birimo" },
  { mode: "SPEAKING", label: "はつおん", buddy: "riko" },
  { mode: "WRITING", label: "ひっき", buddy: "kiko" },
];
const ARENA_BOSSES = ["mon-006", "mon-056", "mon-091"];
/** はじめに 見せる ひらいた アリーナの 数（あたらしい じゅん） */
const RECENT_ARENAS = 3;

export function ArenaList({ arenas, offline }: { arenas: MapResponse["arenas"]; offline: boolean }) {
  const [showOlder, setShowOlder] = useState(false);
  const k = useK();
  // loop154: 1・2年（かなモード）の 子は L400 より さきの アリーナでも タイプしない →「ひっき」は 出さない（サーバーも 書く 問題を きく 問題に かえる）
  const kanaKid = useKanaMode();
  const noWriting = (end: number) => kanaKid || gradeBand(end) === "listen";

  // 改善ループ 2: あたらしく ひらいた アリーナを 上に。まだの アリーナは つぎの 2つ だけ 見せる（まえは 古い じゅんで 🔒 も ぜんぶ ならび、スマホで 画面 20まい ぶん）
  const all = arenas.map((a, i) => ({ a, i }));
  const locked = all.filter((x) => !x.a.unlocked);
  // 改善ループ 10: 6年の 子（L1104）は ひらいた アリーナが 71こ（画面 25まい ぶん）。いちばん あたらしい アリーナが それまでの ぜんぶを ふくむので、
  // あたらしい 3つ だけ 見せて、ふるい ものは ボタンで
  const open = all.filter((x) => x.a.unlocked).reverse();
  const older = showOlder ? [] : open.slice(RECENT_ARENAS);
  const shown = [...open.filter((x) => !older.includes(x)), ...locked.slice(0, 2)];
  // 改善ループ 55: はじめの 1か月（L30 の ボスまで）は 1つも ひらいて いない。まえは「1かい 🪙… もらえるビリ！」と 🔒 だけで、どうすれば ひらくか どこにも なかった
  // （下の あんないは「アリーナが 0こ」の ときだけで、まだの アリーナも いつも とどくので 出なかった）
  const none = open.length === 0;
  return (
    <div className="space-y-5">
      <HeroScene title="ふくしゅうアリーナ" subtitle={none ? "Lesson 30 の ボスを たおすと ひらくよ" : "なんどでも ちょうせんOK！"} variant="arena" />
      <OfflineNote show={offline} note="コインは きろくされないよ" />
      <CompanionBubble line={none ? { mood: "cheer", text: "アリーナは まだ おやすみビリ。ぼうけんを すすめて、いっしょに あけに いこうビリ！" } : { mood: "excited", text: `1かい 🪙${COIN_RULES.arenaPlay}（1にち ${COIN_RULES.arenaFullRewardPlaysPerDay}かい まで）もらえるビリ！わすれかけの もんだいが でやすいビリ。` }} />

      {none && (
        <div className="card rpg-rivets relative mt-10 flex items-center gap-3 p-5">
          <PeekMonster id="mon-006" size={64} />
          <MonsterFigure id="mon-006" size={64} />
          <p className="font-bold">Lesson 30 のボス<span className="whitespace-nowrap">「アンブラ・ドラゴン」</span>を たおすと、アリーナが ひらくよ！</p>
        </div>
      )}
      {none && <Link href="/map" className="btn btn-primary block text-center">マップへ ▶</Link>}

      {shown.map(({ a, i }, j) => (<Fragment key={a.assessment.id}>
        {/* ふるい アリーナの ボタンは ひらいた アリーナの すぐ あと（まだの アリーナの 前） */}
        {older.length > 0 && j === RECENT_ARENAS && (
          <button type="button" className="btn btn-ghost w-full py-3 text-sm" data-testid="arena-older" onClick={() => setShowOlder(true)}>
            ▼ まえの アリーナも みる（あと {older.length}こ）
          </button>
        )}
        <div key={a.assessment.id} className={`card rpg-rivets relative mt-10 p-4 ${a.unlocked ? "" : "opacity-60"}`}>
          <PeekMonster id={ARENA_BOSSES[i % ARENA_BOSSES.length]} flip size={60} />
          <p className="font-title text-lg text-[var(--gold-dark)]">{a.unlocked ? "🏟️" : "🔒"} {k(a.titleJa, a.titleKana || a.titleJa)}</p>
          {!a.unlocked && <p className="mt-1 text-sm font-bold">Lesson {a.assessment.rangeEnd} の ボスを たおすと ひらくよ</p>}
          {a.unlocked && (
            <div className={`mt-3 grid gap-2 ${noWriting(a.assessment.rangeEnd) ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-4"}`}>
              {/* run19 P1: 1・2年（L1〜400 の アリーナ）は タイプしない →「ひっき」は 出さない */}
              {MODES.filter((m) => m.mode !== "WRITING" || !noWriting(a.assessment.rangeEnd)).map((m) => (
                <Link key={m.mode} href={`/test/${encodeURIComponent(a.assessment.id)}?mode=${m.mode}`}
                  className="btn btn-tight whitespace-nowrap px-1 py-2 text-sm">
                  <span className="flex flex-col items-center gap-1"><Portrait id={m.buddy} size={34} />{m.label}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </Fragment>))}
      {older.length > 0 && shown.length === RECENT_ARENAS && (
        <button type="button" className="btn btn-ghost w-full py-3 text-sm" data-testid="arena-older" onClick={() => setShowOlder(true)}>
          ▼ まえの アリーナも みる（あと {older.length}こ）
        </button>
      )}
      {/* 改善ループ 125: 「ボスを たおすと、あと 66この アリーナが ひらくよ」は 1 回で 66 こ ひらく ように 読めた → ボスの たびに ふえる と いう */}
      {locked.length > 2 && <p className="text-center text-sm font-bold text-[var(--on-dark-2)]" data-testid="arena-more-later">🔒 この さきも ボスを たおす たびに アリーナが ふえるよ（ぜんぶで あと {locked.length - 2}こ）</p>}
    </div>
  );
}
