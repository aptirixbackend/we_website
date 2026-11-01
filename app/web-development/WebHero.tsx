"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

/* The hero builds a page instead of showing one.
 *
 * It used to load a screenshot of a client's site, which made the first thing on the page a
 * picture of somebody else's work — and the same picture that appears twice more further down.
 * This is nobody's site: a layout that assembles itself in the order a page is actually built,
 * nav first, then the headline, then the media, then the cards. Abstract blocks, no assets, and
 * the URL is the visitor's own.
 *
 * Steps advance on a timer, not on scroll, because this sits above the fold where there is no
 * scroll yet. Under reduced motion it is simply finished from the first frame.
 */
const URL = "yourbusiness.in";
const STEPS = 6;

export default function WebHero() {
  const [typed, setTyped] = useState("");
  const [step, setStep] = useState(0);
  const ids = useRef<number[]>([]);

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) {
      const id = window.setTimeout(() => { setTyped(URL); setStep(STEPS); }, 0);
      return () => window.clearTimeout(id);
    }
    let i = 0;
    const type = window.setInterval(() => {
      i += 1;
      setTyped(URL.slice(0, i));
      if (i >= URL.length) {
        window.clearInterval(type);
        // then the page puts itself together, one block at a time
        let s = 0;
        const build = window.setInterval(() => {
          s += 1;
          setStep(s);
          if (s >= STEPS) window.clearInterval(build);
        }, 260);
        ids.current.push(build);
      }
    }, 80);
    ids.current.push(type);

    const all = ids.current;
    return () => all.forEach((id) => { window.clearInterval(id); window.clearTimeout(id); });
  }, []);

  return (
    <section className="wh">
      <span className="wh-glow" aria-hidden="true" />
      <div className="wrap wh-grid">
        <div className="wh-copy">
          <span className="eyebrow reveal">Web Development</span>
          <h1 className="reveal">
            Sites that look the part, and{" "}
            <em className="serif it" style={{ color: "var(--accent)", fontWeight: 400 }}>pull their weight.</em>
          </h1>
          <p className="sub reveal">
            Marketing sites, online stores, practice sites and web apps — fast, findable and
            animated with restraint. Every site on this page is live, and you can go and poke it.
          </p>
          <div className="reveal" style={{ marginTop: 34, display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link href="/contact" className="btn btn-primary btn-lg">Start a project</Link>
            <Link href="/work" className="btn btn-ghost btn-lg">See all our work</Link>
          </div>
        </div>

        <div className="wh-frame" data-step={step} aria-hidden="true">
          <div className="wh-chrome">
            <i /><i /><i />
            <span className="wh-url">{typed}<em /></span>
          </div>
          <div className="wh-view">
            <div className="wh-nav"><b /><u /><u /><u /><s /></div>
            <div className="wh-head"><b /><u /></div>
            <div className="wh-media"><span /></div>
            <div className="wh-cta"><s /><em /></div>
            <div className="wh-cards"><i /><i /><i /></div>
            <span className="wh-grid-lines" />
          </div>
        </div>
      </div>
    </section>
  );
}
