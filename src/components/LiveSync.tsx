"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

export function LiveSync({ intervalMs = 5000 }: { intervalMs?: number }) {
  const router = useRouter();
  const lastVersionRef = useRef<string | null>(null);

  useEffect(() => {
    let active = true;

    async function checkVersion() {
      try {
        const res = await fetch("/api/version", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as { version?: string };
        if (!active || !data.version) return;

        if (lastVersionRef.current === null) {
          lastVersionRef.current = data.version;
          return;
        }

        if (lastVersionRef.current !== data.version) {
          lastVersionRef.current = data.version;
          router.refresh();
        }
      } catch {
        // Ignore transient network errors during polling
      }
    }

    checkVersion();
    const timer = setInterval(checkVersion, intervalMs);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [intervalMs, router]);

  return null;
}
