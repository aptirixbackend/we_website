"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STEPS = [
  {
    key: "discover", t: "Week 1", h: "Discover", chip: "R&D",
    ask: "Worried you’ll be sold whatever they already built?",
    p: "We study the business first — how the work really flows, where it stalls, what it costs — then research and plan a solution for that problem specifically.",
  },
  {
    key: "design", t: "Week 1–2", h: "Design", chip: "Prototype",
    ask: "Worried it will be built around a demo, not your workflow?",
    p: "We design it around your real workflow and put a working prototype in front of you before anything is committed.",
  },
  {
    key: "deploy", t: "Week 2–3", h: "Deploy", chip: "Live",
    ask: "Going live is where these things usually break?",
    p: "We put it into the tools your team already uses, move the data across, and watch it closely through the first real week.",
  },
  {
    key: "improve", t: "Ongoing", h: "Improve", chip: "Tuning",
    ask: "And then it quietly gets worse over time?",
    p: "We keep tuning it as it runs: more handled on its own, fewer escalations, every single week.",
  },
] as const;

const AUDIT = [
  { n: "Re-keying data between systems", w: 100, h: "6h", ai: true },
  { n: "Chasing approvals and payments", w: 67, h: "4h", ai: true },
  { n: "Building the weekly reports", w: 50, h: "3h", ai: true },
];

/* What the four weeks buy, said before the route that delivers them. This replaced a video band:
   three facts carry the same promise the caption did and are worth reading twice. */
const FACTS = [
  { k: "14 days", v: "to a working prototype built on your own process and data" },
  { k: "3 weeks", v: "to running live inside the business, in the tools you already use" },
  { k: "0", v: "new tools for your team to learn or install" },
] as const;

const WIRES = ["M90 110 H190", "M300 110 H330 C352 110 352 60 374 60", "M300 110 H330 C352 110 352 160 374 160"];

/* The four stops as a route you travel, not a panel that swaps.
 *
 * The industries section above opens panels on a timer; this one is the opposite kind of object —
 * a single orange line that draws itself down the page through four stations, with a lit head
 * riding along it. Nothing here is a sticky frame with changing contents, which is what made the
 * two sections read as the same idea twice.
 *
 * The curve and the cards are both positioned in percentages of the same box, so they stay in
 * register at any width without measuring anything: the SVG is viewBox 0 0 100 400 with
 * preserveAspectRatio="none", and a stop centred at y=150 user units sits at 37.5% of the box,
 * exactly where the third-of-four grid row centres its card. The head dot is placed from
 * getPointAtLength and converted back to percentages the same way, so the stretch cannot desync it.
 *
 * Each station plays its own scene once, when it arrives. Only the head dot follows scroll.
 */
/* The swing stops at 36/64, not at the stops' own 22/78: a card 44% wide centred on 22% has its
   inner edge at 44%, so a curve that reached the card's centre would run behind it and the lit head
   would vanish for a third of the journey. Kept in the middle channel, the line and the head stay
   beside each station the whole way down. */
