"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Radar, PhoneCall, Handshake, CalendarCheck, Wrench, ReceiptIndianRupee,
  Sparkles, TrendingUp, ArrowRight,
} from "lucide-react";

/* The whole business lifecycle as one track, because the argument of the page is that these are
 * not eight separate tools.
 *
 * The first version put the eight in a grid and joined them with short line stubs in the gaps.
 * All the information was there and it still read as a grid of cards: a line you only see between
 * things is not a journey. So the stations now sit ON a rail in clear space above the cards, and
 * the rail is one continuous path — across the top row, round the right-hand turn, back along the
 * bottom row — drawn from the real positions of the stations rather than hard-coded.
 *
 * Measuring is what makes it survive a resize and a layout change: build() reads where the eight
 * nodes actually are and writes the path, so the same code draws the desktop serpentine and the
 * phone's straight vertical timeline with no second set of coordinates to keep in step.
 *
 * On scroll the rail draws itself and the stations light in order. The draw is one attribute per
 * frame; the lighting is data attributes that only flip once each, so CSS does the rest and a
 * scrub frame costs no layout and no React render.
 */
const STAGES = [
  {
    n: "01", k: "Discover", Icon: Radar, by: "Lead Rabbit",
    h: "Find your next customers",
    p: "Reads your site, your services and your market, works out your competitors, then finds and scores the businesses worth calling.",
  },
  {
    n: "02", k: "Engage", Icon: PhoneCall, by: "CallAgent",
    h: "Call them, and answer theirs",
    p: "Voice agents handle calls both ways — understanding what the customer needs, qualifying them and booking the demo.",
  },
  {
    n: "03", k: "Convert", Icon: Handshake, by: "CRM",
    h: "Turn prospects into customers",
    p: "Leads captured and organised, pipelines managed, follow-ups chased and campaigns sent, until the deal is won.",
  },
  {
    n: "04", k: "Schedule", Icon: CalendarCheck, by: "Connect + CRM",
    h: "Book the work in",
    p: "Slots booked, confirmations and reminders sent, the order raised and the workflow behind it started.",
  },
  {
    n: "05", k: "Execute", Icon: Wrench, by: "ERP + Connect",
    h: "Get the job done",
    p: "The right person assigned by skill, location and availability, with tasks, approvals and progress tracked to the end.",
  },
  {
    n: "06", k: "Manage", Icon: ReceiptIndianRupee, by: "ERP + Connect",
    h: "Invoices, payments, paperwork",
    p: "Billing raised as the work completes, payments tracked, GST and vendors handled, documents filed where they belong.",
  },
  {
    n: "07", k: "Analyse", Icon: Sparkles, by: "Connect",
    h: "Ask your business a question",
    p: "Ask in plain language and the answer comes back from your own systems — and you can act on it from the same place.",
  },
  {
    n: "08", k: "Grow", Icon: TrendingUp, by: "The whole ecosystem",
    h: "Scale what works",
    p: "More leads, better conversion, less manual work — and workflows that keep tightening instead of going stale.",
  },
];

/* A polyline through the stations with the corners rounded off, so the right-hand turn reads as
   a bend in one track rather than two lines meeting. */
function railPath(pts: { x: number; y: number }[], r: number) {
  if (pts.length < 2) return "";
  const pull = (from: { x: number; y: number }, toward: { x: number; y: number }) => {
    const dx = toward.x - from.x, dy = toward.y - from.y;
    const d = Math.hypot(dx, dy) || 1;
    const k = Math.min(r, d / 2) / d;
    return { x: from.x + dx * k, y: from.y + dy * k };
  };
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i += 1) {
    const a = pull(pts[i], pts[i - 1]);
    const b = pull(pts[i], pts[i + 1]);
    d += ` L ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  return `${d} L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
}

