"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function PageViewTracker() {
  const pathname = usePathname();
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || lastTrackedPath.current === pathname) return;
    lastTrackedPath.current = pathname;
    void fetch("/api/analytics/visits", {
      method: "POST",
      keepalive: true,
      referrerPolicy: "no-referrer",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Visit tracking failed (${response.status}).`);
        }
      })
      .catch((error: unknown) => {
        console.error("Could not record the page visit.", error);
      });
  }, [pathname]);

  return null;
}
