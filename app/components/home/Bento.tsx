"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PhoneCall, MessagesSquare, Workflow, MonitorSmartphone, Sparkles, UserPlus, MessageCircle, Database, FileSpreadsheet, Check } from "lucide-react";
import { VOICE_AGENT_URL } from "../../lib/site";

// Four services as a bento grid. Each tile carries a small working picture of the service, which
// starts playing when the tile scrolls into view.
export default function Bento() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tiles = ref.current?.querySelectorAll<HTMLElement>(".tile");
    if (!tiles) return;
    if (!document.documentElement.classList.contains("motion")) { tiles.forEach((t) => t.classList.add("in-view")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); }
    }), { threshold: 0.35 });
    tiles.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <section className="section dark" id="services" aria-labelledby="svc-title">
      <div className="wrap">
        <div className="sec-head">
          <span className="pill" data-reveal>What we build</span>
          <h2 className="h2 grad" id="svc-title" data-split>Four ways in. One connected system.</h2>
          <p className="lead" data-reveal>Voice, chat, operations and the software underneath — built to work as one business, not four tools that need introducing to each other.</p>
        </div>

        <div className="bento" ref={ref}>
          {/* Voice agents */}
          <article className="card tile tile-voice" data-reveal>
            <span className="tile-ic"><PhoneCall size={20} strokeWidth={1.8} /></span>
            <h3 className="h3">CallAgent — AI Voice Agents</h3>
            <p>Human-sounding agents that make and take calls: qualifying leads, booking, reminders and support, in your customer’s language, around the clock.</p>
            <div className="tile-visual callui" aria-hidden="true">
              <div className="callui-left">
                <div className="callui-who">
                  <span className="av"><PhoneCall size={20} strokeWidth={2} /></span>
                  <div><b>Sunrise Dental</b><small>AI receptionist · on a call</small></div>
                </div>
                <div className="wave-big">
                  {Array.from({ length: 34 }, (_, i) => <i key={i} style={{ animationDelay: `${-((i * 173) % 1300) / 1000}s` }} />)}
                </div>
                <div className="lang-chips"><span className="on">Tamil</span><span>Hindi</span><span>Telugu</span><span>Malayalam</span><span>Kannada</span><span>English</span><span>74+</span></div>
              </div>
              <div className="callui-tx">
                <p className="msg agent"><b>Agent</b>Vanakkam! This is Priya from Sunrise Dental. Shall I book your cleaning for Tuesday?</p>
                <p className="msg"><b>Caller</b>Yes, morning is better for me.</p>
                <p className="msg agent"><b>Agent</b>Done: Tuesday at 10:30. I’ve sent the details on WhatsApp.</p>
                <p className="msg"><span className="done"><Check size={14} strokeWidth={2.5} /> Appointment booked · Calendar updated</span></p>
              </div>
            </div>
            <a className="link-arrow" href={VOICE_AGENT_URL}>Explore voice agents <ArrowRight size={15} /></a>
          </article>

          {/* Chatbots */}
          <article className="card tile tile-chat" data-reveal>
            <span className="tile-ic"><MessagesSquare size={20} strokeWidth={1.8} /></span>
            <h3 className="h3">AI Chatbots</h3>
            <p>On your site and WhatsApp, answering questions and qualifying leads while you sleep.</p>
            <div className="tile-visual chatui" aria-hidden="true">
              <p className="bub in">Hi! Do you deliver to Coimbatore?</p>
              <p className="bub out">Yes, in 2 days, and shipping is free over ₹999. Want me to check your pincode?</p>
              <p className="bub in">641018</p>
              <p className="bub out">You’re covered ✓ Delivery by Thursday.</p>
              <span className="typing"><i /><i /><i /></span>
            </div>
            <Link className="link-arrow" href="/chatbot">Explore chatbots <ArrowRight size={15} /></Link>
          </article>

          {/* Automation */}
          <article className="card tile tile-auto" data-reveal>
            <span className="tile-ic"><Workflow size={20} strokeWidth={1.8} /></span>
            <h3 className="h3">Business Automation</h3>
            <p>The invisible glue: data moving between your tools, reports writing themselves, approvals that just happen.</p>
            <div className="tile-visual flowui" aria-hidden="true">
              <svg viewBox="0 0 600 210" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="beam-grad" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0" stopColor="#ff6a33" stopOpacity="0" />
                    <stop offset=".5" stopColor="#ff6a33" />
                    <stop offset="1" stopColor="#F93C02" />
                  </linearGradient>
                </defs>
                {["M 84 63 C 190 63, 200 105, 300 105", "M 84 151 C 190 151, 200 105, 300 105", "M 300 105 C 400 105, 410 55, 516 55", "M 300 105 C 400 105, 410 155, 516 155"].map((d, i) => (
                  <g key={d}>
                    <path className="beam-bg" d={d} vectorEffect="non-scaling-stroke" />
                    <path className={`beam b${i + 1}`} d={d} vectorEffect="non-scaling-stroke" pathLength={440} />
                  </g>
                ))}
              </svg>
              <span className="node" style={{ left: "14%", top: "30%" }}><UserPlus /> New lead</span>
              <span className="node" style={{ left: "14%", top: "72%" }}><MessageCircle /> WhatsApp</span>
              <span className="node core" style={{ left: "50%", top: "50%" }}><Sparkles /> AI agent</span>
              <span className="node" style={{ left: "86%", top: "26%" }}><Database /> CRM updated</span>
              <span className="node" style={{ left: "86%", top: "74%" }}><FileSpreadsheet /> Daily report</span>
            </div>
            <Link className="link-arrow" href="/business-automation">Explore automation <ArrowRight size={15} /></Link>
          </article>

          {/* Web and apps */}
          <article className="card tile tile-web" data-reveal>
            <span className="tile-ic"><MonitorSmartphone size={20} strokeWidth={1.8} /></span>
            <h3 className="h3">Web &amp; App Development</h3>
            <p>Fast, beautiful sites and apps, with the AI baked in from day one, not bolted on later.</p>
            <div className="tile-visual devui" aria-hidden="true">
              <div className="laptop"><Image src="/syd.png" alt="" fill sizes="420px" /></div>
              <div className="phone-mini"><Image src="/stranger_meet.png" alt="" fill sizes="150px" /></div>
            </div>
            <Link className="link-arrow" href="/web-development">Explore web &amp; apps <ArrowRight size={15} /></Link>
          </article>
        </div>
      </div>
    </section>
  );
}
