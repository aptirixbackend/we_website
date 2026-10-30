"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STATS = [
  { to: 3, suffix: "M+", l: "tasks handled by AI, hands-free" },
  { to: 50, suffix: "+", l: "businesses put on autopilot" },
  { to: 24, suffix: "/7", l: "always on, never calls in sick" },
  { to: 70, suffix: "%", l: "less time on repetitive work" },
];

export default function Stats({ heading = true }: { heading?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("motion")) return;
    gsap.registerPlugin(ScrollTrigger);
    const nums = Array.from(el.querySelectorAll<HTMLElement>(".stat-n"));
    nums.forEach((n) => { n.textContent = `0${n.dataset.suffix}`; });
    const st = ScrollTrigger.create({
      trigger: el, start: "top 85%", once: true,
      onEnter: () => nums.forEach((n, i) => {
        const o = { v: 0 }, to = Number(n.dataset.to);
        gsap.to(o, { v: to, duration: 1.8, delay: i * 0.08, ease: "power3.out", onUpdate: () => { n.textContent = `${Math.round(o.v)}${n.dataset.suffix}`; } });
      }),
    });
    return () => { st.kill(); nums.forEach((n) => { n.textContent = `${n.dataset.to}${n.dataset.suffix}`; }); };
  }, []);

  return (
    <section className="section dark" id="numbers" aria-labelledby="stats-title">
      <div className="wrap">
        {heading && (
          <div className="sec-head">
            <span className="pill" data-reveal>Proven by results</span>
            <h2 className="h2 grad" id="stats-title" data-split>Numbers our clients actually feel.</h2>
          </div>
        )}
        <div className="stats" ref={ref} data-reveal>
          {STATS.map((s) => (
            <div className="stat" key={s.l}>
              <p className="stat-n grad" data-to={s.to} data-suffix={s.suffix}>{s.to}{s.suffix}</p>
              <p className="stat-l">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
