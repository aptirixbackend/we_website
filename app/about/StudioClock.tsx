"use client";

import { useEffect, useState } from "react";

/* The time where we are, because "Chennai" means nothing to somebody deciding whether to ring.
 *
 * It renders empty on the server and fills in after mount: a clock rendered on the server is a
 * guaranteed hydration mismatch, and the box is sized by its own text so nothing moves when the
 * time arrives. The working-hours line is the useful half — it answers whether anyone is at a
 * desk right now, which is the actual question behind looking up a time zone.
 */
const TZ = "Asia/Kolkata";

function readClock() {
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: TZ, hour: "2-digit", minute: "2-digit", hour12: false,
  }).format(now);
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TZ, weekday: "short", hour: "numeric", hour12: false,
  }).formatToParts(now);
  const day = parts.find((p) => p.type === "weekday")?.value ?? "";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const weekday = !["Sat", "Sun"].includes(day);
  return { time, open: weekday && hour >= 9 && hour < 19 };
}

export default function StudioClock() {
  const [c, setC] = useState<{ time: string; open: boolean } | null>(null);

  useEffect(() => {
    // the first read is scheduled rather than called here: a setState in an effect body is a
    // cascading render, and the clock is one frame late either way
    const raf = requestAnimationFrame(() => setC(readClock()));
    const id = window.setInterval(() => setC(readClock()), 20000);
    return () => { cancelAnimationFrame(raf); window.clearInterval(id); };
  }, []);

  return (
    <p className="studio-clock" aria-live="off">
      <span className="studio-dot" data-on={c?.open ? "1" : "0"} aria-hidden="true" />
      {c ? (
        <>
          <b>{c.time}</b> in Chennai —{" "}
          {c.open ? "someone is at a desk" : "we’ll reply in the morning"}
        </>
      ) : (
        <span className="studio-wait">Chennai, India</span>
      )}
    </p>
  );
}
