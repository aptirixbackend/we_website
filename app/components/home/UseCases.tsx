"use client";

import { useState } from "react";
import { Building2, Stethoscope, GraduationCap, ShoppingBag, CircleCheck, MessageCircle } from "lucide-react";

const CASES = [
  {
    key: "realestate", label: "Real estate", Icon: Building2,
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
    key: "clinics", label: "Clinics", Icon: Stethoscope,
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
    key: "education", label: "Education", Icon: GraduationCap,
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
    key: "retail", label: "Retail & D2C", Icon: ShoppingBag,
    title: "Orders confirmed, questions answered, carts recovered.",
    points: ["Confirms cash-on-delivery orders before dispatch", "Answers “where is my order?” instantly", "Brings back abandoned carts on WhatsApp"],
    convo: [
      ["in", "Where is my order #4821?"],
      ["out", "It’s out for delivery and will reach you today by 6 PM. Here’s the tracking link."],
      ["in", "Can I change the size to M?"],
      ["out", "Done. Size M is reserved and the rider will bring it."],
    ],
  },
];

export default function UseCases() {
  const [active, setActive] = useState(0);
  const c = CASES[active];
  return (
    <section className="section light" id="industries" aria-labelledby="uc-title">
      <div className="wrap">
        <div className="sec-head">
          <span className="pill" data-reveal>Built for your industry</span>
          <h2 className="h2 grad" id="uc-title" data-split>One agent, trained on your business.</h2>
          <p className="lead" data-reveal>It learns your products, prices and policies, then talks to customers the way your best person would.</p>
        </div>
        <div className="tabs" role="tablist" aria-label="Industries" data-reveal>
          {CASES.map((x, i) => (
            <button key={x.key} type="button" role="tab" className="tab" id={`tab-${x.key}`} aria-controls="uc-panel"
              aria-selected={i === active} onClick={() => setActive(i)}>
              <x.Icon strokeWidth={1.9} aria-hidden /> {x.label}
            </button>
          ))}
        </div>
        <div className="card case" id="uc-panel" role="tabpanel" aria-labelledby={`tab-${c.key}`} data-reveal>
          <div className="case-copy case-panel" key={`copy-${c.key}`}>
            <h3 className="h3">{c.title}</h3>
            <ul className="case-list">
              {c.points.map((p) => <li key={p}><CircleCheck size={19} strokeWidth={2} aria-hidden />{p}</li>)}
            </ul>
          </div>
          <div className="case-convo" key={`convo-${c.key}`}>
            <p className="ui-label"><MessageCircle size={14} aria-hidden /> Example conversation</p>
            {c.convo.map(([side, text]) => <p key={text} className={`bub ${side}`}>{text}</p>)}
          </div>
        </div>
      </div>
    </section>
  );
}
