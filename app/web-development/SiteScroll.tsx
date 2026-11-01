"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

/* Scroll a real site, inside the page.
 *
 * Every other site on the web shows you a hero crop and asks you to imagine the rest. This pins a
 * browser frame and drives the page *inside* it from your scroll, so a visitor reads a whole site
 * we built — hero to footer — without leaving this one.
 *
 * The travel is set in percent of the image's own height, not pixels, so it stays correct at any
 * frame width without measuring anything on resize. One gsap.set per frame on a transform: no
 * layout, no React state, nothing that can tear.
 */
const MARKS = [
  { at: 0.04, t: "The hero does one job: say who it is for" },
  { at: 0.3, t: "Services, in the client’s own words" },
  { at: 0.56, t: "Proof — the work and the numbers" },
  { at: 0.78, t: "Insights, published by the team themselves" },
  { at: 0.94, t: "Contact, where the enquiry actually happens" },
];

export default function SiteScroll() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const allowed =
      document.documentElement.classList.contains("motion") &&
      window.matchMedia("(min-width: 901px)").matches;
    if (!allowed) return;

    gsap.registerPlugin(ScrollTrigger);
    el.classList.add("is-scrolly");

    const ctx = gsap.context((self) => {
      const q = self.selector as (s: string) => HTMLElement[];
      const page = q(".ss-page")[0];
      const view = q(".ss-view")[0];
      if (!page || !view) return;

      let lastMark = -1;

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "+=320%",
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (s) => {
          // how far the page can travel, as a share of its own height
          const travel = 1 - view.clientHeight / page.clientHeight;
          gsap.set(page, { yPercent: -100 * travel * s.progress });

          let m = 0;
          for (let i = 0; i < MARKS.length; i++) if (s.progress >= MARKS[i].at) m = i;
          if (m !== lastMark) { lastMark = m; el.dataset.mark = String(m); }
        },
      });

      return () => st.kill();
    }, el);

    return () => { ctx.revert(); el.classList.remove("is-scrolly"); };
  }, []);

  return (
    <section className="ss" ref={ref} data-mark="0" aria-labelledby="ss-title">
      <div className="ss-in">
        <div className="ss-copy">
          <span className="eyebrow">Read one, end to end</span>
          <h2 className="kicker" id="ss-title">Keep scrolling.<br />You’re reading their site.</h2>
          <p className="svc-lede" style={{ color: "var(--dark-body)" }}>
            Not a hero crop. This is the whole of rlkca.com, running inside the frame — scroll and
            it scrolls.
          </p>
          <ol className="ss-marks">
            {MARKS.map((m, i) => (
              <li key={m.t} data-i={i}>{m.t}</li>
            ))}
          </ol>
          <a className="work-visit" href="https://www.rlkca.com" target="_blank" rel="noopener noreferrer">
            Open the real thing <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden />
          </a>
        </div>

        <div className="ss-frame" aria-hidden="true">
          <div className="ss-chrome"><i /><i /><i /><span>rlkca.com</span></div>
          <div className="ss-view">
            <Image className="ss-page" src="/work/rlk-page.jpg" alt="" width={1100} height={2582} priority={false} />
          </div>
        </div>
      </div>
    </section>
  );
}
