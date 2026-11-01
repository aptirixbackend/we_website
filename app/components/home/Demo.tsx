"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PhoneCall, PhoneOff, Phone, SignalHigh, Wifi, BatteryFull } from "lucide-react";
import { CALL_LANGUAGES, normPhone } from "../../lib/site";

type State = "idle" | "calling" | "called" | "saved" | "err";

// What the agent says once it connects.
const SCRIPT = [
  "Hello! This is the LazyRabbit demo agent.",
  "I can book appointments, answer questions and follow up on my own.",
  "Ask me anything — I’m listening.",
];

const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

/* The live demo: a lock screen taking the call, centred over a radar.
 *
 * Phone UI, but not a handset. Drawing a bezel, a notch and a chin is the stock way to say
 * "mobile", and it spends most of its pixels on a picture of hardware nobody is buying. This is
 * the screen alone — the lock-screen clock and the call sheet — floating at a slight angle with
 * the section's light behind it. The same sheet answers the call in place when the number goes
 * through: clock out, timer, equaliser and the agent's lines in.
 *
 * The backdrop is its own thing rather than the call waves used in the industries section. Waves
 * are a voice travelling along a line; this section is a call going out to you, so it is rings
 * leaving the sheet — four of them on staggered transform/opacity loops, which the compositor
 * handles without a repaint.
 *
 * The control bar is a single pill holding both fields and the action, which is what stops three
 * stacked inputs and a wide button reading as a contact form.
 */
