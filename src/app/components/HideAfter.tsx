"use client";

import { useEffect, useState, type ReactNode } from "react";

/** setTimeout に渡せる最大値（2^31-1 ms ≒ 24.8日）。これを超えると即時に発火してしまう */
const MAX_TIMEOUT_MS = 2 ** 31 - 1;

/**
 * until（ISO 8601）を過ぎたら、ブラウザ側で中身を消す。
 * サーバー側でも同じ時刻で出し分けるが、トップは静的生成のまま（性能を変えないため force-dynamic にしない）。
 * 古いHTMLが配信されても、ここでクライアント側から消えれば足りる、という方針。
 *
 * - 初回描画は常に表示（サーバーHTMLと一致させ、ハイドレーション不一致を起こさない）。判定はマウント後
 * - 終了まで MAX_TIMEOUT_MS を超えるときは、上限以内で待って起きたら残りを再計算し、タイマーを張り直す（連鎖）
 * - タブがスリープ・非表示から戻ったとき（visibilitychange）にも再判定する
 */
export default function HideAfter({ until, children }: { until: string; children: ReactNode }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const deadline = Date.parse(until);
    if (Number.isNaN(deadline)) return;

    let timer: ReturnType<typeof setTimeout> | undefined;

    const check = () => {
      if (timer !== undefined) clearTimeout(timer);
      timer = undefined;
      const left = deadline - Date.now();
      if (left <= 0) {
        setHidden(true);
        document.removeEventListener("visibilitychange", onVisibilityChange);
        return;
      }
      timer = setTimeout(check, Math.min(left, MAX_TIMEOUT_MS));
    };

    function onVisibilityChange() {
      if (document.visibilityState === "visible") check();
    }

    document.addEventListener("visibilitychange", onVisibilityChange);
    check();

    return () => {
      if (timer !== undefined) clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [until]);

  return hidden ? null : <>{children}</>;
}
