"use client";
import { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import { HeroScene } from "@/components/scene/HeroScene";
import { PeekMonster } from "@/components/scene/Peek";
import { OfflineNote } from "@/components/common/OfflineNote";
import { CompanionBubble } from "@/components/game/CompanionBubble";
import { MonsterFigure } from "@/components/characters/MonsterArt";
import { Portrait } from "@/components/characters/CharacterArt";
import { apiGet } from "@/lib/api/client";
import { offlineMap } from "@/lib/offline";
import { AwayCard } from "@/components/common/AwayCard";
import { hasAccountMark } from "@/lib/auth/accountMark";
import { readLocalProgress } from "@/lib/offline/localProgress";
import { MapResponseSchema, type MapResponse } from "@/lib/api/contracts";
import { COIN_RULES } from "@/lib/domain/config";
import type { CharacterId } from "@/lib/game/characters";
import { gradeBand } from "@/lib/curriculum/stages";
import { useK } from "@/lib/kana/KanaMode";

const MODES: { mode: string; label: string; buddy: CharacterId }[] = [
  { mode: "MIXED", label: "ミックス", buddy: "haru" },
  { mode: "LISTENING", label: "リスニング", buddy: "birimo" },
  { mode: "SPEAKING", label: "はつおん", buddy: "riko" },
  { mode: "WRITING", label: "ひっき", buddy: "kiko" },
];
const ARENA_BOSSES = ["mon-006", "mon-056", "mon-091"];
/** はじめに 見せる ひらいた アリーナの 数（あたらしい じゅん） */
const RECENT_ARENAS = 3;

export default function ArenaPage() {
  const [arenas, setArenas] = useState<MapResponse["arenas"] | null>(null);
  const [offline, setOffline] = useState(false);
  const [showOlder, setShowOlder] = useState(false);
  const k = useK();

  useEffect(() => {
    let alive = true;
    apiGet("/api/map", MapResponseSchema).then((r) => {
      if (!alive) return;
      const d = r.ok && !r.data.offline && (r.data.arenas ?? []).length > 0 ? r.data : offlineMap(new Date(), readLocalProgress());
      setArenas(d.arenas ?? []);
      setOffline(!!d.offline);
    });
    return () => { alive = false; };
  }, []);

  if (!arenas) return <p className="rpg-title p-8 text-center text-xl">アリーナを よみこみちゅう…</p>;

  // 改善ループ 26: ログインした 子に「0こ・🔒」の 画面を 見せない（きろくが きえた ように 見えた）
  if (offline && hasAccountMark()) return <AwayCard testId="page-away" note="いままでの きろくは ちゃんと のこって いるよ。" back={{ href: "/map", label: "マップへ" }} />;

  // 改善ループ 2: あたらしく ひらいた アリーナを 上に。まだの アリーナは つぎの 2つ だけ 見せる（まえは 古い じゅんで 🔒 も ぜんぶ ならび、スマホで 画面 20まい ぶん）
  const all = arenas.map((a, i) => ({ a, i }));
  const locked = all.filter((x) => !x.a.unlocked);
  // 改善ループ 10: 6年の 子（L1104）は ひらいた アリーナが 71こ（画面 25まい ぶん）。いちばん あたらしい アリーナが それまでの ぜんぶを ふくむので、
  // あたらしい 3つ だけ 見せて、ふるい ものは ボタンで
  const open = all.filter((x) => x.a.unlocked).reverse();
  const older = showOlder ? [] : open.slice(RECENT_ARENAS);
  const shown = [...open.filter((x) => !older.includes(x)), ...locked.slice(0, 2)];
  return (
    <div className="space-y-5">
      <HeroScene title="ふくしゅうアリーナ" subtitle="なんどでも ちょうせんOK！" variant="arena" />
      <OfflineNote show={offline} note="コインは きろくされないよ" />
      <CompanionBubble line={{ mood: "excited", text: `1かい 🪙${COIN_RULES.arenaPlay}（1にち ${COIN_RULES.arenaFullRewardPlaysPerDay}かい まで）もらえるビリ！わすれかけの もんだいが でやすいビリ。` }} />

      {arenas.length === 0 && (
        <div className="card rpg-rivets relative mt-10 flex items-center gap-3 p-5">
          <PeekMonster id="mon-006" size={64} />
          <MonsterFigure id="mon-006" size={64} />
          <p className="font-bold">Lesson 30 のボス「アンブラ・ドラゴン」をたおすと、アリーナが ひらくよ！</p>
        </div>
      )}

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
          {a.unlocked && (
            <div className={`mt-3 grid gap-2 ${gradeBand(a.assessment.rangeEnd) === "listen" ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-4"}`}>
              {/* run19 P1: 1・2年（L1〜400 の アリーナ）は タイプしない →「ひっき」は 出さない */}
              {MODES.filter((m) => m.mode !== "WRITING" || gradeBand(a.assessment.rangeEnd) !== "listen").map((m) => (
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
      {locked.length > 2 && <p className="text-center text-sm font-bold text-[var(--on-dark-2)]">🔒 ボスを たおすと、あと {locked.length - 2}この アリーナが ひらくよ</p>}
    </div>
  );
}
