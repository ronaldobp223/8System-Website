import { useEffect, useState } from "react";
import { DEFAULT_RELEASE, type ReleaseInfo } from "@/data/release";

let cached: ReleaseInfo | null = null;

export function useRelease(): ReleaseInfo {
  const [release, setRelease] = useState<ReleaseInfo>(cached ?? DEFAULT_RELEASE);

  useEffect(() => {
    if (cached) return;
    let active = true;
    fetch("./release.json", { cache: "no-cache" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Partial<ReleaseInfo> | null) => {
        if (!active || !data || !data.version) return;
        const merged: ReleaseInfo = { ...DEFAULT_RELEASE, ...data };
        cached = merged;
        setRelease(merged);
      })
      .catch(() => {
        // Keep fallback metadata
      });
    return () => {
      active = false;
    };
  }, []);

  return release;
}
