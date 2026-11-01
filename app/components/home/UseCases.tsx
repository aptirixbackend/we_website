"use client";

import { useEffect, useRef, useState } from "react";
import CallWaves from "../CallWaves";
import { Building2, Stethoscope, GraduationCap, ShoppingBag, CircleCheck, Phone } from "lucide-react";

const CASES = [
  {
    key: "realestate", label: "Real estate", Icon: Building2, agent: "Meera", org: "Prestige Properties",
    title: "Every property enquiry answered, and the visit booked.",
    points: ["Replies to portal and WhatsApp leads in seconds", "Books site visits straight into your team’s calendar", "Follows up with every lead until they decide"],
    convo: [
      ["in", "Hi, is the 2BHK in Velachery still available?"],
      ["out", "Yes! It’s ₹28,000 a month, semi-furnished. Would Saturday 11 AM or Sunday 4 PM suit you for a visit?"],
      ["in", "Saturday works."],
      ["out", "Booked for Saturday at 11. I’ve sent the location here."],
    ],
  },
  {
    key: "clinics", label: "Clinics", Icon: Stethoscope, agent: "Priya", org: "Sunrise Dental",
    title: "Appointments booked and reminded, with fewer no-shows.",
    points: ["Books and reschedules over the phone, 24/7", "Sends reminders in each patient’s language", "Passes medical questions straight to your staff"],
    convo: [
      ["out", "Vanakkam! This is Priya from Sunrise Dental. Your cleaning is due. Shall I book Tuesday?"],
      ["in", "Can we do Wednesday evening?"],
      ["out", "Wednesday at 6:30 PM is free. Shall I confirm it?"],
      ["in", "Yes please."],
    ],
  },
  {
    key: "education", label: "Education", Icon: GraduationCap, agent: "Arun", org: "Vels Institute",
    title: "Admission questions answered while interest is high.",
    points: ["Explains courses, fees and important dates", "Calls back every enquiry within minutes", "Books campus visits and counselling sessions"],
    convo: [
      ["in", "What is the fee for the B.Com programme?"],
      ["out", "It’s ₹45,000 a year, and scholarship applications are open until 30 June."],
      ["in", "Can I speak to a counsellor?"],
      ["out", "Of course. I’ve booked a call with Ms. Lakshmi tomorrow at 4 PM."],
    ],
  },
  {
    key: "retail", label: "Retail & D2C", Icon: ShoppingBag, agent: "Kavya", org: "Nalli Online",
    title: "Orders confirmed, questions answered, carts recovered.",
    points: ["Confirms cash-on-delivery orders before dispatch", "Answers “where is my order?” instantly", "Brings back abandoned carts on WhatsApp"],
    convo: [
      ["in", "Where is my order #4821?"],
      ["out", "It’s out for delivery and will reach you today by 6 PM. Here’s the tracking link."],
      ["in", "Can I change the size to M?"],
      ["out", "Done. Size M is reserved and the rider will bring it."],
    ],
  },
] as const;

const DWELL = 5200;


/* Four industries as panels that open, edge to edge.
 *
 * This used to be a pinned filmstrip, which made it the same object as the process section one
 * screen later: copy on the left, a panel on the right, scroll swapping the contents. Two sections
 * running the same trick read as one idea used twice, so this one no longer answers to scroll at
 * all. It opens on its own on a timer, and hovering or tapping a panel takes it over — a gallery
 * you can poke rather than a slideshow you wind. Dropping the pin also gives the page its pinning
 * budget back for the journey below.
 *
 * Panels are flex-grow, not width: the row always fills the viewport exactly, whatever is open, so
 * there is no empty half-screen at any size. Collapsed panels keep their vertical rail, which is
 * what makes the other three industries legible while one is open.
 *
 * The light behind the row is not an image or a clip, it is one radial gradient over the drifting
 * call waves, and its offset is a calc on the active index — so the glow slides to sit behind whichever industry is open, on the
 * same easing as the panel itself, and the backdrop reacts to the interaction instead of looping
 * past it. Nothing to decode and nothing to download.
 */
export default function UseCases() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const held = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!document.documentElement.classList.contains("motion")) {
      el.classList.add("is-static");
      return;
    }

    let seen = false;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.3 });
    io.observe(el);

    // Advancing on an interval rather than on scroll: the panels keep playing while you read them,
    // and stop the moment the pointer lands on one.
    const id = window.setInterval(() => {
      if (!seen || held.current || document.hidden) return;
      setActive((a) => (a + 1) % CASES.length);
    }, DWELL);

    return () => { io.disconnect(); window.clearInterval(id); };
  }, []);

  const take = (i: number) => { held.current = true; setActive(i); };

  return (
    <section className="section dark uc" id="industries" aria-labelledby="uc-title" style={{ ["--i" as string]: active }}>
      <div className="uc-bg" aria-hidden="true" />

      <div className="wrap">
        <div className="sec-head">
          <span className="pill" data-reveal>Built for your industry</span>
          <h2 className="h2 grad" id="uc-title" data-split>One agent, trained on your business.</h2>
          <p className="lead" data-reveal>It learns your products, prices and policies, then talks to customers the way your best person would.</p>
        </div>
      </div>

      <div className="uc-stage">
        <CallWaves className="uc-waves" />
        <span className="uc-glow" aria-hidden="true" />

        <div
        className="uc-row"
        ref={ref}
        data-active={active}
        onPointerLeave={() => { held.current = false; }}
      >
        {CASES.map((x, i) => (
          <article
            className={`ucp${i === active ? " is-on" : ""}`}
            key={x.key}
            aria-labelledby={`uc-${x.key}`}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") take(i); }}
            onClick={() => take(i)}
          >
            <span className="ucp-rail">
              <span className="ucp-n">{String(i + 1).padStart(2, "0")}</span>
              <x.Icon size={19} strokeWidth={1.9} className="ucp-icon" aria-hidden />
              <span className="ucp-label">{x.label}</span>
            </span>

            <div className="ucp-body">
              <div className="ucp-copy">
                <h3 className="h3" id={`uc-${x.key}`}>{x.title}</h3>
                <ul className="ucp-list">
                  {x.points.map((p) => <li key={p}><CircleCheck size={17} strokeWidth={2} aria-hidden />{p}</li>)}
                </ul>
              </div>

              <div className="ucp-chat" aria-hidden="true">
                <div className="ucp-chat-top">
                  <span className="ucp-av">{x.agent[0]}</span>
                  <span className="ucp-who"><b>{x.agent}</b><small>{x.org}</small></span>
                  <Phone size={14} strokeWidth={2} className="ucp-call" />
                </div>
                <div className="ucp-thread">
                  {x.convo.map(([side, text], n) => (
                    <p key={text} className={`ucp-bub ${side}`} style={{ ["--n" as string]: n }}>{text}</p>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
        </div>
      </div>
    </section>
  );
}
