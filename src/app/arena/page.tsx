"use client";
import { useEffect, useState } from "react";
import { ArenaList } from "@/components/arena/ArenaList";
import { apiGet } from "@/lib/api/client";
import { offlineMap } from "@/lib/offline";
import { AwayCard } from "@/components/common/AwayCard";
import { hasAccountMark } from "@/lib/auth/accountMark";
import { readLocalProgress } from "@/lib/offline/localProgress";
import { MapResponseSchema, type MapResponse } from "@/lib/api/contracts";

export default function ArenaPage() {
  const [arenas, setArenas] = useState<MapResponse["arenas"] | null>(null);
  const [offline, setOffline] = useState(false);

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

  return <ArenaList arenas={arenas} offline={offline} />;
}
