import { useEffect, useState } from "react";

import { API_URL, WAKE_BANNER_DELAY_MS } from "@/lib/constants";

// "checking" -> "waking" (slow cold start) -> "ready", or "down" if unreachable
export function useServerStatus() {
  const [serverStatus, setServerStatus] = useState("checking");

  useEffect(() => {
    // Wake the free-tier backend as soon as the page opens, so it's warm by
    // the time the user has typed their first question.
    let cancelled = false;
    const bannerTimer = setTimeout(() => {
      if (!cancelled) setServerStatus((s) => (s === "checking" ? "waking" : s));
    }, WAKE_BANNER_DELAY_MS);

    fetch(`${API_URL}/health`)
      .then((res) => {
        if (!cancelled) setServerStatus(res.ok ? "ready" : "down");
      })
      .catch(() => {
        if (!cancelled) setServerStatus("down");
      })
      .finally(() => clearTimeout(bannerTimer));

    return () => {
      cancelled = true;
      clearTimeout(bannerTimer);
    };
  }, []);

  return serverStatus;
}