export default function Journey() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!document.documentElement.classList.contains("motion")) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context((self) => {
      const q = self.selector as (s: string) => HTMLElement[];
      const map = q(".jr-map")[0];
      const svg = q(".jr-rail")[0] as unknown as SVGSVGElement | undefined;
      const bg = q(".jr-rail-bg")[0] as unknown as SVGPathElement | undefined;
      const fg = q(".jr-rail-fg")[0] as unknown as SVGPathElement | undefined;
      const nodes = q(".jr-node");
      const cells = q(".jr-cell");
      if (!map || !svg || !bg || !fg || nodes.length < 2) return;

      let len = 1;
      const lit = cells.map(() => false);

      const build = () => {
        const box = map.getBoundingClientRect();
        const pts = nodes.map((n) => {
          const r = n.getBoundingClientRect();
          return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
        });

        // more than one column means the serpentine, which needs two waypoints out at the right
        // edge to carry the turn round the outside of the cards instead of straight through them
        const multiCol = Math.abs(pts[1].x - pts[0].x) > 2;
        const half = Math.floor(pts.length / 2);
        const way = multiCol
          ? [
              ...pts.slice(0, half),
              { x: box.width - 4, y: pts[half - 1].y },
              { x: box.width - 4, y: pts[half].y },
              ...pts.slice(half),
            ]
          : pts;

        svg.setAttribute("viewBox", `0 0 ${Math.round(box.width)} ${Math.round(box.height)}`);
        const d = railPath(way, multiCol ? 26 : 12);
        bg.setAttribute("d", d);
        fg.setAttribute("d", d);
        len = fg.getTotalLength() || 1;
        gsap.set(fg, { strokeDasharray: len, strokeDashoffset: len });
      };

      build();

      const st = ScrollTrigger.create({
        trigger: map,
        start: "top 78%",
        end: "bottom 74%",
        scrub: 0.5,
        invalidateOnRefresh: true,
        onRefresh: build,
        onUpdate: (s) => {
          gsap.set(fg, { strokeDashoffset: len * (1 - s.progress) });
          const reached = s.progress * cells.length;
          cells.forEach((c, i) => {
            const on = reached > i + 0.3;
            if (on !== lit[i]) { lit[i] = on; c.dataset.on = on ? "1" : "0"; }
          });
        },
      });

      return () => st.kill();
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section dark jr" ref={ref} id="journey" aria-labelledby="jr-title">
      <div className="wrap">
        <div className="sec-head">
          <span className="pill" data-reveal>The journey</span>
          <h2 className="h2 grad" id="jr-title" data-split>
            From the first lead to complete business automation.
          </h2>
          <p className="lead" data-reveal>
            Every business has a journey. From finding the right customers to delivering services,
            managing operations and growing revenue, LazyRabbit connects every stage through
            intelligent automation.
          </p>
        </div>

        <div className="jr-map">
          <svg className="jr-rail" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="jr-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="var(--accent)" />
                <stop offset="1" stopColor="var(--accent-2)" />
              </linearGradient>
            </defs>
            <path className="jr-rail-bg" stroke="var(--line-2)" strokeWidth="2" strokeLinecap="round" />
            <path className="jr-rail-fg" stroke="url(#jr-grad)" strokeWidth="2.5" strokeLinecap="round" />
          </svg>

          <ol className="jr-stops">
            {STAGES.map((s, i) => (
              <li className="jr-cell" key={s.n} data-on="0" data-i={i}>
                <span className="jr-node" aria-hidden="true"><s.Icon size={18} strokeWidth={1.9} /></span>
                <div className="jr-card">
                  <div className="jr-top">
                    <span className="jr-k">{s.k}</span>
                    <span className="jr-n">{s.n}</span>
                  </div>
                  <h3>{s.h}</h3>
                  <p>{s.p}</p>
                  <span className="jr-by">{s.by}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="jr-loop" data-reveal>
          <span aria-hidden="true"><ArrowRight size={15} strokeWidth={2.2} /></span>
          And round again — every customer you win makes the next one easier to find.
        </p>
      </div>
    </section>
  );
}
