"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STEPS = [
  { h: "Discover", p: "We map where your hours actually go and find the tasks AI can take over first.", t: "Week 1" },
  { h: "Design", p: "We design the agent or automation around your real workflow, and show you a working prototype.", t: "Week 1–2" },
  { h: "Deploy", p: "We launch it into your tools, your number, your site, and watch it closely as it starts working.", t: "Week 2–3" },
  { h: "Improve", p: "We keep tuning it as it learns: more handled, fewer handoffs, every single week.", t: "Ongoing" },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("motion")) {
      el?.querySelectorAll(".step").forEach((s) => s.classList.add("is-on"));
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    const steps = Array.from(el.querySelectorAll<HTMLElement>(".step"));
    // The line fills as the section scrolls through, lighting each step as it reaches it.
    const st = ScrollTrigger.create({
      trigger: el, start: "top 75%", end: "bottom 45%", scrub: 0.4,
      onUpdate: (s) => {
        el.style.setProperty("--p", s.progress.toFixed(3));
        steps.forEach((step, i) => step.classList.toggle("is-on", s.progress >= i / (steps.length - 1) - 0.02));
      },
    });
    return () => st.kill();
  }, []);

  return (
    <section className="section cream" id="how" aria-labelledby="how-title">
      <div className="wrap">
        <div className="sec-head">
          <span className="pill" data-reveal>How we work</span>
          <h2 className="h2 grad" id="how-title" data-split>From “what if” to live in four steps.</h2>
          <p className="lead" data-reveal>A working prototype in the first two weeks, then live on your number, your site and your tools.</p>
        </div>
        <div className="steps" ref={ref} role="list">
          <span className="steps-line" aria-hidden="true"><i /></span>
          {STEPS.map((s, i) => (
            <div className="step" role="listitem" key={s.h} data-reveal>
              <span className="step-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="h3">{s.h}</h3>
                <p>{s.p}</p>
                <span className="step-week">{s.t}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
