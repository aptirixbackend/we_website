"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Send } from "lucide-react";

/* The hero answers a question while you read the headline.
 *
 * A typing indicator, then a reply typed a character at a time — the one thing that says
 * "chatbot" without a caption. It runs once, on a timer rather than on scroll, because it is
 * above the fold and there is no scroll to drive it yet. Under reduced motion the whole exchange
 * is simply present from the first frame.
 */
const ASK = "Do you deliver to Coimbatore?";
const REPLY = "We do — 3–4 days, and free over ₹25,000. Want me to check stock for your size?";

export default function ChatHero() {
  const [phase, setPhase] = useState<"idle" | "typing" | "reply">("idle");
  const [typed, setTyped] = useState("");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    // Reduced motion: the whole exchange, no typing. Scheduled rather than set here, because a
    // setState in an effect body is a cascading render.
    if (!document.documentElement.classList.contains("motion")) {
      const id = window.setTimeout(() => { setPhase("reply"); setTyped(REPLY); }, 0);
      return () => window.clearTimeout(id);
    }
    const add = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };

    add(() => setPhase("typing"), 900);
    add(() => {
      setPhase("reply");
      // a character at a time, which reads as composed rather than pasted
      let i = 0;
      const id = window.setInterval(() => {
        i += 1;
        setTyped(REPLY.slice(0, i));
        if (i >= REPLY.length) window.clearInterval(id);
      }, 26);
      timers.current.push(id);
    }, 2300);

    const t = timers.current;
    return () => { t.forEach((id) => { window.clearTimeout(id); window.clearInterval(id); }); };
  }, []);

  return (
    <section className="cb-hero">
      <span className="cb-hero-glow" aria-hidden="true" />
      <div className="wrap cb-hero-grid">
        <div className="cb-hero-copy">
          <span className="eyebrow reveal">AI Chatbots</span>
          <h1 className="reveal">
            Answers your customers get{" "}
            <em className="serif it" style={{ color: "var(--accent)", fontWeight: 400 }}>instantly.</em>
          </h1>
          <p className="sub reveal">
            A chatbot trained on your own prices, policies and catalogue — on WhatsApp, your site
            and your social inboxes — that books, checks and escalates instead of replying
            “please hold”.
          </p>
          <div className="reveal" style={{ marginTop: 34, display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link href="/contact" className="btn btn-primary btn-lg">Book a free demo</Link>
            <Link href="/#demo" className="btn btn-ghost btn-lg">Hear the voice agent</Link>
          </div>
        </div>

        <div className="cb-hero-chat" aria-hidden="true">
          <p className="cb-bub in is-on">{ASK}</p>
          {phase === "typing" && <span className="cb-typing is-on"><i /><i /><i /></span>}
          {phase === "reply" && (
            <p className="cb-bub out is-on">{typed}<i className="cb-caret" /></p>
          )}
          <div className="cb-composer">
            <span>Ask anything…</span>
            <i><Send size={14} strokeWidth={2.2} /></i>
          </div>
        </div>
      </div>
    </section>
  );
}
