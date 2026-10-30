"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { PhoneCall, Check } from "lucide-react";

const VoiceOrb = dynamic(() => import("./VoiceOrb"), { ssr: false });

// An example call, as the agent would handle it: a renter asking about a flat in Chennai.
const SCRIPT = [
  { who: "Caller", text: "Hi, is the 2BHK in Velachery still available?" },
  { who: "Agent", text: "Yes! It’s ₹28,000 a month. Shall I book a visit for Saturday?" },
  { who: "Caller", text: "Saturday at 11 works." },
  { who: "Agent", text: "Done. I’ve sent the location on WhatsApp." },
];

function useTick(ms: number, enabled: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    const id = setInterval(() => setN((v) => v + 1), ms);
    return () => clearInterval(id);
  }, [ms, enabled]);
  return n;
}

export default function HeroLive() {
  const [ready, setReady] = useState(false);
  const [moving, setMoving] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setMoving(document.documentElement.classList.contains("motion")));
    return () => cancelAnimationFrame(id);
  }, []);

  const seconds = useTick(1000, moving);
  const step = useTick(2600, moving);
  // Lines appear one at a time and the conversation loops; without motion the whole call shows.
  const shown = moving ? (step % (SCRIPT.length + 2)) + 1 : SCRIPT.length;
  const lines = SCRIPT.slice(0, Math.min(shown, SCRIPT.length)).slice(-3);
  const booked = shown >= SCRIPT.length;
  const time = 42 + seconds;
  const onReady = useCallback(() => setReady(true), []);

  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="orb-glow" />
      <VoiceOrb onReady={onReady} />
      <div className={`orb-fallback${ready ? " is-hidden" : ""}`} />

      <div className="float float-call">
        <div className="row">
          <span className="av"><PhoneCall size={17} strokeWidth={2} /></span>
          <div>
            <b>Incoming call · Tamil</b>
            <small>+91 98400 ••••• · {String(Math.floor(time / 60)).padStart(2, "0")}:{String(time % 60).padStart(2, "0")}</small>
          </div>
        </div>
        <div className="bars">
          {Array.from({ length: 22 }, (_, i) => <i key={i} style={{ animationDelay: `${-((i * 137) % 1200) / 1000}s` }} />)}
        </div>
      </div>

      <div className="float float-tx">
        <div className="tx-head"><span className="live">Live transcript</span><span>AI agent</span></div>
        {lines.map((l, i) => (
          <p className={`tx-line${l.who === "Agent" ? " agent" : ""}`} key={l.text}>
            <b>{l.who}</b>{l.text}{moving && i === lines.length - 1 && !booked && <span className="tx-caret" />}
          </p>
        ))}
      </div>

      <div className="float float-ok" style={{ opacity: booked ? undefined : 0.35, transition: "opacity .5s ease" }}>
        <span className="ok"><Check size={16} strokeWidth={2.5} /></span>
        <div><b>Site visit booked</b><small>Sat, 11:00 · added to your CRM</small></div>
      </div>

      <div className="float float-lang"><span className="on">Tamil</span><span>Hindi</span><span>English</span><span>+3</span></div>
    </div>
  );
}
