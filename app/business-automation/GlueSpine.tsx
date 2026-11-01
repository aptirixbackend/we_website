"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Share2, FileBarChart, BellRing, FileText, Bot, TrendingUp } from "lucide-react";

/* The custom work, as a line being run.
 *
 * This was a six-card feature grid — the same grid as every other page, saying nothing. Plumbing
 * is a run of connections, so it is drawn as one: a line that fills as you scroll and lights each
 * node as it reaches it. The progress is written to data attributes rather than React state, so a
 * scrub frame costs one transform and no render.
 */
const GLUE = [
  { Icon: Share2, h: "Tools that talk", p: "We wire your apps together — CRM, sheets, billing, WhatsApp — so data flows without anyone lifting a finger." },
  { Icon: FileBarChart, h: "Reports on autopilot", p: "Daily and weekly numbers assembled and delivered to the right people, without anyone building a sheet." },
  { Icon: BellRing, h: "Approvals and alerts", p: "Requests routed, reminders sent, exceptions flagged — before they turn into problems." },
  { Icon: FileText, h: "Documents and invoices", p: "Quotes, invoices and confirmations generated and sent the moment they are needed." },
  { Icon: Bot, h: "AI on the messy steps", p: "AI reads, summarises and decides where a rules engine runs out — the steps nobody could automate before." },
  { Icon: TrendingUp, h: "Scales without hiring", p: "Handle ten times the volume without ten times the team." },
];

export default function GlueSpine() {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!document.documentElement.classList.contains("motion")) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context((self) => {
      const q = self.selector as (s: string) => HTMLElement[];
      const fill = q(".spine-rail i")[0];
      const items = q(".spine-item");
      if (!fill) return;

      const lit = items.map(() => false);

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 72%",
        end: "bottom 78%",
        scrub: 0.5,
        invalidateOnRefresh: true,
        onUpdate: (s) => {
          gsap.set(fill, { scaleY: s.progress });
          // a node lights once the line has reached it; the flag only flips, so no write per frame
          const reached = s.progress * items.length;
          items.forEach((it, i) => {
            const on = reached > i + 0.35;
            if (on !== lit[i]) { lit[i] = on; it.dataset.on = on ? "1" : "0"; }
          });
        },
      });

      return () => st.kill();
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ol className="spine" ref={ref}>
      <span className="spine-rail" aria-hidden="true"><i /></span>
      {GLUE.map((g) => (
        <li className="spine-item" key={g.h} data-on="0">
          <span className="spine-node"><g.Icon size={17} strokeWidth={1.9} aria-hidden /></span>
          <div className="spine-say">
            <h3>{g.h}</h3>
            <p>{g.p}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