const PATH =
  "M50,0 C50,18 36,32 36,50 C36,68 64,132 64,150 C64,168 36,232 36,250 C36,268 64,332 64,350 C64,368 50,384 50,400";

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!document.documentElement.classList.contains("motion")) {
      el.classList.add("is-static");
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context((self) => {
      const q = self.selector as (s: string) => HTMLElement[];
      const line = q(".jline")[0] as unknown as SVGPathElement | undefined;
      const dot = q(".jdot")[0];
      const stops = q(".jstop");
      if (!line || !dot) return;

      const len = line.getTotalLength();
      gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 76%",
        end: "bottom 78%",
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: (s) => {
          const p = Math.min(1, Math.max(0.001, s.progress));
          gsap.set(line, { strokeDashoffset: len * (1 - p) });
          const pt = line.getPointAtLength(len * p);
          // user units back to percentages: x of 100, y of 400
          gsap.set(dot, { left: `${pt.x}%`, top: `${pt.y / 4}%`, opacity: p > 0.004 ? 1 : 0 });
        },
      });

      // Each station animates once, on arrival — not on every scroll frame.
      const played = new Set<number>();
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            const stop = e.target as HTMLElement;
            const i = stops.indexOf(stop);
            stop.classList.add("is-on");
            if (played.has(i)) return;
            played.add(i);
            play(i, stop);
          });
        },
        { rootMargin: "0px 0px -22% 0px", threshold: 0.35 }
      );
      stops.forEach((s) => io.observe(s));

      return () => { st.kill(); io.disconnect(); };
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section cream" id="how" aria-labelledby="how-title">
      <div className="wrap">
        <div className="sec-head">
          <span className="pill" data-reveal>How we work</span>
          <h2 className="h2 grad" id="how-title" data-split>From “what if” to live in four steps.</h2>
          <p className="lead" data-reveal>We study the business before we build anything, design the solution around it, and have it running inside your own tools in under a month.</p>
        </div>

        <ul className="pfacts" data-reveal>
          {FACTS.map((f) => (
            <li key={f.k}><b>{f.k}</b><span>{f.v}</span></li>
          ))}
        </ul>

        <div className="journey" ref={ref}>
          <svg className="jsvg" viewBox="0 0 100 400" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path className="jline-bg" d={PATH} stroke="var(--line-d2)" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
            <path className="jline" d={PATH} stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="jdot" aria-hidden="true" />

          <ol className="jstops">
            {STEPS.map((s, i) => (
              <li className="jstop" key={s.key}>
                <span className="jghost" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <article className="jcard">
                  <header className="jcard-top">
                    <span className="jcard-n">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="h3">{s.h}</h3>
                    <span className="jcard-week">{s.t}</span>
                  </header>
                  <p className="jcard-ask">{s.ask}</p>
                  <p className="jcard-p">{s.p}</p>

                  <div className="jscene" data-scene={i} aria-hidden="true">
                    <div className="js-bar">
                      <span className="js-dots"><i /><i /><i /></span>
                      <span className="js-tag">{s.chip}</span>
                    </div>

                    {i === 0 && (
                      <div className="js-body">
                        <ul className="a-rows">
                          {AUDIT.map((r) => (
                            <li className="a-row" key={r.n}>
                              <span className="a-name">{r.n}</span>
                              <span className="a-bar"><i style={{ width: `${r.w}%` }} /></span>
                              <span className="a-tag">AI</span>
                            </li>
                          ))}
                        </ul>
                        <p className="a-foot"><b><span className="a-num" data-to="13">0</span> hrs a week</b> we can take off the team</p>
                      </div>
                    )}

                    {i === 1 && (
                      <div className="js-body f-canvas">
                        <svg className="f-wires" viewBox="0 0 460 220" preserveAspectRatio="none" fill="none">
                          {WIRES.map((d) => <path className="f-path" key={d} d={d} stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />)}
                        </svg>
                        <span className="f-node" style={{ left: "13%", top: "50%" }}>Work comes in</span>
                        <span className="f-node is-mid" style={{ left: "52%", top: "50%" }}>Your rules</span>
                        <span className="f-node" style={{ left: "86%", top: "27%" }}>Assigned</span>
                        <span className="f-node" style={{ left: "86%", top: "73%" }}>Customer told</span>
                      </div>
                    )}

                    {i === 2 && (
                      <div className="js-body">
                        <div className="c-wave">
                          {Array.from({ length: 26 }).map((_, n) => <i key={n} style={{ ["--i" as string]: n }} />)}
                        </div>
                        <p className="c-line out">First live week — 1,284 jobs through, 9 escalated</p>
                        <div className="c-chips">
                          {["Your CRM", "WhatsApp", "Calendar", "Sheets"].map((c) => <span className="c-chip" key={c}>{c}</span>)}
                        </div>
                      </div>
                    )}

                    {i === 3 && (
                      <div className="js-body">
                        <div className="m-tiles">
                          <div className="m-tile"><b><span className="m-num" data-to="84">0</span>%</b><small>handled end to end</small></div>
                          <div className="m-tile"><b><span className="m-num" data-to="12">0</span>h</b><small>saved a week</small></div>
                          <div className="m-tile"><b>−<span className="m-num" data-to="34">0</span>%</b><small>manual steps</small></div>
                        </div>
                        <svg className="m-chart" viewBox="0 0 400 96" fill="none" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="procmg" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0" stopColor="var(--accent)" stopOpacity=".34" />
                              <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <path className="m-area" d="M8 76 L72 66 L136 72 L200 46 L264 38 L328 22 L392 10 L392 92 L8 92 Z" fill="url(#procmg)" />
                          <path className="m-line" d="M8 76 L72 66 L136 72 L200 46 L264 38 L328 22 L392 10" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          {[[8, 76], [136, 72], [264, 38], [392, 10]].map(([x, y]) => (
                            <circle className="m-dot" key={x} cx={x} cy={y} r="4.5" fill="var(--accent)" />
                          ))}
                        </svg>
                      </div>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* One scene's entrance. fromTo throughout, never from: a from() whose run was interrupted reads the
   mid value as its end and lands the element short. */
function play(i: number, root: HTMLElement) {
  const q = gsap.utils.selector(root);
  const t = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.5 } });

  const num = (node: HTMLElement) => {
    const o = { v: 0 };
    const to = Number(node.dataset.to || 0);
    return gsap.to(o, { v: to, duration: 1, ease: "power2.out", onUpdate: () => { node.textContent = String(Math.round(o.v)); } });
  };

  t.fromTo(q(".js-bar > *"), { y: -8, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07 });

  if (i === 0) {
    t.fromTo(q(".a-row"), { x: -12, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.08 }, "-=0.25")
      .fromTo(q(".a-bar i"), { scaleX: 0 }, { scaleX: 1, duration: 0.65, ease: "power2.out", stagger: 0.08 }, "-=0.45")
      .fromTo(q(".a-tag"), { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.36, ease: "back.out(2.2)", stagger: 0.09 }, "-=0.3")
      .fromTo(q(".a-foot"), { y: 10, opacity: 0 }, { y: 0, opacity: 1 }, "-=0.2")
      .add(num(q(".a-num")[0] as HTMLElement), "-=0.45");
  }

  if (i === 1) {
    const wires = q(".f-path") as unknown as SVGPathElement[];
    wires.forEach((p) => {
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    });
    t.fromTo(q(".f-node"), { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.1, duration: 0.42, ease: "back.out(1.7)" }, "-=0.2")
      .to(wires, { strokeDashoffset: 0, duration: 0.6, stagger: 0.12, ease: "power2.inOut" }, "-=0.5");
  }

  if (i === 2) {
    t.fromTo(q(".c-wave"), { opacity: 0, scaleY: 0.4 }, { opacity: 1, scaleY: 1, duration: 0.5 }, "-=0.25")
      .fromTo(q(".c-line"), { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, "-=0.15")
      .fromTo(q(".c-chip"), { y: 8, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.35 }, "-=0.3");
  }

  if (i === 3) {
    const line = q(".m-line")[0] as unknown as SVGPathElement;
    const len = line.getTotalLength();
    gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
    t.fromTo(q(".m-tile"), { y: 14, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.09 }, "-=0.25")
      .add(() => { (q(".m-num") as HTMLElement[]).forEach((n) => num(n)); }, "-=0.3")
      .to(line, { strokeDashoffset: 0, duration: 1, ease: "power2.inOut" }, "-=0.55")
      .fromTo(q(".m-area"), { opacity: 0 }, { opacity: 1, duration: 0.7 }, "-=0.7")
      .fromTo(q(".m-dot"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.09, duration: 0.3, ease: "back.out(2)" }, "-=0.72");
  }
}
