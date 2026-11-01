"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Workflow, FileUp, Users, Handshake, Radar, Check } from "lucide-react";

/* The hero does the thing the page is selling: it clears a queue.
 *
 * Five jobs — one for each product, plus the report nobody wants to build — run and file
 * themselves away while you read the headline. It is driven by a timer rather than by scroll,
 * like the chatbot hero: it sits above the fold and there is no scroll to drive it yet. Under
 * reduced motion the queue is simply shown already cleared, which makes the same point without
 * moving. Nothing starts until after the first await, because a setState in an effect body is a
 * cascading render.
 */
/* one job per product, so the queue is the page in miniature */
const JOBS = [
  { Icon: Workflow, t: "Site survey assigned to Karthik", by: "Connect" },
  { Icon: FileUp, t: "Invoice PDF read, buyer told", by: "Export Connect" },
  { Icon: Users, t: "March payroll run · 24 payslips", by: "ERP" },
  { Icon: Handshake, t: "Follow-up sent · Nandi Foods", by: "CRM" },
  { Icon: Radar, t: "128 leads scored from your site", by: "Lead Rabbit" },
];
const BASE = 128;

export default function AutoHero() {
  const [done, setDone] = useState(0);
  const [run, setRun] = useState(-1);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const t = timers.current;
    if (!document.documentElement.classList.contains("motion")) {
      const id = window.setTimeout(() => setDone(JOBS.length), 0);
      return () => window.clearTimeout(id);
    }

    let stop = false;
    const wait = (ms: number) => new Promise<void>((r) => { t.push(window.setTimeout(r, ms)); });

    (async () => {
      await wait(700);
      while (!stop) {
        for (let i = 0; i < JOBS.length; i += 1) {
          if (stop) return;
          setRun(i);
          await wait(820);
          if (stop) return;
          setRun(-1);
          setDone(i + 1);
          await wait(240);
        }
        await wait(1800);
        if (stop) return;
        setDone(0);
        await wait(500);
      }
    })();

    return () => { stop = true; t.forEach((id) => window.clearTimeout(id)); t.length = 0; };
  }, []);

  return (
    <section className="page-hero sec-dark auto-hero">
      <div className="wrap auto-hero-in">
        <div className="auto-say">
          <span className="eyebrow reveal">Business Automation</span>
          <h1 className="reveal">
            The busywork,<br />
            <em className="serif it">handled.</em>
          </h1>
          <p className="sub reveal">
            Five products of our own — workflow, export, people, customers and lead generation —
            and the automation that wires them into whatever you already run.
          </p>
          <div className="reveal auto-btns">
            <Link href="/contact" className="btn btn-primary btn-lg">Book a free demo</Link>
            <Link href="/work" className="btn btn-ghost btn-lg">See our work</Link>
          </div>
        </div>

        <div className="auto-q reveal" aria-hidden="true">
          <div className="auto-q-top">
            <span className="auto-q-cap">Today’s queue</span>
            <span className="auto-q-count"><b>{BASE + done}</b> handled</span>
          </div>
          <ul>
            {JOBS.map((j, i) => (
              <li key={j.t} data-state={done > i ? "done" : run === i ? "run" : "wait"}>
                <span className="auto-j-ic">
                  {done > i ? <Check size={14} strokeWidth={3} /> : <j.Icon size={14} strokeWidth={2} />}
                </span>
                <span className="auto-j-t">{j.t}</span>
                <span className="auto-j-by">{j.by}</span>
                <span className="auto-j-bar"><i /></span>
              </li>
            ))}
          </ul>
          <div className="auto-q-foot">
            <span className="auto-q-dot" data-on={run >= 0 ? "1" : "0"} />
            {run >= 0 ? "Running…" : done === JOBS.length ? "Queue clear" : "Waiting for work"}
          </div>
        </div>
      </div>
    </section>
  );
}
