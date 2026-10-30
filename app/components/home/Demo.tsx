"use client";

import { useState } from "react";
import Image from "next/image";
import { PhoneCall, PhoneOff, Phone } from "lucide-react";
import { CALL_LANGUAGES, normPhone } from "../../lib/site";

type State = "idle" | "calling" | "called" | "saved" | "err";

// The live demo: leave a number, pick a language, and the voice agent really calls.
export default function Demo() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [language, setLanguage] = useState<string>(CALL_LANGUAGES[0].code);
  const [state, setState] = useState<State>("idle");
  const [msg, setMsg] = useState("");
  const langLabel = CALL_LANGUAGES.find((l) => l.code === language)?.label ?? "";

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

  const live = state === "calling" || state === "called";

  return (
    <section className="section dark demo" id="demo" aria-labelledby="demo-title">
      <div className="wrap demo-grid">
        <div className="demo-copy">
          <span className="pill" data-reveal>Live demo</span>
          <h2 className="h2 grad" id="demo-title" data-split>Let our AI call you.</h2>
          <p className="lead" data-reveal>Drop your number and our AI voice agent rings you in seconds. Hear it for yourself: no forms, no wait.</p>
          <form className="demo-form" onSubmit={submit} noValidate data-reveal>
            <div className="field">
              <label className="sr-only" htmlFor="demo-name">Your name</label>
              <input id="demo-name" placeholder="Your name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="field">
              <label className="sr-only" htmlFor="demo-phone">Phone number with country code</label>
              <input id="demo-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Phone, e.g. +91 98400 12345"
                value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={state === "err" || undefined} required />
            </div>
            <fieldset className="lang-pick">
              <legend>Language for the call</legend>
              {CALL_LANGUAGES.map((l) => (
                <label key={l.code}>
                  <input type="radio" name="lang" value={l.code} checked={language === l.code} onChange={() => setLanguage(l.code)} />
                  <span>{l.label}</span>
                </label>
              ))}
            </fieldset>
            <button className="btn btn-primary" disabled={state === "calling"}>
              <PhoneCall size={18} strokeWidth={2} aria-hidden /> {state === "calling" ? "Starting the call…" : "Call me now"}
            </button>
            <p className={`demo-status${state === "err" ? " err" : state === "called" || state === "saved" ? " ok" : ""}`} role="status" aria-live="polite">
              {state === "called" && `Calling you now in ${langLabel}. Pick up and say hello.`}
              {state === "saved" && "We’ve saved your number. Our team will call you back shortly."}
              {state === "err" && msg}
            </p>
            <p className="demo-fine">We’ll only use your number for this demo and a follow-up from our team.</p>
          </form>
        </div>

        <div className={`phone${live ? " is-live" : ""}`} aria-hidden="true" data-reveal>
          <div className="phone-screen">
            <span className="phone-island" />
            <p style={{ fontSize: 13, color: "#9a9aa2" }}>{state === "called" ? "Connected" : "Incoming call"}</p>
            <div className="who-av"><Image src="/logo.png" alt="" width={60} height={60} /></div>
            <h4>LazyRabbit AI</h4>
            <p>Demo agent · speaking {langLabel}</p>
            <div className="ph-wave">{Array.from({ length: 24 }, (_, i) => <i key={i} style={{ animationDelay: `${-((i * 151) % 1100) / 1000}s` }} />)}</div>
            <div className="phone-actions">
              <span className="no"><PhoneOff size={24} /></span>
              <span className="yes"><Phone size={24} /></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
