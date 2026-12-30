"use client";

import { useEffect, useState } from "react";
import { Users } from "lucide-react";

export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function visit() {
      const response = await fetch("/api/visitors", {
        method: "POST",
        headers: { "X-Portfolio-Visit": "1" },
        signal: controller.signal,
      });
      if (!response.ok) return;
      const data = await response.json();
      if (Number.isSafeInteger(data.count)) setCount(data.count);
    }
    function start() {
      if (document.visibilityState !== "visible") return;
      document.removeEventListener("visibilitychange", start);
      // Serialize first loads in multiple tabs until the browser receives the cookie.
      const task = navigator.locks
        ? navigator.locks.request("portfolio-visit", { signal: controller.signal }, visit)
        : visit();
      void task.catch(() => { /* Leave the count unavailable when offline. */ });
    }
    document.addEventListener("visibilitychange", start);
    start();
    return () => {
      controller.abort();
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return (
    <div className="retro inline-flex items-center gap-3 border-2 border-foreground bg-card px-3 py-2 text-[10px] shadow-[3px_3px_0_var(--border)]"
      title="Estimated unique browsers. Repeat visits from the same browser are excluded for one year.">
      <Users aria-hidden="true" className="size-4 text-primary" />
      <span className="uppercase">Visitors</span>
      <span className="text-primary tabular-nums">
        {count === null ? <><span aria-hidden="true">--</span><span className="sr-only">Unavailable</span></> : count.toLocaleString("en-US")}
      </span>
    </div>
  );
}