export default function Demo() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [language, setLanguage] = useState<string>(CALL_LANGUAGES[0].code);
  const [state, setState] = useState<State>("idle");
  const [msg, setMsg] = useState("");
  const [secs, setSecs] = useState(0);
  const [shown, setShown] = useState(0);
  const [clock, setClock] = useState<{ t: string; d: string } | null>(null);
  const langLabel = CALL_LANGUAGES.find((l) => l.code === language)?.label ?? "";

  // The lock screen shows the visitor's own clock, which is the detail that stops it reading as a
  // screenshot. Seeded null and filled on the first tick: rendering a real time during SSR would
  // not match the client's, and setting it in the effect body would be a cascading render.
  useEffect(() => {
    const read = () => {
      const now = new Date();
      setClock({
        t: now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
        d: now.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" }),
      });
    };
    const id = window.setInterval(read, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Counters run only while the call is up, and are reset by the submit handler rather than here:
  // a setState in an effect body is a cascading render, and submit already knows when a call starts.
  useEffect(() => {
    if (state !== "called") return;
    const tick = window.setInterval(() => setSecs((s) => s + 1), 1000);
    const line = window.setInterval(() => setShown((s) => Math.min(SCRIPT.length, s + 1)), 1700);
    return () => { window.clearInterval(tick); window.clearInterval(line); };
  }, [state]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const to = normPhone(phone);
    if (!/^\+\d{10,15}$/.test(to)) {
      setState("err");
      setMsg("Enter your number with the country code, for example +91 98400 12345.");
      return;
    }
    setState("calling");
    setMsg("");
    setSecs(0);
    setShown(1);
    try {
      const r = await fetch("/api/call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), to_number: to, language }),
      });
      const d = await r.json().catch(() => ({}));
      if (r.status === 202) setState("saved");
      else if (r.ok) setState("called");
      else { setState("err"); setMsg(d.error || "We couldn’t start the call. Please try again."); }
    } catch {
      setState("err");
      setMsg("We couldn’t reach the call service. Check your connection and try again.");
    }
  }

  const calling = state === "calling";
  const connected = state === "called";

  return (
    <section className="section dark demo" id="demo" aria-labelledby="demo-title">
      <div className="wrap">
        <div className="sec-head">
          <span className="pill" data-reveal>Live demo</span>
          <h2 className="h2 grad" id="demo-title" data-split>Let our AI call you.</h2>
          <p className="lead" data-reveal>Drop your number and our voice agent rings you in seconds. Hear it for yourself: no forms, no wait.</p>
        </div>

        <div className={`console${connected ? " is-up" : ""}${calling ? " is-dialling" : ""}`} data-reveal>
          <div className="console-in">
            <div className="cs-phone">
              <span className="console-sweep" aria-hidden="true" />
              <span className="console-rings" aria-hidden="true"><i /><i /><i /><i /></span>
              <span className="console-glow" aria-hidden="true" />

              <div className="sheet" aria-hidden="true">
              <span className="sheet-paper" />
              <span className="sheet-sheen" />
              <div className="sheet-bar">
                <span>{clock?.t ?? "9:41"}</span>
                <span className="sheet-sys"><SignalHigh size={12} strokeWidth={2.4} /><Wifi size={12} strokeWidth={2.4} /><BatteryFull size={16} strokeWidth={2.2} /></span>
              </div>

              {connected ? (
                <div className="sheet-call is-up">
                  <div className="sheet-head">
                    <span className="sheet-av"><Image src="/logo.png" alt="" width={30} height={30} /></span>
                    <span className="sheet-who"><b>LazyRabbit AI</b><small><i className="cs-dot" />{mmss(secs)} · {langLabel}</small></span>
                  </div>
                  <div className="cs-wave">
                    {Array.from({ length: 30 }, (_, i) => <i key={i} style={{ animationDelay: `${-((i * 151) % 1100) / 1000}s` }} />)}
                  </div>
                  <ul className="cs-script">
                    {SCRIPT.slice(0, shown).map((l) => <li key={l}>{l}</li>)}
                  </ul>
                  <span className="sheet-hang"><PhoneOff size={20} /></span>
                </div>
              ) : (
                <>
                  <div className="sheet-clock">
                    <span>{clock?.d ?? "Monday 3 November"}</span>
                    <b>{clock?.t ?? "9:41"}</b>
                  </div>
                  <div className="sheet-call">
                    <div className="sheet-head">
                      <span className="sheet-av"><Image src="/logo.png" alt="" width={30} height={30} /></span>
                      <span className="sheet-who"><b>LazyRabbit AI</b><small>{calling ? "Dialling your number…" : "mobile · demo agent"}</small></span>
                    </div>
                    <span className="sheet-lang">Speaks {langLabel}</span>
                    <div className="sheet-actions">
                      <span className="no"><PhoneOff size={19} /></span>
                      <span className="yes"><Phone size={19} /></span>
                    </div>
                  </div>
                  <span className="sheet-peek" />
                </>
              )}
              </div>
            </div>

            <div className="cs-side">
            <form className="cs-bar" onSubmit={submit} noValidate>
              <span className="cs-f">
                <label htmlFor="demo-name">Name</label>
                <input id="demo-name" placeholder="Optional" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
              </span>
              <span className="cs-sep" aria-hidden="true" />
              <span className="cs-f cs-grow">
                <label htmlFor="demo-phone">Your number</label>
                <input id="demo-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98400 12345"
                  value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={state === "err" || undefined} required />
              </span>
              <button className="cs-go" disabled={calling}>
                <PhoneCall size={17} strokeWidth={2.2} aria-hidden />
                {calling ? "Dialling…" : "Call me"}
              </button>
            </form>

            <fieldset className="cs-langs">
              <legend className="sr-only">Language for the call</legend>
              {CALL_LANGUAGES.map((l) => (
                <label key={l.code}>
                  <input type="radio" name="lang" value={l.code} checked={language === l.code} onChange={() => setLanguage(l.code)} />
                  <span>{l.label}</span>
                </label>
              ))}
            </fieldset>

            <p className={`cs-status${state === "err" ? " err" : connected || state === "saved" ? " ok" : ""}`} role="status" aria-live="polite">
              {connected && `Calling you now in ${langLabel}. Pick up and say hello.`}
              {state === "saved" && "We’ve saved your number. Our team will call you back shortly."}
              {state === "err" && msg}
            </p>

            <ul className="cs-proof">
              <li>Rings in about ten seconds</li>
              {/* The claim is the agents' range. The picker above offers the six the call backend
                  accepts (CALL_LANGUAGES, mirroring call_agent api.py); anything else would fall
                  back to the default mid-demo, so the list there stays short on purpose. */}
              <li>74+ languages</li>
              <li>No signup, no card</li>
            </ul>
            </div>
          </div>
        </div>

        <p className="cs-fine">We’ll only use your number for this demo and a follow-up from our team.</p>
      </div>
    </section>
  );
}
