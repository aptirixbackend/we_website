"use client";

import { useEffect, useRef } from "react";

/* A number that counts up the first time it is seen.
 *
 * Writes to the DOM node directly rather than through state: a counter re-rendering React sixty
 * times a second to change one text node is the kind of thing that shows up later as jank. It
 * runs once, and under reduced motion the final value is simply there from the start.
 */
export default function CountUp({ to, duration = 1100 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!document.documentElement.classList.contains("motion")) { el.textContent = String(to); return; }

    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        // ease-out, so it decelerates into the final number instead of stopping dead
        el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });

    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, duration]);

  return <span ref={ref}>0</span>;
}
