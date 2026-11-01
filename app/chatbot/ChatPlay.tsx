"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* The conversation, played by scrolling.
 *
 * A chatbot is a conversation, so the page's centrepiece is one — and scroll position is time
 * inside it. Each message lands as you scroll, and the panel beside it says what the bot just did
 * to produce that line: read the price list, check the calendar, write the lead away. That pairing
 * is the whole argument of the page, and it only works if the two move together.
 *
 * The section pins and scrubs, like the industries filmstrip on the home page, but nothing here is
 * React state: the trigger writes one data attribute and CSS does the rest, so a scroll frame
 * never costs a re-render. Below 900px it unpins and shows the whole thread at once — pinning
 * fights native scrolling on a phone.
 */
const TURNS = [
  { side: "in", t: "Hi, do you have the 3-seater in beige? And how long is delivery to Anna Nagar?" },
  { side: "out", t: "Yes — the Sorrento 3-seater is in beige, ₹48,500.", note: { h: "Reads your price list", p: "Your live catalogue and your prices. Not a guess, and not last quarter’s PDF." } },
  { side: "out", t: "Delivery to Anna Nagar is 5–7 days, and free above ₹25,000.", note: { h: "Knows your delivery rules", p: "Areas, timelines and thresholds, applied the way your team would apply them." } },
  { side: "in", t: "Can I see it before I buy?" },
  { side: "out", t: "Of course. Our Kolathur showroom is open 10–8 daily. Shall I book you a slot this Saturday?", note: { h: "Checks the calendar", p: "Opening hours and free slots, read live — so it never offers a time you cannot honour." } },
  { side: "in", t: "Saturday 11 works" },
  { side: "out", t: "Booked for Saturday 11 AM. I’ve sent the location and a reminder here.", note: { h: "Does the thing", p: "Appointment created, confirmation sent, and the lead written into your CRM with the whole thread attached." } },
];

const NOTES = TURNS.map((t, i) => ({ ...t.note, at: i })).filter((n) => n.h);

export default function ChatPlay() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const allowed =
      document.documentElement.classList.contains("motion") &&
      window.matchMedia("(min-width: 901px)").matches;
    if (!allowed) { el.dataset.shown = String(TURNS.length); el.dataset.note = String(NOTES.length - 1); return; }

    gsap.registerPlugin(ScrollTrigger);
    el.classList.add("is-scrolly");

    const ctx = gsap.context(() => {
      let lastShown = -1;
      let lastNote = -1;

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: `+=${TURNS.length * 62}%`,
        pin: true,
        scrub: 0.7,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (s) => {
          // a short run-out at the end so the last line can be read before the pin releases
          const p = Math.min(1, s.progress / 0.88);
          const shown = Math.max(1, Math.min(TURNS.length, Math.ceil(p * TURNS.length)));
          if (shown !== lastShown) { lastShown = shown; el.dataset.shown = String(shown); }

          // the note that belongs to the newest message, or the last one that had a note
          let n = 0;
          for (let i = 0; i < NOTES.length; i++) if (NOTES[i].at <= shown - 1) n = i;
          if (n !== lastNote) { lastNote = n; el.dataset.note = String(n); }
        },
      });

      return () => st.kill();
    }, el);

    return () => { ctx.revert(); el.classList.remove("is-scrolly"); };
  }, []);

  return (
    <section className="cb-play" ref={ref} data-shown="1" data-note="0" aria-labelledby="cb-play-title">
      <div className="cb-play-in">
        <div className="cb-side">
          <span className="eyebrow">Watch it work</span>
          <h2 className="kicker" id="cb-play-title">One customer,<br />one minute.</h2>
          <p className="svc-lede" style={{ color: "var(--dark-body)" }}>
            A real question at a bad hour. Scroll, and watch what the bot does behind each line.
          </p>

          <ol className="cb-notes">
            {NOTES.map((n, i) => (
              <li className="cb-note" key={n.h} data-i={i}>
                <b>{n.h}</b>
                <span>{n.p}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="cb-phone" aria-hidden="true">
          <div className="cb-phone-top">
            <span className="cb-av">I</span>
            <span className="cb-who"><b>The IndoorWorks</b><small><i />online</small></span>
          </div>
          <div className="cb-thread">
            {TURNS.map((m, i) => (
              <p className={`cb-bub ${m.side}`} key={m.t} data-i={i}>{m.t}</p>
            ))}
            <span className="cb-typing"><i /><i /><i /></span>
          </div>
        </div>
      </div>
    </section>
  );
}
