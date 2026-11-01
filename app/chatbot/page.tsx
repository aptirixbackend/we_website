import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import { servicePage } from "../lib/schema";
import { pageMeta } from "../lib/seo";
import {
  MessageCircle, Globe, AtSign, MessagesSquare, Smartphone,
  FileSpreadsheet, FileText, ShoppingBag, History, X, Check,
} from "lucide-react";
import FinalCta from "../components/home/FinalCta";
import ChatHero from "./ChatHero";
import ChatPlay from "./ChatPlay";
import CountUp from "../components/CountUp";

const DESCRIPTION =
  "AI chatbots that answer from your own prices, policies and catalogue — on WhatsApp, your website and social — and hand over to a human the moment it matters.";

export const metadata: Metadata = pageMeta({
  title: "AI Chatbots",
  description: DESCRIPTION,
  path: "/chatbot",
  social: "AI chatbots that answer from your own prices and policies",
});

const CHANNELS = [
  { Icon: MessageCircle, h: "WhatsApp" },
  { Icon: Globe, h: "Your website" },
  { Icon: AtSign, h: "Instagram DMs" },
  { Icon: MessagesSquare, h: "Messenger" },
  { Icon: Smartphone, h: "In your app" },
];

const SOURCES = [
  { Icon: FileSpreadsheet, h: "Price list", p: "The sheet your team already keeps" },
  { Icon: ShoppingBag, h: "Catalogue", p: "Products, sizes, stock" },
  { Icon: FileText, h: "Policies", p: "Delivery, returns, warranty" },
  { Icon: History, h: "Past chats", p: "The answers you already give" },
];

/* The same six claims the capability cards used to make, as the thing itself: what a stock bot
   says versus what yours says, to the same message. The section is titled "the difference between
   a bot and a brochure", so the section may as well be that difference. */
const ROWS = [
  {
    k: "Your catalogue",
    ask: "Do you have the Sorrento in beige?",
    bad: "Thanks for your interest! Our team will get back to you shortly.",
    good: "Yes — beige, ₹48,500. Two in stock at Kolathur.",
  },
  {
    k: "Their language",
    ask: "delivery eppo varum?",
    bad: "Sorry, I didn’t understand that. Please rephrase your question.",
    good: "5–7 days-la varum, Anna Nagar-ku. Free above ₹25,000.",
  },
  {
    k: "When it matters",
    ask: "This is the third time it’s arrived damaged.",
    bad: "I’m sorry to hear that! Here is a link to our returns policy.",
    good: "That isn’t good enough. I’m putting you through to Priya now — she has your order and the photos.",
  },
  {
    k: "Taking action",
    ask: "Can I come in on Saturday at 11?",
    bad: "Please call 044-4000 0000 during business hours to book.",
    good: "Booked for Saturday 11 AM. Location sent, reminder set, lead in your CRM.",
  },
  {
    k: "What you learn",
    ask: "So what is everyone actually asking?",
    bad: "Nothing. A brochure bot never tells you what it heard.",
    good: "214 asked about delivery this week. 38 asked about EMI — and you have no EMI page.",
  },
  {
    k: "Out of hours",
    ask: "11:47pm, Sunday",
    bad: "Our hours are 10–6, Monday to Saturday.",
    good: "Answers. Exactly as it would at 11am on a Tuesday.",
  },
];

export default function Page() {
  return (
    <main>
      <JsonLd data={servicePage({ name: "AI Chatbots", description: DESCRIPTION, path: "/chatbot", serviceType: "AI chatbot development" })} />
      <ChatHero />

      <ChatPlay />

      {/* one brain, every inbox — the lines draw themselves in */}
      <section className="sec-light band">
        <div className="wrap">
          <span className="eyebrow reveal">Everywhere they message you</span>
          <h2 className="kicker reveal" style={{ marginTop: 18, maxWidth: "17ch" }}>One brain behind every inbox.</h2>
          <p className="svc-lede reveal" style={{ marginTop: 20 }}>
            The same answers, the same booking, the same hand-off — whether they found you on
            WhatsApp, on Instagram or on your own site at midnight.
          </p>

          <div className="hub" data-reveal>
            <span className="hub-core"><MessageCircle size={26} strokeWidth={1.9} aria-hidden /><b>Your agent</b></span>
            <ul className="hub-ring">
              {CHANNELS.map((c, i) => (
                <li key={c.h} style={{ ["--i" as string]: i }}>
                  <c.Icon size={17} strokeWidth={2} aria-hidden />{c.h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* where the answers come from */}
      <section className="sec-dark band spec-band">
        <div className="wrap">
          <span className="eyebrow reveal">Where the answers come from</span>
          <h2 className="kicker reveal" style={{ marginTop: 18, maxWidth: "20ch", color: "#fff" }}>Trained on your business, not the whole internet.</h2>
          <p className="svc-lede reveal" style={{ marginTop: 20, color: "var(--dark-body)" }}>
            Four things we point it at on day one. From then on it answers from these, and tells
            the customer it will check rather than making something up.
          </p>
          <div className="srcs">
            {SOURCES.map((s, i) => (
              <article className="src reveal" key={s.h} style={{ ["--i" as string]: i }}>
                <s.Icon size={22} strokeWidth={1.9} aria-hidden />
                <b>{s.h}</b>
                <span>{s.p}</span>
              </article>
            ))}
            <span className="srcs-arrow" aria-hidden="true" />
            <div className="srcs-out reveal">
              <b>One answer</b>
              <span>in your words, with your price</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec-cream band">
        <div className="wrap">
          <span className="eyebrow reveal">How it holds up</span>
          <h2 className="kicker reveal" style={{ marginTop: 18, maxWidth: "20ch" }}>The difference between a bot and a brochure.</h2>
          <p className="svc-lede reveal" style={{ marginTop: 20 }}>
            Same message, two answers. The left-hand column is the chatbot everyone has already
            given up on.
          </p>

          <div className="vs" data-reveal>
            <div className="vs-head" aria-hidden="true">
              <span />
              <span className="vs-h bad"><X size={15} strokeWidth={2.6} />A typical bot</span>
              <span className="vs-h good"><Check size={15} strokeWidth={2.6} />Your agent</span>
            </div>
            {ROWS.map((r, i) => (
              <div className="vs-row" key={r.k} style={{ ["--i" as string]: i }}>
                <div className="vs-ask">
                  <span className="vs-k">{r.k}</span>
                  <p>“{r.ask}”</p>
                </div>
                <p className="vs-cell bad"><X size={14} strokeWidth={2.6} aria-hidden />{r.bad}</p>
                <p className="vs-cell good"><Check size={14} strokeWidth={2.6} aria-hidden />{r.good}</p>
              </div>
            ))}
          </div>

          <ul className="cb-nums" data-reveal>
            <li><b><CountUp to={24} />/<CountUp to={7} /></b><span>answered, including the hours nobody is in</span></li>
            <li><b><CountUp to={74} />+</b><span>languages, including the half-English people actually type</span></li>
            <li><b>&lt;<CountUp to={5} />s</b><span>to a first reply, where a person takes hours</span></li>
          </ul>
        </div>
      </section>

      <FinalCta />
    </main>
  );
}
